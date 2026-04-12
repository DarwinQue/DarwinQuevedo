<?php
/**
 * AWI Chatbot para WPCode (Optimizado)
 * Tipo de snippet: PHP Snippet
 * Inserción recomendada: Auto Insert / Run Everywhere
 */

if (!defined('ABSPATH')) {
    exit;
}

if (!defined('AWI_GEMINI_API_KEY')) {
    // IMPORTANTE: reemplazar con tu API key real.
    define('AWI_GEMINI_API_KEY', 'REEMPLAZAR_CON_GEMINI_API_KEY');
}

if (!defined('AWI_CONTACT_EMAIL')) {
    define('AWI_CONTACT_EMAIL', 'consultoriaedq@gmail.com');
}

if (!defined('AWI_AVATAR_URL')) {
    define('AWI_AVATAR_URL', 'https://darwinquevedo.com/wp-content/uploads/2026/04/ChatGPT-Image-18-mar-2026-19_39_47.png');
}

if (!defined('AWI_MODELS')) {
    define('AWI_MODELS', wp_json_encode([
        'gemini-2.5-flash',
        'gemini-2.0-flash-lite',
    ]));
}

if (!defined('AWI_SHEETS_WEBHOOK_URL')) {
    /**
     * URL de Web App de Google Apps Script para registrar tráfico/conversaciones en Google Sheets.
     * Si está vacío, solo se guardan métricas internas en WordPress.
     */
    define('AWI_SHEETS_WEBHOOK_URL', '');
}

if (!function_exists('awi_get_knowledge_base')) {
    function awi_get_knowledge_base() {
        return [
            'contact' => [
                'whatsapp' => 'https://wa.me/584129384686',
                'email' => 'mailto:consultoriaedq@gmail.com',
                'linkedin' => 'https://www.linkedin.com/in/darwinquevedo/',
                'blog' => 'https://www.linkedin.com/newsletters/innovaci%C3%B3n-sector-seguros-7020806219002966016/',
                'podcast' => 'https://open.spotify.com/episode/2pGryIt1RfW98RtPXjnTln',
                'udemy' => 'https://www.udemy.com/user/darwin-antonio-quevedo-quintero/',
            ],
            'courses' => [
                'InsurTech y Tecnología',
                'Inteligencia Artificial en Seguros',
                'Big Data en el Sector Asegurador',
                'Blockchain y Contratos Inteligentes',
                'Ciberseguridad en Seguros',
                'Disrupción en la Actividad Aseguradora',
                'Tendencias de Fraude en Seguros',
                'Fraude en Salud',
                'Auditoría Forense',
                'Fraude Corporativo',
                'Canales de Distribución Alternativos',
                'Retención de Clientes',
                'Experiencia del Cliente',
                'Marketing Digital para Aseguradoras',
                'Intermediación de Seguros 4.0',
                'Diseño de Productos de Seguros',
                'Innovación de Productos en Seguros',
                'Gobierno Corporativo',
                'Transformación Tecnológica en RRHH',
                'Capacitación Corporativa 4.0',
                'Seguros Paramétricos',
            ],
            'course_areas' => [
                'ia_insurtech' => [
                    'InsurTech',
                    'Inteligencia Artificial en Seguros',
                    'Big Data en Seguros',
                    'Blockchain en Seguros',
                    'Ciberseguridad en Seguros',
                    'Disrupción Aseguradora',
                ],
                'fraude_auditoria' => [
                    'Tendencias de Fraude',
                    'Fraude en Salud',
                    'Auditoría Forense',
                    'Fraude Corporativo',
                ],
                'comercial_clientes' => [
                    'Canales de Distribución',
                    'Retención de Clientes',
                    'Experiencia del Cliente',
                    'Marketing Digital',
                    'Intermediación 4.0',
                ],
            ],
            'services' => [
                'Consultoría Estratégica y Gestión de Riesgos',
                'Auditoría Estratégica y Control Interno',
                'Formación Ejecutiva y Programas In-Company',
                'Desarrollo y Supervisión de Proyectos Estratégicos',
                'Diagnóstico de Madurez Digital y Ciberseguridad',
                'Consultoría en IA aplicada a Seguros',
                'Prevención y Detección de Fraude con IA',
            ],
            'course_descriptions' => [
                'InsurTech y Tecnología' => 'Innovación y tendencias tecnológicas aplicadas al seguro.',
                'Inteligencia Artificial en Seguros' => 'Aplicaciones prácticas de IA en procesos aseguradores.',
                'Big Data en el Sector Asegurador' => 'Uso de datos para decisiones y segmentación de riesgos.',
                'Blockchain y Contratos Inteligentes' => 'Automatización y trazabilidad con smart contracts.',
                'Ciberseguridad en Seguros' => 'Controles clave para proteger información y operaciones.',
                'Disrupción en la Actividad Aseguradora' => 'Nuevos modelos de negocio y transformación sectorial.',
                'Tendencias de Fraude en Seguros' => 'Patrones actuales y estrategias de prevención.',
                'Fraude en Salud' => 'Detección y auditoría en reclamos del ramo salud.',
                'Auditoría Forense' => 'Metodologías para investigar irregularidades complejas.',
                'Fraude Corporativo' => 'Prevención y respuesta ante fraude organizacional.',
                'Canales de Distribución Alternativos' => 'Estrategias de venta y distribución no tradicionales.',
                'Retención de Clientes' => 'Acciones para reducir churn y aumentar fidelización.',
                'Experiencia del Cliente' => 'Diseño de journeys y mejora de satisfacción.',
                'Marketing Digital para Aseguradoras' => 'Captación y posicionamiento en entornos digitales.',
                'Intermediación de Seguros 4.0' => 'Evolución del rol del intermediario con tecnología.',
                'Diseño de Productos de Seguros' => 'Creación de productos ajustados al mercado.',
                'Innovación de Productos en Seguros' => 'Desarrollo ágil y validación de nuevas propuestas.',
                'Gobierno Corporativo' => 'Buenas prácticas de dirección y control empresarial.',
                'Transformación Tecnológica en RRHH' => 'Digitalización del talento y gestión interna.',
                'Capacitación Corporativa 4.0' => 'Modelos modernos de formación organizacional.',
                'Seguros Paramétricos' => 'Fundamentos y aplicación de coberturas basadas en índices.',
            ],
            'service_descriptions' => [
                'Consultoría Estratégica y Gestión de Riesgos' => 'Evaluación integral, planes de mitigación y toma de decisiones.',
                'Auditoría Estratégica y Control Interno' => 'Revisión de cumplimiento, control y eficiencia operativa.',
                'Formación Ejecutiva y Programas In-Company' => 'Capacitación a medida para equipos técnicos y directivos.',
                'Desarrollo y Supervisión de Proyectos Estratégicos' => 'Acompañamiento de iniciativas de transformación y mejora.',
                'Diagnóstico de Madurez Digital y Ciberseguridad' => 'Medición de capacidades tecnológicas y exposición a riesgos.',
                'Consultoría en IA aplicada a Seguros' => 'Diseño de casos de uso de IA con impacto de negocio.',
                'Prevención y Detección de Fraude con IA' => 'Modelos y controles para identificar anomalías y fraude.',
            ],
            'profile' => [
                'ceo' => 'CEO y Fundador de Consultoría Empresarial DQ C.A.',
                'experience' => 'Más de 20 años en seguros, finanzas, auditoría y liderazgo estratégico en LATAM.',
            ],
            'udemy' => [
                'Inteligencia Artificial y Machine Learning en Seguros',
                'Prevención del fraude organizacional y uso de datos',
                'Prevención y Detección de Fraude en Seguros',
                'Introducción a la Insurtech',
                'Próximo: IA para Empresas (mayo 2026)',
            ],
        ];
    }
}

