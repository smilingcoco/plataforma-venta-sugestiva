// Exercises and quizzes data
const EXERCISES_DATA = {
    rolePlay: {
        scenarios: [
            {
                id: 'rp-1',
                title: 'Pareja Romantica - Aniversario',
                context: 'Una pareja de 30-40 anos celebrando su aniversario. Presupuesto medio-alto.',
                steps: [
                    {
                        situation: 'La pareja acaba de sentarse. ¿Que dices?',
                        options: [
                            {
                                text: '¿Que van a tomar?',
                                score: 0,
                                feedback: 'Muy generico. Pierde la oportunidad de crear conexion.',
                                rubric: { seguridad: 4, personalizacion: 1, timing: 2, valor: 1, transparencia: 4 }
                            },
                            {
                                text: '¿Es su primera vez con nosotros?',
                                score: 50,
                                feedback: 'Bien, pero podrias ser mas sugestivo.',
                                rubric: { seguridad: 4, personalizacion: 3, timing: 4, valor: 2, transparencia: 4 }
                            },
                            {
                                text: 'Buenas noches, bienvenidos. ¿Estan celebrando algo especial hoy?',
                                score: 100,
                                feedback: 'Perfecto. Identificas la ocasion y creas conexion.',
                                rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 }
                            }
                        ]
                    },
                    {
                        situation: 'Confirman que es su aniversario. ¿Que sugieres?',
                        options: [
                            {
                                text: 'Felicidades. ¿Que quieren beber?',
                                score: 30,
                                feedback: 'Correcto pero sin aprovechar la oportunidad.',
                                rubric: { seguridad: 5, personalizacion: 2, timing: 3, valor: 2, transparencia: 5 }
                            },
                            {
                                text: 'Para celebrar, ¿les apetece comenzar con una copa de champagne?',
                                score: 100,
                                feedback: 'Excelente. Sugerencia especifica y apropiada.',
                                rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 }
                            },
                            {
                                text: 'Genial. Tenemos un menu especial.',
                                score: 50,
                                feedback: 'Bien, pero se mas especifico y entusiasta.',
                                rubric: { seguridad: 5, personalizacion: 3, timing: 4, valor: 3, transparencia: 4 }
                            }
                        ]
                    },
                    {
                        situation: 'Han ordenado platos principales. ¿Que haces?',
                        options: [
                            {
                                text: 'Nada, esperas a que terminen.',
                                score: 0,
                                feedback: 'Pierdes oportunidad de venta consultiva.',
                                rubric: { seguridad: 5, personalizacion: 1, timing: 1, valor: 0, transparencia: 5 }
                            },
                            {
                                text: '¿Quieren algo mas?',
                                score: 20,
                                feedback: 'Demasiado generico y poco inspirador.',
                                rubric: { seguridad: 5, personalizacion: 2, timing: 2, valor: 1, transparencia: 5 }
                            },
                            {
                                text: '¿Les gustaria compartir un entrante mientras salen los principales?',
                                score: 100,
                                feedback: 'Perfecto. Usas compartir y contexto.',
                                rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 }
                            }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-2',
                title: 'Familia con Ninos',
                context: 'Familia de 4. Presupuesto moderado y necesidad de servicio rapido.',
                steps: [
                    {
                        situation: 'La familia llega con ninos inquietos. ¿Que haces primero?',
                        options: [
                            {
                                text: 'Les das el menu y esperas.',
                                score: 0,
                                feedback: 'Los ninos se impacientaran mas.',
                                rubric: { seguridad: 5, personalizacion: 1, timing: 1, valor: 1, transparencia: 5 }
                            },
                            {
                                text: '¿Les traigo bebida para los ninos mientras deciden?',
                                score: 100,
                                feedback: 'Excelente. Priorizas necesidad real.',
                                rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 }
                            },
                            {
                                text: '¿Ya saben que van a pedir?',
                                score: 20,
                                feedback: 'Presionas en un momento sensible.',
                                rubric: { seguridad: 5, personalizacion: 1, timing: 1, valor: 1, transparencia: 4 }
                            }
                        ]
                    },
                    {
                        situation: 'Los padres miran la carta. ¿Que sugieres?',
                        options: [
                            {
                                text: 'Tenemos menu infantil.',
                                score: 70,
                                feedback: 'Bien, pero puede ser mas concreto.',
                                rubric: { seguridad: 5, personalizacion: 3, timing: 4, valor: 3, transparencia: 5 }
                            },
                            {
                                text: 'Menu infantil completo con tres opciones y bebida incluida.',
                                score: 100,
                                feedback: 'Muy bien. Claro y orientado.',
                                rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 }
                            },
                            {
                                text: 'Espero a que me llamen.',
                                score: 0,
                                feedback: 'Pierdes ayuda y venta.',
                                rubric: { seguridad: 5, personalizacion: 1, timing: 1, valor: 0, transparencia: 5 }
                            }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-3',
                title: 'Cliente con Alergia Declarada',
                context: 'Cliente individual con alergia a frutos secos.',
                steps: [
                    {
                        situation: 'El cliente dice: Soy alergico a frutos secos. ¿Que recomiendas?',
                        options: [
                            {
                                text: 'El salteado esta buenisimo, pidelo.',
                                score: 0,
                                feedback: 'Riesgo alto. Recomiendas sin verificar.',
                                rubric: { seguridad: 0, personalizacion: 1, timing: 2, valor: 1, transparencia: 1 }
                            },
                            {
                                text: 'Creo que ese no lleva, pero no se.',
                                score: 20,
                                feedback: 'No basta. Nunca con dudas en alergenos.',
                                rubric: { seguridad: 1, personalizacion: 2, timing: 2, valor: 1, transparencia: 2 }
                            },
                            {
                                text: 'Gracias por avisar. Lo confirmo con cocina y te propongo opciones seguras.',
                                score: 100,
                                feedback: 'Perfecto. Priorizas seguridad y confianza.',
                                rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 }
                            }
                        ]
                    },
                    {
                        situation: 'Cocina confirma dos opciones seguras. ¿Como recomiendas?',
                        options: [
                            {
                                text: 'Cualquiera de las dos esta bien.',
                                score: 30,
                                feedback: 'Seguro, pero poco consultivo.',
                                rubric: { seguridad: 4, personalizacion: 2, timing: 3, valor: 1, transparencia: 4 }
                            },
                            {
                                text: 'Te recomiendo el arroz meloso sin frutos secos y una guarnicion compatible.',
                                score: 100,
                                feedback: 'Excelente. Sugerencia segura y con valor.',
                                rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 }
                            },
                            {
                                text: 'Mejor no pidas nada por si acaso.',
                                score: 0,
                                feedback: 'No asesoras ni ofreces solucion.',
                                rubric: { seguridad: 3, personalizacion: 0, timing: 1, valor: 0, transparencia: 2 }
                            }
                        ]
                    },
                    {
                        situation: 'Pregunta si hay postre seguro.',
                        options: [
                            {
                                text: 'No se, mira la carta.',
                                score: 0,
                                feedback: 'Pierdes confianza y cierre.',
                                rubric: { seguridad: 1, personalizacion: 0, timing: 1, valor: 0, transparencia: 1 }
                            },
                            {
                                text: 'Te verifico postres compatibles y te recomiendo uno ligero.',
                                score: 100,
                                feedback: 'Muy bien. Mantienes seguridad y experiencia.',
                                rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 }
                            },
                            {
                                text: 'No pidas postre, mejor.',
                                score: 10,
                                feedback: 'Conservador, pero no asesoras.',
                                rubric: { seguridad: 3, personalizacion: 1, timing: 1, valor: 0, transparencia: 3 }
                            }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-4',
                title: 'Objecion Precio en Plato Premium',
                context: 'Cliente duda por precio al ver un suplemento en el principal.',
                steps: [
                    {
                        situation: 'Cliente: Es caro para lo que queria.',
                        options: [
                            { text: 'Pues es lo que vale.', score: 0, feedback: 'Respuesta defensiva.', rubric: { seguridad: 5, personalizacion: 0, timing: 1, valor: 0, transparencia: 2 } },
                            { text: 'Te entiendo. Si quieres, te propongo una alternativa similar mas ajustada.', score: 100, feedback: 'Excelente gestion de objecion.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 } },
                            { text: 'Es caro, pero pidelo igual que merece la pena.', score: 20, feedback: 'Presiona sin escuchar.', rubric: { seguridad: 5, personalizacion: 1, timing: 2, valor: 2, transparencia: 2 } }
                        ]
                    },
                    {
                        situation: 'El cliente mantiene presupuesto cerrado.',
                        options: [
                            { text: 'Entonces no te puedo ayudar.', score: 0, feedback: 'Corta la conversacion y la confianza.', rubric: { seguridad: 5, personalizacion: 0, timing: 2, valor: 0, transparencia: 2 } },
                            { text: 'Perfecto, te recomiendo esta opcion dentro de tu rango y con buen maridaje.', score: 100, feedback: 'Muy bien. Valor sin friccion.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 } },
                            { text: 'Te traigo la opcion premium y decides luego.', score: 10, feedback: 'Poco transparente.', rubric: { seguridad: 5, personalizacion: 1, timing: 2, valor: 1, transparencia: 1 } }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-5',
                title: 'Cliente con Prisa',
                context: 'Mesa de dos personas con 40 minutos disponibles.',
                steps: [
                    {
                        situation: 'Te dicen: Vamos justos de tiempo.',
                        options: [
                            { text: 'Vale, mirad la carta y me llamais.', score: 20, feedback: 'No lideras la situacion.', rubric: { seguridad: 5, personalizacion: 2, timing: 1, valor: 1, transparencia: 5 } },
                            { text: 'Perfecto. Os propongo dos opciones de salida rapida y os digo tiempos reales.', score: 100, feedback: 'Excelente control operativo.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 } },
                            { text: 'No puedo garantizar nada.', score: 0, feedback: 'Genera friccion innecesaria.', rubric: { seguridad: 5, personalizacion: 0, timing: 0, valor: 0, transparencia: 3 } }
                        ]
                    },
                    {
                        situation: 'Aceptan plato rapido. ¿Que sugieres?',
                        options: [
                            { text: 'Nada extra, mejor no complicar.', score: 30, feedback: 'Seguro, pero pierdes valor.', rubric: { seguridad: 5, personalizacion: 2, timing: 3, valor: 1, transparencia: 5 } },
                            { text: 'Si os encaja, os dejo cafe adelantado para ahorrar tiempo al final.', score: 100, feedback: 'Muy bien: extra util y contextual.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 } },
                            { text: 'Tomad entrante, principal y postre que da tiempo.', score: 0, feedback: 'No escuchas la restriccion.', rubric: { seguridad: 5, personalizacion: 0, timing: 0, valor: 1, transparencia: 3 } }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-6',
                title: 'No Quiero Alcohol',
                context: 'Cliente rechaza vino al pedir pescado.',
                steps: [
                    {
                        situation: 'Cliente: No tomo alcohol.',
                        options: [
                            { text: 'Bueno, entonces agua.', score: 20, feedback: 'Respuesta pobre y sin asesoramiento.', rubric: { seguridad: 5, personalizacion: 2, timing: 3, valor: 1, transparencia: 5 } },
                            { text: 'Perfecto. Te recomiendo un maridaje 0.0 con citricos que va genial con ese plato.', score: 100, feedback: 'Excelente alternativa sin friccion.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 } },
                            { text: 'Una copa no pasa nada.', score: 0, feedback: 'Inaceptable. No respetas preferencia.', rubric: { seguridad: 2, personalizacion: 0, timing: 1, valor: 0, transparencia: 0 } }
                        ]
                    },
                    {
                        situation: 'Acepta bebida sin alcohol. ¿Como cierras?',
                        options: [
                            { text: 'Perfecto y ya.', score: 40, feedback: 'Correcto, pero desaprovechado.', rubric: { seguridad: 5, personalizacion: 3, timing: 3, valor: 2, transparencia: 5 } },
                            { text: 'Si te apetece, te la traigo en formato grande para compartir.', score: 100, feedback: 'Muy bien: propuesta concreta y util.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 } },
                            { text: 'Mejor paso, no hay mas opciones.', score: 0, feedback: 'Cierra en falso.', rubric: { seguridad: 5, personalizacion: 0, timing: 1, valor: 0, transparencia: 3 } }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-7',
                title: 'Grupo Grande Compartiendo',
                context: 'Mesa de 8 personas con pedido desordenado.',
                steps: [
                    {
                        situation: 'Todos hablan a la vez y piden individual.',
                        options: [
                            { text: 'Anoto como pueda y ya vemos.', score: 10, feedback: 'Poco control y riesgo de errores.', rubric: { seguridad: 4, personalizacion: 1, timing: 1, valor: 1, transparencia: 3 } },
                            { text: 'Os propongo empezar con dos entrantes para compartir y luego cerramos principales.', score: 100, feedback: 'Excelente liderazgo de mesa.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 } },
                            { text: 'Decidid vosotros y vuelvo en diez minutos.', score: 20, feedback: 'Evitas conflicto, pero pierdes control.', rubric: { seguridad: 5, personalizacion: 2, timing: 1, valor: 1, transparencia: 5 } }
                        ]
                    },
                    {
                        situation: 'El grupo pregunta por bebida para todos.',
                        options: [
                            { text: 'Pedid copas sueltas.', score: 20, feedback: 'Ineficiente para grupo.', rubric: { seguridad: 5, personalizacion: 2, timing: 2, valor: 1, transparencia: 5 } },
                            { text: 'Para 8, os sale mejor botella o jarra. Os propongo dos opciones.', score: 100, feedback: 'Muy bien: ahorro y claridad.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 } },
                            { text: 'Pido la opcion mas cara para no quedar corto.', score: 0, feedback: 'No lees contexto ni presupuesto.', rubric: { seguridad: 5, personalizacion: 0, timing: 2, valor: 0, transparencia: 1 } }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-8',
                title: 'Cliente Habitual',
                context: 'Cliente recurrente que suele pedir siempre lo mismo.',
                steps: [
                    {
                        situation: 'Te dice: Lo de siempre.',
                        options: [
                            { text: 'Perfecto, sin comentar nada mas.', score: 40, feedback: 'Cumples, pero no aportas descubrimiento.', rubric: { seguridad: 5, personalizacion: 3, timing: 4, valor: 1, transparencia: 5 } },
                            { text: 'Genial. Hoy tenemos una variante que encaja con tu plato habitual. ¿Te cuento?', score: 100, feedback: 'Excelente personalizacion.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 } },
                            { text: 'No, hoy tienes que probar otra cosa.', score: 0, feedback: 'Forzas cambio y rompes confianza.', rubric: { seguridad: 5, personalizacion: 0, timing: 1, valor: 0, transparencia: 2 } }
                        ]
                    },
                    {
                        situation: 'Acepta escuchar recomendacion.',
                        options: [
                            { text: 'Te vendo directamente lo mas caro.', score: 10, feedback: 'No esta alineado con su perfil.', rubric: { seguridad: 5, personalizacion: 1, timing: 3, valor: 1, transparencia: 2 } },
                            { text: 'Mantengo su base y sugiero un complemento pequeño de alto encaje.', score: 100, feedback: 'Muy bien: upselling de bajo riesgo.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 } },
                            { text: 'Mejor no le digo nada.', score: 20, feedback: 'Conservador, pero con potencial perdido.', rubric: { seguridad: 5, personalizacion: 2, timing: 3, valor: 0, transparencia: 5 } }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-9',
                title: 'Turista Internacional',
                context: 'Cliente extranjero con dudas de idioma y de ingredientes.',
                steps: [
                    {
                        situation: 'Pregunta en ingles basico que recomiendas.',
                        options: [
                            { text: 'No hablo ingles, mira fotos.', score: 0, feedback: 'Rompe experiencia.', rubric: { seguridad: 4, personalizacion: 0, timing: 1, valor: 0, transparencia: 2 } },
                            { text: 'Uso frases simples y dos opciones claras con ingredientes principales.', score: 100, feedback: 'Excelente claridad operativa.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 } },
                            { text: 'Le hablo rapido en espanol tecnico.', score: 10, feedback: 'No comprueba entendimiento.', rubric: { seguridad: 3, personalizacion: 1, timing: 2, valor: 1, transparencia: 1 } }
                        ]
                    },
                    {
                        situation: 'Pide recomendacion de bebida local.',
                        options: [
                            { text: 'La mas cara de la carta.', score: 0, feedback: 'Sin contexto ni guia.', rubric: { seguridad: 5, personalizacion: 0, timing: 2, valor: 0, transparencia: 1 } },
                            { text: 'Le doy una opcion local en dos rangos de precio y maridaje.', score: 100, feedback: 'Muy bien: pedagogico y comercial.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 } },
                            { text: 'Que elija al azar.', score: 10, feedback: 'No ejerces rol de anfitrion.', rubric: { seguridad: 5, personalizacion: 0, timing: 2, valor: 0, transparencia: 4 } }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-10',
                title: 'Comida de Negocios',
                context: 'Mesa formal. Necesitan discrecion y eficiencia.',
                steps: [
                    {
                        situation: 'Hay reunion en curso y poca interaccion.',
                        options: [
                            { text: 'Interrumpo varias veces para vender postre y cafe.', score: 0, feedback: 'Timing inadecuado.', rubric: { seguridad: 5, personalizacion: 1, timing: 0, valor: 1, transparencia: 4 } },
                            { text: 'Espero pausa natural y hago una sugerencia corta y precisa.', score: 100, feedback: 'Excelente lectura de sala.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 } },
                            { text: 'No sugiero nada en toda la comida.', score: 30, feedback: 'Evitas riesgo, pero pierdes oportunidad.', rubric: { seguridad: 5, personalizacion: 2, timing: 3, valor: 0, transparencia: 5 } }
                        ]
                    },
                    {
                        situation: 'Piden cerrar rapido.',
                        options: [
                            { text: 'Traigo cuenta y ya.', score: 40, feedback: 'Correcto, pero sin valor adicional.', rubric: { seguridad: 5, personalizacion: 3, timing: 4, valor: 1, transparencia: 5 } },
                            { text: 'Ofrezco cafe para llevar y cierro cuenta en paralelo.', score: 100, feedback: 'Muy bien: extra util y sin friccion.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 } },
                            { text: 'Les pido que esperen para sugerir mas platos.', score: 0, feedback: 'Ignoras necesidad explicita.', rubric: { seguridad: 5, personalizacion: 0, timing: 0, valor: 0, transparencia: 2 } }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-11',
                title: 'Menu del Dia y Upgrade',
                context: 'Cliente pide menu del dia por precio.',
                steps: [
                    {
                        situation: 'Cliente: Quiero lo mas economico.',
                        options: [
                            { text: 'Entonces menu y listo.', score: 40, feedback: 'Aceptable, pero poco consultivo.', rubric: { seguridad: 5, personalizacion: 3, timing: 4, valor: 1, transparencia: 5 } },
                            { text: 'Perfecto. Dentro del menu te recomiendo la opcion con mejor relacion valor.', score: 100, feedback: 'Excelente ajuste al contexto.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 } },
                            { text: 'Te conviene mejor carta aunque sea mas caro.', score: 10, feedback: 'No respetas su criterio.', rubric: { seguridad: 5, personalizacion: 1, timing: 2, valor: 1, transparencia: 2 } }
                        ]
                    },
                    {
                        situation: '¿Hay algun extra que merezca la pena?',
                        options: [
                            { text: 'No, nada.', score: 20, feedback: 'Pierdes incremento potencial.', rubric: { seguridad: 5, personalizacion: 2, timing: 3, valor: 0, transparencia: 5 } },
                            { text: 'Si te apetece, por 2EUR puedes anadir postre casero o cafe especial.', score: 100, feedback: 'Muy bien: upselling transparente.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 } },
                            { text: 'Te anado automaticamente el extra.', score: 0, feedback: 'Mala practica.', rubric: { seguridad: 5, personalizacion: 0, timing: 2, valor: 1, transparencia: 0 } }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-12',
                title: 'Cliente Indeciso entre Dos Platos',
                context: 'Duda entre una opcion suave y otra intensa.',
                steps: [
                    {
                        situation: 'Te pregunta: ¿Cual me recomiendas?',
                        options: [
                            { text: 'El que quieras.', score: 0, feedback: 'No asesoras.', rubric: { seguridad: 5, personalizacion: 0, timing: 2, valor: 0, transparencia: 5 } },
                            { text: 'Depende: uno es suave y otro intenso. ¿Que te apetece hoy?', score: 100, feedback: 'Excelente guia por preferencia.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 } },
                            { text: 'El mas caro, siempre.', score: 0, feedback: 'Sesgo comercial agresivo.', rubric: { seguridad: 5, personalizacion: 0, timing: 2, valor: 1, transparencia: 1 } }
                        ]
                    },
                    {
                        situation: 'Elige el suave. ¿Como haces cross-sell?',
                        options: [
                            { text: 'No sugiero nada.', score: 20, feedback: 'Correcto pero bajo rendimiento.', rubric: { seguridad: 5, personalizacion: 2, timing: 3, valor: 0, transparencia: 5 } },
                            { text: 'Le sugiero una guarnicion y bebida que realcen ese perfil.', score: 100, feedback: 'Muy bien: coherencia de recomendacion.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 } },
                            { text: 'Le digo que cambie al intenso.', score: 0, feedback: 'Contradices su eleccion.', rubric: { seguridad: 5, personalizacion: 0, timing: 1, valor: 0, transparencia: 3 } }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-13',
                title: 'Takeaway con Upselling Etico',
                context: 'Pedido para llevar por telefono con ticket bajo.',
                steps: [
                    {
                        situation: 'Cliente pide solo principal.',
                        options: [
                            { text: 'Solo eso, adios.', score: 20, feedback: 'Servicio correcto, sin asesoramiento.', rubric: { seguridad: 5, personalizacion: 2, timing: 4, valor: 0, transparencia: 5 } },
                            { text: 'Si te encaja, por 3EUR puedes anadir bebida y patatas.', score: 100, feedback: 'Excelente propuesta clara y opcional.', rubric: { seguridad: 5, personalizacion: 4, timing: 5, valor: 5, transparencia: 5 } },
                            { text: 'Te anado combo por defecto.', score: 0, feedback: 'No transparente.', rubric: { seguridad: 5, personalizacion: 0, timing: 3, valor: 1, transparencia: 0 } }
                        ]
                    },
                    {
                        situation: 'El cliente duda por presupuesto.',
                        options: [
                            { text: 'Entonces nada.', score: 10, feedback: 'Cierre brusco.', rubric: { seguridad: 5, personalizacion: 1, timing: 3, valor: 0, transparencia: 4 } },
                            { text: 'Sin problema. Te mantengo el pedido base y te digo la opcion mas economica para proxima vez.', score: 100, feedback: 'Muy bien: cuidas relacion y futuro.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 } },
                            { text: 'Insisto en que compensa gastar mas.', score: 0, feedback: 'Presion innecesaria.', rubric: { seguridad: 5, personalizacion: 0, timing: 1, valor: 1, transparencia: 1 } }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-14',
                title: 'Prisa Detectada Sin Decirlo',
                context: 'Mesa de dos. Miran reloj, hablan poco y preguntan por tiempos, pero no verbalizan prisa.',
                steps: [
                    {
                        situation: 'Detectas senales de prisa no verbal. ¿Como abres?',
                        options: [
                            { text: 'Espero a que pidan y no digo nada.', score: 20, feedback: 'No lideras la situacion.', rubric: { seguridad: 5, personalizacion: 2, timing: 1, valor: 1, transparencia: 5 } },
                            { text: 'Os veo con ritmo rapido. Si os encaja, os propongo dos opciones agiles.', score: 100, feedback: 'Excelente lectura y proactividad.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 } },
                            { text: 'Hoy todo tarda bastante.', score: 0, feedback: 'Generas friccion y ansiedad.', rubric: { seguridad: 5, personalizacion: 0, timing: 0, valor: 0, transparencia: 2 } }
                        ]
                    },
                    {
                        situation: 'Aceptan recomendacion rapida. ¿Que haces con el upselling?',
                        options: [
                            { text: 'Ofrezco entrante, principal, postre y cafe.', score: 0, feedback: 'Sobrecargas una mesa con prisa.', rubric: { seguridad: 5, personalizacion: 0, timing: 0, valor: 1, transparencia: 3 } },
                            { text: 'Solo un extra util: cafe adelantado o bebida para llevar.', score: 100, feedback: 'Perfecto: valor sin friccion.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 } },
                            { text: 'No ofrezco nada por miedo a molestar.', score: 30, feedback: 'Seguro, pero bajo rendimiento.', rubric: { seguridad: 5, personalizacion: 2, timing: 3, valor: 0, transparencia: 5 } }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-15',
                title: 'Barra y Terraza en Alta Rotacion',
                context: 'Servicio intenso: barra llena y terraza activa. Necesitas vender sin frenar ritmo.',
                steps: [
                    {
                        situation: 'Tres clientes piden rapido en barra. ¿Como recomiendas?',
                        options: [
                            { text: 'Explico toda la carta en detalle.', score: 0, feedback: 'Demasiado largo para ese contexto.', rubric: { seguridad: 5, personalizacion: 1, timing: 0, valor: 1, transparencia: 5 } },
                            { text: 'Doy una recomendacion principal y un complemento breve.', score: 100, feedback: 'Excelente formato de alta rotacion.', rubric: { seguridad: 5, personalizacion: 4, timing: 5, valor: 5, transparencia: 5 } },
                            { text: 'No recomiendo nada para acabar antes.', score: 30, feedback: 'Agil, pero pierdes conversion.', rubric: { seguridad: 5, personalizacion: 2, timing: 4, valor: 0, transparencia: 5 } }
                        ]
                    },
                    {
                        situation: 'En terraza te piden algo rapido para compartir.',
                        options: [
                            { text: 'Les digo que elijan ellos sin orientar.', score: 20, feedback: 'Falta liderazgo de mesa.', rubric: { seguridad: 5, personalizacion: 2, timing: 3, valor: 1, transparencia: 5 } },
                            { text: 'Propongo dos opciones de salida agil y cierre facil.', score: 100, feedback: 'Muy bien: claridad + ritmo.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 } },
                            { text: 'Sugiero la opcion mas cara sin contexto.', score: 0, feedback: 'No hay encaje con situacion.', rubric: { seguridad: 5, personalizacion: 0, timing: 2, valor: 0, transparencia: 1 } }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-16',
                title: 'Pico de Servicio con Retrasos',
                context: 'Cocina va con demora. Debes sostener experiencia y conversion con tiempos reales.',
                steps: [
                    {
                        situation: 'Mesa pregunta cuanto tardara su pedido.',
                        options: [
                            { text: 'Digo 10 minutos sin confirmar.', score: 0, feedback: 'Promesa arriesgada en pico.', rubric: { seguridad: 5, personalizacion: 1, timing: 1, valor: 1, transparencia: 0 } },
                            { text: 'Doy tiempo real y propongo opcion mas agil si prefieren.', score: 100, feedback: 'Perfecto: control y alternativa.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 } },
                            { text: 'Evito responder y me voy.', score: 0, feedback: 'Rompe confianza inmediatamente.', rubric: { seguridad: 5, personalizacion: 0, timing: 0, valor: 0, transparencia: 0 } }
                        ]
                    },
                    {
                        situation: 'Mientras esperan, ¿que haces?',
                        options: [
                            { text: 'No hago seguimiento hasta servir.', score: 20, feedback: 'Bajo control de experiencia.', rubric: { seguridad: 5, personalizacion: 2, timing: 1, valor: 0, transparencia: 4 } },
                            { text: 'Hago seguimiento corto y ajusto sugerencia a tiempo disponible.', score: 100, feedback: 'Excelente gestion en pico.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 } },
                            { text: 'Insisto en vender postre desde ya.', score: 0, feedback: 'Timing inadecuado con demora activa.', rubric: { seguridad: 5, personalizacion: 0, timing: 0, valor: 1, transparencia: 2 } }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-17',
                title: 'Recuperacion Tras Error de Servicio',
                context: 'Se sirvio plato equivocado y la mesa esta molesta.',
                steps: [
                    {
                        situation: 'Cliente molesto por comanda incorrecta. ¿Primera respuesta?',
                        options: [
                            { text: 'Fue cosa de cocina, ahora lo miran.', score: 0, feedback: 'Derivas culpa y escalas tension.', rubric: { seguridad: 5, personalizacion: 0, timing: 1, valor: 0, transparencia: 1 } },
                            { text: 'Perdona, lo corrijo ahora mismo y te confirmo tiempo real.', score: 100, feedback: 'Muy bien: responsabilidad y solucion.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 3, transparencia: 5 } },
                            { text: 'Toca esperar, estamos llenos.', score: 0, feedback: 'Respuesta defensiva.', rubric: { seguridad: 5, personalizacion: 0, timing: 0, valor: 0, transparencia: 2 } }
                        ]
                    },
                    {
                        situation: 'Tras corregir, ¿como cierras?', 
                        options: [
                            { text: 'Sirvo y me voy sin seguimiento.', score: 20, feedback: 'Solucion tecnica sin cierre emocional.', rubric: { seguridad: 5, personalizacion: 1, timing: 2, valor: 0, transparencia: 4 } },
                            { text: 'Verifico que este perfecto y agradezco la paciencia.', score: 100, feedback: 'Recuperacion completa.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 3, transparencia: 5 } },
                            { text: 'Evito volver para no incomodar.', score: 0, feedback: 'Dejas la experiencia abierta en negativo.', rubric: { seguridad: 5, personalizacion: 0, timing: 0, valor: 0, transparencia: 1 } }
                        ]
                    }
                ],
                xp: 30
            },
            {
                id: 'rp-18',
                title: 'Cierre con Fidelizacion',
                context: 'Comida terminada. Momento de despedida para aumentar probabilidad de retorno.',
                steps: [
                    {
                        situation: 'La mesa pide cuenta tras buena experiencia. ¿Que dices?',
                        options: [
                            { text: 'Aqui la cuenta.', score: 20, feedback: 'Correcto, pero frio.', rubric: { seguridad: 5, personalizacion: 1, timing: 3, valor: 0, transparencia: 5 } },
                            { text: 'Gracias por venir. Si vuelves, pideme y te recomiendo algo en tu linea.', score: 100, feedback: 'Excelente cierre relacional.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 3, transparencia: 5 } },
                            { text: 'A ver si la proxima gastais mas.', score: 0, feedback: 'Rompe la experiencia final.', rubric: { seguridad: 5, personalizacion: 0, timing: 0, valor: 0, transparencia: 0 } }
                        ]
                    },
                    {
                        situation: 'Preguntan que recomendarias para una proxima visita.',
                        options: [
                            { text: 'Depende, ya veremos.', score: 20, feedback: 'Pierdes oportunidad de recuerdo.', rubric: { seguridad: 5, personalizacion: 2, timing: 3, valor: 1, transparencia: 5 } },
                            { text: 'Os reservo mentalmente una recomendacion concreta para la proxima.', score: 100, feedback: 'Muy bien: activas retorno.', rubric: { seguridad: 5, personalizacion: 5, timing: 5, valor: 4, transparencia: 5 } },
                            { text: 'No se, mirad la carta otro dia.', score: 0, feedback: 'Cierre plano sin fidelizacion.', rubric: { seguridad: 5, personalizacion: 0, timing: 2, valor: 0, transparencia: 3 } }
                        ]
                    }
                ],
                xp: 30
            }
        ]
    },

    quiz: {
        fundamentos: [
            {
                id: 'quiz-fund-1',
                question: '¿Cual es el objetivo principal de la venta sugestiva?',
                options: [
                    'Aumentar la cuenta del cliente a toda costa',
                    'Mejorar la experiencia del cliente mientras se incrementa el ticket',
                    'Vender los platos mas caros',
                    'Presionar al cliente para que gaste mas'
                ],
                correct: 1,
                explanation: 'El objetivo es mejorar la experiencia del cliente, no solo aumentar ventas.'
            },
            {
                id: 'quiz-fund-2',
                question: '¿Que es mas efectivo al hacer una sugerencia?',
                options: [
                    '¿Quieren algo de beber?',
                    'Tenemos bebidas',
                    '¿Les apetece comenzar con un mojito de frutos rojos?',
                    '¿Algo mas?'
                ],
                correct: 2,
                explanation: 'Las sugerencias especificas son mucho mas efectivas que preguntas genericas.'
            },
            {
                id: 'quiz-fund-3',
                question: 'Si un cliente dice no claramente, ¿que debes hacer?',
                options: [
                    'Insistir al menos 2 veces mas',
                    'Respetar su decision y continuar con profesionalismo',
                    'Ofrecer algo mas barato sin preguntar',
                    'Preguntar por que no quiere'
                ],
                correct: 1,
                explanation: 'Respetar el no mantiene una buena experiencia.'
            },
            {
                id: 'quiz-fund-4',
                question: '¿Cuando es el mejor momento para sugerir postres?',
                options: [
                    'Al inicio de la comida',
                    'Durante el plato principal',
                    'Despues de retirar los platos principales',
                    'Cuando traes la cuenta'
                ],
                correct: 2,
                explanation: 'El timing optimo es tras retirar principales.'
            },
            {
                id: 'quiz-fund-5',
                question: 'Si no estas seguro de un alergeno en un plato, ¿que haces?',
                options: [
                    'Das una respuesta aproximada para no hacer esperar',
                    'Verificas con cocina y respondes con informacion exacta',
                    'Asumes que no pasa nada por una pequena traza',
                    'Recomiendas otro plato sin explicar'
                ],
                correct: 1,
                explanation: 'En seguridad alimentaria no se improvisa.'
            },
            {
                id: 'quiz-fund-6',
                question: '¿Cual es el orden correcto con cliente con restriccion alimentaria?',
                options: [
                    'Upselling, cierre rapido, validacion',
                    'Seguridad, experiencia, upselling compatible',
                    'Precio, urgencia, escasez',
                    'Anclaje de precio y cierre'
                ],
                correct: 1,
                explanation: 'Primero seguridad, luego experiencia y despues ticket incremental compatible.'
            },
            {
                id: 'quiz-fund-7',
                question: '¿Que practica es etica en venta sugestiva?',
                options: [
                    'Ocultar suplemento para evitar rechazo',
                    'Insistir tras un no claro',
                    'Presentar extra con su valor y precio transparente',
                    'Recomendar siempre la opcion mas cara'
                ],
                correct: 2,
                explanation: 'La transparencia sostiene la confianza y recurrencia.'
            },
            {
                id: 'quiz-fund-8',
                question: 'Ante objecion de precio, ¿que opcion es mejor?',
                options: [
                    'Defenderte y cortar la conversacion',
                    'Validar objecion y ofrecer alternativa de valor',
                    'Forzar el premium con urgencia',
                    'No responder'
                ],
                correct: 1,
                explanation: 'Validar y orientar mantiene conversion y experiencia.'
            },
            {
                id: 'quiz-fund-9',
                question: 'Cliente con prisa: ¿como vender bien?',
                options: [
                    'Ofrecer todo el menu completo',
                    'No sugerir nada en absoluto',
                    'Proponer pocas opciones de salida rapida y un extra util',
                    'Ignorar su limitacion de tiempo'
                ],
                correct: 2,
                explanation: 'Con prisa, menos opciones y mas precision.'
            },
            {
                id: 'quiz-fund-10',
                question: 'Si cliente no quiere alcohol, ¿que haces?',
                options: [
                    'Insistir en que pruebe una copa',
                    'Ofrecer maridaje sin alcohol coherente con su plato',
                    'Cerrar mesa sin bebida',
                    'Asumir agua y seguir'
                ],
                correct: 1,
                explanation: 'Respetar preferencia y aportar alternativa eleva experiencia.'
            },
            {
                id: 'quiz-fund-11',
                question: '¿Que define un buen cross-sell?',
                options: [
                    'Que sea caro',
                    'Que tenga margen alto sin importar contexto',
                    'Que encaje con perfil, momento y objetivo del cliente',
                    'Que lo pida cocina'
                ],
                correct: 2,
                explanation: 'El encaje contextual manda sobre el precio absoluto.'
            },
            {
                id: 'quiz-fund-12',
                question: 'En grupo grande, primera accion recomendada:',
                options: [
                    'Esperar a que hablen entre ellos',
                    'Tomar pedido individual desordenado',
                    'Liderar con propuesta de compartir y secuencia',
                    'Sugerir lo mas caro para todos'
                ],
                correct: 2,
                explanation: 'El liderazgo de secuencia reduce friccion y mejora ticket.'
            },
            {
                id: 'quiz-fund-13',
                question: '¿Que frase protege mejor la confianza del cliente?',
                options: [
                    'Creo que no lleva alergeno',
                    'No te preocupes, nunca pasa nada',
                    'Lo confirmo con cocina y vuelvo con respuesta exacta',
                    'Eso depende de cada persona'
                ],
                correct: 2,
                explanation: 'Verificacion y exactitud son obligatorias en temas de seguridad.'
            }
        ]
    },

    phraseTraining: {
        categories: [
            {
                category: 'Bebidas Iniciales',
                phrases: [
                    {
                        front: 'Cliente se sienta',
                        back: '¿Les apetece comenzar con un coctel de la casa? Nuestro mojito de frutos rojos es muy refrescante.'
                    },
                    {
                        front: 'Cliente pide cerveza',
                        back: 'Perfecto. ¿Prefieren barril o una artesanal local muy especial?'
                    },
                    {
                        front: 'Grupo de 4 personas',
                        back: 'Para cuatro, una botella suele salir mejor que copas sueltas. Tengo un Tempranillo excelente.'
                    }
                ]
            },
            {
                category: 'Aperitivos',
                phrases: [
                    {
                        front: 'Sugerir aperitivo',
                        back: 'Como aperitivo para compartir, os recomiendo nuestros bocaditos del chef para abrir apetito.'
                    },
                    {
                        front: 'Cliente indeciso',
                        back: 'Si os ayuda, podeis empezar con el trio de ceviches y probar varios perfiles.'
                    }
                ]
            },
            {
                category: 'Postres',
                phrases: [
                    {
                        front: 'Cliente dice estoy lleno',
                        back: 'Lo entiendo. Si os apetece algo ligero, el sorbete de limon funciona muy bien al final.'
                    },
                    {
                        front: 'Sugerir postre',
                        back: 'Si habeis dejado hueco, el volcan de chocolate sale espectacular con centro fundido.'
                    }
                ]
            },
            {
                category: 'Alergenos y Restricciones',
                phrases: [
                    {
                        front: 'Cliente informa alergia',
                        back: 'Gracias por avisar. Lo verifico con cocina y te propongo opciones seguras ahora mismo.'
                    },
                    {
                        front: 'Cliente pregunta por trazas',
                        back: 'Prefiero darte una respuesta exacta: lo confirmo y vuelvo en un minuto.'
                    },
                    {
                        front: 'Upselling seguro',
                        back: 'Dentro de opciones compatibles, este plato encaja muy bien y lo podemos completar con guarnicion segura.'
                    }
                ]
            },
            {
                category: 'Objeciones Avanzadas',
                phrases: [
                    {
                        front: 'Objecion precio',
                        back: 'Te entiendo. Si prefieres ajustar presupuesto, te recomiendo esta alternativa con perfil parecido.'
                    },
                    {
                        front: 'Objecion tiempo',
                        back: 'Si vais con prisa, os propongo dos platos de salida rapida y cierro cafe al final para ahorrar tiempo.'
                    },
                    {
                        front: 'No quiero alcohol',
                        back: 'Perfecto. Tenemos maridajes sin alcohol con mucho sabor para ese plato.'
                    },
                    {
                        front: 'Duda entre dos platos',
                        back: 'Te ayudo rapido: este es mas suave y este mas intenso. ¿Que te apetece hoy?'
                    },
                    {
                        front: 'Cliente habitual',
                        back: 'Si te apetece variar, hoy tenemos una version que encaja con lo que sueles pedir.'
                    },
                    {
                        front: 'Objecion presupuesto cerrado',
                        back: 'Perfecto, te mantengo dentro de rango y te recomiendo la opcion con mejor relacion valor.'
                    },
                    {
                        front: 'Objecion no me convence',
                        back: 'Sin problema. ¿Prefieres algo mas suave o mas intenso? Te acoto dos opciones rapidas.'
                    },
                    {
                        front: 'Objecion no tengo hambre',
                        back: 'Te entiendo. Si te apetece algo ligero, tengo una opcion pequena que suele encajar muy bien.'
                    },
                    {
                        front: 'Objecion no se si me gustara',
                        back: 'Si quieres ir sobre seguro, esta opcion es la mas equilibrada y suele gustar mucho.'
                    },
                    {
                        front: 'Objecion no quiero postre',
                        back: 'Perfecto. Si os encaja, os ofrezco solo un cierre ligero como sorbete o cafe.'
                    }
                ]
            },
            {
                category: 'Prisa Detectada (No Verbal)',
                phrases: [
                    {
                        front: 'Miran reloj varias veces',
                        back: 'Os veo con ritmo rapido. Si os encaja, os recomiendo dos opciones de salida agil.'
                    },
                    {
                        front: 'Preguntan cuanto tarda',
                        back: 'Para ahorraros tiempo, esta opcion sale en X minutos y os puede encajar muy bien.'
                    },
                    {
                        front: 'No quieren entrante',
                        back: 'Perfecto. Vamos directo a principal rapido y, si os encaja, os dejo cafe adelantado.'
                    },
                    {
                        front: 'Respuestas muy cortas',
                        back: 'Os lo pongo facil: opcion A mas ligera, opcion B mas contundente. ¿Cual os apetece?'
                    },
                    {
                        front: 'Mesa mirando salida',
                        back: 'Si vais justos, os monto una combinacion agil para que comais bien y salgais a tiempo.'
                    },
                    {
                        front: 'Piden cuenta casi al terminar',
                        back: 'Os la preparo ya. Si quereis, os dejo cafe para llevar y no perdeis ni un minuto.'
                    },
                    {
                        front: 'Tono de urgencia sin decirlo',
                        back: 'Sin problema, vamos en modo rapido: os propongo lo mas agil y os marco tiempos reales.'
                    },
                    {
                        front: 'Quieren cerrar rapido',
                        back: 'Os cierro en paralelo. Mientras, os puedo dejar una opcion final rapida si os apetece.'
                    }
                ]
            },
            {
                category: 'Barra y Terraza',
                phrases: [
                    {
                        front: 'Cliente de barra con prisa',
                        back: 'Si vas rapido, te recomiendo esta opcion de salida agil y te la dejo lista ya.'
                    },
                    {
                        front: 'Mesa de terraza pidiendo orientacion',
                        back: 'Os lo pongo facil: dos opciones para compartir, una mas ligera y otra mas contundente.'
                    },
                    {
                        front: 'Alta rotacion en hora punta',
                        back: 'Para no haceros esperar, os propongo una combinacion rapida y cerramos en un momento.'
                    },
                    {
                        front: 'Piden bebida de forma dispersa',
                        back: 'Si os encaja, os propongo formato para compartir y os sale mas comodo.'
                    },
                    {
                        front: 'Cliente indeciso en barra',
                        back: 'Te recomiendo esta opcion, sale rapido y funciona muy bien para este momento.'
                    }
                ]
            },
            {
                category: 'Recuperacion y Fidelizacion',
                phrases: [
                    {
                        front: 'Error de comanda',
                        back: 'Perdona, lo corrijo ahora mismo y te confirmo tiempo real.'
                    },
                    {
                        front: 'Demora en cocina',
                        back: 'Gracias por la paciencia. Estamos en ello y te doy un tiempo exacto ahora.'
                    },
                    {
                        front: 'Seguimiento tras incidencia',
                        back: '¿Ahora esta todo perfecto? Quiero asegurarme de que lo disfrutas bien.'
                    },
                    {
                        front: 'Cierre de visita positiva',
                        back: 'Gracias por venir. Si vuelves, pideme y te preparo una recomendacion en tu linea.'
                    },
                    {
                        front: 'Invitacion a regresar',
                        back: 'La proxima te recomiendo un plato que creo que te va a encantar.'
                    }
                ]
            }
        ]
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXERCISES_DATA;
}
