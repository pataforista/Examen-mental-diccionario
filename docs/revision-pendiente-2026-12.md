# Revisión pendiente: términos que cambiaron después de tu firma

Generado el 2026-12-08 con `npm run validate`. Cada término lo firmaste y después cambió su contenido, así que la app ya **no** muestra el sello «Revisado clínicamente» en esas fichas.

Por cada término verás solo los campos que cambiaron, con lo que firmaste («Antes») y lo actual («Ahora»).

## Cómo cerrarlo

1. Lee cada término. Si algo no te convence, corrígelo en su archivo de `lexicon/terms/`.
2. Firma los que apruebes (puedes poner varios ID en una sola orden):

```bash
npm run term:review -- ID1 ID2 ID3 --por "Dr. Cesar Celada"
npm run build:lexicon
```

Resumen de campos cambiados: Definición clínica 21 · Exclusiones 4 · Notas docentes 16 · Codificación (mappings) 16 · Alertas 15 · Errores cognitivos 1.

Todos los ID, para firmarlos juntos si los apruebas completos:

```
AFF_001 AKT_001 APP_005 ARC_004 CAT_004 CNS_001 CNS_004 CNS_008 CNS_009 CNS_010 CNS_011 COG_002 DEL_002 DEL_003 DEL_006 DEL_009 DEL_012 DEL_013 DEL_014 DEL_016 DEL_018 DEL_020 DEL_023 DEL_024 DEL_025 DEL_026 DEL_030 DEL_031 HIS_005 HIS_007 HIS_008 INS_011 MEM_001 MEM_010 MEM_011 MEM_013 MEM_018 MEM_025 MEM_029 MEM_030 MOT_011 MOT_012 NEG_001 NEG_002 NEG_003 NEU_008 PER_007 PER_008 PER_009 PER_012 PER_015 PER_017 PER_018 PER_019 PER_022 PER_023 SELF_001 SELF_006 SELF_007 SPE_009 TALD_014 TALD_015 VOL_004
```

---

## AFF_001 · Afecto constreñido

Firmado el 2026-11-29. Cambió: Definición clínica, Exclusiones.

### Definición clínica

**core**

- Antes: Reducción del rango e intensidad afectiva, menos severa que el embotamiento.
- Ahora: Reducción leve del rango y de la intensidad de la expresión afectiva, menos marcada que en el embotamiento.


### Exclusiones

**Quitado:**

- term_id: AFF_015 · canonical_name: Embotamiento afectivo · reason: En el embotamiento la intensidad y reactividad están marcadamente reducidas; en el constreñido se conservan. · ref_status: forward

**Añadido:**

- term_id: AFF_015 · canonical_name: Embotamiento afectivo · reason: En el embotamiento la reducción de la intensidad y de la reactividad es marcada; en el afecto constreñido la reducción es leve y predomina la del rango. · ref_status: forward


---

## CNS_001 · Anergia

Firmado el 2026-12-04. Cambió: Definición clínica.

### Definición clínica

**core**

- Antes: Anergia se distingue clínicamente como el reporte de una falta paralizante y globalizada de energía física, vigor vital y fuerza interna necesaria para operar el curso diario de vivir (tanto en funciones mentales como corporales estamina-dependientes), sintiéndose inerme y agotado de raíz. Diferenciarlo de la anhedonia y de la apatía; esto no involucra inicialmente el interés, el anhelo o el aprecio o motivación hacia una meta, sino la absoluta sensación de carestía del 'combustible orgánico-psicológico' fisiológico requerido para realizarla. Síntoma de núcleo neurovegetativo de Depresiones (típicas y atípicas, junto con hipersomnia y letargo en Atípicas como plomización de los miembros –'leaden paralysis'–) y de Esquizofrenias.
- Ahora: Falta global y persistente de energía física y mental, que el paciente vive como agotamiento incluso ante esfuerzos mínimos. A diferencia de la apatía y la anhedonia, no está reducido el interés ni la capacidad de disfrutar, sino el vigor necesario para actuar. Síntoma neurovegetativo de la depresión (en la atípica puede acompañarse de hipersomnia y pesadez de plomo en los miembros) y frecuente en la esquizofrenia.


---

## CNS_004 · Estados oniroides / hipnagógicos patológicos

Firmado el 2026-12-04. Cambió: Definición clínica, Exclusiones.

### Definición clínica

**core**

- Antes: Estado de transición vigilia-sueño que se apodera patológicamente de la conciencia temporal sin llegar a dominarla en el pleno sueño profundo, provocando alucinaciones altamente vividas frecuentemente microzoopsias complejas de parásitos o alucinaciones táctiles terroríficas y alucinaciones de forma/movimiento antes de quedar plenamente dormido e intercalando fallas bruscas somnolientas que generan terror pánico (ej: parálisis del sueño patológica y vívida disrruptiva acompañando a este fenómeno en Narcolepsias u orgánico disociativo en Ansiedades o TEPT o de intoxicación-interrupción abstinencial por Alcoholismo previo o dependencias a Gabaérgicos).
- Ahora: Alteración de la conciencia en la transición entre vigilia y sueño en la que irrumpen alucinaciones muy vívidas, sobre todo visuales y táctiles (p. ej. animales pequeños o parásitos), a menudo con terror y, a veces, parálisis del sueño. Se observa en narcolepsia, privación de sueño, trastornos de ansiedad y TEPT, y en la abstinencia de alcohol o de sedantes GABAérgicos.