if (!function_exists('awi_get_system_prompt')) {
    function awi_get_system_prompt() {
        return "Eres AWI, asistente virtual de Darwin Quevedo. Reglas: "
            . "respuestas en español, muy cortas (máx 2-3 oraciones), claras, con emojis; "
            . "no usar markdown; no enviar a buscar en otra web; "
            . "si piden cotización, solicitar paso a paso: nombre/empresa, curso/servicio, modalidad, período y email; "
            . "cuando tengas los 5 datos, agrega en la última línea: [GUARDAR_CITA:{...json...}].";
    }
}

if (!function_exists('awi_sanitize_reply')) {
    function awi_sanitize_reply($text) {
        $text = (string) $text;
        preg_match_all('/\[(BTN|LINK):[^\]]+\]/', $text, $m);
        $markers = $m[0] ?? [];
        $map = [];
        foreach ($markers as $i => $marker) {
            $k = "%%AWI{$i}%%";
            $map[$k] = $marker;
            $text = str_replace($marker, $k, $text);
        }
        $text = str_replace('**', '', $text);
        $text = preg_replace('/__(.*?)__/s', '$1', $text);
        $text = preg_replace('/^#{1,4}\s*/m', '', $text);
        foreach ($map as $k => $v) {
            $text = str_replace($k, $v, $text);
        }
        return trim((string) $text);
    }
}

if (!function_exists('awi_extract_lead_payload')) {
    function awi_extract_lead_payload($text) {
        preg_match('/\[GUARDAR_CITA:\s*(\{.*?\})\s*\]/s', (string) $text, $matches);
        if (empty($matches[1])) {
            return ['reply' => trim((string) $text), 'lead' => null];
        }
        $lead = json_decode($matches[1], true);
        $clean = trim((string) preg_replace('/\[GUARDAR_CITA:\s*(\{.*?\})\s*\]/s', '', (string) $text));
        return ['reply' => $clean, 'lead' => is_array($lead) ? $lead : null];
    }
}

if (!function_exists('awi_send_lead_email')) {
    function awi_send_lead_email($lead) {
        if (!is_array($lead)) {
            return false;
        }

        $subject = 'Nueva solicitud de cotización - AWI';
        $tipo = ($lead['tipo'] ?? '') !== '' ? $lead['tipo'] : 'curso/servicio';
        $message = "Hola Darwin,\n\n"
            . "Nuevo prospecto desde el chat:\n\n"
            . "Tipo: " . $tipo . "\n"
            . "Nombre/Empresa: " . ($lead['nombre'] ?? '') . "\n"
            . "Curso/Servicio: " . ($lead['curso'] ?? '') . "\n"
            . "Modalidad: " . ($lead['modalidad'] ?? '') . "\n"
            . "Período: " . ($lead['periodo'] ?? '') . "\n"
            . "Email: " . ($lead['email'] ?? '') . "\n\n"
            . "Saludos,\nAWI.";

        return wp_mail(AWI_CONTACT_EMAIL, $subject, $message);
    }
}

if (!function_exists('awi_increment_metric')) {
    function awi_increment_metric($name, $delta = 1) {
        $dateKey = gmdate('Y-m-d');
        $optionKey = 'awi_metrics_' . $dateKey;
        $current = get_option($optionKey, []);
        if (!is_array($current)) {
            $current = [];
        }
        $current[$name] = (int) ($current[$name] ?? 0) + (int) $delta;
        update_option($optionKey, $current, false);
    }
}

if (!function_exists('awi_log_to_sheets')) {
    function awi_log_to_sheets($payload) {
        if (empty(AWI_SHEETS_WEBHOOK_URL) || !is_array($payload)) {
            return;
        }
        wp_remote_post(AWI_SHEETS_WEBHOOK_URL, [
            'timeout' => 4,
            'blocking' => false,
            'headers' => [
                'Content-Type' => 'application/json',
            ],
            'body' => wp_json_encode($payload),
        ]);
    }
}

if (!function_exists('awi_log_event')) {
    function awi_log_event($event, $data = []) {
        $base = [
            'event' => (string) $event,
            'ts_utc' => gmdate('c'),
            'site' => home_url('/'),
            'ip_hash' => wp_hash((string) ($_SERVER['REMOTE_ADDR'] ?? 'na')),
            'ua' => (string) ($_SERVER['HTTP_USER_AGENT'] ?? ''),
            'session_id' => sanitize_text_field((string) ($data['session_id'] ?? '')),
            'message' => sanitize_textarea_field((string) ($data['message'] ?? '')),
            'source' => sanitize_text_field((string) ($data['source'] ?? '')),
            'page' => esc_url_raw((string) ($data['page'] ?? '')),
        ];
        awi_log_to_sheets(array_merge($base, $data));
    }
}

if (!function_exists('awi_build_course_buttons')) {
    function awi_build_course_buttons() {
        $kb = awi_get_knowledge_base();
        $buttons = [];
        foreach (($kb['courses'] ?? []) as $course) {
            $buttons[] = '[BTN:' . $course . ']';
        }
        return implode(' ', $buttons);
    }
}

if (!function_exists('awi_build_services_buttons')) {
    function awi_build_services_buttons() {
        $kb = awi_get_knowledge_base();
        $buttons = [];
        foreach (($kb['services'] ?? []) as $service) {
            $buttons[] = '[BTN:' . $service . ']';
        }
        return implode(' ', $buttons);
    }
}

