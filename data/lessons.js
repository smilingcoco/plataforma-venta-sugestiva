// Lessons data structure
const LESSONS_DATA = {
    fundamentos: {
        id: 'fundamentos',
        title: 'Fundamentos de Venta Sugestiva',
        icon: '📖',
        lessons: [
            {
                id: 'fund-1',
                title: '¿Qué es la Venta Sugestiva?',
                content: `
                    <h2>La Noche que Todo Cambió</h2>
                    
                    <p>Era viernes. Mesa de 6. Celebración de cumpleaños.</p>
                    
                    <p>Yo era el camarero novato que apenas llevaba dos semanas. Tomé la orden, serví los platos, todo perfecto. Cuando trajeron la cuenta, escuché a uno decir: <strong>"Qué pena que no pedimos champagne para brindar"</strong>.</p>
                    
                    <p>Me quedé helado. Habían estado ahí DOS HORAS y yo ni siquiera les había mencionado que teníamos champagne. Perdí una venta de 80€. Pero lo peor no fue eso.</p>
                    
                    <div class="highlight-box">
                        <h4>💔 Lo peor</h4>
                        <p>Lo peor fue darme cuenta de que les había robado la oportunidad de hacer su celebración aún más especial.</p>
                    </div>
                    
                    <div class="quote-box">
                        <p>No sugerir no es ser humilde. Es ser invisible.</p>
                    </div>
                    
                    <h3>Entonces, ¿qué es realmente la venta sugestiva?</h3>
                    
                    <p>Olvida todo lo que has oído sobre "técnicas de ventas". Esto no va de eso.</p>
                    
                    <p>La venta sugestiva es <strong>el arte de ser un anfitrión tan atento que anticipas lo que tus invitados necesitan antes de que ellos mismos lo sepan</strong>.</p>
                    
                    <p>Es como cuando un amigo te dice "prueba esto, te va a encantar" y tiene razón. No te está vendiendo. Te está cuidando.</p>
                    
                    <div class="comparison">
                        <div class="comparison-item bad">
                            <h4>❌ Vendedor</h4>
                            <p>"Quiero que gastes más"</p>
                            <p style="font-size: 0.875rem; color: #64748b; margin-top: 0.5rem;">Objetivo: Mi comisión</p>
                        </div>
                        
                        <div class="comparison-item good">
                            <h4>✅ Anfitrión</h4>
                            <p>"Quiero que vivas una experiencia inolvidable"</p>
                            <p style="font-size: 0.875rem; color: #64748b; margin-top: 0.5rem;">Objetivo: Su satisfacción</p>
                        </div>
                    </div>
                    
                    <h3>El Secreto que Nadie Te Cuenta</h3>
                    
                    <p>Cuando realmente te importa la experiencia del cliente, las ventas llegan solas.</p>
                    
                    <p>Y las propinas también.</p>
                    
                    <div class="tip-box">
                        <h4>📊 Datos Reales</h4>
                        <p>Los camareros que dominan la venta sugestiva aumentan su ticket promedio hasta un <strong>30%</strong> y sus propinas hasta un <strong>25%</strong>.</p>
                        <p style="margin-top: 1rem;">Pero lo más importante: sus clientes vuelven más.</p>
                    </div>
                    
                    <h3>¿Por qué funciona?</h3>
                    
                    <p>Porque todos queremos que nos cuiden. Todos queremos que alguien que sabe más que nosotros nos guíe.</p>
                    
                    <p>Piénsalo: cuando vas a un restaurante nuevo, ¿no agradeces cuando el camarero te dice "si te gusta el picante, tienes que probar este plato"?</p>
                    
                    <p>Eso es exactamente lo que vas a aprender a hacer. Pero mejor.</p>
                `,
                xp: 10
            },
            {
                id: 'fund-2',
                title: 'Conocimiento del Menú',
                content: `
                    <h2>"¿Qué lleva ese plato?"</h2>
                    
                    <p>Cliente: "¿Me recomiendas el salmón o el atún?"</p>
                    
                    <p>Yo (en mi tercera semana): "Eh... ambos están buenos"</p>
                    
                    <p>Cliente: *Cara de decepción total*</p>
                    
                    <p>Ese día perdí una oportunidad de oro. Y lo peor es que <strong>yo había probado ambos platos</strong>. Sabía que el salmón era más suave y el atún tenía un toque picante increíble. Pero me dio vergüenza hablar con seguridad.</p>
                    
                    <div class="error-example">
                        <h4>❌ El Error</h4>
                        <p>Pensar que conocer el menú es "memorizar ingredientes".</p>
                        <p style="margin-top: 0.5rem;">No. Conocer el menú es <strong>poder contar la historia de cada plato</strong>.</p>
                    </div>
                    
                    <h3>La Diferencia Entre Saber y Conocer</h3>
                    
                    <div class="comparison">
                        <div class="comparison-item bad">
                            <h4>❌ Saber</h4>
                            <p>"El salmón lleva salsa de eneldo"</p>
                            <p style="font-size: 0.875rem; color: #64748b; margin-top: 0.5rem;">Información fría. Aburrida.</p>
                        </div>
                        
                        <div class="comparison-item good">
                            <h4>✅ Conocer</h4>
                            <p>"El salmón es una delicia. Lo hacemos a la plancha con un toque de mantequilla y va con una salsa de eneldo casera que el chef prepara cada mañana. Es suave, jugoso, se deshace en la boca"</p>
                            <p style="font-size: 0.875rem; color: #64748b; margin-top: 0.5rem;">Experiencia. Emoción. Venta.</p>
                        </div>
                    </div>
                    
                    <h3>Lo Que Realmente Necesitas Saber</h3>
                    
                    <p>No se trata de memorizar una enciclopedia. Se trata de poder responder con confianza:</p>
                    
                    <ul>
                        <li><strong>"¿A qué sabe?"</strong> - Describe sabores, texturas, sensaciones</li>
                        <li><strong>"¿Cómo lo hacen?"</strong> - Método de cocción, ingredientes especiales</li>
                        <li><strong>"¿Tiene algo que no pueda comer?"</strong> - Alérgenos, opciones vegetarianas</li>
                        <li><strong>"¿Con qué lo acompañarías?"</strong> - Maridajes, guarniciones</li>
                        <li><strong>"¿Cuál es tu favorito?"</strong> - Tu opinión personal (la más poderosa)</li>
                    </ul>
                    
                    <div class="tip-box">
                        <h4>🔥 El Arma Secreta</h4>
                        <p><strong>Prueba los platos.</strong></p>
                        <p style="margin-top: 1rem;">En serio. Pide al chef que te deje probar. Aunque sea un bocado.</p>
                        <p style="margin-top: 1rem;">Cuando dices "yo lo he probado y está increíble", tu voz cambia. Tu cara cambia. Y el cliente lo nota.</p>
                        <p style="margin-top: 1rem;">La autenticidad no se puede fingir.</p>
                    </div>
                    
                    <h3>Mi Ritual de Cada Turno</h3>
                    
                    <p>Antes de abrir, hago esto:</p>
                    
                    <ol>
                        <li>Pregunto al chef cuál es el especial del día</li>
                        <li>Le pido que me cuente la historia (¿por qué lo eligió? ¿qué lo hace especial?)</li>
                        <li>Si puedo, lo pruebo</li>
                        <li>Pienso: ¿a quién se lo recomendaría?</li>
                    </ol>
                    
                    <p>Esos 5 minutos me han generado miles de euros en ventas.</p>
                `,
                xp: 10
            },
            {
                id: 'fund-3',
                title: 'Actuar como Anfitrión',
                content: `
                    <h2>El Día que Entendí la Diferencia</h2>
                    
                    <p>Tenía dos mesas. Misma noche. Mismo menú. Resultados totalmente diferentes.</p>
                    
                    <h3>Mesa 4: El Vendedor</h3>
                    
                    <p>Yo: "¿Quieren algo de beber?"</p>
                    <p>Cliente: "Agua"</p>
                    <p>Yo: "¿Seguro? Tenemos vinos muy buenos"</p>
                    <p>Cliente: "No, gracias"</p>
                    
                    <p><strong>Resultado:</strong> Ticket de 45€. Propina: 2€.</p>
                    
                    <h3>Mesa 7: El Anfitrión</h3>
                    
                    <p>Yo: "Buenas noches, bienvenidos. Veo que han pedido el cordero, excelente elección. ¿Les apetece que les sugiera un vino que va perfecto con ese plato?"</p>
                    <p>Cliente: "Sí, por favor"</p>
                    <p>Yo: "Tenemos un Rioja reserva que realza los sabores del cordero de una forma increíble. ¿Les traigo una botella?"</p>
                    <p>Cliente: "Perfecto"</p>
                    
                    <p><strong>Resultado:</strong> Ticket de 98€. Propina: 15€.</p>
                    
                    <div class="highlight-box">
                        <h4>💡 ¿Qué Cambió?</h4>
                        <p>En la mesa 4, yo quería vender.</p>
                        <p style="margin-top: 0.5rem;">En la mesa 7, yo quería que tuvieran la mejor experiencia posible.</p>
                        <p style="margin-top: 0.5rem;">Los clientes lo notaron. Y respondieron.</p>
                    </div>
                    
                    <h3>La Mentalidad del Anfitrión</h3>
                    
                    <p>Imagina que tienes invitados en casa. ¿Qué haces?</p>
                    
                    <ul>
                        <li>Les ofreces lo mejor que tienes</li>
                        <li>Te aseguras de que estén cómodos</li>
                        <li>Anticipas lo que pueden necesitar</li>
                        <li>Compartes tus favoritos con entusiasmo</li>
                        <li>Quieres que se vayan diciendo "qué bien lo hemos pasado"</li>
                    </ul>
                    
                    <p>Eso es exactamente lo que haces como anfitrión en un restaurante.</p>
                    
                    <div class="comparison">
                        <div class="comparison-item bad">
                            <h4>❌ Vendedor</h4>
                            <p>"¿Quieren postre?"</p>
                            <p style="font-size: 0.875rem; color: #64748b; margin-top: 0.5rem;">Pregunta genérica. Sin emoción. Fácil de rechazar.</p>
                        </div>
                        
                        <div class="comparison-item good">
                            <h4>✅ Anfitrión</h4>
                            <p>"Han dejado espacio para el postre, ¿verdad? Porque nuestro volcán de chocolate es espectacular. Se sirve caliente con helado de vainilla y cuando lo cortas, el chocolate fundido se derrama. Es una experiencia"</p>
                            <p>Descripción sensorial. Entusiasmo genuino. Difícil de rechazar.</p>
                        </div>
                    </div>
                    
                    <div class="quote-box">
                        <p>"¿Se lo recomendaría a un amigo que viene a cenar a mi casa?"</p>
                    </div>
                    
                    <p>Si la respuesta es sí, adelante.</p>
                    <p>Si la respuesta es no, no lo hagas.</p>
                    
                    <p>Así de simple.</p>
                `,
                xp: 10
            },
            {
                id: 'fund-4',
                title: 'Personalización',
                content: `
                    <h2>El Error de los 200€</h2>
                    
                    <p>Mesa de 4. Aspecto elegante. Pidieron la botella de vino más cara de la carta sin pestañear.</p>
                    
                    <p>Yo, pensando que querían lo mejor de lo mejor, les sugerí el menú degustación del chef (85€ por persona).</p>
                    
                    <p>Uno de ellos me miró y dijo: <strong>"No, gracias. Tenemos prisa. Solo queremos algo rápido"</strong>.</p>
                    
                    <p>Auch.</p>
                    
                    <div class="error-example">
                        <h4>❌ Mi Error</h4>
                        <p>Asumí que porque tenían dinero, querían la experiencia completa.</p>
                        <p style="margin-top: 0.5rem;">No escuché. No observé. No personalicé.</p>
                    </div>
                    
                    <h3>La Personalización No Es Opcional</h3>
                    
                    <p>Cada cliente es un mundo. Y tu trabajo es descubrir ese mundo en los primeros 30 segundos.</p>
                    
                    <p>Personalizar no es complicado. Es prestar atención.</p>
                `,
                xp: 10
            },
            {
                id: 'fund-5',
                title: 'Lenguaje Descriptivo',
                content: `
                    <h2>Las Palabras que Venden (Sin Vender)</h2>
                    
                    <p>Hace un año, dos camareros. Mismo restaurante. Mismo plato.</p>
                    
                    <h3>Camarero 1:</h3>
                    <p>"Tenemos costillas con patatas"</p>
                    <p><strong>Ventas del día:</strong> 3 platos</p>
                    
                    <h3>Camarero 2 (yo):</h3>
                    <p>"Tenemos un costillar de cerdo ibérico que se deshace solo de mirarlo. Lo cocinamos 4 horas a fuego lento hasta que la carne se separa del hueso. Va acompañado de patatas crujientes con romero y ajo que... honestamente, son adictivas"</p>
                    <p><strong>Ventas del día:</strong> 18 platos</p>
                    
                    <div class="highlight-box">
                        <h4>🧠 ¿Qué Pasó?</h4>
                        <p>Mismo plato. Misma cocina. Mismos ingredientes.</p>
                        <p style="margin-top: 0.5rem;">Pero yo creé una <strong>película en su cabeza</strong>.</p>
                    </div>
                    
                    <h3>El Poder de las Palabras Sensoriales</h3>
                    
                    <p>Tu cerebro no puede resistirse a una buena descripción sensorial. Es biología.</p>
                    
                    <div class="before-after">
                        <div class="before">
                            <h4>❌ Descripción Básica</h4>
                            <p>"Tarta de chocolate"</p>
                            <p style="margin-top: 0.5rem; font-size: 0.875rem; color: #64748b;">Reacción: "Meh, ya he probado tartas de chocolate"</p>
                        </div>
                        <div class="after">
                            <h4>✅ Descripción Sensorial</h4>
                            <p>"Tarta de chocolate belga con corazón fundido. Cuando la cortas, el chocolate caliente se derrama sobre el plato. La servimos con helado de vainilla que se derrite al contacto. Es un contraste de temperaturas increíble"</p>
                            <p style="margin-top: 0.5rem; font-size: 0.875rem; color: #64748b;">Reacción: "Necesito eso en mi vida"</p>
                        </div>
                    </div>
                    
                    <h3>Tu Biblioteca de Palabras Poderosas</h3>
                    
                    <p>Estas palabras activan los sentidos. Úsalas:</p>
                    
                    <div class="word-grid">
                        <span class="word-tag">Jugoso</span>
                        <span class="word-tag">Crujiente</span>
                        <span class="word-tag">Cremoso</span>
                        <span class="word-tag">Aromático</span>
                        <span class="word-tag">Fundente</span>
                        <span class="word-tag">Suave</span>
                        <span class="word-tag">Intenso</span>
                        <span class="word-tag">Delicado</span>
                        <span class="word-tag">Casero</span>
                        <span class="word-tag">Artesanal</span>
                        <span class="word-tag">Fresco</span>
                        <span class="word-tag">Seleccionado</span>
                        <span class="word-tag">Se deshace</span>
                        <span class="word-tag">Glaseado</span>
                        <span class="word-tag">Caramelizado</span>
                    </div>
                    
                    <h3>Practica Esto Hoy</h3>
                    
                    <p>Elige tu plato favorito del menú. Cierra los ojos. Recuerda cómo sabe, huele, se ve.</p>
                    
                    <p>Ahora descríbelo como si se lo contaras a tu mejor amigo que nunca lo ha probado.</p>
                    
                    <p>Esa es tu descripción perfecta.</p>
                `,
                xp: 10
            },
            {
                id: 'fund-6',
                title: 'Timing Estratégico',
                content: `
                    <h2>El Momento Perfecto (y Cómo Lo Arruiné)</h2>
                    
                    <p>Cliente acaba de sentarse. Ni siquiera ha abierto el menú.</p>
                    
                    <p>Yo (novato entusiasta): "¡Tenemos un postre espectacular hoy!"</p>
                    
                    <p>Cliente: *Me mira como si estuviera loco*</p>
                    
                    <p>Sí. Eso pasó. Y sí, fue tan incómodo como suena.</p>
                    
                    <div class="error-example">
                        <h4>🤦 Mi Error</h4>
                        <p>Tenía la sugerencia correcta. Pero el timing era TERRIBLE.</p>
                        <p style="margin-top: 0.5rem;">Es como pedirle matrimonio a alguien en la primera cita. Buena intención, momento equivocado.</p>
                    </div>
                    
                    <h3>El Mapa del Timing Perfecto</h3>
                    
                    <p>Cada momento de la comida tiene su oportunidad. Aquí está tu guía:</p>
                    
                    <table class="timing-table">
                        <tr>
                            <th>Momento</th>
                            <th>Qué Sugerir</th>
                        </tr>
                        <tr>
                            <td><strong>Al sentarse</strong><br>(Primeros 2 minutos)</td>
                            <td>Bebidas, aperitivos</td>
                        </tr>
                        <tr>
                            <td><strong>Tras servir bebidas</strong><br>(5-7 minutos)</td>
                            <td>Entrantes para compartir</td>
                        </tr>
                        <tr>
                            <td><strong>Al tomar orden principal</strong><br>(10-12 minutos)</td>
                            <td>Upgrades, acompañamientos, vinos</td>
                        </tr>
                        <tr>
                            <td><strong>Durante la comida</strong><br>(Cuando veas vasos vacíos)</td>
                            <td>Bebidas adicionales</td>
                        </tr>
                        <tr>
                            <td><strong>Al retirar platos principales</strong><br>(MOMENTO CLAVE)</td>
                            <td>Postres, cafés, digestivos</td>
                        </tr>
                    </table>
                    
                    <div class="highlight-box">
                        <h4>🔑 El Momento Más Importante</h4>
                        <p>El 80% de las ventas de postre se deciden en los 30 segundos después de retirar el plato principal.</p>
                        <p style="margin-top: 0.5rem;">Si esperas a que pidan la cuenta, ya perdiste.</p>
                    </div>
                    
                    <h3>Lee las Señales</h3>
                    
                    <p>El timing no es solo sobre el reloj. Es sobre leer al cliente:</p>
                    
                    <div class="tip-box">
                        <h4>✅ Momento PERFECTO para sugerir:</h4>
                        <ul>
                            <li>Están relajados, conversando</li>
                            <li>Han terminado de mirar el menú</li>
                            <li>Te hacen contacto visual</li>
                            <li>Comentan entre ellos sobre opciones</li>
                            <li>Preguntan sobre algún plato</li>
                        </ul>
                    </div>
                    
                    <div class="error-example">
                        <h4>❌ Momento TERRIBLE para sugerir:</h4>
                        <ul>
                            <li>Están en medio de una conversación seria</li>
                            <li>Acaban de empezar a comer</li>
                            <li>Tienen prisa evidente</li>
                            <li>Ya dijeron "no" a algo similar</li>
                            <li>Están mirando el teléfono (espera)</li>
                        </ul>
                    </div>
                    
                    <div class="quote-box">
                        <p>"Si interrumpes un momento, pierdes la venta. Si pierdes el momento, pierdes la venta."</p>
                    </div>
                    
                    <p>El timing perfecto es ese punto medio donde el cliente está receptivo pero aún no ha decidido.</p>
                `,
                xp: 10
            },
            {
                id: 'fund-7',
                title: 'Alergenos: Seguridad y Confianza',
                content: `
                    <h2>La Mesa 12 y el Segundo Mas Largo de Mi Turno</h2>

                    <p>Sabado noche. Sala llena. Una clienta me mira serio y dice: <strong>"Tengo alergia a frutos secos. ¿Este plato es seguro?"</strong></p>

                    <p>Yo tenia prisa. Mucha. Y estuve a punto de contestar: "Diria que si".</p>

                    <div class="error-example">
                        <h4>❌ Lo que casi hago</h4>
                        <p>Improvisar por no frenar el ritmo del servicio.</p>
                    </div>

                    <p>Respire, pare dos segundos y cambie el guion:</p>
                    <p><strong>"Gracias por avisar. Te lo confirmo ahora mismo con cocina y te traigo opciones seguras."</strong></p>

                    <div class="highlight-box">
                        <h4>✅ Lo que aprendi</h4>
                        <p>La venta empieza por la confianza. Y la confianza empieza por la seguridad.</p>
                    </div>

                    <h3>Tu protocolo de 4 puntos antes de recomendar</h3>
                    <ul>
                        <li>Identificar el alergeno exacto y posibles trazas</li>
                        <li>Confirmar con cocina, nunca suponer</li>
                        <li>Ofrecer 2-3 alternativas seguras, no solo una</li>
                        <li>Escalar solo dentro de opciones compatibles</li>
                    </ul>

                    <div class="comparison">
                        <div class="comparison-item bad">
                            <h4>❌ Frase de riesgo</h4>
                            <p>"Creo que no lleva gluten"</p>
                        </div>
                        <div class="comparison-item good">
                            <h4>✅ Frase profesional</h4>
                            <p>"Lo verifico con cocina y te recomiendo una opcion segura ahora mismo"</p>
                        </div>
                    </div>

                    <h3>Orden correcto de venta en restricciones</h3>
                    <ol>
                        <li>Seguridad</li>
                        <li>Experiencia y sabor</li>
                        <li>Upselling compatible</li>
                    </ol>
                `,
                xp: 10
            },
            {
                id: 'fund-8',
                title: 'Venta Responsable y Etica',
                content: `
                    <h2>La Venta de 6 EUR que Me Costo un Cliente</h2>

                    <p>Era un martes flojo y yo queria subir ticket como fuera. En una mesa recomende un upgrade sin explicar suplemento.</p>
                    <p>Cuando llego la cuenta, me dijeron: <strong>"Nadie nos aviso de ese extra"</strong>.</p>

                    <div class="error-example">
                        <h4>❌ Error real</h4>
                        <p>Vendi mas en esa mesa, pero perdi la confianza del cliente.</p>
                    </div>

                    <p>Ese dia entendi algo clave: la venta sugestiva no es empujar. Es guiar con transparencia.</p>

                    <h3>Los 4 limites que no cruzas nunca</h3>
                    <ul>
                        <li>No inventar beneficios</li>
                        <li>No ocultar precio ni condiciones</li>
                        <li>No insistir tras un no claro</li>
                        <li>No recomendar alcohol a quien no quiere o no debe</li>
                    </ul>

                    <div class="quote-box">
                        <p>"El cliente perdona un error. No perdona sentirse enganado."</p>
                    </div>

                    <h3>Como sonar comercial sin sonar agresivo</h3>
                    <ul>
                        <li>Recomienda con contexto: por que encaja</li>
                        <li>Di el suplemento con claridad</li>
                        <li>Ofrece alternativa de menor ticket</li>
                        <li>Cierra con libertad: "si te apetece", "si os encaja"</li>
                    </ul>
                `,
                xp: 10
            }
        ]
    },

    tecnicas: {
        id: 'tecnicas',
        title: 'Técnicas Específicas',
        icon: '🎨',
        lessons: [
            {
                id: 'tec-1',
                title: 'Bebidas Iniciales',
                content: `
                    <h2>Técnicas para Bebidas Iniciales</h2>
                    
                    <h3>Momento:</h3>
                    <p>Inmediatamente después de que los clientes se sienten.</p>
                    
                    <h3>Sugerencia Específica vs. Pregunta Genérica</h3>
                    
                    <div class="comparison">
                        <div class="comparison-item bad">
                            <h4>❌ Genérico</h4>
                            <p>"¿Qué van a tomar?"</p>
                        </div>
                        
                        <div class="comparison-item good">
                            <h4>✅ Sugestivo</h4>
                            <p>"¿Les apetece comenzar con un cóctel de la casa? Nuestro mojito de frutos rojos es muy refrescante"</p>
                        </div>
                    </div>
                    
                    <h3>Técnicas de Upselling:</h3>
                    <ul>
                        <li><strong>De copa a botella:</strong> "Veo que son cuatro. Una botella les saldría más económica"</li>
                        <li><strong>De estándar a premium:</strong> "¿Prefieren con nuestra ginebra premium artesanal?"</li>
                        <li><strong>Crear urgencia:</strong> "Hoy tenemos un cóctel especial de temporada, solo disponible este mes"</li>
                    </ul>
                `,
                xp: 10
            },
            {
                id: 'tec-2',
                title: 'Aperitivos y Entrantes',
                content: `
                    <h2>La Palabra Mágica: "Compartir"</h2>
                    
                    <p>La palabra "compartir" reduce la responsabilidad individual y aumenta la aceptación.</p>
                    
                    <h3>Ejemplos Efectivos:</h3>
                    <ul>
                        <li>"Como aperitivo para <strong>compartir</strong>, les recomiendo nuestros bocaditos variados del Chef"</li>
                        <li>"¿Les gustaría <strong>compartir</strong> unas croquetas caseras mientras preparan sus platos principales?"</li>
                        <li>"Para la mesa, tenemos una tabla de quesos artesanales ideal para <strong>compartir</strong>"</li>
                    </ul>
                    
                    <div class="tip-box">
                        <h4>💡 Crear Imágenes Mentales</h4>
                        <p>"Nuestras alitas de pollo están glaseadas con miel y sriracha, crujientes por fuera y jugosas por dentro. Son adictivas"</p>
                    </div>
                `,
                xp: 10
            },
            {
                id: 'tec-3',
                title: 'Upselling con Restricciones',
                content: `
                    <h2>Cuando Quieres Vender Mas, Pero No Puedes Fallar</h2>

                    <p>Mesa de dos. Uno celiaco, otra persona sin restricciones. Escena clasica: si vendes mal, te bloqueas. Si vendes bien, mejoras su noche.</p>

                    <p>Yo antes hacia esto: sugeria primero y confirmaba despues. Error.</p>

                    <div class="comparison">
                        <div class="comparison-item bad">
                            <h4>❌ Secuencia mala</h4>
                            <p>"Te recomiendo la burger premium..." (sin validar restriccion)</p>
                        </div>
                        <div class="comparison-item good">
                            <h4>✅ Secuencia correcta</h4>
                            <p>"Confirmo restriccion, propongo base segura y luego complemento compatible"</p>
                        </div>
                    </div>

                    <h3>Metodo rapido en 3 pasos</h3>
                    <ol>
                        <li>Confirmar restriccion exacta</li>
                        <li>Recomendar plato seguro y concreto</li>
                        <li>Escalar con bebida/guarnicion/postre compatible</li>
                    </ol>

                    <div class="tip-box">
                        <h4>💡 Frase util</h4>
                        <p>"Dentro de opciones sin gluten, te recomiendo el arroz meloso. Si te apetece, te lo completo con una guarnicion compatible."</p>
                    </div>
                `,
                xp: 10
            },
            {
                id: 'tec-4',
                title: 'Objecion Precio (Sin Descontar Valor)',
                content: `
                    <h2>La Objecion que Decide Si Te Compran o Te Cierran</h2>

                    <p>Cliente mirando carta, ceja levantada: <strong>"Uf... eso es caro"</strong>.</p>
                    <p>Ese segundo define todo. Si te pones a la defensiva, perdiste. Si validas y guias, ganas.</p>

                    <h3>La secuencia que funciona</h3>
                    <ol>
                        <li>Validar: "Te entiendo perfectamente"</li>
                        <li>Contextualizar valor: producto, tecnica o porcion</li>
                        <li>Abrir alternativa de menor ticket</li>
                    </ol>

                    <div class="comparison">
                        <div class="comparison-item bad">
                            <h4>❌ Respuesta que rompe</h4>
                            <p>"Pues pide otra cosa"</p>
                        </div>
                        <div class="comparison-item good">
                            <h4>✅ Respuesta que convierte</h4>
                            <p>"Si te encaja, esta opcion premium aporta X. Si prefieres ajustar presupuesto, te recomiendo esta otra y vas muy bien."</p>
                        </div>
                    </div>
                `,
                xp: 10
            },
            {
                id: 'tec-5',
                title: 'Objecion Tiempo (Cliente con Prisa)',
                content: `
                    <h2>40 Minutos, Dos Clientes y Cero Margen de Error</h2>

                    <p>Me lo dijeron al sentarse: <strong>"Tenemos prisa, salimos en 40 minutos"</strong>.</p>
                    <p>Antes, yo dejaba de vender en ese punto. Ahora se que no hace falta: solo hay que vender distinto.</p>

                    <h3>Protocolo de 20 segundos</h3>
                    <ul>
                        <li>Confirmar tiempo disponible</li>
                        <li>Ofrecer solo opciones de salida rapida</li>
                        <li>Sugerir un unico extra util</li>
                        <li>Cerrar con compromiso de tiempos real</li>
                    </ul>

                    <div class="tip-box">
                        <h4>💡 Frase de alto encaje</h4>
                        <p>"Si vais justos, os recomiendo esta opcion de salida rapida y os dejo el cafe adelantado para ganar minutos."</p>
                    </div>
                `,
                xp: 10
            },
            {
                id: 'tec-6',
                title: 'Prisa Detectada (Sin Que Te Lo Digan)',
                content: `
                    <h2>La Mesa que Miraba el Reloj Cada 20 Segundos</h2>

                    <p>No dijeron "tenemos prisa". Pero era evidente: miradas al reloj, menu cerrado en un minuto, respuestas cortas, cuerpo inclinado hacia la salida.</p>
                    <p>Ese tipo de mesa no pide velocidad. La necesita. Y si no la lees, llegas tarde.</p>

                    <h3>Senales de prisa no verbal</h3>
                    <ul>
                        <li>Miran reloj o movil repetidamente</li>
                        <li>Hacen preguntas de tiempos ("cuanto tarda?")</li>
                        <li>Evitan entrantes y van directo a principal</li>
                        <li>Conversacion cortada y foco en salir</li>
                    </ul>

                    <h3>Respuesta de anfitrion experto</h3>
                    <div class="phrase-card">
                        <p>"Os veo con ritmo rapido. Si os encaja, os propongo dos opciones de salida agil para que comais bien sin ir justos."</p>
                    </div>

                    <div class="tip-box">
                        <h4>💡 Regla operativa</h4>
                        <p>Cuando detectes prisa: menos opciones, mas claridad, una sola sugerencia extra util.</p>
                    </div>
                `,
                xp: 10
            },
            {
                id: 'tec-7',
                title: 'Barra y Terraza en Alta Rotacion',
                content: `
                    <h2>La Terraza Llena, la Barra a Tope y Tu con 12 Ojos</h2>

                    <p>Sabado al mediodia. En barra te piden rapido. En terraza te paran al vuelo. Si aplicas el guion de sala tradicional, colapsas.</p>

                    <h3>Principio clave</h3>
                    <p>En alta rotacion no vendes menos: vendes mas corto, mas claro y con menos pasos.</p>

                    <h3>Formato recomendado (10-12 segundos)</h3>
                    <ul>
                        <li>1 recomendacion principal</li>
                        <li>1 complemento de alto encaje</li>
                        <li>1 cierre de decision facil</li>
                    </ul>

                    <div class="phrase-card">
                        <p>"Si vais rapido, os recomiendo esto de salida agil; si os encaja, lo completo con bebida y lo saco ya."</p>
                    </div>

                    <div class="tip-box">
                        <h4>💡 Regla barra/terraza</h4>
                        <p>Menos discurso, mas precision. El ritmo es parte de la experiencia.</p>
                    </div>
                `,
                xp: 10
            },
            {
                id: 'tec-8',
                title: 'Picos de Servicio Sin Perder Conversion',
                content: `
                    <h2>Cuando Todo Pasa a la Vez</h2>

                    <p>Dos mesas pidiendo, una cuenta pendiente, cocina avisando retraso. En picos, el error no es ir rapido: el error es perder prioridad.</p>

                    <h3>Triangulo de decision en pico</h3>
                    <ol>
                        <li>Primero seguridad y tiempos reales</li>
                        <li>Luego sugerencia de alto encaje</li>
                        <li>Finalmente seguimiento corto para no romper flujo</li>
                    </ol>

                    <div class="comparison">
                        <div class="comparison-item bad">
                            <h4>❌ Caos</h4>
                            <p>Prometer tiempos que no controlas y vender por impulso.</p>
                        </div>
                        <div class="comparison-item good">
                            <h4>✅ Control</h4>
                            <p>Marcar expectativa real + una recomendacion concreta + cierre agil.</p>
                        </div>
                    </div>

                    <div class="tip-box">
                        <h4>💡 Frase de control</h4>
                        <p>"Ahora mismo estamos en pico. Si os encaja, os recomiendo estas dos opciones que salen antes y os mantienen la experiencia."</p>
                    </div>
                `,
                xp: 10
            }
        ]
    },

    frases: {
        id: 'frases',
        title: 'Guión de Frases',
        icon: '💬',
        lessons: [
            {
                id: 'fra-1',
                title: 'Frases para Bebidas',
                content: `
                    <h2>Biblioteca de Frases - Bebidas</h2>
                    
                    <h3>Apertura Estándar:</h3>
                    <div class="phrase-card">
                        <p>"Buenas noches, bienvenidos. ¿Les apetece comenzar con un cóctel de la casa o prefieren ver nuestra carta de vinos?"</p>
                    </div>
                    
                    <div class="phrase-card">
                        <p>"¿Puedo ofrecerles algo de beber mientras revisan el menú? Tenemos un mojito de maracuyá que está delicioso"</p>
                    </div>
                    
                    <h3>Upselling de Bebidas:</h3>
                    <div class="phrase-card">
                        <p><strong>Cliente:</strong> "Una cerveza, por favor"<br>
                        <strong>Tú:</strong> "Perfecto. ¿Prefieren nuestra cerveza de barril o tenemos una artesanal local muy especial?"</p>
                    </div>
                    
                    <div class="phrase-card">
                        <p>"Veo que son cuatro. Si les gusta el vino tinto, una botella les saldría mejor que copas individuales. Tengo un Tempranillo excepcional"</p>
                    </div>
                `,
                xp: 10
            },
            {
                id: 'fra-2',
                title: 'Frases Seguras (Alergenos y Restricciones)',
                content: `
                    <h2>Tu Voz en el Momento Delicado</h2>

                    <p>Cuando un cliente dice "tengo alergia", tu frase inicial define su tranquilidad.</p>

                    <h3>Escena 1: alergia declarada</h3>
                    <div class="phrase-card">
                        <p>"Gracias por avisar. Lo confirmo con cocina y te recomiendo opciones seguras ahora mismo".</p>
                    </div>

                    <h3>Escena 2: duda por trazas</h3>
                    <div class="phrase-card">
                        <p>"Prefiero darte una respuesta exacta. Te lo verifico y vuelvo en un minuto".</p>
                    </div>

                    <h3>Escena 3: recomendacion segura con valor</h3>
                    <div class="phrase-card">
                        <p>"Dentro de opciones compatibles, este plato encaja muy bien; si te apetece, lo completamos con una guarnicion segura".</p>
                    </div>
                `,
                xp: 10
            },
            {
                id: 'fra-3',
                title: 'Frases para Objeciones Avanzadas',
                content: `
                    <h2>Frases para Esos 5 Segundos de Presion</h2>

                    <p>Estas son respuestas para cuando notas tension en mesa y necesitas mantener control sin sonar comercial agresivo.</p>

                    <h3>Cuando dicen "es caro"</h3>
                    <div class="phrase-card">
                        <p>"Te entiendo. Si prefieres ajustar, te recomiendo esta alternativa que mantiene un perfil parecido".</p>
                    </div>

                    <h3>Cuando van con prisa</h3>
                    <div class="phrase-card">
                        <p>"Si vais justos, os propongo dos opciones rapidas y cerramos cafe al final para ahorrar tiempo".</p>
                    </div>

                    <h3>Cuando dudan entre dos platos</h3>
                    <div class="phrase-card">
                        <p>"Te ayudo rapido: este es mas suave y este mas intenso. ¿Cual te apetece hoy?"</p>
                    </div>

                    <h3>Cuando no quieren alcohol</h3>
                    <div class="phrase-card">
                        <p>"Perfecto. Tenemos maridajes sin alcohol con mucho sabor para ese plato".</p>
                    </div>
                `,
                xp: 10
            },
            {
                id: 'fra-4',
                title: 'Guiones por Situacion de Alta Friccion',
                content: `
                    <h2>Frases que Te Salvan el Turno</h2>

                    <h3>1) Prisa detectada sin verbalizar</h3>
                    <div class="phrase-card"><p>"Os veo con poco margen. Si os encaja, os propongo dos platos de salida rapida."</p></div>
                    <div class="phrase-card"><p>"Para no haceros perder tiempo, os recomiendo esta combinacion y os dejo el cierre preparado."</p></div>
                    <div class="phrase-card"><p>"Si vais justos, os saco primero lo mas rapido y ajustamos el resto sobre la marcha."</p></div>

                    <h3>2) Objecion precio</h3>
                    <div class="phrase-card"><p>"Te entiendo. Si quieres, te doy una alternativa con perfil parecido y ticket mas ajustado."</p></div>
                    <div class="phrase-card"><p>"Esta opcion sube por X; si prefieres, esta otra te va a encajar muy bien."</p></div>

                    <h3>3) Duda entre dos platos</h3>
                    <div class="phrase-card"><p>"Te ayudo rapido: este es mas suave y este mas intenso. ¿Que te apetece hoy?"</p></div>
                    <div class="phrase-card"><p>"Si te va lo ligero, este. Si quieres algo mas contundente, este otro."</p></div>

                    <h3>4) No alcohol</h3>
                    <div class="phrase-card"><p>"Perfecto. Te propongo un maridaje 0.0 que acompana genial ese plato."</p></div>
                    <div class="phrase-card"><p>"Sin alcohol, esta opcion fresca te mantiene la experiencia completa."</p></div>

                    <h3>5) Cliente habitual</h3>
                    <div class="phrase-card"><p>"¿Lo de siempre o te enseno una variacion que va en tu linea?"</p></div>
                    <div class="phrase-card"><p>"Hoy tengo una recomendacion que encaja con lo que sueles pedir."</p></div>
                `,
                xp: 10
            },
            {
                id: 'fra-5',
                title: 'Guiones de Recuperacion y Fidelizacion',
                content: `
                    <h2>Cuando Algo Sale Mal y Aun Asi Puedes Ganar</h2>

                    <p>No te define el error. Te define como lo recuperas en mesa.</p>

                    <h3>Recuperacion inmediata</h3>
                    <div class="phrase-card"><p>"Gracias por decirmelo. Lo corrijo ahora mismo y me aseguro de que te llegue perfecto."</p></div>
                    <div class="phrase-card"><p>"Perdona la espera. Te doy tiempos reales y te propongo una opcion para compensar la demora."</p></div>
                    <div class="phrase-card"><p>"Lo solucionamos ya. Prefiero ser exacto contigo antes que prometer de mas."</p></div>

                    <h3>Cierre con fidelizacion</h3>
                    <div class="phrase-card"><p>"Gracias por la paciencia hoy. Si vuelves, pideme y te recomiendo algo en tu linea."</p></div>
                    <div class="phrase-card"><p>"La proxima vez te guardo esta recomendacion, creo que te va a encantar."</p></div>
                    <div class="phrase-card"><p>"Me alegra que lo hayamos dejado bien al final. Te espero pronto para que la experiencia salga redonda desde el inicio."</p></div>
                `,
                xp: 10
            }
        ]
    },

    errores: {
        id: 'errores',
        title: 'Errores Comunes',
        icon: '⚠️',
        lessons: [
            {
                id: 'err-1',
                title: 'Ser Demasiado Agresivo',
                content: `
                    <h2>Error #1: Ser Demasiado Agresivo o Insistente</h2>
                    
                    <h3>❌ El Error:</h3>
                    <div class="error-example">
                        <p><strong>Cliente:</strong> "No, gracias, no quiero postre"</p>
                        <p><strong>Camarero:</strong> "¿Está seguro? Nuestro volcán de chocolate es muy bueno"</p>
                        <p><strong>Cliente:</strong> "No, de verdad"</p>
                        <p><strong>Camarero:</strong> "¿Y un café al menos?"</p>
                    </div>
                    
                    <h3>Por qué es malo:</h3>
                    <ul>
                        <li>Hace que el cliente se sienta presionado</li>
                        <li>Crea una experiencia negativa</li>
                        <li>Puede arruinar toda la comida</li>
                        <li>El cliente no querrá volver</li>
                    </ul>
                    
                    <h3>✅ La Solución:</h3>
                    <div class="solution-example">
                        <p><strong>Cliente:</strong> "No, gracias, no quiero postre"</p>
                        <p><strong>Camarero:</strong> "Perfecto, sin problema. ¿Les traigo la cuenta entonces?"</p>
                    </div>
                    
                    <div class="rule-box">
                        <h4>📏 Regla de Oro</h4>
                        <p>Una sugerencia, máximo dos si el cliente muestra interés. Si dice "no" claramente, respeta su decisión.</p>
                    </div>
                `,
                xp: 10
            },
            {
                id: 'err-2',
                title: 'Improvisar con Alergenos',
                content: `
                    <h2>Error #2: El "Diria Que Si" que Nunca Debe Salir de Tu Boca</h2>

                    <p>Turno intenso, tickets acumulados, cocina a tope. Cliente pregunta por alergia y te sale el impulso de responder rapido.</p>

                    <div class="error-example">
                        <h4>❌ Error tipico</h4>
                        <p>"Diria que no lleva..."</p>
                    </div>

                    <p>Ese "diria" puede costar una crisis en mesa, una reclamacion seria y la perdida total de confianza.</p>

                    <h3>Como se corrige en tiempo real</h3>
                    <div class="solution-example">
                        <p>"Gracias por avisar. Lo confirmo con cocina y vuelvo con respuesta exacta y opciones seguras".</p>
                    </div>
                `,
                xp: 10
            },
            {
                id: 'err-3',
                title: 'Ocultar Precio o Presionar',
                content: `
                    <h2>Error #3: La Venta "Oculta" que Te Sale Carisima</h2>

                    <p>Puedes cerrar un upgrade sin explicar suplemento. Si. Pero el precio real lo pagas al final: mala cara, mala propina, cliente perdido.</p>

                    <div class="error-example">
                        <h4>❌ Error tipico</h4>
                        <p>Añadir extras sin verbalizar el incremento o insistir despues del no.</p>
                    </div>

                    <h3>La alternativa profesional</h3>
                    <div class="solution-example">
                        <p>"Tenemos version premium, son 3EUR mas y aporta X. Si prefieres quedarte en base, tambien es muy buena opcion".</p>
                    </div>
                `,
                xp: 10
            },
            {
                id: 'err-4',
                title: 'No Gestionar Objeciones',
                content: `
                    <h2>Error #4: Ponerte a la Defensiva Justo Cuando Debes Liderar</h2>

                    <p>Cliente: "Es caro". Camarero: "Pues es lo que hay". Fin de la venta. Fin de la conexion.</p>

                    <div class="error-example">
                        <h4>❌ Lo que pasa</h4>
                        <p>La conversacion se vuelve un pulso. Y en un pulso, siempre pierde la experiencia.</p>
                    </div>

                    <h3>Respuesta de alto nivel</h3>
                    <div class="solution-example">
                        <p>"Te entiendo. Si quieres, te recomiendo una opcion similar de sabor y mas ajustada de precio".</p>
                    </div>

                    <div class="tip-box">
                        <h4>💡 Regla simple</h4>
                        <p>No discutas la objecion. Traducela en una recomendacion mejor.</p>
                    </div>
                `,
                xp: 10
            },
            {
                id: 'err-5',
                title: 'No Recuperar Tras un Error',
                content: `
                    <h2>Error #5: Fallar y Actuar Como Si Nada</h2>

                    <p>Plato tarde, bebida equivocada, comanda cruzada. El error pasa. El problema real empieza cuando nadie lo reconoce.</p>

                    <div class="error-example">
                        <h4>❌ Lo que rompe la mesa</h4>
                        <p>Evitar la mirada, excusarte de mas o desaparecer hasta la cuenta.</p>
                    </div>

                    <h3>La recuperacion que salva experiencia</h3>
                    <ul>
                        <li>Reconocer con claridad</li>
                        <li>Dar solucion concreta y tiempo real</li>
                        <li>Hacer seguimiento despues de servir</li>
                        <li>Cerrar agradeciendo paciencia</li>
                    </ul>

                    <div class="solution-example">
                        <p>"Te pido disculpas por el retraso. Ya esta en marcha y te confirmo en X minutos. Gracias por la paciencia."</p>
                    </div>
                `,
                xp: 10
            }
        ]
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LESSONS_DATA;
}