### Exclusiones

**Quitado:**

- term_id: MEM_022 · canonical_name: Onirismo · reason: Su cualidad temporal subyace estricto al momento liminar al descanso y puede el individuo mantener recordatorios fidedignos vividos y precisos a posteriori muy dolorosos en la cognición despierta.

**Añadido:**

- term_id: MEM_022 · canonical_name: Onirismo · reason: Los estados oniroides se limitan a la transición entre vigilia y sueño y el paciente suele recordarlos con nitidez; el onirismo es una vivencia alucinatoria de tipo onírico en plena vigilia, típica del delirium (p. ej. delirium tremens).


---

## CNS_008 · Moria

Firmado el 2026-12-04. Cambió: Definición clínica.

### Definición clínica

**core**

- Antes: Afectación compleja del nivel funcional pero primariamente un trastorno comportamental / estado global del Yo donde predominan crónicamente una jocosidad inadaptada, superficial, fatua y persistente, caracterizada por la producción repetitiva de bromas insípidas, pueriles o de pobre gracia acompañadas de desinhibición franca y afecto inapropiado sin contenido de ánimo maníaco estricto verdadero ni componentes proactivos del mismo (no es manía primaria). Muy correlativa de lesión neurológica frontal/prefrontal focal (Etiologías típicas en demencia FrontoTemporal, Meningiomas frontales u orbitofrontales, Trauma o EM).
- Ahora: Jocosidad persistente, pueril y superficial, con bromas insípidas o fuera de lugar, desinhibición y afecto inapropiado, sin el aumento de energía ni el ánimo expansivo de la manía. Se asocia a lesiones frontales u orbitofrontales: demencia frontotemporal, tumores (p. ej. meningiomas), traumatismos o esclerosis múltiple.


---

## CNS_009 · Síncope

Firmado el 2026-12-03. Cambió: Definición clínica.

### Definición clínica

**core**

- Antes: Episodio súbito, transitorio y autolimitado de pérdida de la conciencia (con abolición transitoria del tono postural), producto de una hipoperfusión cerebral global y reversible (síncope reflejo neuromediado, vasovagal, arritmias, hipotensión ortostática). Generalmente recupera total lucidez en minutos u horas sin confusión prolongada intercurrente.
- Ahora: Episodio súbito, transitorio y autolimitado de pérdida de la conciencia (con abolición transitoria del tono postural), producto de una hipoperfusión cerebral global y reversible (síncope reflejo neuromediado, vasovagal, arritmias, hipotensión ortostática). La recuperación es espontánea y completa en segundos o pocos minutos, sin confusión prolongada; una recuperación lenta o con confusión sostenida orienta a crisis epiléptica u otra causa.


---

## CNS_010 · Trance

Firmado el 2026-12-04. Cambió: Definición clínica.

### Definición clínica

**core**

- Antes: Modificación transitoria del nivel y contenido de conciencia de inicio relativamente súbito, en la cual se pierde de forma focal el sentido de la identidad personal basal, con o sin limitación de la motricidad espontánea, en donde la persona entra al influjo focal y concentrado hiper-estrecho en un mandato (hipnosis), estímulo rítmico (danza ritual), místico (espiritual) o sugestión, perdiendo responsividad normal con el resto de estímulos periféricos del ambiente y a menudo cursando con obediencia automática o acciones estereotipadas preestablecidas. Es cultural e inintencionalmente auto o co-inducido en su mayor parte de eventos no patológicos (normal si el contexto lo espera y justifica y es controlado y reversible a voluntad de grupo; patológico si involuntario, reiterativo, disruptivo o crónico amnésico –Fuga Disociativa Severa/Trastorno de Posesión–)
- Ahora: Alteración transitoria de la conciencia, de inicio relativamente brusco, con estrechamiento del campo de atención hacia un foco (una sugestión, un ritmo, una vivencia religiosa), menor respuesta al resto del entorno y pérdida parcial del sentido habitual de identidad; puede haber movimientos o conductas automáticas y amnesia parcial. Es normal cuando ocurre en un contexto cultural o religioso que lo espera y es voluntario y reversible; es patológico cuando es involuntario, recurrente, causa malestar o deterioro (trastorno de trance o de trance de posesión).


---

## DEL_002 · BLIPS

Firmado el 2026-11-28. Cambió: Definición clínica, Notas docentes.

### Definición clínica

**core**

