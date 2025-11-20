// ============================================
// SOPORTE.JS - Sistema de soporte con estrellas interactivas
// ============================================

// Variables globales
let calificacionSeleccionada = 0;
let calificacionTemporal = 0;

// Función global para calificar con estrellas interactivas
function abrirCalificacionSoporte() {
    console.log('⭐ Abriendo calificador con estrellas...');
    
    // Crear el modal de estrellas
    crearModalEstrellas();
}

// Crear modal de estrellas interactivo - VERSIÓN CORREGIDA
function crearModalEstrellas() {
    // Crear overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        font-family: Arial, sans-serif;
    `;

    // Crear contenido del modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        text-align: center;
        max-width: 400px;
        width: 90%;
    `;

    // Título
    const titulo = document.createElement('h3');
    titulo.textContent = '⭐ Califica tu Experiencia';
    titulo.style.cssText = `
        color: #667eea;
        margin: 0 0 10px 0;
        font-size: 24px;
    `;

    const subtitulo = document.createElement('p');
    subtitulo.textContent = '¿Cómo fue la atención que recibiste?';
    subtitulo.style.cssText = `
        color: #666;
        margin: 0 0 25px 0;
    `;

    // Contenedor de estrellas
    const estrellasContainer = document.createElement('div');
    estrellasContainer.style.cssText = `
        display: flex;
        justify-content: center;
        gap: 10px;
        margin: 25px 0;
        font-size: 40px;
        cursor: pointer;
    `;

    // Crear 5 estrellas
    const estrellas = [];
    for (let i = 1; i <= 5; i++) {
        const estrella = document.createElement('span');
        estrella.textContent = '☆';
        estrella.style.cssText = `
            color: #ddd;
            transition: all 0.2s ease;
            user-select: none;
            cursor: pointer;
        `;
        estrella.dataset.valor = i;

        estrellas.push(estrella);
        estrellasContainer.appendChild(estrella);
    }

    // Texto de calificación
    const textoCalificacion = document.createElement('div');
    textoCalificacion.id = 'textoCalificacion';
    textoCalificacion.textContent = 'Desliza el mouse sobre las estrellas';
    textoCalificacion.style.cssText = `
        color: #666;
        margin: 15px 0;
        font-size: 14px;
        min-height: 20px;
    `;

    // Área de comentarios
    const textarea = document.createElement('textarea');
    textarea.placeholder = '¿Algún comentario o sugerencia? (opcional)';
    textarea.style.cssText = `
        width: 100%;
        padding: 12px;
        border: 1px solid #ddd;
        border-radius: 8px;
        margin: 15px 0;
        font-family: inherit;
        resize: vertical;
        min-height: 80px;
        font-size: 14px;
        box-sizing: border-box;
    `;

    // Botones
    const botonesContainer = document.createElement('div');
    botonesContainer.style.cssText = `
        display: flex;
        gap: 12px;
        justify-content: center;
        margin-top: 20px;
    `;

    const btnCancelar = document.createElement('button');
    btnCancelar.textContent = 'Cancelar';
    btnCancelar.style.cssText = `
        padding: 10px 20px;
        border: 1px solid #6c757d;
        background: white;
        color: #6c757d;
        border-radius: 6px;
        cursor: pointer;
        font-weight: 600;
    `;

    const btnEnviar = document.createElement('button');
    btnEnviar.textContent = 'Enviar Calificación';
    btnEnviar.style.cssText = `
        padding: 10px 20px;
        border: none;
        background: #667eea;
        color: white;
        border-radius: 6px;
        cursor: pointer;
        font-weight: 600;
    `;

    // FUNCIONES PARA MANEJAR ESTRELLAS
    function resaltarEstrellas(hasta) {
        const texto = document.getElementById('textoCalificacion');
        
        const textos = [
            'Desliza el mouse sobre las estrellas',
            'Muy mala',
            'Mala', 
            'Regular',
            'Buena',
            'Excelente'
        ];

        estrellas.forEach((estrella, index) => {
            if (index < hasta) {
                estrella.textContent = '⭐';
                estrella.style.color = '#ffc107';
                estrella.style.transform = 'scale(1.1)';
            } else {
                estrella.textContent = '☆';
                estrella.style.color = '#ddd';
                estrella.style.transform = 'scale(1)';
            }
        });

        if (texto) {
            texto.textContent = textos[hasta] || textos[0];
            texto.style.color = hasta > 0 ? '#333' : '#666';
            texto.style.fontWeight = hasta > 0 ? '600' : 'normal';
        }
    }

    function seleccionarEstrella(valor) {
        calificacionSeleccionada = valor;
        resaltarEstrellas(valor);
        console.log(`⭐ Estrella ${valor} seleccionada`);
    }

    // ASIGNAR EVENTOS A LAS ESTRELLAS (DESPUÉS DE CREARLAS)
    estrellas.forEach((estrella, index) => {
        const valor = index + 1;
        
        // Mouseover - resaltar temporalmente
        estrella.addEventListener('mouseover', function(e) {
            e.stopPropagation();
            resaltarEstrellas(valor);
        });

        // Mouseout - volver a la selección actual
        estrella.addEventListener('mouseout', function(e) {
            e.stopPropagation();
            resaltarEstrellas(calificacionSeleccionada);
        });

        // Click - seleccionar definitivamente
        estrella.addEventListener('click', function(e) {
            e.stopPropagation();
            seleccionarEstrella(valor);
        });
    });

    // También manejar hover en el contenedor completo
    estrellasContainer.addEventListener('mouseleave', function() {
        resaltarEstrellas(calificacionSeleccionada);
    });

    // Eventos de botones
    btnCancelar.addEventListener('click', function() {
        document.body.removeChild(overlay);
        console.log('❌ Calificación cancelada');
    });

    btnEnviar.addEventListener('click', function() {
        if (calificacionSeleccionada === 0) {
            alert('Por favor selecciona una calificación con las estrellas');
            return;
        }

        guardarCalificacion(calificacionSeleccionada, textarea.value);
        document.body.removeChild(overlay);
        
        // Mostrar agradecimiento
        setTimeout(() => {
            alert(`¡Gracias por tu calificación! ${'⭐'.repeat(calificacionSeleccionada)}\nTu opinión nos ayuda a mejorar.`);
        }, 100);
    });

    // Cerrar al hacer clic fuera del modal
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            document.body.removeChild(overlay);
        }
    });

    // Ensamblar el modal
    botonesContainer.appendChild(btnCancelar);
    botonesContainer.appendChild(btnEnviar);

    modal.appendChild(titulo);
    modal.appendChild(subtitulo);
    modal.appendChild(estrellasContainer);
    modal.appendChild(textoCalificacion);
    modal.appendChild(textarea);
    modal.appendChild(botonesContainer);

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Resetear calificación
    calificacionSeleccionada = 0;
    console.log('✅ Modal de estrellas creado correctamente');
}
// Función para resaltar estrellas
function resaltarEstrellas(hasta) {
    const estrellas = document.querySelectorAll('[data-valor]');
    const texto = document.getElementById('textoCalificacion');
    
    const textos = [
        'Desliza el mouse sobre las estrellas',
        'Muy mala',
        'Mala', 
        'Regular',
        'Buena',
        'Excelente'
    ];

    estrellas.forEach((estrella, index) => {
        if (index < hasta) {
            estrella.textContent = '⭐';
            estrella.style.color = '#ffc107';
            estrella.style.transform = 'scale(1.1)';
        } else {
            estrella.textContent = '☆';
            estrella.style.color = '#ddd';
            estrella.style.transform = 'scale(1)';
        }
    });

    if (texto) {
        texto.textContent = textos[hasta] || textos[0];
        texto.style.color = hasta > 0 ? '#333' : '#666';
        texto.style.fontWeight = hasta > 0 ? '600' : 'normal';
    }
}