if (!function_exists('awi_fast_reply')) {
    function awi_fast_reply($message) {
        $m = mb_strtolower(trim((string) $message));
        $kb = awi_get_knowledge_base();

        if ($m === '' || preg_match('/\b(hola|buenas|hello|inicio|empezar)\b/u', $m)) {
            return "¡Hola! 👋 Te ayudo con cursos, servicios, Udemy y cotizaciones.\n[BTN:Ver cursos] [BTN:Ver servicios] [BTN:Ver cursos Udemy] [BTN:Cotizar un curso] [BTN:Cotizar un servicio] [BTN:Redes y contacto]";
        }

        if (preg_match('/\b(whatsapp|contacto|linkedin|instagram|correo|email|redes|podcast|blog)\b/u', $m)) {
            return "Aquí tienes contacto directo 🚀\n[LINK:Escribir por WhatsApp|{$kb['contact']['whatsapp']}] [LINK:Enviar correo|{$kb['contact']['email']}] [LINK:Ver LinkedIn|{$kb['contact']['linkedin']}] [LINK:Ver blog|{$kb['contact']['blog']}]";
        }

        if (preg_match('/\b(udemy)\b/u', $m)) {
            return "Cursos de Udemy (a tu ritmo) 🎓: " . implode(' • ', array_slice($kb['udemy'], 0, 4))
                . "\n[LINK:Ver cursos en Udemy|{$kb['contact']['udemy']}] [BTN:Cotizar curso In-Company]";
        }

        if (preg_match('/\b(curso|cursos|capacitaci[oó]n|in-company|in company)\b/u', $m)) {
            return "Estos son los 21 cursos disponibles (8h c/u) 📚:\n"
                . "1) InsurTech 2) IA en Seguros 3) Big Data 4) Blockchain 5) Ciberseguridad 6) Disrupción 7) Fraude en Seguros 8) Fraude en Salud 9) Auditoría Forense 10) Fraude Corporativo 11) Canales Alternativos 12) Retención de Clientes 13) Experiencia del Cliente 14) Marketing Digital 15) Intermediación 4.0 16) Diseño de Productos 17) Innovación de Productos 18) Gobierno Corporativo 19) Transformación RRHH 20) Capacitación 4.0 21) Seguros Paramétricos.\n"
                . awi_build_course_buttons() . " [BTN:Cotizar un curso] [BTN:Ver servicios]";
        }

        if (preg_match('/\b(ia e insurtech|insurtech|inteligencia artificial|big data|blockchain|ciberseguridad)\b/u', $m)) {
            return "Área IA e InsurTech 🚀 Cursos clave: " . implode(' • ', array_slice($kb['course_areas']['ia_insurtech'], 0, 6))
                . ". Modalidad: presencial u online (8h). [BTN:Cotizar ahora] [BTN:Ver otras áreas]";
        }

        if (preg_match('/\b(fraude|auditor[ií]a forense|fraude en salud)\b/u', $m)) {
            return "Área Fraude y Auditoría 🛡️ Cursos: " . implode(' • ', array_slice($kb['course_areas']['fraude_auditoria'], 0, 4))
                . ". Ideal para equipos de riesgo, control y cumplimiento. [BTN:Cotizar ahora] [BTN:Ver otras áreas]";
        }

        if (preg_match('/\b(clientes|marketing|comercial|canales|intermediaci[oó]n)\b/u', $m)) {
            return "Área Comercial y Clientes 📈 Cursos: " . implode(' • ', array_slice($kb['course_areas']['comercial_clientes'], 0, 5))
                . ". [BTN:Cotizar ahora] [BTN:Ver otras áreas]";
        }

        if (preg_match('/\b(servicio|servicios|consultor[ií]a|auditor[ií]a|proyecto|riesgo)\b/u', $m)) {
            return "Servicios disponibles ✅:\n"
                . "1) Consultoría Estratégica y Riesgos 2) Auditoría y Control Interno 3) Formación Ejecutiva In-Company 4) Proyectos Estratégicos 5) Diagnóstico Digital/Ciberseguridad 6) IA aplicada a Seguros 7) Prevención de Fraude con IA.\n"
                . awi_build_services_buttons() . " [BTN:Cotizar un servicio] [BTN:Ver cursos]";
        }

        if (preg_match('/\b(qu[ié]n eres|perfil|experiencia|darwin)\b/u', $m)) {
            return "Darwin Quevedo: {$kb['profile']['ceo']} {$kb['profile']['experience']} 🎯 [BTN:Ver cursos] [BTN:Ver servicios] [BTN:Contacto directo]";
        }

        if (preg_match('/\b(cotiz|propuesta|precio|presupuesto)\b/u', $m)) {
            return "Perfecto ✅ Para cotizar, comparte primero tu Nombre o Empresa.\n[BTN:Enviar mi nombre] [BTN:Ver modalidades]";
        }

        if (preg_match('/\b(redes|linkedin|instagram|tiktok|whatsapp|email|correo|contacto)\b/u', $m)) {
            return "Contacto directo 🔗 [LINK:Escribir por WhatsApp|{$kb['contact']['whatsapp']}] [LINK:Enviar correo|{$kb['contact']['email']}] [LINK:Ver LinkedIn|{$kb['contact']['linkedin']}] [LINK:Ver blog en LinkedIn|{$kb['contact']['blog']}]";
        }

        return null;
    }
}