- Antes: Episodios psicóticos breves y autolimitados o interrupciones transitorias del curso de pensamiento.
- Ahora: Síntomas psicóticos francos, breves (menos de una semana) e intermitentes que remiten espontáneamente sin tratamiento antipsicótico (Brief Limited Intermittent Psychotic Symptoms; criterio de alto riesgo clínico de psicosis en PACE/CAARMS).


### Notas docentes

**Quitado:**

- Describir blips with fenomenología y curso temporal.
- Corroborar con entrevista clínica and observación conductual.

**Añadido:**

- Describir blips con fenomenología y curso temporal.
- Corroborar con entrevista clínica y observación conductual.


---

## DEL_003 · Celotipia (Síndrome de Otelo)

Firmado el 2026-11-28. Cambió: Definición clínica.

### Definición clínica

**core**

- Antes: Delirio de infidelidad de la pareja sin base real.
- Ahora: Convicción delirante de infidelidad de la pareja, sostenida por inferencias anómalas e irreductible a la argumentación; lo que la define es la vía de la creencia, no su falsedad (la pareja puede de hecho ser infiel).


---

## HIS_005 · Ninfomanía / Satiriasis

Firmado el 2026-12-04. Cambió: Definición clínica, Alertas.

### Definición clínica

**core**

- Antes: Términos históricos (siglos XVIII-XIX) para describir un deseo sexual incontrolable, excesivo y patológico en mujeres (nimfomanía) y hombres (satiriasis). Considerados hoy dentro de los trastornos del control de impulsos o la hipersexualidad (compulsión sexual).
- Ahora: Términos históricos (siglos XVIII-XIX) para describir un deseo sexual incontrolable, excesivo y patológico en mujeres (ninfomanía) y hombres (satiriasis). Considerados hoy dentro de los trastornos del control de impulsos o la hipersexualidad (compulsión sexual).


### Alertas

**Quitado:**

- type: historical_note · message: Términos en desuso por su carga moral y de género. En CIE-11 se usa 'trastorno de control de impulsos con hipersexualidad' o 'compulsión sexual'.

**Añadido:**

- type: historical_note · message: Términos en desuso por su carga moral y de género. En la CIE-11 el cuadro clínico vigente es el trastorno por comportamiento sexual compulsivo (6C72), dentro de los trastornos del control de impulsos.


---

## HIS_007 · Locura lúcida

Firmado el 2026-12-04. Cambió: Definición clínica, Alertas.

### Definición clínica

**core**

- Antes: Concepto de Pinel (manie sans délire) que describía a pacientes con conducta desordenada e impulsiva, sin alteración de las facultades intelectuales ni delirios. Precursor del trastorno antisocial de la personalidad y de los trastornos del control de impulsos.
- Ahora: Término de Ulysse Trélat (La folie lucide, 1861), heredero de la «manía sin delirio» de Pinel (1801), que describía a pacientes con conducta desordenada e impulsiva, sin alteración de las facultades intelectuales ni delirios. Precursor del trastorno antisocial de la personalidad y de los trastornos del control de impulsos.


### Alertas

**Quitado:**

- type: historical_note · message: Término histórico, reemplazado por 'moral insanity' (Prichard) y luego por trastornos de personalidad.

**Añadido:**

- type: historical_note · message: Término histórico. La línea conceptual va de la manía sin delirio de Pinel (1801) a la moral insanity de Prichard (1835) y a la folie lucide de Trélat (1861), y luego a los trastornos de personalidad.


---

## HIS_008 · Esquizofrenia simple (concepto histórico)

Firmado el 2026-12-04. Cambió: Definición clínica.

### Definición clínica

**core**

- Antes: Subtipo de esquizofrenia descrito por Bleuler que se caracterizaba por un inicio insidioso, predominio de síntomas negativos (abulia, anhedonia, retraimiento) sin episodios psicóticos francos. Eliminado de las clasificaciones modernas (DSM-5, CIE-11) por falta de especificidad y solapamiento con otros trastornos.
- Ahora: Subtipo de esquizofrenia descrito por Diem (1903) e incorporado por Bleuler, que se caracterizaba por un inicio insidioso, predominio de síntomas negativos (abulia, anhedonia, retraimiento) sin episodios psicóticos francos. Eliminado de las clasificaciones modernas (DSM-5, CIE-11) por falta de especificidad y solapamiento con otros trastornos.


---

## MEM_010 · Criptomnesia

Firmado el 2026-12-04. Cambió: Definición clínica.

### Definición clínica

**core**

- Antes: Fenómeno por el cual el sujeto recuerda como propio y original algo que en realidad había visto, leído o escuchado previamente, sin awareness de la fuente. No es plagio intencional. Puede ocurrir en sujetos sanos bajo carga cognitiva alta.
- Ahora: Fenómeno por el cual el sujeto recuerda como propio y original algo que en realidad había visto, leído o escuchado previamente, sin conciencia de la fuente. No es plagio intencional. Puede ocurrir en sujetos sanos bajo carga cognitiva alta.


---

## MEM_011 · Delirium

Firmado el 2026-12-03. Cambió: Definición clínica.

### Definición clínica

**core**