// Guardar calificación en localStorage
function guardarCalificacion(estrellas, comentario) {
    const calificaciones = JSON.parse(localStorage.getItem('calificacionesSoporte')) || [];
    
    const nuevaCalificacion = {
        id: Date.now(),
        puntos: estrellas,
        comentario: comentario,
        fecha: new Date().toISOString(),
        canal: 'soporte'
    };

    calificaciones.push(nuevaCalificacion);
    localStorage.setItem('calificacionesSoporte', JSON.stringify(calificaciones));
    
    // Actualizar estadísticas
    actualizarEstadisticas();
    
    console.log(`✅ Calificación guardada: ${estrellas} estrellas`);
}

// Actualizar estadísticas
function actualizarEstadisticas() {
    const calificaciones = JSON.parse(localStorage.getItem('calificacionesSoporte')) || [];
    const total = calificaciones.length;
    const promedio = total > 0 
        ? (calificaciones.reduce((sum, cal) => sum + cal.puntos, 0) / total).toFixed(1)
        : '0.0';

    // Actualizar números en la UI
    const totalElement = document.getElementById('totalCalificaciones');
    const promedioElement = document.getElementById('promedioCalificaciones');
    
    if (totalElement) totalElement.textContent = total;
    if (promedioElement) promedioElement.textContent = promedio;
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Inicializando sistema de soporte...');
    
    // Solo inicializar si estamos en la sección de soporte
    const soporteSection = document.getElementById('soporte');
    if (!soporteSection) return;

    // Botones de canales de soporte
    const whatsappBtn = document.getElementById('whatsappBtn');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function() {
            const telefono = '+5492231234567';
            const mensaje = encodeURIComponent('¡Hola! Necesito soporte urgente con mi sistema de riego.');
            const url = `https://wa.me/${telefono}?text=${mensaje}`;
            window.open(url, '_blank');
        });
    }

    const chatBtn = document.getElementById('chatBtn');
    if (chatBtn) {
        chatBtn.addEventListener('click', function() {
            alert('El chat en vivo estará disponible pronto. Mientras tanto, usa WhatsApp para atención inmediata.');
        });
    }

    const emailBtn = document.getElementById('emailBtn');
    if (emailBtn) {
        emailBtn.addEventListener('click', function() {
            const email = 'soporte@sistemariego.com';
            const asunto = encodeURIComponent('Soporte Técnico - Sistema de Riego');
            const cuerpo = encodeURIComponent('\n\n---\nNombre: \nPedido #: \nDescripción del problema:');
            const url = `mailto:${email}?subject=${asunto}&body=${cuerpo}`;
            window.location.href = url;
        });
    }

    const telefonoBtn = document.getElementById('telefonoBtn');
    if (telefonoBtn) {
        telefonoBtn.addEventListener('click', function() {
            const telefono = '+5492231234567';
            if (confirm(`¿Quieres llamar al soporte técnico?\n${telefono}`)) {
                window.location.href = `tel:${telefono}`;
            }
        });
    }

    // Inicializar FAQ
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const pregunta = item.querySelector('.faq-pregunta');
        if (pregunta) {
            pregunta.addEventListener('click', () => {
                // Cerrar otros items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        const otraRespuesta = otherItem.querySelector('.faq-respuesta');
                        if (otraRespuesta) otraRespuesta.classList.remove('active');
                    }
                });

                // Toggle item actual
                item.classList.toggle('active');
                const respuesta = item.querySelector('.faq-respuesta');
                if (respuesta) respuesta.classList.toggle('active');
            });
        }
    });

    // Cargar estadísticas iniciales
    actualizarEstadisticas();
    
    console.log('✅ Sistema de soporte inicializado correctamente');
});

// Función de prueba
function probarSoporte() {
    abrirCalificacionSoporte();
}