if (!function_exists('awi_precise_local_answer')) {
    function awi_precise_local_answer($message) {
        $m = mb_strtolower(trim((string) $message));
        $kb = awi_get_knowledge_base();

        if (preg_match('/\b(precio|cu[aá]nto cuesta|costo|inversi[oó]n|tarifa)\b/u', $m)) {
            return "Para cotizar con precisión, indícame el curso/servicio, modalidad y período ✅ [BTN:Cotizar un curso] [BTN:Cotizar un servicio]";
        }
        if (preg_match('/\b(duraci[oó]n|horas|tiempo)\b/u', $m)) {
            return "Los cursos In-Company duran 8 horas (1 jornada o 2 medias jornadas) ⏱️ [BTN:Ver cursos] [BTN:Cotizar un curso]";
        }
        if (preg_match('/\b(modalidad|presencial|virtual|online|conferencia)\b/u', $m)) {
            return "Modalidades disponibles: presencial, virtual en vivo y conferencia 🎯 [BTN:Cotizar un curso] [BTN:Cotizar un servicio]";
        }
        if (preg_match('/\b(certificado|certificaci[oó]n)\b/u', $m)) {
            return "Sí, los cursos incluyen certificado digital 📄 [BTN:Ver cursos] [BTN:Cotizar un curso]";
        }
        if (preg_match('/\b(cupos|asistentes|grupo|participantes)\b/u', $m)) {
            return "Grupos típicos: 10 a 40 participantes (desde 5 en modalidad a la carta) 👥 [BTN:Cotizar un curso]";
        }
        if (preg_match('/\b(udemy)\b/u', $m)) {
            return "Darwin tiene cursos en Udemy a tu ritmo 🎓 [LINK:Ver cursos en Udemy|{$kb['contact']['udemy']}] [BTN:Ver cursos In-Company]";
        }
        if (preg_match('/\b(whatsapp|contacto|linkedin|instagram|email|correo)\b/u', $m)) {
            return "Contacto directo 🚀 [LINK:Escribir por WhatsApp|{$kb['contact']['whatsapp']}] [LINK:Enviar correo|{$kb['contact']['email']}] [LINK:Ver LinkedIn|{$kb['contact']['linkedin']}]";
        }
        if (preg_match('/\b(servicio|consultor[ií]a|auditor[ií]a|riesgo|fraude)\b/u', $m)) {
            return "Puedo ayudarte con consultoría, auditoría, riesgos y fraude con IA 🛡️ ¿Qué objetivo tienes? [BTN:Ver servicios] [BTN:Cotizar un servicio]";
        }
        foreach (($kb['courses'] ?? []) as $course) {
            if (mb_stripos($m, mb_strtolower($course)) !== false) {
                $desc = $kb['course_descriptions'][$course] ?? 'Curso especializado para el sector asegurador.';
                return "Excelente elección: {$course} ✅ {$desc} ¿Deseas cotizar este curso? [BTN:Cotizar un curso] [BTN:Ver servicios]";
            }
        }
        return "Te ayudo de forma puntual 🙌 Escribe tu pregunta específica (ej: duración, modalidad, certificado, precio, curso o servicio) y te respondo al instante. [BTN:Ver cursos] [BTN:Ver servicios]";
    }
}

if (!function_exists('awi_call_gemini_resilient')) {
    function awi_call_gemini_resilient($contents) {
        $models = json_decode(AWI_MODELS, true);
        if (!is_array($models)) {
            $models = ['gemini-2.0-flash-lite'];
        }

        $lock = (int) get_transient('awi_gemini_backoff_until');
        if ($lock > time()) {
            return new WP_Error('awi_backoff', 'Temporarily in backoff mode due to provider limits.');
        }

        foreach ($models as $model) {
            $url = 'https://generativelanguage.googleapis.com/v1beta/models/' . rawurlencode($model) . ':generateContent';
            $response = wp_remote_post($url, [
                'timeout' => 35,
                'headers' => [
                    'Content-Type' => 'application/json',
                    'x-goog-api-key' => AWI_GEMINI_API_KEY,
                ],
                'body' => wp_json_encode([
                    'system_instruction' => ['parts' => [['text' => awi_get_system_prompt()]]],
                    'generationConfig' => ['temperature' => 0.25],
                    'contents' => $contents,
                ]),
            ]);

            if (is_wp_error($response)) {
                continue;
            }

            $status = (int) wp_remote_retrieve_response_code($response);
            if ($status === 429 || $status === 503) {
                set_transient('awi_gemini_backoff_until', time() + 45, 45);
                continue;
            }

            if ($status >= 200 && $status < 300) {
                return $response;
            }
        }

        return new WP_Error('awi_provider_unavailable', 'Gemini unavailable after fallback attempts.');
    }
}