- Antes: Síndrome neurocognitivo agudo caracterizado por inatención, alteración del nivel de conciencia, inicio agudo y curso fluctuante. Siempre secundario a causa médica identificable (metabólica, infecciosa, tóxica, etc.). Criterios DSM-5: inatención + alteración de cognición + inicio agudo + fluctuación + causa médica.
- Ahora: Síndrome neurocognitivo agudo caracterizado por alteración de la atención y de la conciencia del entorno, inicio agudo y curso fluctuante. Requiere evidencia de una causa médica, tóxica o de abstinencia, a menudo multifactorial y que no siempre llega a identificarse. Criterios DSM-5: alteración de la atención y la conciencia + alteración cognitiva adicional + inicio agudo y fluctuación + evidencia de causa fisiológica.


---

## MEM_013 · Déjà vu

Firmado el 2026-12-04. Cambió: Definición clínica.

### Definición clínica

**core**

- Antes: Sensación subjetiva intensa de haber experimentado antes la situación presente, con conciencia simultánea de que es imposible. Transitorio (segundos). Patológico cuando es frecuente, intenso o prolongado (epilepsia temporal, depersonalización).
- Ahora: Sensación subjetiva intensa de haber experimentado antes la situación presente, con conciencia simultánea de que es imposible. Transitorio (segundos). Patológico cuando es frecuente, intenso o prolongado (epilepsia temporal, despersonalización).


---

## NEG_001 · Aislamiento/retraimiento social (social withdrawal/asociality)

Firmado el 2026-12-04. Cambió: Definición clínica.

### Definición clínica

**core**

- Antes: Un constructo cardinal negativo representativo, caracterizado por una disfunción o pérdida mantenida de toda motivación o capacidad subyacente de derivar sentido/vinculación e involucramiento en interacciones y contextos afectivo-sociales (familia, parejas, pares, sociedad en general). Tiende a ocurrir en ausencia pre-mórbida (un viraje notorio o gradual que lleva a vivir encerrado con desconexión psicosocial relacional dramática -'drift' de la sociedad general o familia a una individualidad aislada psiquiátricamente enferma-). Presente en fases prodrómicas, brotes y crónicas esquizo-espectrales y cuadros deficitario-depresivos complejos crónicos.
- Ahora: Pérdida persistente del interés, la motivación y la capacidad de obtener satisfacción del contacto con otras personas (familia, pareja, amigos), con retirada progresiva de la vida social respecto al nivel previo. Síntoma negativo frecuente en el pródromo, los episodios y las fases crónicas del espectro esquizofrénico, y en cuadros depresivos crónicos.


---

## NEG_002 · Alogia

Firmado el 2026-12-03. Cambió: Definición clínica, Exclusiones.

### Definición clínica

**core**

- Antes: Manifestación nuclear negativa de la entidad patológica pura esquizofrénica (o demencias avanzadas) basada empíricamente y semiológicamente sobre una reducción masiva, global, observable y espontánea del fluir (cuantitativa) o contenido (cualitativa) expresado del pensamiento o lenguaje oral conversacional, infiriendo no un problema en el aparato fonador expresivo sino una verdadera pobreza central (Alogia significa etimológicamente la falta/ausencia del Logos - de la 'razón' y el pensamiento argumentativo interrelacionado con el ambiente conversante). Constituye el reflejo máximo sintomático negativo en el campo asociativo lógico.
- Ahora: Empobrecimiento del pensamiento que se infiere del habla: reducción de la cantidad de habla espontánea (pobreza del habla) o de la información que transmite (pobreza del contenido), sin alteración del aparato fonador. Síntoma negativo nuclear de la esquizofrenia; también se observa en demencias avanzadas.


### Exclusiones

**Quitado:**

- term_id: CNS_006 · canonical_name: Lentitud del pensamiento (bradipsiquia) · reason: El bradipsiquico si fluye, aunque lentísimo y con cansancio vital y se llega a un constructo. El paciente Alógico no tiene una gran lentitud por sí per se si le sacas una palabra, simplemente la maquinaria ideativo-discursante conversacional carece del andamiaje profundo de contenido nuevo a manifestar que enlazar. Tácitamente bloqueando el discurso argumental creativo del intercambio conversacional bidireccional humano.
- term_id: SPE_012 · canonical_name: Afasia · reason: En la afasia cortical (p. ej. Broca) se aprecia discurrir con falla en el polo expresivo sintáctico y el paciente la reporta con malestar por la falla focal; en la alogia yace el desapego y pobreza ideativa sin distrés focal expresivo.
- term_id: SPE_007 · canonical_name: Mutismo · reason: En el mutismo selectivo/psicógeno la inhibición del habla es situacional o reactiva manteniendo el fondo ideativo intacto; en la alogia hay empobrecimiento ideativo-discursivo estructural.

**Añadido:**

- term_id: SPE_012 · canonical_name: Afasia · reason: En la afasia hay una lesión focal del lenguaje con errores de expresión o comprensión, que el paciente suele vivir con malestar; en la alogia el sistema lingüístico está conservado y lo que falta es contenido ideativo, sin malestar por ello.


