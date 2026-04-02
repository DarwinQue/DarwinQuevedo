<?php
/**
 * Plugin Name: AWI Chatbot Bridge
 * Description: Inserta el chatbot AWI en WordPress y recibe leads vía REST API.
 * Version: 1.0.0
 * Author: DarwinQuevedo.com
 */

if (!defined('ABSPATH')) {
    exit;
}

class AWI_Chatbot_Bridge {
    const OPTION_EMBED_URL = 'awi_chatbot_embed_url';
    const OPTION_LEAD_EMAIL = 'awi_chatbot_lead_email';
    const OPTION_API_TOKEN = 'awi_chatbot_api_token';

    public function __construct() {
        add_action('init', [$this, 'register_lead_post_type']);
        add_action('admin_menu', [$this, 'add_settings_page']);
        add_action('admin_init', [$this, 'register_settings']);
        add_shortcode('awi_chatbot', [$this, 'render_shortcode']);
        add_action('rest_api_init', [$this, 'register_rest_routes']);
        add_filter('rest_pre_serve_request', [$this, 'allow_cors'], 10, 4);
    }

    public function register_lead_post_type() {
        register_post_type('awi_lead', [
            'labels' => [
                'name' => 'Leads AWI',
                'singular_name' => 'Lead AWI',
            ],
            'public' => false,
            'show_ui' => true,
            'show_in_menu' => true,
            'supports' => ['title'],
            'menu_icon' => 'dashicons-format-chat',
        ]);
    }

    public function add_settings_page() {
        add_options_page(
            'AWI Chatbot',
            'AWI Chatbot',
            'manage_options',
            'awi-chatbot-settings',
            [$this, 'render_settings_page']
        );
    }

    public function register_settings() {
        register_setting('awi_chatbot_settings_group', self::OPTION_EMBED_URL, [
            'type' => 'string',
            'sanitize_callback' => 'esc_url_raw',
            'default' => '',
        ]);

        register_setting('awi_chatbot_settings_group', self::OPTION_LEAD_EMAIL, [
            'type' => 'string',
            'sanitize_callback' => 'sanitize_email',
            'default' => get_option('admin_email'),
        ]);

        register_setting('awi_chatbot_settings_group', self::OPTION_API_TOKEN, [
            'type' => 'string',
            'sanitize_callback' => 'sanitize_text_field',
            'default' => '',
        ]);
    }

    public function render_settings_page() {
        if (!current_user_can('manage_options')) {
            return;
        }
        ?>
        <div class="wrap">
            <h1>AWI Chatbot - Configuración</h1>
            <form method="post" action="options.php">
                <?php settings_fields('awi_chatbot_settings_group'); ?>
                <table class="form-table">
                    <tr>
                        <th scope="row"><label for="<?php echo esc_attr(self::OPTION_EMBED_URL); ?>">URL del chatbot</label></th>
                        <td>
                            <input type="url" class="regular-text" id="<?php echo esc_attr(self::OPTION_EMBED_URL); ?>" name="<?php echo esc_attr(self::OPTION_EMBED_URL); ?>" value="<?php echo esc_attr(get_option(self::OPTION_EMBED_URL)); ?>" placeholder="https://chat.darwinquevedo.com" />
                            <p class="description">URL donde está desplegada la app React del chatbot.</p>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="<?php echo esc_attr(self::OPTION_LEAD_EMAIL); ?>">Email receptor de leads</label></th>
                        <td>
                            <input type="email" class="regular-text" id="<?php echo esc_attr(self::OPTION_LEAD_EMAIL); ?>" name="<?php echo esc_attr(self::OPTION_LEAD_EMAIL); ?>" value="<?php echo esc_attr(get_option(self::OPTION_LEAD_EMAIL, get_option('admin_email'))); ?>" />
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="<?php echo esc_attr(self::OPTION_API_TOKEN); ?>">Token API (opcional)</label></th>
                        <td>
                            <input type="text" class="regular-text" id="<?php echo esc_attr(self::OPTION_API_TOKEN); ?>" name="<?php echo esc_attr(self::OPTION_API_TOKEN); ?>" value="<?php echo esc_attr(get_option(self::OPTION_API_TOKEN)); ?>" />
                            <p class="description">Si se configura, el chatbot debe enviar cabecera <code>X-AWI-Token</code> con este valor.</p>
                        </td>
                    </tr>
                </table>
                <?php submit_button(); ?>
            </form>

            <h2>Uso</h2>
            <p>Inserta el shortcode <code>[awi_chatbot]</code> en la página donde quieres mostrar el asistente.</p>
            <p>Webhook para leads: <code><?php echo esc_html(rest_url('awi-chatbot/v1/lead')); ?></code></p>
        </div>
        <?php
    }