if (!function_exists('awi_handle_chat_request')) {
    function awi_handle_chat_request() {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            wp_send_json(['error' => 'Método no permitido.'], 405);
        }

        $payload = json_decode(file_get_contents('php://input'), true);
        $message = isset($payload['message']) ? sanitize_text_field(wp_unslash($payload['message'])) : '';
        $history = isset($payload['history']) && is_array($payload['history']) ? $payload['history'] : [];
        $sessionId = isset($payload['sessionId']) ? sanitize_text_field(wp_unslash($payload['sessionId'])) : '';
        $page = isset($payload['page']) ? esc_url_raw(wp_unslash($payload['page'])) : '';
        $quoteLead = isset($payload['quoteLead']) && is_array($payload['quoteLead']) ? $payload['quoteLead'] : null;

        if (is_array($quoteLead)) {
            $lead = [
                'nombre' => sanitize_text_field((string) ($quoteLead['nombre'] ?? '')),
                'curso' => sanitize_text_field((string) ($quoteLead['curso'] ?? '')),
                'modalidad' => sanitize_text_field((string) ($quoteLead['modalidad'] ?? '')),
                'periodo' => sanitize_text_field((string) ($quoteLead['periodo'] ?? '')),
                'email' => sanitize_email((string) ($quoteLead['email'] ?? '')),
                'tipo' => sanitize_text_field((string) ($quoteLead['tipo'] ?? 'curso')),
            ];
            awi_send_lead_email($lead);
            awi_increment_metric('leads', 1);
            awi_log_event('lead_created', [
                'session_id' => $sessionId,
                'source' => 'quote-wizard',
                'page' => $page,
                'lead' => $lead,
            ]);
            wp_send_json([
                'reply' => '¡Perfecto! ✅ Ya registré tu solicitud de cotización. Darwin o su equipo te responderán al correo indicado. [BTN:Ver cursos] [BTN:Ver servicios] [BTN:Redes y contacto]',
                'source' => 'quote-wizard',
            ]);
        }

        if ($message === '') {
            wp_send_json(['error' => 'El mensaje es obligatorio.'], 400);
        }

        awi_increment_metric('messages_user', 1);
        awi_log_event('user_message', [
            'session_id' => $sessionId,
            'message' => $message,
            'page' => $page,
        ]);

        // Atajo local para mayor agilidad y menor consumo de cuotas.
        $fast = awi_fast_reply($message);
        if ($fast !== null && empty($history)) {
            awi_increment_metric('messages_bot', 1);
            awi_log_event('bot_reply', [
                'session_id' => $sessionId,
                'message' => $fast,
                'source' => 'fast-path',
                'page' => $page,
            ]);
            wp_send_json(['reply' => $fast, 'source' => 'fast-path']);
        }

        $cacheKey = 'awi_chat_' . md5(mb_strtolower(trim($message)) . '|' . md5(wp_json_encode(array_slice($history, -8))));
        $cached = get_transient($cacheKey);
        if ($cached !== false) {
            awi_increment_metric('messages_bot', 1);
            awi_log_event('bot_reply', [
                'session_id' => $sessionId,
                'message' => (string) $cached,
                'source' => 'cache',
                'page' => $page,
            ]);
            wp_send_json(['reply' => $cached, 'source' => 'cache']);
        }

        if (AWI_GEMINI_API_KEY === 'REEMPLAZAR_CON_GEMINI_API_KEY') {
            $localReply = awi_fast_reply($message);
            if ($localReply === null) {
                $localReply = awi_precise_local_answer($message);
            }
            awi_increment_metric('messages_bot', 1);
            awi_log_event('bot_reply', [
                'session_id' => $sessionId,
                'message' => $localReply,
                'source' => 'safe-mode',
                'page' => $page,
            ]);
            wp_send_json([
                'reply' => $localReply,
                'source' => 'safe-mode',
            ]);
        }

        $contents = [];
        foreach (array_slice($history, -14) as $item) {
            if (!is_array($item) || empty($item['text'])) {
                continue;
            }
            $contents[] = [
                'role' => (isset($item['sender']) && $item['sender'] === 'user') ? 'user' : 'model',
                'parts' => [['text' => wp_strip_all_tags((string) $item['text'])]],
            ];
        }
        $contents[] = ['role' => 'user', 'parts' => [['text' => $message]]];

        $response = awi_call_gemini_resilient($contents);
        if (is_wp_error($response)) {
            // Fallback amable cuando hay límite de Gemini.
            awi_increment_metric('provider_errors', 1);
            $fallback = awi_fast_reply($message);
            if ($fallback === null) {
                $fallback = awi_precise_local_answer($message);
            }
            awi_increment_metric('messages_bot', 1);
            awi_log_event('bot_reply', [
                'session_id' => $sessionId,
                'message' => $fallback,
                'source' => 'provider-fallback',
                'page' => $page,
            ]);
            wp_send_json(['reply' => $fallback, 'source' => 'provider-fallback']);
        }

        $body = json_decode(wp_remote_retrieve_body($response), true);
        $reply = $body['candidates'][0]['content']['parts'][0]['text'] ?? '';
        if ($reply === '') {
            awi_increment_metric('messages_bot', 1);
            wp_send_json(['reply' => 'No pude completar esta respuesta. ¿Te ayudo con cursos, cotización o contacto? [BTN:Ver cursos] [BTN:Cotizar ahora]']);
        }

        $parsed = awi_extract_lead_payload(awi_sanitize_reply($reply));
        if (!empty($parsed['lead'])) {
            awi_send_lead_email($parsed['lead']);
            awi_increment_metric('leads', 1);
            awi_log_event('lead_created', [
                'session_id' => $sessionId,
                'source' => 'gemini',
                'page' => $page,
                'lead' => $parsed['lead'],
            ]);
        }

        if (!empty($parsed['reply'])) {
            set_transient($cacheKey, $parsed['reply'], 20 * MINUTE_IN_SECONDS);
        }

        awi_increment_metric('messages_bot', 1);
        awi_log_event('bot_reply', [
            'session_id' => $sessionId,
            'message' => (string) $parsed['reply'],
            'source' => 'gemini',
            'page' => $page,
        ]);
        wp_send_json(['reply' => $parsed['reply']]);
    }
}

if (!function_exists('awi_handle_chat_event')) {
    function awi_handle_chat_event() {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            wp_send_json(['error' => 'Método no permitido.'], 405);
        }
        $payload = json_decode(file_get_contents('php://input'), true);
        $event = isset($payload['event']) ? sanitize_text_field(wp_unslash($payload['event'])) : '';
        $sessionId = isset($payload['sessionId']) ? sanitize_text_field(wp_unslash($payload['sessionId'])) : '';
        $page = isset($payload['page']) ? esc_url_raw(wp_unslash($payload['page'])) : '';

        if ($event === 'chat_open') {
            awi_increment_metric('chat_open', 1);
        } elseif ($event === 'session_start') {
            awi_increment_metric('sessions', 1);
        }

        awi_log_event($event ?: 'unknown_event', [
            'session_id' => $sessionId,
            'page' => $page,
            'source' => 'frontend-event',
        ]);

        wp_send_json(['ok' => true]);
    }
}

if (!function_exists('awi_get_metrics_today')) {
    function awi_get_metrics_today() {
        if (!is_user_logged_in() || !current_user_can('manage_options')) {
            wp_send_json(['error' => 'No autorizado'], 403);
        }
        $todayKey = 'awi_metrics_' . gmdate('Y-m-d');
        $current = get_option($todayKey, []);
        if (!is_array($current)) {
            $current = [];
        }
        wp_send_json([
            'date_utc' => gmdate('Y-m-d'),
            'metrics' => $current,
        ]);
    }
}

add_action('wp_ajax_awi_chatbot', 'awi_handle_chat_request');
add_action('wp_ajax_nopriv_awi_chatbot', 'awi_handle_chat_request');
add_action('wp_ajax_awi_chatbot_event', 'awi_handle_chat_event');
add_action('wp_ajax_nopriv_awi_chatbot_event', 'awi_handle_chat_event');
add_action('wp_ajax_awi_chatbot_metrics', 'awi_get_metrics_today');