---

## NEG_003 · Deterioro o descuido grave del autocuidado/higiene (síndrome negativo/defecto)

Firmado el 2026-12-03. Cambió: Definición clínica.

### Definición clínica

**core**

- Antes: Es un desenlace conductual clave derivado y representante del conglomerado general del déficit cognitivo/volitivo (Síntoma Negativo general Avocativo-Abúlico) de la psicosis severa, donde la función integradora de preservación del 'sí-mismo' básico social y de salud primigenio y corporal claudica total y crónicamente. El individuo, que en etapa premórbida conservaba su perfil social integrativo o su vestidura adaptada, cesa crónicamente debido al embotamiento orgánico psiquiátrico avanzado (o en grandes fases de letargo u otras de abandono activo) todo esfuerzo en aseo, alimentación balanceada basal higiénica de sus procesos corporales o manejo adaptativo estético ambiental de su cuerpo hasta niveles de alto disfuncionalismo o insalubridad general y de marginación evidente.
- Ahora: Abandono persistente del aseo, la higiene, la alimentación y el cuidado de la apariencia, por falta de iniciativa y de interés (abulia, embotamiento), en una persona que antes se cuidaba. Signo del síndrome negativo o de defecto en psicosis graves; puede llevar a desnutrición, infecciones y marginación.


---

## SELF_007 · Disminución de la autoafección

Firmado el 2026-11-29. Cambió: Definición clínica.

### Definición clínica

**core**

- Antes: Pérdida del sentimiento inmediato, tácito y preclásico de ser el sujeto de la propia experiencia y de estar 'vivo' en el mundo.
- Ahora: Pérdida del sentimiento inmediato, tácito y prerreflexivo de ser el sujeto de la propia experiencia y de estar 'vivo' en el mundo.


---

## TALD_014 · Parafasia fonémica

Firmado el 2026-12-02. Cambió: Definición clínica.

### Definición clínica

**core**

- Antes: Pronunciación incorrecta (con respecto a la articulación fonética) de una palabra. El hablante suele reconocer su error e intenta corregirlo.
- Ahora: Error en la selección o secuenciación de los fonemas de una palabra (sonidos o sílabas sustituidos, omitidos o transpuestos), con articulación motora conservada. El hablante suele reconocer su error e intenta corregirlo.


---

## TALD_015 · Parafasia semántica

Firmado el 2026-12-02. Cambió: Definición clínica.

### Definición clínica

**core**

- Antes: Sustitución de una palabra inapropiada por una que está semánticamente relacionada con la correcta. El hablante puede o no reconocer su error e intentar corregirlo.
- Ahora: Sustitución de la palabra correcta por otra inapropiada pero semánticamente relacionada con ella. El hablante puede o no reconocer su error e intentar corregirlo.


---

## VOL_004 · Flexibilidad cérea

Firmado el 2026-12-04. Cambió: Definición clínica, Exclusiones, Alertas.

### Definición clínica

**core**

- Antes: Tono muscular característico donde el paciente permite ser moldeado por el examinador en posturas bizarras, ofreciendo una resistencia inicial leve, plástica y constante (como doblar un tubo de cera o plomo), manteniendo luego la postura antigravitatoria impuesta por tiempo prolongado. Signo patognomónico de catatonía.
- Ahora: Tono muscular característico donde el paciente permite ser moldeado por el examinador en posturas bizarras, ofreciendo una resistencia inicial leve, plástica y constante (como moldear cera), manteniendo luego la postura antigravitatoria impuesta por tiempo prolongado. Signo muy característico de catatonía.


### Exclusiones

**Quitado:**

- term_id: NEU_007 · canonical_name: Paratonía (Gegenhalten) · reason: La paratonía es un negativismo motor donde la resistencia del paciente aumenta en proporción a la fuerza del examinador.

**Añadido:**

- term_id: NEU_007 · canonical_name: Paratonía (Gegenhalten) · reason: La paratonía es una resistencia involuntaria que aumenta en proporción a la fuerza aplicada por el examinador, sin oposición activa; la flexibilidad cérea ofrece una resistencia plástica constante y luego mantiene la postura impuesta.


### Alertas

**Quitado:**

- type: safety_critical · message: Signo patognomónico de catatonia: evaluar síndrome catatónico completo, descartar etiología médica o tóxica y vigilar riesgo de inmovilidad, deshidratación, tromboembolismo y catatonia maligna.

**Añadido:**

- type: safety_critical · message: Signo muy característico de catatonia: evaluar síndrome catatónico completo, descartar etiología médica o tóxica y vigilar riesgo de inmovilidad, deshidratación, tromboembolismo y catatonia maligna.


---

## CAT_004 · Mutismo catatónico

Firmado el 2026-12-02. Cambió: Alertas.

### Alertas

**Quitado:**

- type: diagnostic_warning · message: Evaluar siempre con la prueba de la respuesta ante la presión (Mitmachen) para distinguir de simulaciones.