    public function render_shortcode() {
        $embed_url = get_option(self::OPTION_EMBED_URL);

        if (empty($embed_url)) {
            return '<p>AWI Chatbot: configura primero la URL del chatbot en Ajustes &gt; AWI Chatbot.</p>';
        }

        $src = esc_url(add_query_arg('embed', 'wordpress', $embed_url));

        return '<div class="awi-chatbot-wrapper" style="width:100%;max-width:100%;height:760px;">'
            . '<iframe src="' . $src . '" title="AWI Chatbot" style="width:100%;height:100%;border:0;border-radius:16px;" loading="lazy"></iframe>'
            . '</div>';
    }


    public function allow_cors($served, $result, $request, $server) {
        if (strpos($request->get_route(), '/awi-chatbot/v1/') !== 0) {
            return $served;
        }

        $embed_url = get_option(self::OPTION_EMBED_URL, '');
        if ($embed_url) {
            $parts = wp_parse_url($embed_url);
            $origin = ($parts['scheme'] ?? 'https') . '://' . ($parts['host'] ?? '');
            if (!empty($parts['port'])) {
                $origin .= ':' . intval($parts['port']);
            }
        } else {
            $origin = '*';
        }

        header('Access-Control-Allow-Origin: ' . $origin);

        header('Access-Control-Allow-Methods: POST, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type, X-AWI-Token');

        if ('OPTIONS' === $request->get_method()) {
            status_header(200);
            return true;
        }

        return $served;
    }

    public function register_rest_routes() {
        register_rest_route('awi-chatbot/v1', '/lead', [
            'methods' => 'POST',
            'callback' => [$this, 'handle_lead'],
            'permission_callback' => '__return_true',
        ]);
    }

    private function is_authorized(
        WP_REST_Request $request
    ) {
        $configured_token = get_option(self::OPTION_API_TOKEN, '');
        if (empty($configured_token)) {
            return true;
        }

        $header_token = $request->get_header('X-AWI-Token');
        return hash_equals($configured_token, (string) $header_token);
    }

    public function handle_lead(WP_REST_Request $request) {
        if (!$this->is_authorized($request)) {
            return new WP_REST_Response(['ok' => false, 'message' => 'Token inválido'], 401);
        }

        $payload = $request->get_json_params();
        $full_name = sanitize_text_field($payload['fullName'] ?? '');
        $email = sanitize_email($payload['email'] ?? '');
        $phone = sanitize_text_field($payload['phone'] ?? '');
        $service = sanitize_text_field($payload['service'] ?? '');
        $notes = sanitize_textarea_field($payload['notes'] ?? '');
        $lead_id = sanitize_text_field($payload['id'] ?? wp_generate_uuid4());

        if (empty($full_name) || empty($email) || empty($phone)) {
            return new WP_REST_Response(['ok' => false, 'message' => 'Datos incompletos'], 422);
        }

        $post_id = wp_insert_post([
            'post_type' => 'awi_lead',
            'post_status' => 'publish',
            'post_title' => $lead_id . ' - ' . $full_name,
        ]);

        if (is_wp_error($post_id)) {
            return new WP_REST_Response(['ok' => false, 'message' => 'No se pudo guardar lead'], 500);
        }

        update_post_meta($post_id, 'full_name', $full_name);
        update_post_meta($post_id, 'email', $email);
        update_post_meta($post_id, 'phone', $phone);
        update_post_meta($post_id, 'service', $service);
        update_post_meta($post_id, 'notes', $notes);

        $recipient = get_option(self::OPTION_LEAD_EMAIL, get_option('admin_email'));
        $subject = 'Nuevo lead AWI: ' . $full_name;
        $body = "ID: {$lead_id}\nNombre: {$full_name}\nEmail: {$email}\nWhatsApp: {$phone}\nInterés: {$service}\nDetalle: {$notes}";

        wp_mail($recipient, $subject, $body);

        return new WP_REST_Response([
            'ok' => true,
            'leadId' => $lead_id,
            'postId' => $post_id,
        ], 200);
    }
}

new AWI_Chatbot_Bridge();