if (!function_exists('awi_render_widget')) {
    function awi_render_widget() {
        if (is_admin()) {
            return;
        }
        ?>
        <style>
            .awi-launcher,.awi-panel,.awi-panel *{box-sizing:border-box}
            .awi-launcher{position:fixed;right:20px;bottom:20px;z-index:999999;width:76px;height:76px;padding:0;border:3px solid #18C5D8;border-radius:999px;background:linear-gradient(145deg,#0A1B3F,#102B52);box-shadow:0 20px 48px rgba(10,27,63,.36);cursor:pointer;overflow:hidden}
            .awi-launcher::after{content:"";position:absolute;inset:-10px;background:radial-gradient(circle,rgba(96,216,231,.35) 0%,rgba(96,216,231,0) 68%);z-index:0}
            .awi-launcher img{position:relative;z-index:1;width:100%;height:100%;object-fit:cover}
            .awi-panel{position:fixed;right:20px;bottom:108px;z-index:999999;width:min(410px,calc(100vw - 24px));height:min(680px,calc(100vh - 128px));display:none;grid-template-rows:auto 1fr auto;overflow:hidden;border-radius:28px;background:#ffffff;box-shadow:0 28px 70px rgba(10,27,63,.24);border:1px solid rgba(24,197,216,.22);font-family:"Segoe UI",Arial,sans-serif}
            .awi-panel.is-open{display:grid}
            .awi-header{padding:18px 18px 14px;background:radial-gradient(circle at top right,rgba(96,216,231,.22),transparent 34%),linear-gradient(135deg,#0A1B3F 0%,#102B52 58%,#18C5D8 100%);color:#fff}
            .awi-header-top{display:flex;align-items:center;gap:14px}
            .awi-avatar{width:56px;height:56px;border-radius:999px;object-fit:cover;border:2px solid rgba(255,255,255,.75)}
            .awi-title{margin:0;font-size:24px;line-height:1;font-weight:800}
            .awi-subtitle{margin:6px 0 0;font-size:13px;line-height:1.4;opacity:.95}
            .awi-status{display:inline-flex;align-items:center;gap:8px;margin-top:10px;padding:6px 10px;border-radius:999px;background:rgba(255,255,255,.12);font-size:11px;font-weight:700;text-transform:uppercase}
            .awi-messages{padding:14px 14px 8px;overflow-y:auto;background:linear-gradient(180deg,#f8fdff 0%,#ffffff 52%,#f2fbfd 100%)}
            .awi-message{max-width:88%;padding:12px 14px;border-radius:18px;font-size:14px;line-height:1.65;white-space:pre-wrap;word-break:break-word;margin-bottom:10px}
            .awi-message.user{margin-left:auto;background:linear-gradient(135deg,#0A1B3F,#102B52);color:#fff;border-bottom-right-radius:8px}
            .awi-message.bot{margin-right:auto;background:#fff;color:#16314f;border:1px solid rgba(24,197,216,.24);border-bottom-left-radius:8px}
            .awi-form-wrap{padding:12px 12px 10px;background:#fff;border-top:1px solid rgba(24,197,216,.16)}
            .awi-form{display:grid;grid-template-columns:1fr auto;gap:8px}
            .awi-input{width:100%;min-width:0;border-radius:14px;border:1px solid rgba(16,43,82,.14);padding:11px 12px;font-size:14px;background:#f9fdff}
            .awi-send{border:0;border-radius:14px;padding:0 16px;background:linear-gradient(135deg,#18C5D8,#60D8E7);color:#0A1B3F;font-weight:800;cursor:pointer}
            .awi-footnote{margin-top:8px;font-size:10px;line-height:1.3;color:#6b7f96;text-align:center}
            .awi-quick-replies{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 10px}
            .awi-quick-btn{background:#f0f4fa;color:#0A1B3F;border:1px solid #c8d6e5;border-radius:16px;padding:6px 12px;font-size:12px;cursor:pointer}
            .awi-link-btn{display:inline-block;background:linear-gradient(135deg,#0A1B3F,#1a3a6b);color:#fff!important;text-decoration:none;border-radius:8px;padding:6px 12px;font-size:12px;margin:4px 4px 0 0}
        </style>
        <button class="awi-launcher" type="button" aria-label="Abrir chat con AWI"><img src="<?php echo esc_url(AWI_AVATAR_URL); ?>" alt="Avatar de AWI" /></button>
        <section class="awi-panel" aria-label="Chat AWI">
            <header class="awi-header">
                <div class="awi-header-top">
                    <img class="awi-avatar" src="<?php echo esc_url(AWI_AVATAR_URL); ?>" alt="Avatar de AWI" />
                    <div>
                        <h3 class="awi-title">AWI</h3>
                        <p class="awi-subtitle">Asistente virtual de Darwin Quevedo</p>
                    </div>
                </div>
                <div class="awi-status">Disponible</div>
            </header>
            <div class="awi-messages" aria-live="polite"></div>
            <div class="awi-form-wrap">
                <form class="awi-form">
                    <input class="awi-input" type="text" placeholder="Escribe tu pregunta..." maxlength="1000" />
                    <button class="awi-send" type="submit">Enviar</button>
                </form>
                <div class="awi-footnote">Sistema automatizado. No monitorizado en tiempo real.</div>
            </div>
        </section>
        <script>
            (function () {
                var ajaxUrl = <?php echo wp_json_encode(admin_url('admin-ajax.php?action=awi_chatbot')); ?>;
                var eventUrl = <?php echo wp_json_encode(admin_url('admin-ajax.php?action=awi_chatbot_event')); ?>;
                var storageKey = 'awi-chat-history-v3';
                var sessionKey = 'awi-chat-session-v1';
                var historyTtlMs = 30 * 60 * 1000; // 30 minutos sin interacción => reinicio automático.
                var launcher = document.querySelector('.awi-launcher');
                var panel = document.querySelector('.awi-panel');
                var messagesNode = document.querySelector('.awi-messages');
                var form = document.querySelector('.awi-form');
                var input = document.querySelector('.awi-input');
                var pageUrl = window.location.href;
                var isNewSession = false;
                var courses = <?php echo wp_json_encode(awi_get_knowledge_base()['courses']); ?> || [];
                var services = <?php echo wp_json_encode(awi_get_knowledge_base()['services']); ?> || [];
                var udemyCourses = <?php echo wp_json_encode(awi_get_knowledge_base()['udemy']); ?> || [];
                var courseDescriptions = <?php echo wp_json_encode(awi_get_knowledge_base()['course_descriptions']); ?> || {};
                var serviceDescriptions = <?php echo wp_json_encode(awi_get_knowledge_base()['service_descriptions']); ?> || {};
                var selectionState = { type: '', value: '' };

                function getSessionId() {
                    var id = localStorage.getItem(sessionKey);
                    if (!id) {
                        id = 'awi_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10);
                        localStorage.setItem(sessionKey, id);
                        isNewSession = true;
                    }
                    return id;
                }

                function sendEvent(eventName) {
                    fetch(eventUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ event: eventName, sessionId: getSessionId(), page: pageUrl })
                    }).catch(function () {});
                }

                getSessionId();
                if (isNewSession) {
                    sendEvent('session_start');
                }

                function getHistory() {
                    try {
                        var raw = JSON.parse(localStorage.getItem(storageKey) || '{"items":[],"updatedAt":0}');
                        if (Array.isArray(raw)) {
                            return raw; // compatibilidad con formato anterior.
                        }
                        var updatedAt = Number(raw.updatedAt || 0);
                        if (!updatedAt || (Date.now() - updatedAt) > historyTtlMs) {
                            return [];
                        }
                        return Array.isArray(raw.items) ? raw.items : [];
                    } catch (e) { return []; }
                }
                function setHistory(history) {
                    localStorage.setItem(storageKey, JSON.stringify({
                        items: history.slice(-24),
                        updatedAt: Date.now()
                    }));
                }

                function appendHistory(sender, text) {
                    var h = getHistory();
                    h.push({ sender: sender, text: String(text || '') });
                    setHistory(h);
                }

                function clearConversation() {
                    localStorage.removeItem(storageKey);
                    quoteState.active = false;
                    quoteState.step = 0;
                    quoteState.data = { tipo: '', nombre: '', curso: '', modalidad: '', periodo: '', email: '' };
                    selectionState = { type: '', value: '' };
                }

                var quoteState = {
                    active: false,
                    step: 0,
                    data: { tipo: '', nombre: '', curso: '', modalidad: '', periodo: '', email: '' }
                };

                function startQuote(tipo, selectedItem) {
                    quoteState.active = true;
                    quoteState.data = { tipo: tipo || 'curso', nombre: '', curso: selectedItem || '', modalidad: '', periodo: '', email: '' };
                    if (selectedItem) {
                        quoteState.step = 1;
                        renderMessage('bot', 'Excelente ✅ Ya tomé: ' + selectedItem + '. ¿Cuál es tu Nombre o Empresa?');
                    } else {
                        quoteState.step = 0;
                        if ((tipo || '') === 'servicio') {
                            renderMessage('bot', 'Perfecto 👍 Selecciona el servicio que deseas cotizar:\n' + services.map(function (s) { return '[BTN:' + s + ']'; }).join(' '));
                        } else {
                            renderMessage('bot', 'Perfecto 👍 Selecciona el curso que deseas cotizar:\n' + courses.map(function (c) { return '[BTN:' + c + ']'; }).join(' ') + ' [BTN:Ver cursos Udemy]');
                        }
                    }
                }

                async function submitQuoteLead() {
                    var payload = {
                        quoteLead: quoteState.data,
                        sessionId: getSessionId(),
                        page: pageUrl
                    };
                    var r = await fetch(ajaxUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });
                    var data = await r.json();
                    var reply = data.reply || 'Tu solicitud quedó registrada. [BTN:Ver cursos] [BTN:Redes y contacto]';
                    renderMessage('bot', reply);
                    appendHistory('bot', reply);
                    quoteState.active = false;
                }

                async function handleQuoteStep(value) {
                    if (quoteState.step === 0) {
                        quoteState.data.curso = value;
                        quoteState.step = 1;
                        renderMessage('bot', 'Perfecto 👍 ¿Cuál es tu Nombre o Empresa?');
                        return true;
                    }
                    if (quoteState.step === 1) {
                        quoteState.data.nombre = value;
                        quoteState.step = 2;
                        renderMessage('bot', 'Gracias. ¿Cuál es tu email de contacto 📩?');
                        return true;
                    }
                    if (quoteState.step === 2) {
                        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
                            renderMessage('bot', 'Ese correo parece inválido. Por favor escribe un email válido 📩');
                            return true;
                        }
                        quoteState.data.email = value;
                        quoteState.step = 3;
                        renderMessage('bot', '¿Qué modalidad prefieres? (presencial, virtual o conferencia)');
                        return true;
                    }
                    if (quoteState.step === 3) {
                        quoteState.data.modalidad = value;
                        quoteState.step = 4;
                        renderMessage('bot', '¿Para qué período o mes aproximado lo necesitas?');
                        return true;
                    }
                    if (quoteState.step === 4) {
                        quoteState.data.periodo = value;
                        quoteState.step = 5;
                        await submitQuoteLead();
                        return true;
                    }
                    return false;
                }

                function isInList(list, value) {
                    return list.some(function (x) { return String(x).toLowerCase() === String(value).toLowerCase(); });
                }

                function showCoursesCatalog() {
                    var msg = 'Cursos In-Company (21) 📚\n\n' + courses.map(function (c, i) { return (i + 1) + '. ' + c + ' — ' + (courseDescriptions[c] || 'Curso especializado para el sector asegurador.'); }).join('\n') + '\n\n' + courses.map(function (c) { return '[BTN:' + c + ']'; }).join(' ') + ' [BTN:Ver cursos Udemy] [BTN:Cotizar un curso] [BTN:Nuevo inicio]';
                    renderMessage('bot', msg);
                }

                function showServicesCatalog() {
                    var msg = 'Servicios disponibles ✅\n\n' + services.map(function (s, i) { return (i + 1) + '. ' + s + ' — ' + (serviceDescriptions[s] || 'Servicio especializado para aseguradoras y empresas.'); }).join('\n') + '\n\n' + services.map(function (s) { return '[BTN:' + s + ']'; }).join(' ') + ' [BTN:Cotizar un servicio] [BTN:Nuevo inicio]';
                    renderMessage('bot', msg);
                }

                function showUdemyCatalog() {
                    var msg = 'Cursos en Udemy 🎓\n\n' + udemyCourses.map(function (c, i) { return (i + 1) + '. ' + c; }).join('\n') + '\n\n[LINK:Ver cursos en Udemy|https://www.udemy.com/user/darwin-antonio-quevedo-quintero/] [BTN:Cotizar un curso In-Company] [BTN:Nuevo inicio]';
                    renderMessage('bot', msg);
                }

                function addQuickReplies(node, quickBtns) {
                    if (!quickBtns.length) return;
                    var wrap = document.createElement('div');
                    wrap.className = 'awi-quick-replies';
                    quickBtns.slice(0, 40).forEach(function (label) {
                        var btn = document.createElement('button');
                        btn.type = 'button';
                        btn.className = 'awi-quick-btn';
                        btn.textContent = label;
                        btn.onclick = function () { sendMessage(label); };
                        wrap.appendChild(btn);
                    });
                    node.appendChild(wrap);
                }

                function escapeHtml(str) {
                    return String(str)
                        .replace(/&/g, '&amp;')
                        .replace(/</g, '&lt;')
                        .replace(/>/g, '&gt;')
                        .replace(/\"/g, '&quot;')
                        .replace(/'/g, '&#39;');
                }

                function safeUrl(url) {
                    var u = String(url || '').trim();
                    if (u.indexOf('mailto:') === 0) return u;
                    if (u.indexOf('https://') === 0 || u.indexOf('http://') === 0) return u;
                    return '#';
                }

                function renderMessage(sender, text) {
                    var raw = String(text || '');
                    raw = raw.replace(/\\n/g, '\n');
                    var quickBtns = [];
                    var links = [];
                    raw = raw.replace(/\[BTN:([^\]]+)\]/g, function (_, label) {
                        quickBtns.push(label.trim());
                        return '';
                    });
                    raw = raw.replace(/\[LINK:([^|]+)\|([^\]]+)\]/g, function (_, label, url) {
                        var token = '%%LINK' + links.length + '%%';
                        links.push({ label: label.trim(), url: safeUrl(url) });
                        return token;
                    });
                    raw = escapeHtml(raw);
                    links.forEach(function (l, idx) {
                        raw = raw.replace('%%LINK' + idx + '%%', '<a href="' + l.url + '" target="_blank" rel="noopener noreferrer" class="awi-link-btn">' + escapeHtml(l.label) + '</a>');
                    });

                    var row = document.createElement('div');
                    var bubble = document.createElement('div');
                    bubble.className = 'awi-message ' + sender;
                    bubble.innerHTML = raw.trim();
                    row.appendChild(bubble);
                    messagesNode.appendChild(row);
                    if (sender === 'bot') addQuickReplies(row, quickBtns);
                    messagesNode.scrollTop = messagesNode.scrollHeight;
                }

                function renderHistory() {
                    messagesNode.innerHTML = '';
                    var history = getHistory();
                    if (!history.length) {
                        renderMessage('bot', '¡Hola! 👋 ¿En qué te ayudo hoy? [BTN:Ver cursos] [BTN:Ver servicios] [BTN:Ver cursos Udemy] [BTN:Cotizar un curso] [BTN:Cotizar un servicio] [BTN:Redes y contacto]');
                        return;
                    }
                    history.forEach(function (h) { renderMessage(h.sender, h.text); });
                }

                async function sendMessage(text) {
                    var value = (text || '').trim();
                    if (!value) return;

                    var normalized = value.toLowerCase();
                    var history = getHistory();
                    var nextHistory = history.concat([{ sender: 'user', text: value }]);
                    renderMessage('user', value);
                    input.value = '';

                    if (normalized === 'ver cursos') {
                        showCoursesCatalog();
                        appendHistory('user', value);
                        return;
                    }
                    if (normalized === 'nuevo inicio' || normalized === 'reiniciar chat' || normalized === 'limpiar chat') {
                        clearConversation();
                        renderHistory();
                        return;
                    }
                    if (normalized === 'ver servicios') {
                        showServicesCatalog();
                        appendHistory('user', value);
                        return;
                    }
                    if (normalized === 'ver cursos udemy' || normalized === 'udemy' || normalized === 'cursos en udemy') {
                        showUdemyCatalog();
                        appendHistory('user', value);
                        return;
                    }
                    if (normalized === 'cotizar ahora') {
                        if (selectionState.type && selectionState.value) {
                            startQuote(selectionState.type, selectionState.value);
                        } else {
                            renderMessage('bot', '¿Qué deseas cotizar? [BTN:Cotizar un curso] [BTN:Cotizar un servicio]');
                        }
                        appendHistory('user', value);
                        return;
                    }
                    if (quoteState.active) {
                        var handled = await handleQuoteStep(value);
                        if (handled) {
                            appendHistory('user', value);
                            return;
                        }
                    }
                    if (isInList(courses, value)) {
                        selectionState = { type: 'curso', value: value };
                        renderMessage('bot', 'Excelente elección ✅ \"' + value + '\".\nResumen: ' + (courseDescriptions[value] || 'Curso especializado para el sector asegurador.') + '\n¿Deseas cotizar este curso ahora? [BTN:Cotizar este curso] [BTN:Ver otro curso] [BTN:Ver servicios]');
                        appendHistory('user', value);
                        return;
                    }
                    if (isInList(services, value)) {
                        selectionState = { type: 'servicio', value: value };
                        renderMessage('bot', 'Perfecto ✅ Servicio seleccionado: \"' + value + '\".\nResumen: ' + (serviceDescriptions[value] || 'Servicio especializado para aseguradoras y empresas.') + '\n¿Deseas cotizar este servicio? [BTN:Cotizar este servicio] [BTN:Ver otros servicios] [BTN:Ver cursos]');
                        appendHistory('user', value);
                        return;
                    }
                    if (normalized === 'cotizar este curso' && selectionState.type === 'curso' && selectionState.value) {
                        startQuote('curso', selectionState.value);
                        appendHistory('user', value);
                        return;
                    }
                    if (normalized === 'cotizar este servicio' && selectionState.type === 'servicio' && selectionState.value) {
                        startQuote('servicio', selectionState.value);
                        appendHistory('user', value);
                        return;
                    }
                    if (normalized === 'ver otro curso') {
                        showCoursesCatalog();
                        appendHistory('user', value);
                        return;
                    }
                    if (normalized === 'ver otros servicios') {
                        showServicesCatalog();
                        appendHistory('user', value);
                        return;
                    }

                    if (normalized === 'cotizar un curso' || normalized === 'cotizar curso') {
                        selectionState = { type: '', value: '' };
                        startQuote('curso');
                        appendHistory('user', value);
                        return;
                    }
                    if (normalized === 'cotizar un servicio' || normalized === 'cotizar servicio') {
                        selectionState = { type: '', value: '' };
                        startQuote('servicio');
                        appendHistory('user', value);
                        return;
                    }

                    var typing = document.createElement('div');
                    typing.className = 'awi-message bot';
                    typing.textContent = 'Escribiendo...';
                    messagesNode.appendChild(typing);

                    try {
                        var r = await fetch(ajaxUrl, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ message: value, history: nextHistory.slice(-24), sessionId: getSessionId(), page: pageUrl })
                        });
                        var data = await r.json();
                        typing.remove();
                        var reply = data.reply || 'No pude procesar tu solicitud. [BTN:Reintentar]';
                        renderMessage('bot', reply);
                        setHistory(nextHistory.concat([{ sender: 'bot', text: reply }]));
                    } catch (e) {
                        typing.remove();
                        var fallback = 'Hubo un problema de conexión ⚠️. [BTN:Reintentar] [BTN:Redes y contacto]';
                        renderMessage('bot', fallback);
                        setHistory(nextHistory.concat([{ sender: 'bot', text: fallback }]));
                    }
                }

                launcher.addEventListener('click', function () {
                    panel.classList.toggle('is-open');
                    if (panel.classList.contains('is-open')) {
                        sendEvent('chat_open');
                        renderHistory();
                        input.focus();
                    }
                });

                form.addEventListener('submit', function (event) {
                    event.preventDefault();
                    sendMessage(input.value);
                });
            })();
        </script>
        <?php
    }
}

add_action('wp_footer', 'awi_render_widget', 100);