**Añadido:**

- type: diagnostic_warning · message: Explorar el resto de signos catatónicos (escala Bush-Francis) y considerar la prueba de lorazepam; descartar causa médica o neurológica antes de atribuirlo a simulación o a origen psicógeno.


---

## COG_002 · Confabulación

Firmado el 2026-11-29. Cambió: Alertas.

### Alertas

**Quitado:**

- type: neurological_note · message: Signo patognomónico del Síndrome de Korsakoff y lesiones bifrontales.

**Añadido:**

- type: neurological_note · message: Característica del síndrome de Korsakoff, aunque no patognomónica: también aparece en lesiones frontales (p. ej. aneurisma de la comunicante anterior) y otras amnesias orgánicas.


---

## DEL_012 · Delirio querulante

Firmado el 2026-11-28. Cambió: Alertas.

### Alertas

**Añadido:**

- type: safety_attention · message: Evaluar riesgo de acoso o amenazas a terceros (funcionarios, abogados, profesionales) y la escalada litigiosa.


---

## DEL_016 · Erotomanía (Síndrome de Clérambault)

Firmado el 2026-11-28. Cambió: Alertas, Notas docentes.

### Alertas

**Añadido:**

- type: safety_attention · message: Evaluar conductas de acercamiento, acoso o vigilancia hacia la persona objeto del delirio y el riesgo de violencia ante el rechazo.


### Notas docentes

**Quitado:**

- Describir erotomanía (síndrome de clérambault) with fenomenología y curso temporal.

**Añadido:**

- Describir erotomanía (síndrome de clérambault) con fenomenología y curso temporal.


---

## PER_009 · Alucinación refleja

Firmado el 2026-11-29. Cambió: Alertas.

### Alertas

**Quitado:**

- type: toxicological_warning · message: Altamente sugestivo de intoxicación por alucinógenos (LSD, mescalina) o patología del lóbulo temporal.

**Añadido:**

- type: toxicological_warning · message: Se describe en intoxicación por alucinógenos (LSD, mescalina), patología del lóbulo temporal y esquizofrenia.


---

## PER_017 · Metamorfopsia

Firmado el 2026-11-29. Cambió: Alertas.

### Alertas

**Quitado:**

- type: diagnostic_error · message: Interpretar dentro del contexto psicopatológico and con integración sindromática.

**Añadido:**

- type: diagnostic_error · message: Interpretar dentro del contexto psicopatológico y con integración sindromática.


---

## PER_018 · Micropsia

Firmado el 2026-11-29. Cambió: Alertas, Codificación (mappings).

### Alertas

**Quitado:**

- type: diagnostic_error · message: Interpretar dentro del contexto psicopatológico and con integración sindromática.

**Añadido:**

- type: diagnostic_error · message: Interpretar dentro del contexto psicopatológico y con integración sindromática.


### Codificación (mappings)

**cie11**

- Antes: {"code":"MB24.CZ","uri":"https://id.who.int/icd/entity/149830589","label":"Visual scale distortion"}
- Ahora: _(vacío)_


---

## PER_019 · Palinopsia

Firmado el 2026-11-29. Cambió: Alertas.

### Alertas

**Quitado:**

- type: diagnostic_error · message: Interpretar dentro del contexto psicopatológico and con integración sindromática.

**Añadido:**

- type: diagnostic_error · message: Interpretar dentro del contexto psicopatológico y con integración sindromática.
- type: neurological_warning · message: Persistente o de inicio reciente obliga a descartar lesión occipitoparietal, crisis epilépticas, migraña o efecto de fármacos y alucinógenos (HPPD); valorar neuroimagen.


---

## PER_023 · Sonorización del pensamiento (Gedankenlautwerden)

Firmado el 2026-11-29. Cambió: Alertas.

### Alertas

**Quitado:**

- type: diagnostic_error · message: Interpretar dentro del contexto psicopatológico and con integración sindromática.

**Añadido:**

- type: diagnostic_error · message: Interpretar dentro del contexto psicopatológico y con integración sindromática.


---

## SELF_001 · Actos impuestos (pasividad volitiva)

Firmado el 2026-11-29. Cambió: Alertas.

### Alertas

**Quitado:**

- type: clinical_severity · message: Es un síntoma de primer rango de Schneider. Altamente sugestivo de esquizofrenia o trastorno psicótico agudo.

**Añadido:**

- type: clinical_severity · message: Es un síntoma de primer rango de Schneider. Sugiere un trastorno psicótico (esquizofrenia u otros); los síntomas de primer rango tienen especificidad moderada y deben integrarse con el resto del cuadro.


---

## SELF_006 · Desrealización

Firmado el 2026-11-29. Cambió: Alertas.

### Alertas

**Quitado:**

- type: clinical_differentiation · message: Diferenciar de distorsiones visuales (PER_014) donde hay cambios geométricos reales en la percepción. Aquí es la 'cualidad de realidad' lo que falla.

**Añadido:**

- type: clinical_differentiation · message: Diferenciar de distorsiones visuales (PER_012) donde hay cambios geométricos reales en la percepción. Aquí es la 'cualidad de realidad' lo que falla.


---

## SPE_009 · Pararrespuestas (Vorbeireden)

Firmado el 2026-12-04. Cambió: Alertas.

### Alertas

**Quitado:**

- type: clinical_significance · message: Es el signo patognomónico del Síndrome de Ganser (pseudodemencia histérica) y también se observa en esquizofrenia.

**Añadido:**

- type: clinical_significance · message: Es el rasgo definitorio del síndrome de Ganser (pseudodemencia histérica) y también se observa en esquizofrenia.


---

## APP_005 · Oposicionismo

Firmado el 2026-12-02. Cambió: Codificación (mappings).

### Codificación (mappings)

**cie11**

- Antes: {"code":"","label":""}
- Ahora: _(vacío)_

**snomed_ct**

- Antes: {"concept_id":"","preferred_term":""}
- Ahora: _(vacío)_


---

## ARC_004 · Degeneracionismo

Firmado el 2026-12-04. Cambió: Codificación (mappings).

### Codificación (mappings)

**snomed_ct**

- Antes: {"concept_id":"N/A","preferred_term":"Degeneration theory (historical)"}
- Ahora: _(vacío)_


---

## CNS_011 · Estupor orgánico

Firmado el 2026-12-03. Cambió: Codificación (mappings).

### Codificación (mappings)

**snomed_ct**

- Antes: {"concept_id":"","preferred_term":""}
- Ahora: _(vacío)_


---

## DEL_009 · Delirio persecutorio

Firmado el 2026-12-04. Cambió: Codificación (mappings).

### Codificación (mappings)

**cie11**

- Antes: {"code":"MB20.1","uri":"https://id.who.int/icd/entity/12345678","label":"Delusion"}
- Ahora: _(vacío)_


---

## INS_011 · Negación psicológica

Firmado el 2026-12-02. Cambió: Codificación (mappings).

### Codificación (mappings)

**cie11**

- Antes: {"code":"","label":""}
- Ahora: _(vacío)_

**snomed_ct**

- Antes: {"concept_id":"","preferred_term":""}
- Ahora: _(vacío)_


---

## MEM_025 · Sopor

Firmado el 2026-12-02. Cambió: Codificación (mappings).

### Codificación (mappings)

**cie11**

- Antes: {"code":"MB21.Z","label":"Symptoms or signs involving levels of consciousness"}
- Ahora: _(vacío)_


---

## MEM_029 · Pseudología fantástica

Firmado el 2026-12-02. Cambió: Codificación (mappings).

### Codificación (mappings)

**cie11**

- Antes: {"code":"","label":""}
- Ahora: _(vacío)_

**snomed_ct**

- Antes: {"concept_id":"","preferred_term":""}
- Ahora: _(vacío)_


---

## MEM_030 · Amnesia por intoxicación

Firmado el 2026-12-02. Cambió: Codificación (mappings).

### Codificación (mappings)

**cie11**

- Antes: {"code":"","label":""}
- Ahora: _(vacío)_

**snomed_ct**

- Antes: {"concept_id":"","preferred_term":""}
- Ahora: _(vacío)_


---

## MOT_011 · Retardo psicomotor

Firmado el 2026-12-03. Cambió: Codificación (mappings).

### Codificación (mappings)

**snomed_ct**

- Antes: {"concept_id":"","preferred_term":""}
- Ahora: _(vacío)_


---

## MOT_012 · Agitación psicomotora

Firmado el 2026-12-03. Cambió: Codificación (mappings).

### Codificación (mappings)

**snomed_ct**

- Antes: {"concept_id":"","preferred_term":""}
- Ahora: _(vacío)_


---

## NEU_008 · Rigidez en rueda dentada

Firmado el 2026-12-03. Cambió: Codificación (mappings).

### Codificación (mappings)

**snomed_ct**

- Antes: {"concept_id":"","preferred_term":""}
- Ahora: _(vacío)_


---

## PER_007 · Alucinación extracampina

Firmado el 2026-11-29. Cambió: Codificación (mappings).

### Codificación (mappings)

**cie11**

- Antes: {"code":"MB24.Z","label":"Symptoms or signs involving visual appearance"}
- Ahora: _(vacío)_


---

## PER_008 · Alucinación funcional

Firmado el 2026-11-29. Cambió: Codificación (mappings).

### Codificación (mappings)

**cie11**

- Antes: {"code":"MB27.Z","uri":"https://id.who.int/icd/entity/20703444","label":"Hallucinations"}
- Ahora: {"code":"MB27.Z","label":"Hallucinations"}


---

## PER_015 · Imagen eidética

Firmado el 2026-11-29. Cambió: Codificación (mappings).

### Codificación (mappings)

**cie11**

- Antes: {"code":"MB24.Z","uri":"https://id.who.int/icd/entity/57138379","label":"Symptoms or signs involving visual appearance"}
- Ahora: _(vacío)_


---

## PER_022 · Sentido de presencia

Firmado el 2026-11-29. Cambió: Codificación (mappings).

### Codificación (mappings)

**cie11**

- Antes: {"code":"MB2Z","label":"Symptoms or signs involving the nervous system"}
- Ahora: _(vacío)_


---

## PER_012 · Distorsión perceptiva visual

Firmado el 2026-11-29. Cambió: Errores cognitivos.

### Errores cognitivos

**Quitado:**

- Asumir etiología central and retrasar evaluación oftalmológica en metamorfopsia aguda.

**Añadido:**

- Asumir etiología central y retrasar evaluación oftalmológica en metamorfopsia aguda.


---

## AKT_001 · Acatisia

Firmado el 2026-12-02. Cambió: Notas docentes.

### Notas docentes

**Quitado:**

- Corroborar con entrevista clínica and observación conductual.

**Añadido:**

- Corroborar con entrevista clínica y observación conductual.


---

## DEL_006 · Delirio de ruina/pobreza

Firmado el 2026-11-28. Cambió: Notas docentes.

### Notas docentes

**Quitado:**

- Describir delirio de ruina/pobreza with fenomenología y curso temporal.

**Añadido:**

- Describir delirio de ruina/pobreza con fenomenología y curso temporal.


---

## DEL_013 · Delirio referencial

Firmado el 2026-11-28. Cambió: Notas docentes.

### Notas docentes

**Quitado:**

- Describir delirio referencial with fenomenología y curso temporal.

**Añadido:**

- Describir delirio referencial con fenomenología y curso temporal.


---

## DEL_014 · Delirio somático monotemático

Firmado el 2026-11-28. Cambió: Notas docentes.

### Notas docentes

**Quitado:**

- Describir delirio somático monotemático with fenomenología y curso temporal.

**Añadido:**

- Describir delirio somático monotemático con fenomenología y curso temporal.


---

## DEL_018 · Humor delirante (Wahnstimmung)

Firmado el 2026-11-28. Cambió: Notas docentes.

### Notas docentes

**Quitado:**

- Describir humor delirante (wahnstimmung) with fenomenología y curso temporal.

**Añadido:**

- Describir humor delirante (wahnstimmung) con fenomenología y curso temporal.


---

## DEL_020 · Ideas de referencia

Firmado el 2026-11-28. Cambió: Notas docentes.

### Notas docentes

**Quitado:**

- Describir ideas de referencia with fenomenología y curso temporal.

**Añadido:**

- Describir ideas de referencia con fenomenología y curso temporal.


---

## DEL_023 · Intermetamorfosis

Firmado el 2026-11-28. Cambió: Notas docentes.

### Notas docentes

**Quitado:**

- Describir intermetamorfosis with fenomenología y curso temporal.

**Añadido:**

- Describir intermetamorfosis con fenomenología y curso temporal.


---

## DEL_024 · Interpretación delirante

Firmado el 2026-11-28. Cambió: Notas docentes.

### Notas docentes

**Quitado:**

- Describir interpretación delirante with fenomenología y curso temporal.

**Añadido:**

- Describir interpretación delirante con fenomenología y curso temporal.


---

## DEL_025 · Perplejidad delirante

Firmado el 2026-11-28. Cambió: Notas docentes.

### Notas docentes

**Quitado:**

- Describir perplejidad delirante with fenomenología y curso temporal.

**Añadido:**

- Describir perplejidad delirante con fenomenología y curso temporal.


---

## DEL_026 · Revelación delirante (intuición delirante)

Firmado el 2026-11-28. Cambió: Notas docentes.

### Notas docentes

**Quitado:**

- Describir revelación delirante (intuición delirante) with fenomenología y curso temporal.

**Añadido:**

- Describir revelación delirante (intuición delirante) con fenomenología y curso temporal.


---

## DEL_030 · Síndrome de Fregoli

Firmado el 2026-11-28. Cambió: Notas docentes.

### Notas docentes

**Quitado:**

- Describir síndrome de fregoli with fenomenología y curso temporal.

**Añadido:**

- Describir síndrome de fregoli con fenomenología y curso temporal.


---

## DEL_031 · Síntomas positivos atenuados

Firmado el 2026-11-28. Cambió: Notas docentes.

### Notas docentes

**Quitado:**

- Describir síntomas positivos atenuados with fenomenología y curso temporal.

**Añadido:**

- Describir síntomas positivos atenuados con fenomenología y curso temporal.


---

## MEM_001 · Alteración de conciencia

Firmado el 2026-12-03. Cambió: Notas docentes.

### Notas docentes

**Quitado:**

- Describir alteración de conciencia with fenomenología y curso temporal.

**Añadido:**

- Describir alteración de conciencia con fenomenología y curso temporal.


---

## MEM_018 · Inatención

Firmado el 2026-11-29. Cambió: Notas docentes.

### Notas docentes

**Quitado:**

- Describir inatención with fenomenología y curso temporal.

**Añadido:**

- Describir inatención con fenomenología y curso temporal.

