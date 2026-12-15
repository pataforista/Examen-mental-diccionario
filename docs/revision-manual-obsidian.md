---
tags: [examen-mental, revision-manual]
creado: 2026-12-15
terminos: 285
---

# Revisión manual del léxico — Diccionario de Examen Mental

Archivo generado desde `lexicon/terms/` (285 términos, 28 grupos). **Es una copia de lectura: editar aquí no cambia el diccionario.** Las correcciones se aplican en el repositorio (`npm run term:review`, `npm run lexicon:import`) y la firma clínica queda a cargo de quien revisa.

## Cómo usarlo

1. Abre el archivo en Obsidian; el panel de esquema (Outline) muestra grupo → término.
2. Dentro de cada término, marca los puntos que ya verificaste y escribe en **Decisión** y **Notas**.
3. Busca pendientes con `- [ ]` (búsqueda global de Obsidian) o con el plugin Tasks.
4. Marca **Revisado por completo** cuando termines el término. Un término con cambios pide una línea en **Decisión**: `ok`, `corregir`, `dudoso` o `retirar`.
5. Criterios clínicos de cada campo: `docs/GUIA_REVISION_CLINICA.md`.

> [!warning] Los cambios hechos aquí viven solo en este archivo
> Si regeneras el archivo con el script, se pierden tus notas. Haz la copia de trabajo antes de empezar.

### Escala de riesgo (`risk_weight`)
- **0**: neutral, Hallazgo basal, descriptivo o concepto histórico sin riesgo agudo propio.
- **1**: attention, Relevancia diagnóstica o diferencial; no implica urgencia por sí solo.
- **2**: alert, Alerta clínica (umbral UI > 1): impacto funcional relevante, psicosis activa o necesidad de vigilancia estrecha.
- **3**: high_risk, Riesgo alto / vigilancia prioritaria (ideación suicida, riesgo autolítico general, NSSI, estupor catatónico, delirium).
- **4**: imminent, Riesgo inminente / urgencia (conducta suicida preparatoria, compromiso de colaboración para seguridad, sopor).
- **5**: emergency, Emergencia vital (intento suicida, acceso a medios letales, riesgo de violencia hacia otros, coma, catatonia maligna, SNM, síndrome serotoninérgico).

## Índice

- [[#AFF]] — 33 términos
- [[#AKT]] — 1 término
- [[#APP]] — 5 términos
- [[#ARC]] — 17 términos
- [[#CAT]] — 5 términos
- [[#CNS]] — 11 términos
- [[#CNT]] — 2 términos
- [[#COG]] — 6 términos
- [[#DEL]] — 29 términos
- [[#HIS]] — 10 términos
- [[#INS]] — 10 términos
- [[#JUD]] — 2 términos
- [[#MEM]] — 27 términos
- [[#MOT]] — 11 términos
- [[#NEG]] — 3 términos
- [[#NEU]] — 8 términos
- [[#NSC]] — 3 términos
- [[#PER]] — 23 términos
- [[#PHM]] — 8 términos
- [[#RSK]] — 8 términos
- [[#SELF]] — 10 términos
- [[#SER]] — 1 término
- [[#SNM]] — 1 término
- [[#SOM]] — 2 términos
- [[#SPE]] — 12 términos
- [[#TALD]] — 20 términos
- [[#THO]] — 9 términos
- [[#VOL]] — 8 términos


---

## AFF

### AFF_001 · Afecto constreñido

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression); DOM-13 Integración clínica (anti-omisión) (severity_marker)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Sello CACB 2026-12-08: perlas docentes opcionales aplicadas (síncope convulsivo; contexto depresión/TOC/pródromo)

**Definición.** Reducción leve del rango y de la intensidad de la expresión afectiva, menos marcada que en el embotamiento.

**Rasgos requeridos**
- rango emocional reducido
- reactividad presente
- variación afectiva limitada pero existente

**Marcador subjetivo:** Relata sentirse poco expresivo emocionalmente.
**Marcador conductual:** Pocas variaciones emocionales durante la entrevista.

**Sinónimos:** expresión emocional limitada _(clinical_descriptive)_; afecto restringido _(clinical_descriptive)_

**Exclusiones**
- [[#AFF_015 · Embotamiento afectivo]] Embotamiento afectivo: En el embotamiento la reducción de la intensidad y de la reactividad es marcada; en el afecto constreñido la reducción es leve y predomina la del rango.
- [[#AFF_010 · Aplanamiento afectivo]] Aplanamiento afectivo: El aplanamiento implica ausencia casi total de expresión emocional.

> [!danger] Alertas
> - **clinical_attention:** El paso de embotamiento a afecto constreñido suele indicar mejoría clínica parcial.

**Notas docentes**
- Es un estado intermedio en el gradiente de reducción afectiva.
- Útil para seguimiento longitudinal más que para diagnóstico puntual.
- Frecuente en depresión, TOC y pródromo esquizofrénico; diferenciarlo del embotamiento afectivo, más intenso y con reactividad comprometida.

**Trampas cognitivas**
- Etiquetar como 'normal' una reducción clara del rango afectivo.
- Confundir con rasgo de personalidad sin considerar medicación.

**Ejemplos**
- _observation:_ El paciente presenta reactividad emocional, pero en rango estrecho: sonríe apenas ante humor, no llega a risa; se entristece levemente sin llorar. La variación afectiva existe, pero es limitada y poco modulada.

> [!note]- Marcadores computables (2)
> - `affective_range` (ordinal_0_3): 0=normal, 1=ligeramente reducido, 2=moderadamente reducido, 3=marcadamente reducido
> - `emotional_reactivity` (boolean)

**Codificación:** cie11: `MB24.60` Constricted affect
**Procedencia:** Bleuler; Andreasen; Esquizofrenia residual; Seguimiento clínico

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_002 · Alexitimia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Dificultad marcada para identificar, describir y diferenciar emociones propias, y para distinguir emociones de sensaciones somáticas. Descrita por Sifneos (1972). Asociada a somatización, trastornos psicosomáticos, TEA y TEPT.

**Rasgos requeridos**
- dificultad para identificar emociones propias
- dificultad para describir emociones a otros
- pensamiento orientado a lo externo-concreto

**Marcador subjetivo:** El paciente no puede nombrar lo que siente ('no sé, algo raro en el pecho'), describe síntomas físicos en lugar de emociones.
**Marcador conductual:** Discurso centrado en hechos concretos; poca referencia a estados internos; respuestas afectivas atenuadas o confusas.

**Sinónimos:** analfabetismo emocional _(clínico)_; alexithymia _(clínico)_; ceguera emocional _(clínico)_

**Exclusiones**
- [[#AFF_010 · Aplanamiento afectivo]] Aplanamiento afectivo: El aplanamiento es un signo de reducción de expresión; la alexitimia es una dificultad metacognitiva para identificar y verbalizar emociones.

**Notas docentes**
- Explorar cómo describe el paciente sensaciones corporales ante situaciones emocionalmente cargadas ("¿qué sintió en su cuerpo cuando pasó?").
- No confundir con aplanamiento afectivo (AFF_010): en la alexitimia el afecto puede expresarse, pero falla su simbolización e identificación verbal.

> [!note]- Marcadores computables (3)
> - `TAS-20≥61` (string)
> - `descripcion_emocional` (string)
> - `somatizacion` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_003 · Ambivalencia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression); DOM-11 Juicio e insight (differential_anchor); DOM-13 Integración clínica (anti-omisión) (syndrome_builder)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 4A emd-y9e (AFF_001-AFF_018): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Coexistencia simultánea de sentimientos o impulsos opuestos hacia el mismo objeto.

**Rasgos requeridos**
- coexistencia de polos opuestos (atracción/aversión, deseo/rechazo)
- referidos al mismo objeto o decisión
- conflicto subjetivo o bloqueo decisional

**Marcador subjetivo:** Expresa querer y rechazar a la vez.
**Marcador conductual:** Conductas de respuesta a estímulos opuestos frente a la misma persona o situación.

**Sinónimos:** sentimientos encontrados _(patient_report)_; quiero y no quiero _(patient_report)_; no puedo decidirme _(patient_report)_; Ambivalencia afectiva _(clínico)_; sentimientos contradictorios _(clínico)_; ambivalencia emocional _(clínico)_

**Exclusiones**
- [[#AFF_025 · Labilidad afectiva]] Labilidad afectiva: La labilidad es oscilación temporal del afecto; la ambivalencia es simultaneidad o co-presencia de polos opuestos respecto al mismo objeto.

> [!danger] Alertas
> - **documentation_warning:** Registrar el objeto de ambivalencia (persona/decisión) y si hay bloqueo funcional. No confundir con labilidad.

**Notas docentes**
- Fenomenología útil: ambivalencia ≠ cambio de humor. Es conflicto polar dirigido a un objeto.
- Pregunta discriminadora: '¿Se le pasa al rato (oscilación) o conviven las dos posturas al mismo tiempo (ambivalencia)?'

**Trampas cognitivas**
- Etiquetar ambivalencia como 'manipulación' o 'inmadurez' sin caracterizar el conflicto dirigido a objeto.
- Confundir ambivalencia con indecisión obsesiva sin explorar intrusiones/compulsiones.

**Ejemplos**
- _patient_quote:_ Quiero abrazar a mi madre y al mismo tiempo no la soporto; me acerco y me detengo.
- _observation:_ Durante la entrevista oscila entre acercamiento y rechazo sin resolución, con vivencia de conflicto interno.

> [!note]- Marcadores computables (4)
> - `same_object_opposing_drives` (boolean)
> - `decision_block` (boolean)
> - `distress_about_indecision` (ordinal_0_3): 0=no, 1=leve, 2=moderada, 3=marcada
> - `approach_avoidance_pattern` (ordinal_0_3): 0=ausente, 1=ocasional, 2=frecuente, 3=predominante

**Codificación:** cie11: `MB24.0` Ambivalence
**Procedencia:** Jaspers; Berrios; Psicopatología descriptiva

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_005 · Angustia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.1
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression); DOM-12 Evaluación de riesgo (risk_factor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 4A emd-y9e (AFF_001-AFF_018): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Estado de malestar intenso y paroxístico, con predominio de sensaciones somáticas de opresión (pecho, nudo en la garganta) y una vivencia de desbordamiento o inminencia catastrófica, que puede acompañarse de agitación o inmovilidad.

**Rasgos requeridos**
- inicio brusco
- intensidad elevada
- predominio somático/visceral

**Marcador subjetivo:** Describe angustia intensa, opresiva o desesperante.
**Marcador conductual:** Expresión de aflicción extrema y signos somáticos de ansiedad.

**Sinónimos:** angustia _(clínico)_

**Exclusiones**
- [[#AFF_007 · Ansiedad]] Ansiedad: La ansiedad afectiva es sostenida y de menor intensidad.

> [!danger] Alertas
> - **safety_attention:** Angustia intensa requiere contención y evaluación de riesgo inmediato (autolesión, fuga, desregulación severa).

**Notas docentes**
- Predominio somático y inicio brusco son los discriminadores clínicos.
- No confundir con ansiedad basal; aquí manda la urgencia corporal.

**Trampas cognitivas**
- Etiquetar como 'ansiedad generalizada' un episodio paroxístico con alta somaticidad.
- Asumir causa psiquiátrica sin descartar abstinencia o intoxicación.

**Ejemplos**
- _patient_quote:_ Es un tormento en el pecho y en el estómago, como si me quemara por dentro; no lo aguanto.
- _observation:_ Se acompaña de facies de sufrimiento, sudoración y urgencia por alivio inmediato, sin que la emoción se reduzca a «nervios» o preocupación.

> [!note]- Marcadores computables (3)
> - `onset` (categorical): gradual, brusco
> - `somatic_distress` (ordinal_0_3): ausente, leve, moderada, severa
> - `duration_minutes` (integer)

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_006 · Anhedonia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Incapacidad o marcada reducción de la capacidad para experimentar placer. Dimensiones: anticipatoria (no esperar placer) y consumatoria (no experimentarlo al obtenerlo). Central en depresión mayor y esquizofrenia. Chapman (1976) distinguió anhedonia física de social.

**Rasgos requeridos**
- reducción marcada de capacidad hedónica
- persistente
- en áreas antes placenteras

**Marcador subjetivo:** El paciente refiere 'nada me da gusto', 'ya no disfruto nada de lo que antes me gustaba'.
**Marcador conductual:** Abandono de hobbies, menor búsqueda de relaciones sociales, reducción de conductas apetitivas.

**Sinónimos:** pérdida del placer _(clínico)_; anhedonia social _(clínico)_; anhedonia física _(clínico)_; anhédon _(clínico)_

**Exclusiones**
- [[#AFF_009 · Apatía]] Apatía: La apatía implica reducción de motivación e iniciativa; la anhedonia es específicamente la incapacidad hedónica.
- [[#VOL_001 · Abulia]] Abulia: La abulia es falta de voluntad; la anhedonia es falta de placer. Pueden coexistir.

**Notas docentes**
- Distinguir anhedonia anticipatoria ("ni ganas tengo de intentar") de consumatoria ("cuando lo hago tampoco lo disfruto"); explorar ambas esferas.
- Diferenciar de apatía (AFF_009, falta de motivación) y de embotamiento afectivo por ISRS; preguntar por intereses previos concretos del paciente.

> [!note]- Marcadores computables (3)
> - `SHAPS≥3` (string)
> - `abandono_actividades_placenteras` (string)
> - `anticipacion_hedonica` (string)

**Codificación:** cie11: `MB24.2` Anhedonia · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_007 · Ansiedad

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Estado emocional de aprensión, preocupación o miedo, con activación autonómica y cognitiva, desproporcionado al estímulo o sin estímulo identificable. Componentes: cognitivo (preocupación), somático (taquicardia, sudoración), conductual (evitación).

**Rasgos requeridos**
- aprensión o miedo desproporcionado
- activación autonómica
- componente cognitivo de preocupación o anticipación negativa

**Marcador subjetivo:** El paciente refiere 'angustia', 'tensión', miedo sin causa o anticipación catastrófica.
**Marcador conductual:** Inquietud motora, evitación de situaciones, signos autonómicos (sudoración, palpitaciones, temblor).

**Sinónimos:** nerviosismo patológico _(clínico)_; anxiety _(clínico)_; ansiedad afectiva _(clínico)_

**Exclusiones**
- [[#AFF_028 · Miedo]] Miedo: El miedo tiene objeto identificable; la ansiedad puede ser sin objeto claro (flotante).
- [[#AFF_005 · Angustia]] Angustia: La angustia es un estado paroxístico con predominio de opresión somática (pecho/garganta) e inminencia catastrófica; la ansiedad implica aprensión/preocupación más sostenida.
- [[#AKT_001 · Acatisia]] Acatisia: La acatisia es una urgencia motora egodistónica; la ansiedad afectiva es un tono emocional basal.

> [!danger] Alertas
> - **clinical_attention:** Ansiedad afectiva persistente puede amplificar síntomas somáticos y cognitivos; evaluar curso y factores precipitantes.

**Notas docentes**
- Indagar si la aprensión es flotante o ligada a desencadenantes específicos, y registrar síntomas autonómicos, tensión muscular y conductas evitativas.
- Descartar siempre acatisia inducida por antipsicóticos o ISRS (AKT_001) y causas médicas (hipertiroidismo, cafeína, abstinencia).

> [!note]- Marcadores computables (3)
> - `GAD-7≥5` (string)
> - `activacion_autonomica` (string)
> - `evitacion` (string)

**Codificación:** cie11: `MB24.3` Anxiety · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_009 · Apatía

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Reducción marcada de la motivación, iniciativa y conducta dirigida a metas, no explicada por disminución del nivel de conciencia ni por angustia emocional. Marin (1991): reducción de motivación relativa al nivel previo del sujeto. Frecuente en demencias, lesiones frontales, esquizofrenia, depresión.

**Rasgos requeridos**
- reducción de motivación
- reducción de iniciativa conductual
- sin explicación por somnolencia o angustia

**Marcador subjetivo:** El paciente (o familiares) reporta indiferencia, falta de interés en actividades habituales, sin tristeza necesariamente.
**Marcador conductual:** Pocas actividades iniciadas espontáneamente, escasa respuesta emocional, requiere estimulación externa para actuar.

**Sinónimos:** indiferencia afectiva _(clínico)_; apathy _(clínico)_; disminución de motivación _(clínico)_

**Exclusiones**
- [[#AFF_006 · Anhedonia]] Anhedonia: La apatía es reducción de motivación; la anhedonia es reducción de experiencia de placer. Diferentes constructos aunque frecuentemente solapados.
- [[#VOL_001 · Abulia]] Abulia: La abulia es falta de voluntad; la apatía es más amplia (motivación, iniciativa, emoción).
- [[#AFF_010 · Aplanamiento afectivo]] Aplanamiento afectivo: La apatía es reducción de motivación e iniciativa dirigida a metas; el aplanamiento afecta específicamente la expresión emocional externa.

**Notas docentes**
- Preguntar a familiares o colaterales por pérdida de iniciativa respecto al nivel basal previo, ya que el paciente apático rara vez consulta por ello.
- No etiquetar automáticamente como depresión (AFF_013): la apatía pura cursa sin tristeza ni dolor psíquico y es típica de lesión frontal o demencia.

> [!note]- Marcadores computables (3)
> - `AES≥40` (string)
> - `iniciativa_espontanea` (string)
> - `sin_angustia_prominente` (string)

**Codificación:** cie11: `MB24.4` Apathy · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_010 · Aplanamiento afectivo

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Reducción marcada o ausencia de la expresión emocional facial, vocal y gestual. El paciente puede referir emociones internamente pero no las expresa. Signo nuclear de esquizofrenia y síntoma negativo primario.

**Rasgos requeridos**
- ausencia o marcada reducción de expresión emocional
- no corresponde a ausencia de experiencia emocional necesariamente
- persistente

**Marcador subjetivo:** El paciente puede o no reportar indiferencia subjetiva; algunos refieren emociones internas que 'no pueden expresar'.
**Marcador conductual:** Cara inexpresiva, voz monótona, escasa o ausente gesticulación, contacto ocular reducido.

**Sinónimos:** flat affect _(clínico)_; afecto plano _(clínico)_; restricción afectiva severa _(clínico)_; afecto embotado grave _(clínico)_

**Exclusiones**
- [[#AFF_015 · Embotamiento afectivo]] Embotamiento afectivo: El embotamiento es cuantitativo (reducción); el aplanamiento es más severo, cualitativo (ausencia).
- [[#AFF_009 · Apatía]] Apatía: El aplanamiento es déficit de expresión facial/vocal/gestual; la apatía es reducción global de la motivación y la iniciativa.
- [[#AFF_011 · Atimia]] Atimia: En el aplanamiento el paciente puede sentir emociones internamente sin expresarlas; en la atimia hay abolición de la vivencia afectiva subjetiva.

**Notas docentes**
- Observar congruencia entre expresión facial, prosodia y gestualidad espontánea durante toda la entrevista, y preguntar qué siente internamente.
- Descartar bradicinesia facial o hipomimia por parkinsonismo neuroléptico y depresión melancólica grave antes de asumir síntoma negativo primario.

> [!note]- Marcadores computables (3)
> - `PANSS_N2` (string)
> - `expresion_facial` (string)
> - `prosodia` (string)

**Codificación:** cie11: `MB24.62` Flat affect · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_011 · Atimia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 4A emd-y9e (AFF_001-AFF_018): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Estado de abolición o falta absoluta de la afectividad y del sentimiento, donde el paciente no experimenta ninguna emoción ante estímulos placenteros o dolorosos.

**Rasgos requeridos**
- ausencia completa de respuesta emocional
- indiferencia afectiva absoluta
- vacío emocional

**Marcador subjetivo:** El paciente refiere que 'no siente nada', como si estuviera 'muerto por dentro' o fuera de piedra.
**Marcador conductual:** Inexpresividad facial y gestual total, independientemente del contenido de la entrevista.

**Sinónimos:** ausencia de afecto _(clínico)_; falta de sentimiento _(clínico)_

**Exclusiones**
- [[#AFF_010 · Aplanamiento afectivo]] Aplanamiento afectivo: El aplanamiento es una reducción de la expresión; la atimia es la ausencia profunda de la vivencia afectiva.

> [!danger] Alertas
> - **diagnostic_warning:** Indica un deterioro afectivo profundo, común en esquizofrenia de larga evolución o depresiones melancólicas graves.

**Notas docentes**
- Término clásico que denota la 'pérdida del alma' o del tono vital.
- A menudo el paciente sufre por su propia incapacidad de sentir (anestesia afectiva dolorosa).

**Codificación:** snomed_ct:
**Procedencia:** Jaspers; Kraepelin; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_012 · Culpa patológica

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Sentimiento excesivo, persistente e inapropiado de responsabilidad por eventos negativos, que puede alcanzar grado delirante (delirio de culpa) en casos severos. Central en episodios depresivos severos con características melancólicas.

**Rasgos requeridos**
- culpa excesiva o inapropiada
- persistente
- sin base objetiva proporcional

**Marcador subjetivo:** El paciente se culpa de eventos sobre los que no tenía control o de sucesos triviales magnificados.
**Marcador conductual:** Conductas de autopunición, confesiones repetidas, búsqueda de castigo; en casos extremos, suicidio como 'expiación'.

**Sinónimos:** autoacusación patológica _(clínico)_; culpa delirante _(clínico)_; autoculpabilización excesiva _(clínico)_

**Exclusiones**
- [[#DEL_019 · Idea delirante de culpa]] Idea delirante de culpa: En la culpa patológica persiste cierto grado de criticidad o plausibilidad; en la idea delirante de culpa existe convicción fija e irreductible.

**Diferencial**
- Culpa adaptativa: La culpa adaptativa es proporcional al daño causado y motiva reparación; la patológica es desproporcionada y no se alivia.

> [!danger] Alertas
> - **suicide_risk:** Evaluar riesgo depresivo y suicida; diferenciar de culpa adaptativa y de delirio de culpa (DEL_019).

**Notas docentes**
- Evaluar desproporción, persistencia y grado de convicción: preguntar si acepta contraargumentos o si la culpa es irreductible.
- Si alcanza certeza delirante ("soy responsable de todas las desgracias del mundo"), codificar además delirio de culpa (DEL_019) y evaluar riesgo suicida.

> [!note]- Marcadores computables (3)
> - `HAM-D_item3` (string)
> - `autoacusacion` (string)
> - `suicidio_expiatorio` (string)

**Codificación:** cie11: `MB24.B` Feelings of guilt
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_013 · Depresión

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Descenso marcado y persistente del tono afectivo con pérdida del placer (anhedonia), que forma parte del cuadro sintomático de los episodios depresivos. Incluye dimensiones cognitivas, somáticas y conductuales.

**Rasgos requeridos**
- ánimo deprimido la mayor parte del día
- anhedonia
- duración ≥ 2 semanas

**Marcador subjetivo:** El paciente refiere tristeza profunda, vacío, incapacidad de experimentar placer. Frecuente negatividad sobre sí mismo, el mundo y el futuro (tríada de Beck).
**Marcador conductual:** Retardo o agitación psicomotora, llanto frecuente, aislamiento social, descuido del autocuidado.

**Sinónimos:** ánimo deprimido _(clínico)_; estado depresivo _(clínico)_; tristeza patológica _(clínico)_; melancolía (clásico) _(clínico)_

**Exclusiones**
- [[#AFF_020 · Hipotimia]] Hipotimia: La depresión mayor supera el umbral en intensidad, número de síntomas y duración.

> [!danger] Alertas
> - **suicide_risk:** Evaluar riesgo suicida, síntomas psicóticos y deterioro funcional; derivación urgente si hay ideación estructurada o plan.

**Notas docentes**
- Explorar tríada anímica (tristeza/vacío, anhedonia, anergia), variación diurna, síntomas vegetativos e ideación suicida de forma sistemática.
- En adultos mayores, niños o cuadros atípicos puede predominar irritabilidad (AFF_024), quejas somáticas o inhibición psicomotora sobre la tristeza verbalizada.

> [!note]- Marcadores computables (4)
> - `HAM-D≥17` (string)
> - `PHQ-9≥10` (string)
> - `duracion≥2_semanas` (string)
> - `anhedonia` (string)

**Codificación:** cie11: `6A70` Single episode depressive disorder · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_014 · Disforia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Estado afectivo de malestar subjetivo profundo, con mezcla de tristeza, irritabilidad, tensión y ansiedad. No equivale a depresión pura ni a ansiedad pura. Prototípico de: estados mixtos bipolares, fase disfórica del TEPT, estado disfórico del TPB.

**Rasgos requeridos**
- malestar subjetivo intenso
- mezcla de tristeza e irritabilidad
- sin reducción a depresión pura

**Marcador subjetivo:** El paciente refiere un estado interno intolerable, 'inquietud desesperada', 'no poder estar en ninguna parte'.
**Marcador conductual:** Irritabilidad intensa, agitación interna, puede alternar con explosividad o conducta autolesiva.

**Sinónimos:** malestar subjetivo intenso _(clínico)_; dysphoria _(clínico)_; estado disfórico _(clínico)_

**Exclusiones**
- [[#AFF_013 · Depresión]] Depresión: La disforia incluye componente de irritabilidad y tensión no central en depresión pura.
- [[#AFF_007 · Ansiedad]] Ansiedad: La disforia incluye tristeza; la ansiedad pura es aprensión sin tristeza necesariamente.
- [[#AFF_023 · Ira]] Ira: La disforia es un estado mixto sostenido de malestar, tristeza e irritabilidad; la ira es una emoción aguda e intensa de enojo dirigida hacia agresión.

**Notas docentes**
- Preguntar por sensación de "malestar interno intolerable", tensión y mezcla de tristeza con irritabilidad o inquietud.
- Muy orientadora de estados mixtos bipolares, abstinencia, acatisia o crisis disfóricas en TPB; no reducirla a "ansiedad" o "depresión" simples.

> [!note]- Marcadores computables (4)
> - `irritabilidad` (string)
> - `tristeza` (string)
> - `tension` (string)
> - `estado_mixto` (string)

**Codificación:** cie11: `MB24.7` Dysphoria · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_015 · Embotamiento afectivo

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Reducción cuantitativa de la expresión y respuesta emocional, menos severa que el aplanamiento. El paciente aún responde emocionalmente a estímulos muy intensos. Distinto del aplanamiento (sin respuesta) y del embotamiento subjetivo (experiencia interna reducida).

**Rasgos requeridos**
- reducción de expresión emocional
- respuesta emocional posible ante estímulos intensos
- menos severo que aplanamiento

**Marcador subjetivo:** El paciente refiere sentir 'menos' que antes, como 'apagado', pero puede aún sentir emociones intensas en circunstancias extremas.
**Marcador conductual:** Expresión facial reducida pero no ausente; respuesta a humor o noticias dramáticas atenuada.

**Sinónimos:** blunted affect _(clínico)_; afecto amortiguado _(clínico)_; amortiguamiento emocional _(clínico)_

**Exclusiones**
- [[#AFF_010 · Aplanamiento afectivo]] Aplanamiento afectivo: El aplanamiento es más severo; el embotamiento preserva respuestas a estímulos intensos.

**Notas docentes**
- Valorar si el paciente aún logra modular levemente su afecto ante estímulos intensos o temas muy significativos (a diferencia del afecto plano).
- Preguntar si la reducción expresiva coincide con inicio o aumento de antipsicóticos o ISRS (embotamiento iatrogénico).

> [!note]- Marcadores computables (3)
> - `expresion_emocional` (string)
> - `respuesta_estimulo_intenso` (string)
> - `PANSS_N2` (string)

**Codificación:** cie11: `MB24.61` Blunted affect · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_016 · Euforia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Estado de bienestar, alegría y satisfacción excesivos, desconectados de las circunstancias objetivas. A diferencia del ánimo elevado maníaco, la euforia puede ocurrir en patologías orgánicas (lesiones frontales derechas, EM, síndromes paraneoplásicos) con poca presión o actividad. Andreasen distingue euforia (patológica, desconectada) de ánimo elevado maníaco (más activo-expansivo).

**Rasgos requeridos**
- bienestar excesivo e inapropiado
- desconexión de circunstancias
- puede coexistir con anosognosia

**Marcador subjetivo:** El paciente refiere sentirse 'estupendamente bien' sin base objetiva; puede no entender la preocupación de familiares.
**Marcador conductual:** Sonrisa inapropiada, despreocupación ante situaciones graves, risas sin motivo.

**Sinónimos:** bienestar excesivo patológico _(clínico)_; elación _(clínico)_; ánimo eufórico _(clínico)_

**Exclusiones**
- [[#AFF_027 · Manía]] Manía: La manía tiene actividad aumentada, verborrea y conductas de riesgo; la euforia puede ser pasiva y silenciosa.
- [[#AFF_019 · Hipomanía]] Hipomanía: La hipomanía incluye aumento de actividad y es episódica; la euforia puede ser signo orgánico estable.

**Notas docentes**
- Contrastar si la alegría excesiva se acompaña de hiperactividad y presión del habla o si es pasiva, vacía e inadecuada al contexto.
- Una euforia "boba" o pasiva sin incremento de energía orienta a patología orgánica frontal derecha, esclerosis múltiple o esteroides más que a manía (AFF_027).

> [!note]- Marcadores computables (3)
> - `bienestar_descontextualizado` (string)
> - `actividad_aumentada` (string)
> - `organico` (string)

**Codificación:** cie11: `MB24.9` Euphoria · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_017 · Eutimia

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (baseline_reference)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Estado afectivo dentro del rango normativo: el sujeto experimenta la gama completa de emociones apropiadas al contexto, con reactividad emocional preservada y ausencia de elevación o depresión clínicamente significativas.

**Rasgos requeridos**
- rango emocional preservado
- reactividad apropiada
- sin elevación ni depresión significativas

**Marcador subjetivo:** El paciente reporta sentirse 'bien' o 'normal'; sus emociones le parecen apropiadas y manejables.
**Marcador conductual:** Expresión facial concordante con contenido del discurso; llanto y risa apropiados al contexto.

**Sinónimos:** ánimo normal _(clínico)_; estado de ánimo basal _(clínico)_; euthymia _(clínico)_

**Exclusiones**
- [[#AFF_020 · Hipotimia]] Hipotimia: La hipotimia implica descenso leve pero clínicamente significativo del tono afectivo.

**Notas docentes**
- Confirmar reactividad afectiva acorde al contexto en la entrevista y estabilidad longitudinal mediante entrevista colateral si hubo episodios previos.
- No confundir eutimia con ausencia de sufrimiento circunstancial: la tristeza proporcionada ante un duelo reciente sigue siendo respuesta afectiva normal.

> [!note]- Marcadores computables (3)
> - `HAM-D<8` (string)
> - `YMRS<8` (string)
> - `reactividad_emocional` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_018 · Fatiga emocional

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Estado de agotamiento de los recursos afectivos del sujeto, caracterizado por reducción de la empatía, distanciamiento emocional, sensación de vacío afectivo y dificultad para responder emocionalmente. Maslach lo describe como dimensión central del síndrome de burnout. Diferente del aplanamiento patológico por su relación con el agotamiento por sobrecarga.

**Rasgos requeridos**
- agotamiento de recursos afectivos
- reducción de respuesta empática
- relación con sobrecarga sostenida
- sensación de vacío

**Marcador subjetivo:** El paciente refiere: 'ya no puedo sentir nada por nadie', 'estoy vaciado', 'me da igual todo aunque sé que no debería'.
**Marcador conductual:** Distanciamiento de personas cercanas, reducción de conductas de cuidado, irritabilidad secundaria al agotamiento.

**Sinónimos:** agotamiento afectivo _(clínico)_; burnout emocional _(clínico)_; emotional exhaustion _(clínico)_; compassion fatigue _(clínico)_

**Exclusiones**
- [[#AFF_010 · Aplanamiento afectivo]] Aplanamiento afectivo: El aplanamiento es síntoma primario; la fatiga emocional es reactiva a sobrecarga crónica.

**Notas docentes**
- Indagar carga crónica de cuidados, sobrecarga laboral o trauma vicario y si la empatía mejora tras periodos de descanso.
- Diferenciar de anhedonia depresiva (AFF_006) y de aplanamiento afectivo (AFF_010): en la fatiga emocional la capacidad de disfrute fuera del estresor suele conservarse.

> [!note]- Marcadores computables (3)
> - `MBI_agotamiento` (string)
> - `empatia` (string)
> - `sobrecarga_previa` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_019 · Hipomanía

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Estado afectivo de ánimo elevado, expansivo o irritable con aumento de energía, menos severo que la manía plena. Sin psicosis ni deterioro funcional marcado. Duración ≥ 4 días consecutivos.

**Rasgos requeridos**
- ánimo elevado sin psicosis
- sin hospitalización requerida
- duración ≥ 4 días
- observable por otros

**Marcador subjetivo:** El paciente se siente productivo, creativo, con menos necesidad de sueño, no percibe esto como problema.
**Marcador conductual:** Aumento de actividad y comunicación, mayor sociabilidad, proyectos múltiples; sin los extremos maníacos.

**Sinónimos:** estado hipomaníaco _(clínico)_; manía leve _(clínico)_; hypomania _(clínico)_

**Exclusiones**
- [[#AFF_027 · Manía]] Manía: La manía es más severa, con psicosis posible y deterioro marcado; la hipomanía no alcanza ese umbral.
- [[#AFF_016 · Euforia]] Euforia: La hipomanía es un episodio (≥ 4 días) con aumento de energía y actividad; la euforia puede ser pasiva o secundaria a patología orgánica sin hiperactividad.

**Notas docentes**
- Preguntar a colaterales por cambios observables de sueño (dormir menos sin cansancio), gastos, proyectos y ritmo verbal durante al menos 4 días.
- El paciente suele vivir la hipomanía como bienestar o productividad y rara vez la reporta como problema; la historia longitudinal es indispensable.

> [!note]- Marcadores computables (4)
> - `YMRS` (string)
> - `dormir<6h` (string)
> - `psicosis` (string)
> - `hospitalizacion` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_020 · Hipotimia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Descenso leve pero clínicamente significativo del tono afectivo, que no alcanza el umbral de un episodio depresivo mayor. El sujeto experimenta tristeza persistente, reducción de placer y energía, con capacidad funcional parcialmente preservada.

**Rasgos requeridos**
- tristeza persistente
- sin criterios completos de episodio depresivo mayor
- funcionalidad parcialmente preservada

**Marcador subjetivo:** El paciente refiere 'estar triste sin saber bien por qué' o 'no disfrutar las cosas como antes'. Las actividades agradables siguen siendo posibles pero menos placenteras.
**Marcador conductual:** Reducción de iniciativa, expresión facial menos animada, voz más monótona, pero sin retardo psicomotor evidente.

**Sinónimos:** ánimo bajo _(clínico)_; tristeza clínica leve _(clínico)_; dysthymia leve _(clínico)_; ánimo deprimido subclínico _(clínico)_

**Exclusiones**
- [[#AFF_017 · Eutimia]] Eutimia: La hipotimia implica descenso clínicamente significativo; la eutimia está en rango normativo.
- [[#AFF_013 · Depresión]] Depresión: La hipotimia es un descenso leve/subumbral con funcionalidad parcialmente preservada; la depresión alcanza el umbral sindrómico en intensidad, número de síntomas y duración.

**Notas docentes**
- Evaluar impacto funcional real y duración, distinguiendo un descenso leve y crónico (trastorno depresivo persistente, antes distimia) de un episodio depresivo mayor completo.
- Aunque sea subumbral, indagar siempre ideación de muerte o desesperanza y descartar causas médicas (hipotiroidismo, anemia).

> [!note]- Marcadores computables (3)
> - `HAM-D` (string)
> - `PHQ-9` (string)
> - `funcionalidad` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_021 · Incongruencia afectiva

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Discordancia entre el afecto expresado y el contenido del pensamiento o la situación. El paciente ríe al relatar la muerte de un familiar o llora sin causa aparente. Signo clásico de esquizofrenia desorganizada.

**Rasgos requeridos**
- discordancia afecto-contenido
- no explicable por contexto cultural
- persistente

**Marcador subjetivo:** El paciente frecuentemente no reporta la incongruencia; puede no tener conciencia de ella.
**Marcador conductual:** Sonrisa o risa ante temas trágicos; llanto ante temas neutros; expresiones afectivas desconectadas del contexto.

**Sinónimos:** afecto inapropiado _(clínico)_; paramimia _(clínico)_; desacuerdo afecto-contenido _(clínico)_; Paratimia _(clínico)_; afecto incongruente _(clínico)_; discordancia afectiva _(clínico)_

**Exclusiones**
- [[#AFF_025 · Labilidad afectiva]] Labilidad afectiva: La labilidad implica variaciones rápidas apropiadas o desproporcionadas; la incongruencia implica discordancia cualitativa.

**Notas docentes**
- Observar la reacción emocional justo al abordar temas sensibles (pérdidas, miedo, amenazas) y verificar si el paciente percibe la discordancia.
- No confundir con risa nerviosa cultural o evasiva: la paramimia verdadera es rígida, reiterada y desconectada del contenido ideativo.

> [!note]- Marcadores computables (2)
> - `concordancia_afecto_contenido` (string)
> - `cultural_context` (string)

**Codificación:** cie11: `MB24.64` Inappropriate affect · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_022 · Incontinencia afectiva

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 4B emd-y9e (AFF_019-AFF_036): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Incapacidad para contener las reacciones emocionales, que surgen de forma rápida, intensa y a menudo desproporcionada ante estímulos mínimos.

**Rasgos requeridos**
- falta de control voluntario sobre la expresión emocional
- aparición súbita
- intensidad desmedida

**Marcador subjetivo:** El paciente refiere que no puede evitar llorar o reír aunque lo intente, sintiéndose desbordado.
**Marcador conductual:** Llanto súbito o risa explosiva durante la entrevista que cesa con la misma rapidez con que apareció.

**Sinónimos:** labilidad extrema _(clínico)_; incontinencia emocional _(clínico)_

**Exclusiones**
- [[#AFF_025 · Labilidad afectiva]] Labilidad afectiva: La incontinencia afectiva implica incapacidad de contención motora/expresiva (frecuente en síndromes pseudobulbares o frontales); la labilidad afectiva designa oscilaciones emocionales rápidas más amplias.

> [!danger] Alertas
> - **neurological_note:** Común en síndromes pseudobulbares, demencias vasculares y lesiones del lóbulo frontal.

**Notas docentes**
- Diferenciar de la labilidad afectiva común; la incontinencia implica una pérdida total de la capacidad de contención (freno).
- A menudo el paciente se siente avergonzado por la falta de control.

**Codificación:** snomed_ct:
**Procedencia:** Sims; Fish; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_023 · Ira

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression); DOM-12 Evaluación de riesgo (risk_factor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-28 — Lote 1 emd-y9e: revisados risk_weight, core, exclusions y alerts

**Definición.** Emoción intensa de enojo que puede acompañar a agresión verbal o física.

**Rasgos requeridos**
- enojo intenso
- activación emocional elevada
- impulso de confrontación o descarga

**Marcador subjetivo:** Refiere rabia, despecho o irritación intensa.
**Marcador conductual:** Amenazas, tono elevado o gestos agresivos.

**Sinónimos:** enojo _(patient_report)_; coraje _(patient_report)_; rabia _(patient_report)_

**Exclusiones**
- [[#AFF_024 · Irritabilidad]] Irritabilidad: La irritabilidad es una disposición basal; la ira es un estado afectivo agudo con descarga emocional.
- [[#AFF_014 · Disforia]] Disforia: La disforia es malestar mixto sostenido; la ira es un pico afectivo específico de enojo.

> [!danger] Alertas
> - **safety_critical:** Presencia de ira activa requiere evaluación inmediata de riesgo de violencia y medidas de desescalada.

**Notas docentes**
- Diferenciar disposición (irritabilidad) de estado (ira) es clave para manejo del riesgo.
- La ira puede aparecer sin historia psiquiátrica previa en contextos tóxicos o abstinenciales.

**Trampas cognitivas**
- Asumir 'problema de personalidad' sin evaluar intoxicación, abstinencia o causa médica.
- Confundir ira con ansiedad por la activación autonómica compartida.

**Ejemplos**
- _patient_quote:_ los voy a hacer pagar.
- _observation:_ El paciente muestra activación autonómica y conducta amenazante: puños cerrados, rubor facial, voz elevada y frases de agresión verbal.

> [!note]- Marcadores computables (3)
> - `anger_present` (boolean)
> - `impulse_to_confront` (boolean)
> - `behavioral_activation` (ordinal_0_3): 0=baja, 1=leve, 2=moderada, 3=marcada

**Codificación:** sin códigos
**Procedencia:** Jaspers; Urgencias psiquiátricas; Evaluación de riesgo

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_024 · Irritabilidad

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Umbral reducido para la respuesta de frustración o enojo ante estímulos mínimos. Puede manifestarse como hostilidad verbal, explosiones de ira o simplemente tensión sostenida. Síntoma transnosológico presente en depresión (especialmente en niños/adolescentes y depresión atípica), manía, TEPT, TDAH, patología orgánica.

**Rasgos requeridos**
- umbral reducido para frustración
- respuesta de enojo desproporcionada
- persistente o recurrente

**Marcador subjetivo:** El paciente refiere 'saltar' por cosas pequeñas, sentirse 'al límite', todo le molesta.
**Marcador conductual:** Estallidos verbales, gestos bruscos, quejas frecuentes, conflictos interpersonales aumentados.

**Sinónimos:** humor irritable _(clínico)_; irritability _(clínico)_; susceptibilidad aumentada _(clínico)_

**Exclusiones**
- [[#AFF_023 · Ira]] Ira: La irritabilidad es una disposición o umbral reducido sostenido; la ira es un pico afectivo agudo de enojo con impulso de descarga o confrontación.

**Notas docentes**
- Explorar si es un rasgo basal crónico o un cambio agudo respecto al funcionamiento previo, y qué estímulos mínimos la disparan.
- En niños, adolescentes y estados mixtos bipolares, la irritabilidad marcada puede ser la expresión predominante de un episodio depresivo (AFF_013) o maníaco (AFF_027).

> [!note]- Marcadores computables (3)
> - `umbral_frustracion` (string)
> - `conflictos_interpersonales` (string)
> - `impacto_funcional` (string)

**Codificación:** cie11: `MB24.C` Irritability · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_025 · Labilidad afectiva

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Variaciones rápidas e intensas del estado emocional, desproporcionadas o incongruentes con el contexto, con dificultad para regularlas. El estado cambia en minutos u horas. Distinto de la labilidad afectiva pseudobulbar (neurológica).

**Rasgos requeridos**
- cambios rápidos de estado emocional
- desproporción con el estímulo
- dificultad de regulación

**Marcador subjetivo:** El paciente refiere 'no puedo controlar mis emociones', llora y ríe sin poder detenerlo.
**Marcador conductual:** Transiciones rápidas entre llanto y risas, irritabilidad súbita, discordancia entre emoción expresada y contexto.

**Sinónimos:** afecto lábil _(clínico)_; emotional lability _(clínico)_; incontinencia emocional leve _(clínico)_

**Exclusiones**
- [[#AFF_022 · Incontinencia afectiva]] Incontinencia afectiva: La incontinencia afectiva suele tener base neurológica (síndrome pseudobulbar, ACV, EM) con incapacidad para contener el llanto o la risa; la labilidad afectiva es una oscilación emocional rápida más amplia.
- [[#AFF_021 · Incongruencia afectiva]] Incongruencia afectiva: La labilidad implica oscilaciones rápidas en intensidad o valencia; la incongruencia implica discordancia cualitativa entre afecto expresado y contenido del pensamiento o contexto.

**Diferencial**
- Afecto fugaz: El afecto fugaz implica emociones intensas pero breves (segundos); la labilidad implica oscilaciones sostenidas.

**Notas docentes**
- Observar transiciones rápidas (minutos) entre polos afectivos opuestos durante la entrevista y preguntar si corresponden a la vivencia interna.
- Diferenciar de la incontinencia afectiva pseudobulbar (AFF_022, risa o llanto patológico neurológico desconectado del afecto subjetivo).

> [!note]- Marcadores computables (3)
> - `cambios_estado<horas` (string)
> - `proporcion_estimulo` (string)
> - `regulacion` (string)

**Codificación:** cie11: `MB24.63` Labile affect · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_026 · Llaneza afectiva

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Estilo expresivo caracterizado por ausencia de dramatización emocional, expresión discreta y contenida, sin implicar patología. Concepto de la tradición psiquiátrica británica para diferenciar estilo cultural/temperamental de embotamiento patológico. Es una variante normal en determinadas culturas o personalidades.

**Rasgos requeridos**
- expresión emocional discreta
- sin dramatización
- experiencia emocional subjetiva preservada
- sin deterioro funcional

**Marcador subjetivo:** La persona reporta sentir emociones con normalidad aunque no las exprese dramáticamente.
**Marcador conductual:** Expresión facial y verbal contenida, tono calmado; responde apropiadamente ante situaciones de alta carga emocional.

**Sinónimos:** flat affect (British tradition) _(clínico)_; afecto llano _(clínico)_; monotonía expresiva estable _(clínico)_

**Exclusiones**
- [[#AFF_010 · Aplanamiento afectivo]] Aplanamiento afectivo: La llaneza afectiva es estilo normal; el aplanamiento es síntoma con pérdida de experiencia o expresión patológica.

**Notas docentes**
- Explorar el estilo comunicativo habitual, origen cultural y capacidad de resonar emocionalmente en temas significativos para la persona.
- Evitar patologizar estilos expresivos sobrios o culturalmente contenidos como si fueran aplanamiento afectivo (AFF_010).

> [!note]- Marcadores computables (3)
> - `experiencia_subjetiva` (string)
> - `funcionalidad` (string)
> - `contexto_cultural` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_027 · Manía

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Estado afectivo caracterizado por ánimo anormalmente elevado, expansivo o irritable, aumento de actividad y energía, disminución de la necesidad de sueño, grandiosidad, verborrea y comportamiento impulsivo/temerario. Duración ≥ 7 días o que requiere hospitalización.

**Rasgos requeridos**
- ánimo elevado o irritable
- aumento de actividad
- duración ≥ 7 días
- deterioro funcional significativo o riesgo

**Marcador subjetivo:** El paciente se siente 'de maravilla', con energía inagotable, planes grandiosos; a veces con irritabilidad ante obstáculos.
**Marcador conductual:** Verborrea, vuelo de ideas, conductas de riesgo, disminución de horas de sueño sin fatiga, hipersexualidad, derroche.

**Sinónimos:** estado maníaco _(clínico)_; ánimo elevado patológico _(clínico)_; euforia maníaca _(clínico)_

**Exclusiones**
- [[#AFF_019 · Hipomanía]] Hipomanía: La hipomanía no causa deterioro funcional marcado ni requiere hospitalización; dura ≥ 4 días.
- [[#AFF_016 · Euforia]] Euforia: La euforia es un estado afectivo de bienestar que puede ser normal; la manía implica patología con impacto funcional.

> [!danger] Alertas
> - **safety_critical:** Evaluar síntomas psicóticos, agitación o desorganización conductual, conductas de riesgo (financiero, sexual o heteroagresión) e indicación de hospitalización; descartar causa médica o tóxica (estimulantes, corticoides, hipertiroidismo).

**Notas docentes**
- Evaluar tríada energía-sueño-juicio, conductas de riesgo (financiero, sexual, conducción), síntomas psicóticos y necesidad de contención.
- Descartar siempre manía secundaria (corticoides, estimulantes, hipertiroidismo, lesión frontal) ante primer episodio o inicio tardío.

> [!note]- Marcadores computables (4)
> - `YMRS≥20` (string)
> - `dormir<4h_sin_fatiga` (string)
> - `grandiosidad` (string)
> - `conducta_riesgo` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_028 · Miedo

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Respuesta emocional a una amenaza real o percibida, con componente cognitivo (evaluación de amenaza), autonómico (activación simpática) y conductual (lucha, huida, inmovilización). Patológico cuando es desproporcionado, persistente o interfiere con funcionalidad.

**Rasgos requeridos**
- objeto de miedo identificable
- respuesta autonómica
- evaluación de amenaza

**Marcador subjetivo:** El paciente identifica claramente aquello que teme; describe sensación de peligro o catástrofe inminente.
**Marcador conductual:** Conductas de evitación o escape; respuestas fisiológicas autonómicas visibles.

**Sinónimos:** temor _(clínico)_; terror _(clínico)_; fobia (miedo irracional) _(clínico)_

**Exclusiones**
- [[#AFF_007 · Ansiedad]] Ansiedad: El miedo tiene objeto identificable; la ansiedad puede ser difusa y sin objeto claro.

**Notas docentes**
- Identificar con precisión el objeto o amenaza percibida, su realismo en el contexto y las respuestas de evitación o huida asociadas.
- Diferenciar de ansiedad (AFF_007, difusa o sin objeto claro) y de miedo secundario a un delirio persecutorio o alucinación.

> [!note]- Marcadores computables (3)
> - `objeto_identificable` (string)
> - `activacion_autonomica` (string)
> - `evitacion` (string)

**Codificación:** cie11: `MB24.A` Fear · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_030 · Perplejidad

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Estado emocional de desorientación y desconcierto ante la propia experiencia psíquica. El paciente no comprende lo que le ocurre, siente que algo ha cambiado fundamentalmente en él o en el mundo, sin poder explicarlo. Frecuente en pródromo psicótico y estados delirantes incipientes.

**Rasgos requeridos**
- desorientación sobre la propia experiencia
- sensación de cambio inexplicable
- no comprensión del estado propio

**Marcador subjetivo:** El paciente refiere: 'algo pasa, no sé qué, todo se siente diferente pero no puedo explicarlo'.
**Marcador conductual:** Expresión facial de extrañeza o confusión, mirada perdida, búsqueda de explicaciones, irritabilidad ante la falta de comprensión.

**Sinónimos:** bewilderment _(clínico)_; estado de perplejidad _(clínico)_; confusión afectiva _(clínico)_

**Notas docentes**
- Observar expresión facial de desconcierto y preguntar si siente que "algo extraño está pasando" aunque no logre explicarlo.
- Signo de alto valor en pródromos psicóticos (Trema) y estados confusionales incipientes; explorar siempre orientación para descartar delirium (MEM_011).

> [!note]- Marcadores computables (3)
> - `comprension_estado_propio` (string)
> - `cambio_percibido` (string)
> - `psicotico_prodromo` (string)

**Codificación:** cie11: `MB24.Y`
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_031 · Pánico

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Episodio agudo, discreto, de miedo o malestar intenso con síntomas físicos y cognitivos que alcanzan su pico en minutos. Al menos 4 síntomas de 13 criterios DSM-5. Puede ser esperado (con desencadenante) o inesperado (sin desencadenante aparente).

**Rasgos requeridos**
- inicio súbito
- pico en minutos
- ≥4 síntomas físicos/cognitivos
- miedo a morir/perder control/enloquecer frecuente

**Marcador subjetivo:** El paciente refiere 'sentí que me moría', 'mi corazón se salía', 'pensé que me volvía loco'; terror intenso con urgencia de huir.
**Marcador conductual:** Conducta de escape, búsqueda de ayuda médica urgente, evitación posterior.

**Sinónimos:** ataque de pánico _(clínico)_; crisis de angustia _(clínico)_; panic attack _(clínico)_

**Exclusiones**
- [[#AFF_007 · Ansiedad]] Ansiedad: El pánico es una crisis paroxística y discreta que alcanza su pico en minutos; la ansiedad es un estado de aprensión y preocupación más sostenido.

**Diferencial**
- Crisis autonómica médica: Descartar causas médicas (arritmias, hipoglucemia, feocromocitoma) antes de codificar como pánico.

> [!danger] Alertas
> - **safety_critical:** Descartar urgencia médica antes de codificar como pánico primario: síndrome coronario agudo o arritmias, tromboembolismo pulmonar, hipertiroidismo, hipoglucemia, feocromocitoma e intoxicación o abstinencia de sustancias.

**Notas docentes**
- Documentar inicio súbito, pico en minutos, síntomas autonómicos y cognitivos (miedo a morir o enloquecer) y desencadenantes situacionales.
- Antes de atribuir a trastorno de pánico primario, descartar urgencias médicas (arritmias/SCA, TEP, hipoglucemia, hipertiroidismo, feocromocitoma, abstinencia).

> [!note]- Marcadores computables (3)
> - `sintomas_panico≥4` (string)
> - `duracion_pico<10min` (string)
> - `miedo_morir_o_enloquecer` (string)

**Codificación:** cie11: `MB23.H` Panic attack · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_032 · Raptus

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 4B emd-y9e (AFF_019-AFF_036): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Descarga motora o conductual súbita, violenta e imprevisible, gatillada por un estado afectivo intenso (angustia, ira), que se realiza de forma automática y sin premeditación.

**Rasgos requeridos**
- aparición brusca
- violencia o intensidad explosiva
- naturaleza automática o impulsiva

**Marcador subjetivo:** El paciente siente un impulso irreprimible que 'le obliga' a actuar sin pensar.
**Marcador conductual:** Ataque súbito de agitación, rotura de objetos o autolesión explosiva durante un pico de angustia.

**Sinónimos:** impulso súbito _(clínico)_; raptus afectivo _(clínico)_

**Exclusiones**
- [[#VOL_007 · Impulsividad]] Impulsividad: El raptus es un episodio agudo y explosivo; la impulsividad puede ser un rasgo o síntoma más sostenido.

> [!danger] Alertas
> - **diagnostic_critical:** Elevado riesgo de hetero o autoagresión inmediata.

**Notas docentes**
- Clásico en la melancolía grave ('raptus melancólico') y en la catatonía.
- A menudo el paciente describe una amnesia parcial del momento exacto del acto.

**Codificación:** cie11: `MB24.Z` Symptoms or signs involving emotional state · snomed_ct:
**Procedencia:** Sims; Ey; psicopatologia_clásica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_033 · Rigidez afectiva

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 4B emd-y9e (AFF_019-AFF_036): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Incapacidad o dificultad marcada del paciente para modificar su estado de ánimo y su expresión afectiva según las variaciones del entorno o el contenido del pensamiento.

**Rasgos requeridos**
- persistencia de un tono afectivo fijo
- falta de reactividad ante estímulos ambientales
- monotonía en la expresión verbal y no verbal

**Marcador subjetivo:** El paciente se siente 'atrapado' en un solo estado emocional sin poder sintonizar con los demás.
**Marcador conductual:** Mantenimiento de la misma expresión facial y tono de voz independientemente de que se hablen temas alegres o tristes.

**Sinónimos:** escasa modulación afectiva _(clínico)_

**Exclusiones**
- [[#AFF_015 · Embotamiento afectivo]] Embotamiento afectivo: En la rigidez el afecto puede ser intenso pero inamovible; en el embotamiento hay una pérdida de la intensidad general.

**Notas docentes**
- Típico de cuadros paranoides crónicos y ciertos rasgos de personalidad obsesiva o esquizoide.
- Se describe como una 'falta de sintonía' con el examinador.

**Codificación:** cie11: `MB24.Z` Symptoms or signs involving emotional state · snomed_ct:
**Procedencia:** Bleuler; Sims; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_034 · Sentimientos impuestos

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Experiencia de emociones como ajenas al propio yo, sentidas como introducidas o implantadas por una fuerza externa. Fenómeno pasivo del dominio afectivo. Schneiderianos de primer rango. Diferente de la alexitimia (dificultad para identificar) y del aplanamiento (reducción de expresión).

**Rasgos requeridos**
- emoción vivida como ajena al yo
- atribución a fuerza externa
- sin control voluntario

**Marcador subjetivo:** El paciente refiere: 'este miedo no es mío, me lo ponen desde afuera', 'siento tristeza pero no es la mía'.
**Marcador conductual:** Conducta discordante con el estado emocional aparente; desorientación por el afecto experimentado.

**Sinónimos:** emoción pasiva _(clínico)_; afecto impuesto _(clínico)_; made feelings _(clínico)_

**Exclusiones**
- [[#SELF_005 · Despersonalización]] Despersonalización: En la despersonalización las emociones se sienten 'apagadas' o 'como de otro'; en los sentimientos impuestos se sienten como activamente introducidos.

> [!danger] Alertas
> - **diagnostic_error:** Fenómeno de pasividad afectiva (síntoma de primer rango de Schneider): evaluar síndrome psicótico activo, otros fenómenos de pasividad del pensamiento o la voluntad y riesgo conductual.

**Notas docentes**
- Preguntar si la emoción se siente simplemente "extraña o apagada" o si percibe que una fuerza externa la introduce activamente contra su voluntad.
- Síntoma de primer rango de Schneider: diferenciar de despersonalización (SELF_005, donde se mantiene el "como si" y el insight).

> [!note]- Marcadores computables (3)
> - `atribucion_externa` (string)
> - `control_emocional` (string)
> - `schneyderiano` (string)

**Codificación:** cie11: `MB24.Y`
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_035 · Ánimo depresivo

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 4B emd-y9e (AFF_019-AFF_036): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Tristeza persistente con sensación de abatimiento o desesperanza, cualitativamente distinta de la tristeza normal.

**Rasgos requeridos**
- tono afectivo bajo predominante
- persistencia temporal
- malestar subjetivo asociado

**Marcador subjetivo:** Refiere dolor mental, melancolía o vacío emocional sostenido.
**Marcador conductual:** Disminución de interés y energía, enlentecimiento, cambios de sueño/apetito.

**Sinónimos:** ánimo depresivo _(clínico)_

**Exclusiones**
- [[#AFF_025 · Labilidad afectiva]] Labilidad afectiva: La labilidad implica fluctuaciones rápidas; aquí el ánimo es estable y bajo.
- [[#AFF_013 · Depresión]] Depresión: El ánimo depresivo es el síntoma afectivo elemental (tristeza persistente); la depresión designa el cuadro sintomático completo con dimensiones cognitivas, somáticas y conductuales.
- [[#AFF_020 · Hipotimia]] Hipotimia: La hipotimia describe un descenso leve y subumbral del tono afectivo con funcionalidad parcialmente preservada; el ánimo depresivo refiere el síntoma elemental de tristeza patológica.

> [!danger] Alertas
> - **clinical_attention:** Ánimo bajo persistente y poco reactivo sugiere síndrome depresivo; evaluar impacto funcional y riesgo.

**Notas docentes**
- Describe el tono afectivo, no un diagnóstico.
- La reactividad permite distinguir tristeza normal de ánimo patológico.

**Trampas cognitivas**
- Confundir tristeza reactiva con ánimo depresivo patológico.
- Ignorar duración y curso.

**Ejemplos**
- _patient_quote:_ Me siento hundido, como si estuviera en un agujero negro; nada va a mejorar.
- _observation:_ Se observa voz baja, enlentecimiento psicomotor y llanto contenido al hablar de planes futuros.

> [!note]- Marcadores computables (3)
> - `baseline_mood` (categorical): bajo, neutro, elevado
> - `reactivity` (categorical): ausente, reducida, presente
> - `duration_days` (integer)

**Codificación:** cie11: `MB24.5` Depressed mood
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### AFF_036 · Ánimo elevado

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 4B emd-y9e (AFF_019-AFF_036): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Tono afectivo sostenido en el polo del bienestar, alegría o euforia, que puede ser expansivo o irritable.

**Rasgos requeridos**
- ánimo exaltado o expansivo
- persistencia temporal
- incremento de energía asociado

**Marcador subjetivo:** Refiere sentirse extraordinariamente bien, lleno de energía o 'en la cima del mundo'.
**Marcador conductual:** Locuacidad, risa fácil, aumento de actividad, disminución de necesidad de sueño.

**Sinónimos:** ánimo elevado o expansivo _(clínico)_

**Exclusiones**
- [[#AFF_025 · Labilidad afectiva]] Labilidad afectiva: El ánimo elevado es sostenido; la labilidad es fluctuante.
- [[#AFF_019 · Hipomanía]] Hipomanía: El ánimo elevado es el síntoma elemental de tono afectivo; la hipomanía es un estado episódico (≥ 4 días) con aumento de energía y actividad.
- [[#AFF_027 · Manía]] Manía: El ánimo elevado es un síntoma elemental; la manía constituye el cuadro sindrómico completo con hiperactividad, grandiosidad y deterioro funcional.
- [[#AFF_016 · Euforia]] Euforia: La euforia enfatiza bienestar excesivo desconectado del contexto (incluso pasivo u orgánico); el ánimo elevado describe el tono afectivo sostenido expansivo o irritable.

> [!danger] Alertas
> - **clinical_attention:** Ánimo elevado persistente con aumento de energía y menor necesidad de sueño sugiere estado maniforme.

**Notas docentes**
- Diferenciar de alegría reactiva o rasgos de personalidad.
- Registrar duración, sueño y cambios conductuales.

**Trampas cognitivas**
- Confundir ansiedad o activación por estrés con ánimo elevado patológico.

**Ejemplos**
- _patient_quote:_ ¡Estoy en la cima del mundo! No necesito dormir; anoche dormí dos horas y hoy puedo hacer diez cosas a la vez.
- _observation:_ Durante la entrevista interrumpe, habla acelerado y cambia de tema con facilidad.

> [!note]- Marcadores computables (2)
> - `baseline_mood` (categorical): bajo, neutro, elevado
> - `expansiveness` (categorical): ausente, presente

**Codificación:** cie11: `MB24.8` Elevated mood
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## AKT

### AKT_001 · Acatisia

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado en emd-nad (exclusion reciproca actualizada; pending_term_creation removido).

**Definición.** Inquietud motora con urgencia subjetiva de moverse y dificultad para permanecer quieto.

**Rasgos requeridos**
- urgencia de movimiento
- egodistonía
- alivio parcial al moverse

**Marcador subjetivo:** Sensación interna de intranquilidad y necesidad de mover las piernas.
**Marcador conductual:** Balanceo, deambulación, cambios frecuentes de postura.

**Sinónimos:** inquietud interna _(patient_report)_; tasiquinesia _(clinical_archaic)_; walkies _(nursing_slang)_

**Exclusiones**
- [[#AFF_007 · Ansiedad]] Ansiedad: La ansiedad es un estado afectivo de aprensión o preocupación; la acatisia es una urgencia motora egodistónica (frecuentemente inducida por fármacos) con incapacidad para permanecer quieto.
- [[#MOT_005 · Discinesia]] Discinesia: La discinesia consiste en movimientos involuntarios anormales sin urgencia subjetiva; la acatisia combina inquietud interna penosa con necesidad imperiosa de moverse.
- [[#RSK_001 · Riesgo autolítico (general)]] Riesgo autolítico (general): La acatisia severa puede desencadenar desesperación y conductas suicidas impulsivas; diferenciar el riesgo autolítico del cuadro motor para tratar la causa farmacológica sin subir la dosis.
- [[#MOT_012 · Agitación psicomotora]] Agitación psicomotora: La acatisia es una inquietud inducida por fármacos centrada en miembros inferiores; la agitación psicomotora es hiperactividad conductual global desorganizada.

> [!danger] Alertas
> - **safety_critical:** Incrementar la dosis del fármaco causal puede empeorar la acatisia. Reevaluar esquema farmacológico.
> - **suicide_risk:** La acatisia severa se asocia a suicidio impulsivo incluso en ausencia de depresión.

**Notas docentes**
- Exploración: preguntar si 'no puede estar quieto' y si 'mejora al caminar'.
- Diferencial: la acatisia es un efecto extrapiramidal; la agitación es un síntoma psiquiátrico.

**Trampas cognitivas**
- Confundir acatisia con agitación psicomotora (en la acatisia el paciente mejora al moverse, no al cesar).
- Atribuir a empeoramiento de la psicosis y aumentar el antipsicótico (empeora la acatisia).

**Ejemplos**
- _patient_quote:_ Siento una desesperación en las piernas, como si no pudiera parar de caminar; no es que quiera hacerlo, es que tengo que moverme.
- _observation:_ Durante la entrevista el paciente se levanta repetidamente, camina por el consultorio, se vuelve a sentar y mueve las piernas de forma incesante. Refiere que la sensación es insoportable y solo se alivia parcialmente al caminar.

**Codificación:** cie11: `8A07.1` Akathisia
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## APP

### APP_001 · Actitud hacia el entrevistador

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-03 Actitud e interacción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Descripción del modo en que el paciente se relaciona con el entrevistador, desde cooperador hasta no cooperador.

**Rasgos requeridos**
- modo de relación observable
- nivel de cooperación
- calificadores descriptivos

**Marcador subjetivo:** El paciente puede expresar confianza, desconfianza o rechazo hacia la entrevista.
**Marcador conductual:** Actitud cooperadora, seductora, aduladora, excesivamente familiar, hostil, defensiva, suspicaz, antagónica, infantil o retraída.

**Sinónimos:** actitud hacia el entrevistador _(clínico)_

> [!danger] Alertas
> - **clinical_warning:** Una actitud hostil o evasiva puede reflejar suspicacia delirante, delirium o trastorno de personalidad; explorar la causa.
> - **diagnostic_warning:** Diferenciar de rasgos culturales o de personalidad no patológicos.

**Notas docentes**
- Registrar conductas específicas que sustentan la etiqueta de actitud.
- Diferenciar la actitud hacia el entrevistador (patrón relacional observado en consulta) de rasgos estables de personalidad o de déficits cognitivos/sensoriales (p. ej. hipoacusia o delirium).

**Trampas cognitivas**
- Inferir rasgos de personalidad sin evidencia longitudinal.

**Ejemplos**
- _observation:_ Actitud suspicaz y defensiva: el paciente responde con monosílabos, cuestiona el motivo de las preguntas («¿para qué quiere saber eso?») y observa con fijeza las manos del entrevistador mientras este toma notas.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### APP_002 · Aliño e higiene

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-02 Apariencia general (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Evaluación del autocuidado observable del paciente, incluyendo cabello, uñas, olor corporal, higiene bucal y estado de la ropa.

**Rasgos requeridos**
- cuidado corporal observable
- condición de ropa y arreglo personal
- descripción sin inferir causas

**Marcador subjetivo:** El paciente puede referir cambios en su autocuidado o motivación para asearse.
**Marcador conductual:** Se observa higiene adecuada, descuidada o muy descuidada con signos visibles de suciedad, olor o ropa deteriorada.

**Sinónimos:** aseo _(clínico)_; desaliñado _(clínico)_; disheveled _(clínico)_

**Exclusiones**
- [[#NEG_003 · Deterioro o descuido grave del autocuidado/higiene (síndrome negativo/defecto)]] Deterioro o descuido grave del autocuidado/higiene (síndrome negativo/defecto): APP_002 designa la evaluación basal del autocuidado observable durante el examen mental; NEG_003 describe el deterioro crónico y grave del autocuidado propio del síndrome negativo.

> [!danger] Alertas
> - **clinical_warning:** El deterioro del aliño e higiene puede indicar depresión grave, esquizofrenia, demencia o abandono social; evaluar causa.
> - **diagnostic_warning:** Diferenciar de elección personal o cultural.

**Notas docentes**
- Describir la apariencia sin atribuir causas diagnósticas.
- El deterioro súbito del aliño orienta a episodio agudo (depresión grave, manía, psicosis o delirium), mientras que el abandono crónico insidioso sugiere síndrome negativo o deterioro neurocognitivo.

**Trampas cognitivas**
- Asumir psicosis o depresión sin corroborar factores contextuales (p. ej., pobreza, barreras de acceso).

**Ejemplos**
- _observation:_ Se observa cabello despeinado con signos de falta de lavado, uñas con suciedad distal, olor corporal intenso y ropa con manchas de comida de varios días. El paciente no parece notar ni le preocupa su estado de desaliño.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### APP_003 · Contacto visual

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-03 Actitud e interacción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Indicador de interés y cooperación observado en la continuidad, calidad y dirección de la mirada durante la entrevista.

**Rasgos requeridos**
- evaluación de la continuidad
- registro de intensidad y frecuencia
- descripción contextual

**Marcador subjetivo:** El paciente puede referir incomodidad, timidez o dificultad para sostener la mirada.
**Marcador conductual:** Contacto visual continuo, intermitente, fugaz o ausente observado durante la interacción.

**Sinónimos:** contacto visual _(clínico)_

> [!danger] Alertas
> - **clinical_warning:** La evitación del contacto visual puede observarse en autismo (6A02), depresión, esquizofrenia y trastorno de personalidad; no es patognomónica.
> - **diagnostic_warning:** Diferenciar de timidez o de norma cultural.

**Notas docentes**
- Describir el patrón de contacto visual sin asumir significado afectivo sin otros datos.
- Diferenciar la evitación ansiosa o cultural de la mirada (respeto, timidez, fobia social) del contacto visual esquivo por suspicacia paranoide o de la mirada fija catatónica.

**Trampas cognitivas**
- Interpretar evitación visual como hostilidad sin considerar ansiedad, vergüenza o factores culturales.

**Ejemplos**
- _observation:_ El paciente mantiene la mirada fija en el suelo durante toda la evaluación; solo realiza contactos visuales fugaces (menos de un segundo) cuando se le hace una pregunta directa, volviendo inmediatamente la vista hacia abajo.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### APP_004 · Facies y mímica

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-02 Apariencia general (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Expresión facial y movilidad que reflejan el tono afectivo, incluyendo su congruencia con el humor reportado.

**Rasgos requeridos**
- observación de la movilidad facial
- descripción de hipomimia o amimia
- congruencia con el ánimo

**Marcador subjetivo:** El paciente puede referir rigidez facial o dificultad para expresar emociones.
**Marcador conductual:** Facies hipomímica, amímica, inexpresiva o tensa observada durante la entrevista.

**Sinónimos:** hipomimia _(clínico)_; amimia _(clínico)_

> [!danger] Alertas
> - **clinical_warning:** La facies puede revelar parkinsonismo, hipertiroidismo, depresión o esquizofrenia; explorar el resto de signos.
> - **diagnostic_warning:** Diferenciar de rasgos faciales familiares o culturales.

**Notas docentes**
- Registrar si la expresión es congruente o incongruente con el humor reportado.
- Observe la movilidad facial espontánea (parpadeo, sonrisa social, expresión de dolor): la hipomimia simétrica sugiere parkinsonismo o depresión melancólica; la discordancia con el relato orienta a incongruencia afectiva.

**Trampas cognitivas**
- Atribuir diagnósticos a partir de la facies sin integrar otros dominios.

**Ejemplos**
- _observation:_ Facies hipomímica/amímica: el rostro permanece inmóvil y sin cambios expresivos aun cuando relata situaciones de alto impacto emocional. La mirada es fija y la mímica facial es inexistente durante todo el encuentro.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### APP_005 · Oposicionismo

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-03 Actitud e interacción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Firmado en emd-nad (creacion de termino B).

**Definición.** Actitud interpersonal intencional de rechazo, desafío o resistencia verbal y conductual frente a normas, peticiones o límites del entrevistador, modulada por el vínculo y con carga afectiva irritable o defensiva.

**Rasgos requeridos**
- rechazo deliberado o desafiante ante peticiones o límites
- intencionalidad relacional y carga afectiva observable
- variabilidad según el contexto interpersonal o el interlocutor

**Marcador subjetivo:** El paciente expresa enfado, desconfianza o rechazo explícito a colaborar con la entrevista o las indicaciones.
**Marcador conductual:** Respuestas cortantes, negativa argumentativa a colaborar, desafío a reglas del encuadre.

**Sinónimos:** actitud oposicionista _(clínico)_; conducta desafiante _(clínico)_; oppositional behavior _(clínico)_

**Exclusiones**
- [[#VOL_009 · Negativismo]] Negativismo: El negativismo catatónico es una resistencia motora o conductual fría, automática y sin propósito interpersonal; el oposicionismo tiene intención relacional y carga afectiva.

**Notas docentes**
- Observe si la negativa tiene intención interpersonal, tono desafiante/irritable y varía según el vínculo o los límites de la entrevista.
- Diferenciar de VOL_009 Negativismo catatónico (resistencia fría, automática y sin carga afectiva ni propósito interpersonal) y de CAT_005 Obediencia automática.

**Codificación:** sin códigos
**Procedencia:** Sims; Oyebode; psicopatologia_descriptiva

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## ARC

### ARC_001 · Ambitendencia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-01 — Lote 11 emd-y9e (ARC + HIS): revisados risk_weight, core, CIE-11, exclusions y alerts (cierre 277/277 = 100%)

**Definición.** Simultaneidad de dos impulsos motores opuestos que impiden la realización de una acción dirigida a un fin, o la tendencia a iniciar una acción y detenerla inmediatamente.

**Rasgos requeridos**
- presencia de impulsos motores contradictorios
- bloqueo de la acción final
- carácter involuntario

**Marcador subjetivo:** El paciente puede referir que 'sus manos no se ponen de acuerdo' o que quiere hacer algo y a la vez no.
**Marcador conductual:** El paciente extiende la mano para saludar pero la retira antes de completar el acto, repitiendo el movimiento de forma vacilante.

**Sinónimos:** ambivalencia motora _(clínico)_; oposición automática _(clínico)_

**Exclusiones**
- [[#AFF_003 · Ambivalencia]] Ambivalencia: La ambivalencia es afectiva; la ambitendencia es motora/volitiva (conativa).
- [[#VOL_002 · Ambivalencia volitiva]] Ambivalencia volitiva: La ambitendencia se observa en el plano motor con inicio y detención inmediata de actos opuestos (serie catatónica); la ambivalencia volitiva designa la coexistencia de intenciones contrapuestas.

> [!danger] Alertas
> - **diagnostic_warning:** Síntoma clásico de la serie catatónica y esquizofrénica.

**Notas docentes**
- Término de Eugen Bleuler para describir la escisión de la voluntad.
- Es la manifestación externa de la 'ambivalencia volitiva'.

**Codificación:** snomed_ct:
**Procedencia:** Bleuler; Leonhard; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_002 · Amentia

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-01 Conciencia y orientación (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-03 — Re-firmado por correccion de domain_links en Fase 2 de emd-l40; contenido clinico nuclear sin cambios.

**Definición.** Término histórico (Meynert, Viena) para describir un cuadro agudo de profunda desorientación, desorganización del pensamiento y alucinaciones oníricas, con una etiología supuestamente orgánica-exhaustiva.

**Rasgos requeridos**
- desorientación total
- incoherencia extrema del pensamiento
- alucinaciones vivaces
- agitación psicomotriz desordenada

**Marcador subjetivo:** Inaccesibilidad del sujeto durante el cuadro agudo.
**Marcador conductual:** Conducta totalmente errática, lenguaje ininteligible y falta de reconocimiento de personas u objetos.

**Sinónimos:** confusión mental centroeuropeo _(clínico)_; estado confuso-onírico _(clínico)_

**Exclusiones**
- [[#MEM_011 · Delirium]] Delirium: La amentia fue el término centroeuropeo para lo que hoy se clasifica globalmente como delirium o psicosis orgánica aguda.

> [!danger] Alertas
> - **historical_note:** Diferenciar de la 'Amentia' inglesa que históricamente se refería al retraso mental.

**Notas docentes**
- Meynert la vinculaba al agotamiento cerebral.
- Representa el paradigma de la 'psicosis de la confusión'.

**Codificación:** snomed_ct:
**Procedencia:** Meynert; Kraepelin; psiquiatria_alemana_siglo_XIX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_003 · Bouffée délirante

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-13 Integración clínica (anti-omisión) (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-02 — Re-firmado por emd-ccd/emd-o5d-fix (resolucion de placeholders A/B/C y ARC_003). Contenido clinico nuclear sin cambios.

**Definición.** Concepto clásico de la psiquiatría francesa (Magnan) para describir un episodio psicótico agudo de inicio súbito, caracterizado por un delirio polimorfo (cambiante en contenido), labilidad afectiva y ausencia de base orgánica.

**Rasgos requeridos**
- inicio brusco ('d’emblée')
- delirio polimorfo (múltiples temas: persecución, grandeza, místico)
- fluctuación del afecto y la conciencia
- resolución rápida con retorno al estado previo

**Marcador subjetivo:** El paciente se siente súbitamente invadido por una multitud de ideas y percepciones extrañas.
**Marcador conductual:** Agitación intensa, discurso cambiante y conducta desorganizada que aparece en pocas horas.

**Sinónimos:** psicosis delirante aguda _(clínico)_; llamarada delirante _(clínico)_

**Exclusiones**
- [[#ARC_006 · Dementia praecox]] Dementia praecox: La bouffée délirante es esencialmente reversible y aguda; la dementia praecox es crónica y deteriorante.

> [!danger] Alertas
> - **historical_note:** Es el antepasado directo del 'Trastorno psicótico agudo y transitorio' moderno.

**Notas docentes**
- El término enfatiza el carácter explosivo y transitorio del cuadro.
- Diferenciar de episodios maníacos por la falta de euforia sostenida y el polimorfismo delirante.

**Codificación:** cie11: `6A23` Acute and transient psychotic disorder · snomed_ct:
**Procedencia:** Magnan; Ey; psiquiatria_francesa

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_004 · Degeneracionismo

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-15 Fenomenología histórica y conceptos clásicos (historical_framework)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Marco teórico histórico (Morel, Magnan) que postulaba que las enfermedades mentales eran causadas por una desviación patológica del tipo humano normal, que se agravaba hereditariamente de generación en generación.

**Rasgos requeridos**
- noción de herencia acumulativa de defectos
- presencia de 'estigmas' físicos o morales
- visión determinista del curso de la enfermedad

**Marcador subjetivo:** N/A (marco teórico del examinador histórico).
**Marcador conductual:** Búsqueda de malformaciones físicas (estigmas de degeneración) para validar el diagnóstico psiquiátrico.

**Sinónimos:** teoría de la degeneración _(clínico)_; heredo-degeneración _(clínico)_

> [!danger] Alertas
> - **historical_note:** Concepto obsoleto y científicamente desacreditado; fue la base de políticas eugenésicas en el siglo XX.

**Notas docentes**
- Morel propuso que la degeneración empezaba con el carácter y terminaba con la idiocia y la esterilidad en la 4ª generación.
- Fundamental para entender la psiquiatría de finales del XIX.

**Codificación:** sin códigos
**Procedencia:** Morel; Magnan; psiquiatria_francesa_siglo_XIX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_006 · Dementia praecox

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-13 Integración clínica (anti-omisión) (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-01 — Lote 11 emd-y9e (ARC + HIS): revisados risk_weight, core, CIE-11, exclusions y alerts (cierre 277/277 = 100%)

**Definición.** Término fundamental de Emil Kraepelin para designar un grupo de enfermedades psiquiátricas que se inician en la juventud y conducen inevitablemente a un deterioro cognitivo y emocional irreversible.

**Rasgos requeridos**
- inicio temprano
- curso crónico y progresivo
- pérdida de la unidad interna de la vida psíquica (zerrissenheit)
- deterioro de la voluntad y el afecto

**Marcador subjetivo:** El paciente muestra una 'desconexión' progresiva con la realidad y con su propio yo.
**Marcador conductual:** Conductas estereotipadas, embotamiento afectivo profundo y desorganización psicomotora.

**Sinónimos:** demencia precoz _(clínico)_; Demencia precox (concepto Kraepeliano) _(clínico)_; Demencia Temprana (Kraeplin) _(clínico)_

**Exclusiones**
- [[#ARC_021 · Psicosis maníaco-depresiva]] Psicosis maníaco-depresiva: Kraepelin separó la demencia precoz (deterioro) de la psicosis maníaco-depresiva (periodicidad sin deterioro).

> [!danger] Alertas
> - **historical_note:** En 1908, Bleuler propuso el término 'Esquizofrenia' para sustituirlo, enfatizando la escisión mental sobre el curso de deterioro.

**Notas docentes**
- Dividida por Kraepelin en: paranoide, catatónica y hebefrénica.
- Su 'pesimismo' pronóstico fue el paradigma dominante hasta mediados del siglo XX.

**Codificación:** snomed_ct:
**Procedencia:** Kraepelin; Bleuler; psiquiatria_alemana_siglo_XIX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_007 · Ecmnesia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-03 — Re-firmado por correccion de domain_links en Fase 2 de emd-l40; contenido clinico nuclear sin cambios.

**Definición.** Trastorno de la memoria en el que el paciente revive sucesos del pasado como si estuvieran ocurriendo en el presente, perdiendo la noción del tiempo actual.

**Rasgos requeridos**
- vivencia del pasado como presente
- pérdida de la consciencia temporal
- carácter alucinatorio de la memoria

**Marcador subjetivo:** El paciente actúa y habla como si estuviera en una época anterior de su vida.
**Marcador conductual:** El individuo puede dirigirse a personas fallecidas o realizar tareas laborables de hace décadas ignorando el entorno actual.

**Sinónimos:** reviviscencia amnésica _(clínico)_; alucinación de la memoria _(clínico)_

**Exclusiones**
- [[#PER_013 · Flashback]] Flashback: El flashback es una intrusión breve; la ecmnesia es un estado más prolongado y desorientador.

> [!danger] Alertas
> - **diagnostic_warning:** Frecuente en demencias avanzadas (Alzheimer) y en ciertos estados disociativos o hipnóticos.

**Notas docentes**
- Término de la escuela francesa (Pitres) para describir el 'olvido del presente'.
- Diferenciar del delirio: aquí la base es un recuerdo real revivido.

**Codificación:** snomed_ct:
**Procedencia:** Pitres; Ey; psicopatologia_francesa

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_008 · Hipermnesia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-03 — Re-firmado por correccion de domain_links en Fase 2 de emd-l40; contenido clinico nuclear sin cambios.

**Definición.** Aumento anómalo de la capacidad de evocación o retención de recuerdos, que a menudo se presenta como un flujo incontrolable de imágenes del pasado.

**Rasgos requeridos**
- vivacidad inusual de los recuerdos
- capacidad de recordar detalles insignificantes
- frecuente asociación con estados de excitación psíquica

**Marcador subjetivo:** El paciente refiere que 'toda su vida pasa ante sus ojos' o que recuerda cada detalle de un día lejano.
**Marcador conductual:** Relato pormenorizado y exhaustivo de eventos pasados que excede la capacidad normal de síntesis.

**Sinónimos:** exaltación de la memoria _(clínico)_

**Exclusiones**
- [[#MEM_027 · Hipermnesia traumática]] Hipermnesia traumática: La hipermnesia general es un aumento global del flujo de recuerdos (manía, tóxicos); la hipermnesia traumática se restringe a recuerdos intrusivos y vívidos de un evento traumático.

> [!danger] Alertas
> - **diagnostic_warning:** Común en estados maníacos, intoxicaciones (anfetaminas) o situaciones de peligro de muerte inminente.

**Notas docentes**
- No es una mejora de la inteligencia, sino una 'desinhibición' de los archivos mnésicos.
- Puede ser global o selectiva (ej: hipermnesia para un tema específico).

**Codificación:** snomed_ct:
**Procedencia:** Sims; Ribot; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_009 · Histeria

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-15 Fenomenología histórica y conceptos clásicos (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 11 emd-y9e (ARC + HIS): revisados risk_weight, core, CIE-11, exclusions y alerts (cierre 277/277 = 100%)

**Definición.** Categoría clínica histórica que abarca una amplia gama de síntomas sensoriales (ceguera, anestesia), motores (parálisis, convulsiones) y mentales (amnesia, despersonalización) que carecen de base neurológica y se atribuyen a conflictos psíquicos.

**Rasgos requeridos**
- conversión de angustia en síntomas físicos
- plasticidad y variabilidad de los síntomas
- influenciabilidad y búsqueda de atención (histrionismo)
- belle indifférence (indiferencia ante el síntoma)

**Marcador subjetivo:** El paciente describe síntomas físicos dramáticos sin la angustia proporcional esperable.
**Marcador conductual:** Crisis motoras paroxísticas (gran ataque histérico) o parálisis que no siguen la distribución anatómica neurológica.

**Sinónimos:** neurosis histérica _(clínico)_; gran histeria de Charcot _(clínico)_; Histeria (Neurosis Histérica) _(clínico)_; Neurosis Histérica de Freud / Histeria de Conversión y Disociativa Somática Clásica de Charcot a Pinel. _(clínico)_

> [!danger] Alertas
> - **historical_note:** Hoy este término ha sido eliminado de las clasificaciones modernas (CIE/DSM) y fragmentado en trastornos de conversión, disociativos y de personalidad histriónica.

**Notas docentes**
- Charcot la estudió en la Salpêtrière como una enfermedad neurológica funcional.
- Freud utilizó su estudio para desarrollar el psicoanálisis y el concepto de 'conversión'.

**Codificación:** sin códigos
**Procedencia:** Charcot; Freud; Janet; psiquiatria_francesa_siglo_XIX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_011 · Locura circular

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-03 — Re-firmado por correccion de domain_links en Fase 2 de emd-l40; contenido clinico nuclear sin cambios.

**Definición.** Concepto de Jean-Pierre Falret (1854) para describir una enfermedad mental caracterizada por la sucesión regular y continua de periodos de manía, periodos de melancolía y periodos de relativa lucidez.

**Rasgos requeridos**
- periodicidad o ciclicidad de los síntomas
- alternancia entre estados de excitación y de depresión
- ausencia de deterioro cognitivo terminal (generalmente)

**Marcador subjetivo:** El paciente o la familia describen una vida marcada por 'olas' de humor extremas e inevitables.
**Marcador conductual:** Transiciones cíclicas comprobables entre la hiperactividad y el estupor melancólico a lo largo de los años.

**Sinónimos:** folie circulaire _(clínico)_; psicosis circular _(clínico)_

**Exclusiones**
- [[#ARC_006 · Dementia praecox]] Dementia praecox: La locura circular se distingue por la restitución ad integrum tras las crisis; la dementia praecox conduce al deterioro.

> [!danger] Alertas
> - **historical_note:** Fue el precursor directo del concepto de 'Psicosis Maníaco-Depresiva' de Kraepelin y del 'Trastorno Bipolar' moderno.

**Notas docentes**
- Falret y Baillarger disputaron la autoría del descubrimiento de la ciclicidad.
- Crucial para la separación de las psicosis en 'el gran sistema de Kraepelin'.

**Codificación:** snomed_ct:
**Procedencia:** Falret; Baillarger; Kraepelin; psiquiatria_francesa_siglo_XIX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_012 · Locura de la duda

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-07 Pensamiento: contenido (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-02 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Término clásico (Falret, Legrand du Saulle) para describir el estado de duda obsesiva patológica que lleva a la necesidad imperiosa de comprobaciones repetidas y rumiaciones.

**Rasgos requeridos**
- duda patológica persistente
- necesidad de verificación (checking)
- conciencia de lo absurdo (insight conservado)

**Marcador subjetivo:** El paciente refiere una 'incertidumbre torturante' sobre si ha realizado una acción (cerrar la llave, apagar la luz).
**Marcador conductual:** Rituales de comprobación repetitivos que impiden el avance de la vida diaria.

**Sinónimos:** folie du doute _(clínico)_; enfermedad de las comprobaciones _(clínico)_

**Exclusiones**
- [[#CNT_002 · Obsesión]] Obsesión: La folie du doute es esencialmente la descripción clásica de las obsesiones de duda y compulsiones de verificación.

**Notas docentes**
- Fue descrita por Falret en 1866 como 'la folie du doute avec délire du toucher'.
- Marca el paso de la 'locura' como delirio a la 'neurosis' como obsesión.

**Codificación:** snomed_ct:
**Procedencia:** Falret; Legrand du Saulle; psiquiatria_francesa_siglo_XIX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_013 · Lypemanía

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Término acuñado por Esquirol para definir la enfermedad mental caracterizada por un delirio centrado en un tema triste o deprimente, con predominio de la aflicción y el temor.

**Rasgos requeridos**
- delirio de contenido triste (ruina, culpa, hipocondría)
- estado afectivo deprimido y persistente
- tendencia al aislamiento y la inactividad

**Marcador subjetivo:** El paciente refiere un dolor moral profundo y una certeza de desastre inminente.
**Marcador conductual:** Inhibición motora, facies de tristeza profunda y escaso contacto con el entorno.

**Sinónimos:** lipemanía _(clínico)_; melancolía delirante _(clínico)_

> [!danger] Alertas
> - **diagnostic_warning:** Elevado riesgo de suicidio dadas las ideas de indignidad y ruina.

**Notas docentes**
- Esquirol prefería este término a 'melancolía' porque esta última tenía demasiados significados literarios y vagos.
- Proviene del griego 'miedo' o 'tristeza' y 'locura'.

**Codificación:** snomed_ct:
**Procedencia:** Esquirol; Pinel; psiquiatria_francesa_siglo_XIX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_015 · Monomanía

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-07 Pensamiento: contenido (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-wig (verificacion de literatura y fuentes primarias).

**Definición.** Concepto de la psiquiatría clásica (Esquirol) que describe un delirio limitado a un solo objeto o grupo de objetos, mientras las demás facultades intelectuales permanecen conservadas.

**Rasgos requeridos**
- delirio circunscrito
- integridad del razonamiento en áreas no afectadas
- intensidad afectiva centrada en la idea delirante

**Marcador subjetivo:** El paciente muestra una fijación absoluta sobre un tema (ej: grandeza, celos) con una lógica aparentemente impecable fuera de ese tema.
**Marcador conductual:** Conducta normal y adaptada hasta que se toca el núcleo del delirio.

**Sinónimos:** paranoia parcial _(clínico)_; delirio parcial _(clínico)_

**Exclusiones**
- [[#DEL_010 · Delirio primario (Jaspers)]] Delirio primario (Jaspers): La monomanía es un constructo sindromático decimonónico (delirio parcial con facultades conservadas); el delirio primario de Jaspers designa la vivencia delirante incomprensible de inicio.

> [!danger] Alertas
> - **historical_note:** Esquirol sistematizó este término hacia 1819 para sustituir a la 'melancolía' cuando no implicaba tristeza.

**Notas docentes**
- Fue la base legal para el concepto de 'enajenación parcial'.
- Evolucionó hacia el concepto de Paranoia de Kraepelin.

**Codificación:** snomed_ct:
**Procedencia:** Esquirol; Berrios; psiquiatria_francesa_siglo_XIX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_016 · Neurastenia

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-15 Fenomenología histórica y conceptos clásicos (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-wig (verificacion de literatura y fuentes primarias).

**Definición.** Categoría diagnóstica del siglo XIX (Beard) caracterizada por una fatiga física y mental persistente y angustiante tras un esfuerzo mínimo, acompañada de falta de energía y diversos síntomas somáticos.

**Rasgos requeridos**
- sentimiento de fatiga o debilidad tras esfuerzos mentales
- dolores musculares, cefaleas o mareos
- trastorno del sueño e incapacidad para relajarse
- atribución del síntoma a un 'agotamiento' del sistema nervioso

**Marcador subjetivo:** El paciente se siente 'vaciado' de energía y con una irritabilidad constante.
**Marcador conductual:** Disminución notable en el rendimiento laboral y social debido a la astenia referida.

**Sinónimos:** agotamiento nervioso _(clínico)_; fatiga crónica histórica _(clínico)_

> [!danger] Alertas
> - **historical_note:** Fue el diagnóstico más popular en la Era Victoriana para describir el estrés del progreso moderno.

**Notas docentes**
- Beard la consideraba una deficiencia de 'fuerza nerviosa'.
- Hoy se asocia a trastornos somatomorfos o al síndrome de fatiga crónica.

**Codificación:** snomed_ct:
**Procedencia:** Beard; Janet; psiquiatria_siglo_XIX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_017 · Parafrenia

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-13 Integración clínica (anti-omisión) (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-wig (verificacion de literatura y fuentes primarias).

**Definición.** Término de Kraepelin para describir cuadros delirantes crónicos caracterizados por la presencia de delirios fantásticos, expansivos o imaginativos, en ausencia de deterioro cognitivo o emocional significativo (a diferencia de la esquizofrenia).

**Rasgos requeridos**
- delirio crónico y persistente
- carácter fantástico o imaginativo del contenido
- preservación de la personalidad y el afecto
- ausencia de desorganización formal

**Marcador subjetivo:** El paciente describe mundos fantásticos o misiones cósmicas con gran detalle y sin aparente angustia.
**Marcador conductual:** El paciente puede llevar una vida aparentemente normal y productiva excepto en lo que concierne a su sistema delirante.

**Sinónimos:** psicosis parafrenica _(clínico)_; delirio imaginativo _(clínico)_

**Exclusiones**
- [[#ARC_006 · Dementia praecox]] Dementia praecox: La parafrenia se distingue por la falta de deterioro (dementia) y la riqueza imaginativa.

> [!danger] Alertas
> - **historical_note:** Fue una de las categorías más discutidas de Kraepelin; hoy la mayoría de estos casos se clasifican como trastorno delirante o esquizofrenia de inicio tardío.

**Notas docentes**
- Representa la 'salud mental relativa' dentro del delirio.
- A menudo el delirio es de tipo 'parafrenia expansiva' (grandiosidad fantástica).

**Codificación:** snomed_ct:
**Procedencia:** Kraepelin; Leonhard; psiquiatria_alemana_siglo_XX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_018 · Paranoia querulans

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-07 Pensamiento: contenido (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-02 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Forma histórica de delirio crónico en la que el individuo se siente víctima de una injusticia legal (real o imaginaria) y dedica su vida de forma obsesiva y delirante a buscar reparación a través de pleitos y demandas interminables.

**Rasgos requeridos**
- sentimiento de haber sido agraviado injustamente
- conducta litigante persistente e irracional
- egocentrismo y rigidez mental extrema
- ausencia de otros síntomas psicóticos fuera del núcleo del agravio

**Marcador subjetivo:** El paciente se describe como un 'luchador por la justicia' contra un sistema corrupto.
**Marcador conductual:** Presentación constante de querellas, cartas a autoridades y visitas a abogados por motivos triviales o ya juzgados.

**Sinónimos:** delirio de querulancia _(clínico)_; querulancia procesal _(clínico)_

**Exclusiones**
- [[#DEL_012 · Delirio querulante]] Delirio querulante: La paranoia querulans es el término latino/clásico para el cuadro; el delirio querulante es su descripción moderna.

> [!danger] Alertas
> - **diagnostic_warning:** Es uno de los cuadros más difíciles de manejar en psiquiatría forense dado el riesgo de acoso a terceros.

**Notas docentes**
- Descrita por Krafft-Ebing y Kraepelin como una de las formas de la Paranoia.
- El núcleo no es la mentira, sino la interpretación delirante de la justicia.

**Codificación:** snomed_ct:
**Procedencia:** Kraepelin; Krafft-Ebing; psiquiatria_alemana_siglo_XIX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_019 · Psicastenia

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-07 Pensamiento: contenido (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-01 — Lote 11 emd-y9e (ARC + HIS): revisados risk_weight, core, CIE-11, exclusions y alerts (cierre 277/277 = 100%)

**Definición.** Concepto de Pierre Janet para describir un estado de 'insuficiencia psicológica' caracterizado por obsesiones, dudas, fobias, ansiedad y una disminución del 'sentimiento de realidad'.

**Rasgos requeridos**
- pérdida de la función de realidad (anestesia de lo real)
- presencia de obsesiones rumiantes (dudas)
- sentimiento de incompletitud y extrañeza
- falta de energía psíquica para la acción

**Marcador subjetivo:** El paciente siente que la vida es irreal o que actúa de forma mecánica sin sintonía emocional.
**Marcador conductual:** Inhibición de la acción y rumiación constante que impide la toma de decisiones.

**Sinónimos:** neurosis de Janet _(clínico)_; agotamiento psíquico _(clínico)_

**Exclusiones**
- [[#ARC_012 · Locura de la duda]] Locura de la duda: La psicastenia es un síndrome más amplio que incluye la folie du doute.

> [!danger] Alertas
> - **historical_note:** Janet acuñó el término en 1903 para agrupar síntomas neuróticos fuera de la histeria.

**Notas docentes**
- Se basa en el concepto de 'baisse de la tension psychologique' (descenso de la tensión psicológica).
- El síntoma clave es la pérdida del 'presente' como vivencia vívida.

**Codificación:** snomed_ct:
**Procedencia:** Janet; Jaspers; psiquiatria_francesa_siglo_XX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### ARC_021 · Psicosis maníaco-depresiva

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-15 Fenomenología histórica y conceptos clásicos (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-01 — Lote 11 emd-y9e (ARC + HIS): revisados risk_weight, core, CIE-11, exclusions y alerts (cierre 277/277 = 100%)

**Definición.** Categoría nosológica clásica introducida por Emil Kraepelin (1899) para agrupar los trastornos afectivos episódicos (manía, melancolía y estados mixtos) caracterizados por curso periódico y restitución interepisódica sin deterioro progresivo, en contraposición a la dementia praecox.

**Rasgos requeridos**
- curso episódico o periódico de alteraciones del estado de ánimo
- ausencia de deterioro cognitivo-afectivo progresivo típico de la dementia praecox
- categoría histórica precursora del trastorno bipolar y trastornos depresivos recurrentes

**Marcador subjetivo:** “Paso temporadas en que no duermo y me siento invencible, y otras en que no puedo salir de la cama; luego vuelvo a ser el mismo”.
**Marcador conductual:** Alternancia longitudinal entre episodios de exaltación afectiva/psicomotora y episodios de inhibición depresiva con periodos de remisión.

**Sinónimos:** locura maníaco-depresiva _(histórico)_; enfermedad maníaco-depresiva _(histórico)_

**Exclusiones**
- [[#ARC_006 · Dementia praecox]] Dementia praecox: En la dicotomía kraepeliniana, la dementia praecox evolucionaba hacia deterioro crónico, mientras que la psicosis maníaco-depresiva cursaba por fases con recuperación.

> [!danger] Alertas
> - **historical_note:** Término histórico en desuso; en la nosología vigente corresponde al espectro bipolar y a los trastornos depresivos recurrentes.

**Notas docentes**
- Constituye uno de los dos pilares de la dicotomía kraepeliniana (junto con dementia praecox), base de la clasificación psiquiátrica moderna.
- No debe emplearse como diagnóstico actual en notas clínicas; usar categorías vigentes de la CIE-11.

**Codificación:** sin códigos
**Procedencia:** Kraepelin; psiquiatria_alemana_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## CAT

### CAT_001 · Catatonia maligna

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 5 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-28 — Lote 1 emd-y9e: revisados risk_weight, core, exclusions y alerts

**Definición.** Forma grave y potencialmente letal de catatonia caracterizada por inestabilidad autonómica, fiebre e intensa rigidez o agitación.

**Rasgos requeridos**
- síndrome catatónico
- fiebre de origen no infeccioso
- inestabilidad autonómica

**Marcador subjetivo:** No evaluable en etapas graves; puede haber reporte previo de miedo intenso o perplejidad.
**Marcador conductual:** Rigidez extrema, estupor o agitación incesante, diaforesis, taquicardia.

**Sinónimos:** catatonia letal _(clínico)_; catatonia perniciosa _(clínico)_

**Exclusiones**
- [[#SNM_001 · Síndrome neuroléptico maligno]] Síndrome neuroléptico maligno: El SNM es una toxicidad por bloqueo dopaminérgico con rigidez sostenida y CPK típicamente muy elevada.

> [!danger] Alertas
> - **safety_critical:** Emergencia psiquiátrica. Considerar benzodiacepinas y evaluación para TEC urgente si no hay respuesta o hay deterioro.

**Notas docentes**
- La ausencia de exposición a neurolépticos no excluye gravedad; el eje es síndrome catatónico + disautonomía.
- La CPK puede elevarse, pero es más variable que en SNM.

**Trampas cognitivas**
- Confundir con depresión severa, negativismo o 'falta de colaboración'.
- Retrasar tratamiento mientras se interpreta como cuadro primariamente conductual.

**Ejemplos**
- _observation:_ Paciente en estupor profundo, con rigidez «en tubo de plomo», fiebre de 39.5°C sin foco infeccioso evidente, piel sudorosa (diaforesis marcada) y fluctuaciones bruscas de la tensión arterial y frecuencia cardiaca (inestabilidad autonómica).

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CAT_002 · Estupor catatónico

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 3 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-02 — Re-firmado en emd-nad (exclusion reciproca actualizada; pending_term_creation removido).

**Definición.** Estado de ausencia total de respuesta psicomotora a pesar de que la conciencia parece preservada (ojos abiertos que siguen al examinador o parpadeo normal).

**Rasgos requeridos**
- acinesia (ausencia de movimientos)
- mutismo
- preservación de la vigilia aparente

**Marcador subjetivo:** Inaccesible durante el estado; tras la recuperación, el paciente puede recordar vívidamente lo ocurrido a su alrededor.
**Marcador conductual:** Inmovilidad extrema, falta de respuesta al dolor superficial, mirada fija o seguimiento ocular pasivo.

**Sinónimos:** inmovilidad catatónica _(clínico)_

**Exclusiones**
- [[#CNS_011 · Estupor orgánico]] Estupor orgánico: En el estupor catatónico hay vigilia conservada con signos catatónicos motores, sin depresión metabólica o estructural del nivel de conciencia.

> [!danger] Alertas
> - **medical_emergency:** Requiere monitorización de signos vitales e hidratación. Riesgo de complicaciones tromboembólicas.

**Notas docentes**
- A pesar de la inmovilidad, el paciente suele estar hiperpantono (alerta máxima interna).
- Puede terminar bruscamente en una agitación catatónica.

**Codificación:** snomed_ct:
**Procedencia:** Kahlbaum; Sims; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CAT_003 · Mitmachen y Mitgehen

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 8 emd-y9e (AKT/CAT/MOT/NEG/VOL): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Mitmachen: Cooperación extrema donde el paciente permite que una parte de su cuerpo se mueva ante la más leve presión, incluso si se le instruye para resistir. Mitgehen: El paciente mueve su cuerpo en la dirección de la presión del examinador como si fuera un imán.

**Rasgos requeridos**
- ausencia de resistencia al movimiento pasivo
- movimiento iniciado por el examinador y continuado exageradamente por el paciente
- cualidad de 'pasividad' motor

**Marcador subjetivo:** Incapacidad para resistir el movimiento impuesto.
**Marcador conductual:** El brazo del paciente 'flota' o sigue la mano del examinador ante un toque ligero.

**Sinónimos:** cooperación excesiva _(clínico)_; fenómeno del imán _(clínico)_; mitgehen _(clínico)_; mitmachen _(clínico)_

**Exclusiones**
- [[#VOL_004 · Flexibilidad cérea]] Flexibilidad cérea: En la flexibilidad cérea hay una resistencia plástica inicial; en el Mitmachen la resistencia es nula.
- [[#CAT_005 · Obediencia automática]] Obediencia automática: Mitmachen/Mitgehen son respuestas motoras pasivas ante presión física del examinador; la obediencia automática es el cumplimiento literal e inmediato de órdenes verbales.

> [!danger] Alertas
> - **safety_critical:** Signo catatónico motor: evaluar síndrome catatónico completo (escala Bush-Francis), descartar etiología médica o neurológica y vigilar progresión a catatonia maligna.

**Notas docentes**
- Diferenciar Mitgehen (seguimiento activo pero automático) de Mitmachen (cooperación pasiva).
- Es un signo muy específico de catatonia y difícil de simular.

**Codificación:** snomed_ct:
**Procedencia:** Sims; Leonhard; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CAT_004 · Mutismo catatónico

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression); DOM-05 Habla y lenguaje (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por adicion de teaching_notes (emd-as2). Contenido clinico nuclear (core, risk_weight, exclusions, alerts) sin cambios.

**Definición.** Ausencia total de lenguaje verbal en un paciente con integridad de los órganos fonatorios y nivel de conciencia preservado, dentro del contexto de un síndrome catatónico.

**Rasgos requeridos**
- ausencia de respuesta verbal
- integridad de centros del lenguaje
- contexto de inhibición psicomotora

**Marcador subjetivo:** Inaccesibilidad verbal.
**Marcador conductual:** El paciente no responde a preguntas, ni inicia contacto verbal, manteniendo silencio absoluto incluso ante estímulos intensos.

**Sinónimos:** mutismo acinético _(clínico)_

**Exclusiones**
- [[#SPE_012 · Afasia]] Afasia: En la afasia hay un daño en el procesamiento del lenguaje; en el mutismo catatónico hay una inhibición de la voluntad de habla.
- [[#SPE_007 · Mutismo]] Mutismo: SPE_007 designa el mutismo de cualquier etiología; CAT_004 especifica el mutismo integrado en un síndrome catatónico con otros signos psicomotores.

> [!danger] Alertas
> - **diagnostic_warning:** Explorar el resto de signos catatónicos (escala Bush-Francis) y considerar la prueba de lorazepam; descartar causa médica o neurológica antes de atribuirlo a simulación o a origen psicógeno.

**Notas docentes**
- Evaluar si coexiste con otros signos de la escala Bush-Francis (estupor, posturas, negativismo, Mitmachen) y si se comunica por escritura o gestos.
- Diferenciar de afasia no fluente (SPE_012), mutismo selectivo o conversivo y mutismo por depresión melancólica grave; valorar respuesta a lorazepam de prueba.

**Codificación:** snomed_ct:
**Procedencia:** Sims; Fish; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CAT_005 · Obediencia automática

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 8 emd-y9e (AKT/CAT/MOT/NEG/VOL): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** El cumplimiento inmediato y literal de las instrucciones dadas por el examinador, de manera exagerada y robótica, incluso si estas son absurdas o peligrosas.

**Rasgos requeridos**
- respuesta inmediata
- naturaleza mecánica/robótica
- falta de juicio crítico ante la orden

**Marcador subjetivo:** El paciente siente que 'debe' obedecer sin reflexionar.
**Marcador conductual:** Cumplir órdenes como 'saque la lengua que se la voy a pinchar' de forma inmediata y sin dudar.

**Sinónimos:** automatismo de mando _(clínico)_

**Exclusiones**
- [[#VOL_003 · Ecopraxia]] Ecopraxia: La ecopraxia es la imitación automática de movimientos observados; la obediencia automática es el cumplimiento literal e inmediato de órdenes verbales.
- [[#CAT_003 · Mitmachen y Mitgehen]] Mitmachen y Mitgehen: La obediencia automática responde a instrucciones verbales; Mitmachen/Mitgehen ocurren ante manipulación o presión física del examinador.

> [!danger] Alertas
> - **diagnostic_critical:** Fenómeno de 'pasividad' extrema; refleja una pérdida de la autonomía de la voluntad.

**Notas docentes**
- Es el polo opuesto al negativismo.
- A menudo se asocia con ecopraxia y ecolalia.

**Codificación:** snomed_ct:
**Procedencia:** Kahlbaum; Jaspers; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## CNS

### CNS_001 · Anergia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Falta global y persistente de energía física y mental, que el paciente vive como agotamiento incluso ante esfuerzos mínimos. A diferencia de la apatía y la anhedonia, no está reducido el interés ni la capacidad de disfrutar, sino el vigor necesario para actuar. Síntoma neurovegetativo de la depresión (en la atípica puede acompañarse de hipersomnia y pesadez de plomo en los miembros) y frecuente en la esquizofrenia.

**Rasgos requeridos**
- reporte vivencial patológico central a carecer de energía y vigor para existir o funcionar en lo elemental (agotamiento desde la base antes siquiera de arrancar a generar acción planeada).

**Marcador subjetivo:** 'Quiero comer, tengo las ganas de hacerlo, sé que mi cuerpo lo precisa... pero carezco de la menor ínfima energía física para arrastrar esta carga vacía hasta la cocina; me pesa horrores el alma sobre el cuerpo.'
**Marcador conductual:** Postración general, claudicación a las pocas actividades de mínimo esfuerzo físico (levantar una taza genera necesidad de reposo subyacente), inacción corporal.

**Sinónimos:** falta persistente de energía global (corporal/mental) _(clínico)_; fatiga patológica vital subyacente _(clínico)_

**Exclusiones**
- [[#AFF_009 · Apatía]] Apatía: La anergia es carencia percibida de energía física/vital; la apatía es reducción primaria de la motivación, el interés y la iniciativa.
- [[#AFF_006 · Anhedonia]] Anhedonia: La anhedonia es incapacidad para experimentar placer; la anergia es falta global de energía o vigor para ejecutar actividades.

**Diferencial**
- Astenia somática secundaria pura de patología física (p. ej. Anemia/Neoplasias) versus Anergia funcional Depresiva y Apatía: La Anemia, Hipotiroidismo, etc. generan astenia documentable con biomarcador somatomédico específico y directo aunque frecuentemente con-causante sindrómico; en contraste, la apatía (indiferencia motivación plana), anhedonia y el retardo psicomotor confluyen frecuentemente de la mano con este reporte vivencial.

**Notas docentes**
- Explorar sensación de agotamiento físico y mental basal, variación diurna y pesadez corporal ("parálisis plúmbea") en depresión atípica.
- Diferenciar de apatía (AFF_009, falta de motivación), anhedonia (AFF_006) y astenia médica secundaria (anemia, hipotiroidismo, neoplasias).

> [!note]- Marcadores computables (2)
> - `capacidad_energética_vital` (string)
> - `relación_fatiga_previo_esfuerzo` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CNS_002 · Coma

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 5 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (secondary_expression); DOM-01 Conciencia y orientación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-03 — Re-firmado por correccion de domain_links en Fase 2 de emd-l40; contenido clinico nuclear sin cambios.

**Definición.** Estado de pérdida profunda y prolongada de la conciencia, del cual el paciente no puede ser despertado mediante ninguna clase de estímulo (ni siquiera doloroso). Hay abolición de la actividad motora voluntaria, el sujeto mantiene los ojos cerrados, no emite respuestas verbales y sus reflejos motores son patológicos o nulos. GCS = 3-8. Etiología metabólica, tóxica o estructural craneal inminente.

**Rasgos requeridos**
- arreactividad absoluta al estímulo doloroso intenso
- ausencia de ciclos sueño-vigilia (ojos cerrados)
- sin repuestas intencionales ni defensivas

**Marcador subjetivo:** No aplicable (el individuo carece de funciones experienciales integradas).
**Marcador conductual:** Decúbito laxo o adoptando posturas de descerebración/decorticación al estímulo de dolor (ej. compresión esternal); ausencia de apertura ocular espontánea o inducida; nulo contacto comunicativo.

**Sinónimos:** arreactividad total _(clínico)_; pérdida completa de conciencia _(clínico)_

**Exclusiones**
- [[#MEM_025 · Sopor]] Sopor: En el sopor el paciente aún responde de forma transitoria a estímulos dolorosos intensos; en el coma existe arreactividad sostenida.
- [[#CNS_011 · Estupor orgánico]] Estupor orgánico: En el coma existe arreactividad total incluso ante estímulos nociceptivos intensos; en el estupor orgánico persiste respuesta al dolor.

**Diferencial**
- Muerte Encefálica: La muerte encefálica presupone daño irreversible total del encéfalo, incluyendo abolición de los reflejos del tronco y apnea sostenida; un coma puede tener reflejos troncoencefálicos conservados y preservar autonomía respiratoria.

> [!danger] Alertas
> - **medical_emergency:** Emergencia médica: asegurar vía aérea, ventilación y estabilización hemodinámica; derivación inmediata.
> - **medical_emergency:** Descartar causas reversibles (hipoglucemia, opioides, trauma, infección SNC) antes de atribuir a causa psiquiátrica.

**Notas docentes**
- Documentar puntuación exacta en la escala de Glasgow (GCS), respuesta pupilar, patrón respiratorio y reflejos de tronco encefálico.
- Emergencia médica inmediata: descartar causas reversibles (hipoglucemia, intoxicación por opioides, trauma, infección del SNC) antes de cualquier atribución psiquiátrica.

> [!note]- Marcadores computables (3)
> - `GCS≤8` (string)
> - `apertura_ocular` (string)
> - `ciclo_sueño_vigilia` (string)

**Codificación:** cie11: `MB20.1` · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CNS_003 · Estado crepuscular

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-01 Conciencia y orientación (primary_expression); DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-03 — Re-firmado por correccion de domain_links en Fase 2 de emd-l40; contenido clinico nuclear sin cambios.

**Definición.** Reducción temporal (de horas a semanas) fundamentalmente cualitativa y del campo (más que del nivel basal) de la conciencia. Se produce un estrechamiento grosero en el foco atencional de la realidad (actuación casi sonambúlica), frecuentemente poblada de contenidos afectivos intensos, terroríficos o místicos y acompañada de ilusiones complejas/alucinaciones estructuradas. Frecuente en secuelas ictales (postictales o psicosis epilépticas intraictales), estados disociativos graves (fugas) o intoxicaciones patológicas (embriaguez patológica severa). Acaba súbitamente y suele existir amnesia lacunar (completa) del periodo crepuscular.

**Rasgos requeridos**
- campo de alerta estrechado con foco delirante-afectivo muy predominante
- inicio/final rápido/súbito
- alta incidencia de conducta automática/compleja violenta no recordada

**Marcador subjetivo:** Suele haber amnesia completa posterior al episodio; previo al desarrollo completo o durante formas leves, reporte de despersonalización bizarra o trance.
**Marcador conductual:** Conciencia embotada y ensimismada en un objeto/tema, reactividad selectiva al ambiente, propensión al raptus violento por miedo extremo paranoide no suprimible o fugas impulsivas irreflexivas.

**Sinónimos:** Estado crepuscular _(clínico)_; Estado oniroide epiléptico _(clínico)_

**Exclusiones**
- [[#MEM_011 · Delirium]] Delirium: El estado crepuscular (twilight) se diferencia en poseer un campo de concentración más preservado (pero estrechado y rígido a una temática) con un fin más abrupto en lugar del inicio-fin difuso o la inatención-fluctuación continua patognomónica del delirium metabólico-tóxico.

> [!danger] Alertas
> - **safety_critical:** Descartar crisis epiléptica (estado postictal o estatus no convulsivo), intoxicación patológica y riesgo conductual durante el estrechamiento de conciencia; valorar evaluación neurológica y EEG.

**Notas docentes**
- Indagar inicio y término bruscos, duración del episodio, conductas automáticas y presencia de amnesia lacunar posterior al evento.
- Sospechar siempre epilepsia del lóbulo temporal (estado postictal o estatus no convulsivo) o intoxicación patológica antes de etiquetar como disociación psicógena.

> [!note]- Marcadores computables (3)
> - `campo_conciencia` (string)
> - `focalizacion_afectiva` (string)
> - `amnesia_lacunar_posterior` (string)

**Codificación:** cie11: `MB20.Y` · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CNS_004 · Estados oniroides / hipnagógicos patológicos

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-01 Conciencia y orientación (primary_expression); DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Alteración de la conciencia en la transición entre vigilia y sueño en la que irrumpen alucinaciones muy vívidas, sobre todo visuales y táctiles (p. ej. animales pequeños o parásitos), a menudo con terror y, a veces, parálisis del sueño. Se observa en narcolepsia, privación de sueño, trastornos de ansiedad y TEPT, y en la abstinencia de alcohol o de sedantes GABAérgicos.

**Rasgos requeridos**
- temporalidad peridormición obligatoria.

**Marcador subjetivo:** Reporte de visualización terrorífica justo al ir perdiendo el tono y alerta previos, no discernimiento del borde en base a despertar de la parálisis (incapacidad de salir).
**Marcador conductual:** Asociado al diagnóstico subyacente orgánico y del sueño.

**Sinónimos:** trastorno límite sueño-vigilia patológico _(clínico)_; pseudoalucinación hipnagógica masiva invasiva _(clínico)_

**Exclusiones**
- [[#MEM_022 · Onirismo]] Onirismo: Los estados oniroides se limitan a la transición entre vigilia y sueño y el paciente suele recordarlos con nitidez; el onirismo es una vivencia alucinatoria de tipo onírico en plena vigilia, típica del delirium (p. ej. delirium tremens).

**Notas docentes**
- Preguntar explícitamente si las alucinaciones ocurren exclusivamente al conciliar o despertar del sueño y si se acompañan de parálisis del sueño.
- Diferenciar de alucinaciones psicóticas en vigilia plena y de parasomnias REM o abstinencia alcohólica o sedante; indagar síntomas de narcolepsia.

> [!note]- Marcadores computables (2)
> - `evento_solo_ligado_transición_vigilia-sueño` (string)
> - `calidad_sensorial_percepción` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CNS_005 · Estupor psiquiátrico

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** composite · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-01 Conciencia y orientación (primary_expression); DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Estado caracterizado por una dramática y severa disminución de las reacciones o de la responsividad psicomotora hacia los estímulos ambientales, manteniendo simultáneamente la integridad básica y normalidad del nivel de alerta neurológico subyacente (el individuo parece estar despierto y consciente de su entorno, aunque no responde verbalmente y raramente interacciona o se mueve volitivamente de modo espontáneo). Frecuente en Catatonía profunda, Depresión Melancólica Extrema, Psicosis agudas masivas y cuadros disociativos profundos.

**Rasgos requeridos**
- inmovilidad acinética casi total
- mutismo acompañante
- integridad presuntiva fisiológica de vías sensorio-motoras (falsa apariencia neurológica)
- mantenimiento del nivel de alerta cortical (no hay lesión troncoencefálica).

**Marcador subjetivo:** Los escasos reportes retrospectivos tras salir del cuadro indican mantenimiento vívido de memoria o de los eventos que ocurrían alrededor (frecuentemente matizados por angustia brutal inexpresable, alucinaciones aterrorizantes, perplejidad o delirio nihilista, según origen).
**Marcador conductual:** Inexpresividad fascial, mutismo casi total, paciente anclado a la cama o silla en posturas prolongadas, no obedece a instrucciones verbales para movilizarse pero sin las paratonías típicas, rechazo de alimentos constante.

**Sinónimos:** mutismo acinético funcional _(clínico)_; inhibición psicomotriz masiva (melancólica/catatónica) _(clínico)_

**Exclusiones**
- [[#CNS_011 · Estupor orgánico]] Estupor orgánico: En el semi-sopor o estupor neurológico hay alteración verdadera en la excitabilidad/nivel real fisiológico de corteza-tronco (el cerebro 'apenas' enciende) con pobre apertura ocular ante estímulos, mientras que el estupor psicógeno/psiquiátrico cursa con apertura permanente de ojos (estado subyacente de vigilia inamovible).
- [[#CAT_002 · Estupor catatónico]] Estupor catatónico: El estupor psiquiátrico es la categoría amplia (catatónica, melancólica, psicótica o disociativa); el estupor catatónico es un subtipo integrado en el síndrome catatónico con signos motores específicos.
- [[#CNS_002 · Coma]] Coma: En el coma existe pérdida profunda de conciencia y arreactividad neurológica (GCS 3-8); en el estupor psiquiátrico el nivel de alerta neurológico basal está preservado.
- [[#MEM_025 · Sopor]] Sopor: El sopor es una disminución orgánica profunda del nivel de alerta que solo responde a estímulos dolorosos; el estupor psiquiátrico preserva la vigilia basal.
- [[#SPE_007 · Mutismo]] Mutismo: El mutismo afecta solo la emisión verbal; el estupor psiquiátrico implica inhibición global de la reactividad psicomotora y verbal.

> [!danger] Alertas
> - **safety_critical:** Descartar estupor orgánico o neurológico (lesión estructural, causa metabólica o tóxica) y síndrome catatónico maligno; vigilar hidratación, nutrición y complicaciones médicas.

**Notas docentes**
- Evaluar si el paciente mantiene contacto visual o parpadeo espontáneo y aplicar pruebas motoras suaves (Mitmachen) sin forzar.
- Descartar siempre estupor orgánico (encefalopatía, lesión de tronco, intoxicación) y distinguir del estupor catatónico (CAT_002) y la melancolía severa.

> [!note]- Marcadores computables (3)
> - `nivel_alerta_EEG` (string)
> - `respuesta_motora` (string)
> - `mutismo` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CNS_006 · Lentitud del pensamiento (bradipsiquia)

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression); DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Déficit importante y evidente a la evaluación en la velocidad normal asociativa de las ideas y la producción de constructos cognitivos, resultando en quejas de mente vacía o paralizada. Típicamente los hallazgos son secundarios al retardo psicomotriz melancólico o en esquizofrenias deficitarias y patologías subcorticales. Las asociaciones de ideas siguen la lógica, pero de manera excesivamente dilatada en el tiempo y dificultosa para el individuo.

**Rasgos requeridos**
- fluir ideativo y del habla prolongado notoriamente más allá de lo esperable para edad y perfil funcional previo
- sensación de esfuerzo intelectual al discurrir o formar respuestas hiladas.

**Marcador subjetivo:** 'Esa pregunta tarda tanto en entrar a mi mente, y la respuesta es tan pesada sacarla, que al tenerla ya en la lengua parece innecesaria porque ha pasado el tiempo, siento los engranajes llenos de moho'.
**Marcador conductual:** Aumento dramático de la latencia (retraso en iniciar respuesta a la pregunta del evaluador), pausas muy largas a mitad de sentencia u oraciones infinalizables no por bloqueo o interceptación, sino por enlentecimiento y pérdida de iniciativa secundaria; velocidad verbal física y mímica muy lentas.

**Sinónimos:** retraso ideativo marcado _(clínico)_; inhibición formal del fluir del pensamiento _(clínico)_; pensamiento enlentecido _(clínico)_

**Exclusiones**
- [[#THO_003 · Bloqueo del pensamiento]] Bloqueo del pensamiento: En la bradipsiquia el pensamiento fluye de forma lenta pero continua; en el bloqueo se interrumpe súbitamente en medio del discurso.
- [[#TALD_017 · Pensamiento inhibido]] Pensamiento inhibido: La bradipsiquia designa el enlentecimiento observable del curso ideativo; el pensamiento inhibido enfatiza la vivencia subjetiva de pensar contra una resistencia interna.

**Notas docentes**
- Medir cualitativamente la latencia entre pregunta y respuesta y verificar si las asociaciones siguen siendo lógicas aunque lentas.
- Diferenciar de bloqueo del pensamiento (THO_003, interrupción súbita) y de afasia no fluente (SPE_012); investigar depresión melancólica, parkinsonismo o sedación farmacológica.

> [!note]- Marcadores computables (2)
> - `latencia_respuesta` (string)
> - `velocidad_asociativa_logica` (string)

**Codificación:** snomed_ct: · tald_scale:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CNS_007 · Letargo

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-01 Conciencia y orientación (primary_expression); DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-03 — Re-firmado por correccion de domain_links en Fase 2 de emd-l40; contenido clinico nuclear sin cambios.

**Definición.** Estado de reducción del nivel de alerta manifestado como tendencia invencible o profunda al sueño (hipersomnia de tipo no primario) de forma inapropiada al contexto diurno, dificultando el mantenimiento de una vigilia funcional mínima o alterando groseramente el ritmo circadiano. Requiere constante estimulación para sostener el desempeño pero responde (despierta) a órdenes verbales simples.

**Rasgos requeridos**
- propensión anormal a dormirse en contexto vigílico
- lentitud conductual generalizada perniciosa
- requiere estimulación constante verbal/táctil para seguir operando

**Marcador subjetivo:** 'Por más que duerma toda la noche, mis ojos se cierran solos, no aguanto y me quedo dormido donde sea.'
**Marcador conductual:** Cabeceos continuos, bostezos hiperfrecuentes, lentitud extrema de respuestas que mejora pasajeramente con estimulación ambiental.

**Sinónimos:** somnolencia diurna excesiva _(clínico)_; hiperinsomnia secundaria _(clínico)_; drowsiness _(clínico)_

**Exclusiones**
- [[#MEM_025 · Sopor]] Sopor: En el letargo el paciente despierta con órdenes verbales simples; en el sopor solo responde a estímulos intensos y repetidos o dolorosos.
- [[#MEM_021 · Obnubilación]] Obnubilación: El letargo enfatiza la tendencia invencible al sueño (somnolencia); la obnubilación describe enturbiamiento global de la claridad de conciencia y lentitud psíquica.

**Diferencial**
- Narcolepsia: La narcolepsia (hipersomnia central) se caracteriza por crisis de sueño de entrada abrupta (irresistibles) frecuentemente asociadas a cataplexia, y no un letargo de base fluctuante dependiente del ambiente.

**Notas docentes**
- Comprobar si el paciente despierta de forma completa y sostenida ante estímulos verbales simples o si vuelve a dormirse apenas cesa el estímulo.
- Diferenciar de obnubilación (MEM_021) y sopor (MEM_025); revisar fármacos sedantes, apnea del sueño, alteraciones metabólicas e hipercapnia.

> [!note]- Marcadores computables (3)
> - `insomnio_diurno` (string)
> - `mantenimiento_vigilia` (string)
> - `fatiga_psicomotora` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CNS_008 · Moria

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (secondary_expression); DOM-09 Estado afectivo (ánimo y afecto) (associated_sign)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Jocosidad persistente, pueril y superficial, con bromas insípidas o fuera de lugar, desinhibición y afecto inapropiado, sin el aumento de energía ni el ánimo expansivo de la manía. Se asocia a lesiones frontales u orbitofrontales: demencia frontotemporal, tumores (p. ej. meningiomas), traumatismos o esclerosis múltiple.

**Rasgos requeridos**
- afectación cualitativa global conductual en pro de una jovialidad/frikismo pueril inapropiada, continua y a-contextual (involuntario mal chiste y regocijo fatuo asociado)
- alteración a la par de las normas conductuales inhibidas sociales
- etiología base no episódica psiquiátrica-afectiva.

**Marcador subjetivo:** Agnosia/anosognosia severa social; el sujeto cree ser divertido y estar bromeando placenteramente no percibiéndose socialmente inadaptado.
**Marcador conductual:** Humor negro/básico continuo sobre eventos irrelevantes/tristes ajenos, incontinencia verbal jocosa, escasa empatía al dolor del entorno en su evaluación verbal.

**Sinónimos:** frivolidad patológica orgánica _(clínico)_; síndrome frontal Witzelsucht (dependiendo de traducción y escuela) _(clínico)_

**Exclusiones**
- [[#AFF_027 · Manía]] Manía: La moria es una jocosidad pueril y fatua secundaria a lesión frontal/prefrontal sin aumento genuino de energía ni ciclo afectivo maníaco primario.
- [[#AFF_016 · Euforia]] Euforia: La euforia es un estado afectivo de bienestar excesivo; la moria se caracteriza específicamente por bromas insípidas, desinhibición y afecto fatuo frontal.

**Notas docentes**
- Observar bromas pueriles, desinhibición verbal o afecto fatuo desconectado de cualquier elevación genuina de energía o euforia sostenida.
- No confundir con manía (AFF_027): la moria (Witzelsucht) apunta fuertemente a lesión prefrontal u orbitofrontal (demencia frontotemporal, meningioma, trauma).

> [!note]- Marcadores computables (2)
> - `asociación_jocosidad_enfermedad_base` (string)
> - `desinhibición_frontal_evaluación` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CNS_009 · Síncope

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** cluster · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-01 Conciencia y orientación (primary_expression); DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Sello CACB 2026-12-08: perlas docentes opcionales aplicadas (síncope convulsivo; contexto depresión/TOC/pródromo)

**Definición.** Episodio súbito, transitorio y autolimitado de pérdida de la conciencia (con abolición transitoria del tono postural), producto de una hipoperfusión cerebral global y reversible (síncope reflejo neuromediado, vasovagal, arritmias, hipotensión ortostática). La recuperación es espontánea y completa en segundos o pocos minutos, sin confusión prolongada; una recuperación lenta o con confusión sostenida orienta a crisis epiléptica u otra causa.

**Rasgos requeridos**
- pérdida de conciencia súbita y breve
- recuperación completa y rápida ad integrum (sin confusión prolongada subsecuente)
- substrato fisiopatológico de hipoperfusión global cerebral aguda

**Marcador subjetivo:** 'Estaba de pie esperando, sentí mareo, todo se puso muy oscuro y al momento me di cuenta que me estaban levantando del piso.' (Frecuente amnesia del evento per se, pero recuerdo claro de pródromos).
**Marcador conductual:** Desplome postural súbito, palidez, sudoración (diaforesis) pródromos autonómicos frecuentes; recuperación completa en lapsos breves.

**Sinónimos:** desmayo _(clínico)_; pérdida súbita y transitoria de conciencia por isquemia _(clínico)_

**Diferencial**
- Crisis epiléptica generalizada (convulsión): El síncope típicamente NO posee aura sensorial compleja, ni movimientos tonicoclónicos sostenidos (aunque puede haber mioclonías sincopales muy leves), y la recuperación del nivel de alerta es rápida frente al extenso período posictal confuso propio de la convulsión.

> [!danger] Alertas
> - **safety_critical:** Urgencia médica: descartar síncope cardiogénico (arritmias, cardiopatía estructural), hipotensión ortostática y crisis epiléptica; realizar ECG y valoración hemodinámica.

**Notas docentes**
- Recabar relato de testigos sobre pródromos (diaforesis, visión en túnel), duración de la pérdida postural y rapidez de recuperación de lucidez.
- Diferenciar de crisis epiléptica generalizada (fase tónico-clónica, mordedura de lengua lateral, confusión postictal prolongada) y solicitar ECG para descartar causa cardiogénica.
- El síncope convulsivo (breves mioclonías por hipoperfusión cerebral) puede simular una crisis epiléptica; el diferenciador sigue siendo la recuperación rápida y completa, sin confusión postictal prolongada.

> [!note]- Marcadores computables (3)
> - `perdida_brusca_conciencia` (string)
> - `recuperacion_total_rapida<3min` (string)
> - `pródromos_vegetativos` (string)

**Codificación:** cie11: `MG45` · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CNS_010 · Trance

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-01 Conciencia y orientación (primary_expression); DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Alteración transitoria de la conciencia, de inicio relativamente brusco, con estrechamiento del campo de atención hacia un foco (una sugestión, un ritmo, una vivencia religiosa), menor respuesta al resto del entorno y pérdida parcial del sentido habitual de identidad; puede haber movimientos o conductas automáticas y amnesia parcial. Es normal cuando ocurre en un contexto cultural o religioso que lo espera y es voluntario y reversible; es patológico cuando es involuntario, recurrente, causa malestar o deterioro (trastorno de trance o de trance de posesión).

**Rasgos requeridos**
- alteración de sentido de identidad personal (disociación)
- focalización atencional estrechada sobre el estímulo o contexto inducente
- desconexión de entorno periférico mediato conservando vías sensomotoras.

**Marcador subjetivo:** Sensación vivida de flujo o de estar bajo el control de fuerzas externas, sin dolor ante agresiones u oraciones mecánicas irrefrenables; olvido de parte del episodio.
**Marcador conductual:** Mirada fija y dirigida, pérdida cualitativa de respuestas normales en entorno, mantenimiento tenaz y automático de la actividad impuesta o sugerida (canto, rezos continuos, posturas extremas rítmicas).

**Sinónimos:** estado de alteración autoinducida o rítmica de conciencia / 'Absorción' hipnótica _(clínico)_

**Diferencial**
- Trance de Posesión Patológico: En el diagnóstico (CIE-11 6B62 Trastorno de trance y posesión), se reemplaza la identidad usual por el 'espíritu' o convicción delirante, ocurriendo esto sin aceptación o deseo cultural prestando profundo malestar e inhabilitación y ocurriendo repetitivamente fuera de ritos.

**Notas docentes**
- Explorar contexto cultural o religioso, grado de control voluntario, reversibilidad y presencia o no de amnesia posterior al episodio.
- No patologizar trances rituales o hipnóticos culturalmente sancionados; distinguir del trastorno de trance o posesión involuntario y disruptivo.

> [!note]- Marcadores computables (3)
> - `identidad_personal_basal` (string)
> - `estrechamiento_atencion` (string)
> - `sugestionabilidad` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CNS_011 · Estupor orgánico

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 4 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-01 Conciencia y orientación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-u0e (codigo CIE-11 MMS verificado). Contenido clinico nuclear sin cambios.

**Definición.** Estado de inconsciencia o disminución profunda de la vigilia con respuesta únicamente a estímulos dolorosos intensos y repetidos, de etiología neurológica, estructural o tóxico-metabólica. Diferénciese de MEM_025 Sopor (término general de nivel de conciencia) y de CNS_005 Estupor psiquiátrico (vigilia preservada con resistencia activa).

**Rasgos requeridos**
- reducción grave del nivel de alerta cortical
- respuesta limitada a estímulos nociceptivos
- etiología neurológica, metabólica o tóxica identificable

**Marcador subjetivo:** No evaluable por abolición de la respuesta verbal espontánea.
**Marcador conductual:** Inmovilidad, cierre ocular persistente, ausencia de respuesta verbal y retirada o quejido solo ante estímulo doloroso.

**Sinónimos:** estupor neurológico _(clínico)_; estupor tóxico-metabólico _(clínico)_; organic stupor _(clínico)_

**Exclusiones**
- [[#CNS_005 · Estupor psiquiátrico]] Estupor psiquiátrico: En el estupor psiquiátrico hay vigilia preservada y apertura ocular o resistencia palpebral activa sin deterioro real del nivel de conciencia.
- [[#MEM_025 · Sopor]] Sopor: El sopor designa el nivel general de vigilancia reducida; el estupor orgánico especifica el cuadro de etiología neurológica o tóxico-metabólica.
- [[#CNS_002 · Coma]] Coma: En el coma hay arreactividad total incluso ante estímulos nociceptivos intensos; en el estupor orgánico persiste respuesta al dolor.
- [[#CAT_002 · Estupor catatónico]] Estupor catatónico: En el estupor catatónico el paciente está despierto y vigilante, con signos motores catatónicos (flexibilidad cérea, negativismo) y sin compromiso metabólico primario.

> [!danger] Alertas
> - **safety_critical:** Urgencia médica inmediata: descartar hipoglucemia, hipoxia, intoxicación, sepsis, ACV o hipertensión intracraneal antes de atribución psiquiátrica.

**Notas docentes**
- Evalúe respuesta gradual a estímulo verbal, táctil y doloroso, reflejos de tronco, pupilas y signos focales o meníngeos; solicite glucemia capilar, oximetría y tóxicos de inmediato.
- Diferenciar de MEM_025 Sopor (nivel general de vigilancia sin especificar causa), de CNS_005 Estupor psiquiátrico (vigilia preservada con resistencia activa a apertura ocular) y de CAT_002 Estupor catatónico.

**Codificación:** cie11: `MB20.0` Stupor
**Procedencia:** Jaspers; Plum & Posner; neuropsiquiatria_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## CNT

### CNT_001 · Idea sobrevalorada

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** — · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Creencia firme y sostenida que no es delirante, comprensible en el contexto del paciente, pero que domina su vida de manera desproporcionada.

**Rasgos requeridos**
- creencia no delirante
- convicción sostenida
- impacto desproporcionado en conducta

**Marcador subjetivo:** El paciente reconoce la creencia como central aunque admite su excesiva influencia.
**Marcador conductual:** Conductas reiteradas y restrictivas guiadas por la creencia.

**Sinónimos:** creencia sobrevalorada _(clínico)_; idea prevalente _(clínico)_; ideas sobrevaloradas _(clínico)_

**Exclusiones**
- [[#DEL_010 · Delirio primario (Jaspers)]] Delirio primario (Jaspers): La idea sobrevalorada es comprensible en el contexto biográfico y susceptible de cierta modulación, aunque domine la vida del sujeto; el delirio es una creencia fija irreductible y ajena a la realidad compartida.
- [[#CNT_002 · Obsesión]] Obsesión: La idea sobrevalorada suele ser egosintónica y defendida por el sujeto; la obsesión es intrusiva, indeseada y egodistónica.

**Notas docentes**
- A diferencia del delirio, existe algún grado de criticidad o plausibilidad cultural.
- Explore si el paciente admite cierta duda o debate racional cuando se presentan argumentos alternativos; en la idea sobrevalorada la convicción es intensa pero no irreductible como en el delirio.

**Trampas cognitivas**
- Confundir ideas sobrevaloradas con delirios cuando la creencia es culturalmente compartida.

**Codificación:** cie11: `MB26.6` Overvalued ideas
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### CNT_002 · Obsesión

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** — · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Pensamientos, impulsos o imágenes recurrentes, intrusivos e indeseados, reconocidos como propios y que generan malestar.

**Rasgos requeridos**
- recurrente e intrusivo
- ego-distónico
- intento de neutralizar o suprimir

**Marcador subjetivo:** El paciente describe ideas repetitivas que no desea y que intentan resistir.
**Marcador conductual:** Conductas de evitación, supresión o neutralización ante el pensamiento.

**Sinónimos:** pensamiento obsesivo _(clínico)_; idea obsesiva intrusiva _(clínico)_

**Exclusiones**
- [[#CNT_001 · Idea sobrevalorada]] Idea sobrevalorada: La obsesión se experimenta como intrusiva y ajena a los deseos del sujeto (egodistónica); la idea sobrevalorada se asume como propia y justificada.
- [[#DEL_022 · Inserción del pensamiento]] Inserción del pensamiento: En la obsesión el paciente reconoce que el pensamiento se origina en su propia mente; en la inserción del pensamiento lo atribuye a una fuerza externa.

**Notas docentes**
- Distinguir de la inserción del pensamiento: en la obsesión se reconoce como propio.
- Pregunte por el esfuerzo activo por resistirse o neutralizar el pensamiento (compulsiones) y el malestar egodistónico; esto la distingue de la rumiación depresiva (egosintónica) y del delirio.

**Trampas cognitivas**
- Confundir rumiación depresiva con obsesiones sin explorar intrusividad y egodistonía.

**Codificación:** cie11: `MB26.5` Obsessions
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## COG

### COG_001 · Atención y concentración

- [ ] **Revisado por completo**

**Tipo:** capacidad · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Capacidad de enfocar la actividad mental en un estímulo y sostenerla durante un periodo, evaluada con tareas de cálculo o secuencias.

**Rasgos requeridos**
- focalización del estímulo
- sostenimiento del esfuerzo
- desempeño en tareas breves

**Marcador subjetivo:** El paciente puede referir distracción o dificultad para mantenerse en la tarea.
**Marcador conductual:** Errores en tareas como restar de siete en siete, deletrear palabras al revés o repetir dígitos.

**Sinónimos:** atención y concentración _(clínico)_

> [!danger] Alertas
> - **clinical_warning:** La alteración de atención y concentración es un signo de delirium (6D70) o de causa orgánica; descartar.
> - **diagnostic_warning:** Diferenciar de distracción por ansiedad o falta de motivación.

**Notas docentes**
- Registrar si el paciente inicia la tarea pero no la sostiene (concentración) o si no logra enfocarse (atención).
- Para evaluar atención sostenida use series inversas (meses del año al revés o 100 menos 7); observe si el fallo es por fatigabilidad, ansiedad intensa o fluctuación de conciencia (delirium).

**Trampas cognitivas**
- Interpretar bajo rendimiento sin considerar escolaridad o ansiedad situacional.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### COG_002 · Confabulación

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 7A emd-y9e (CNS_* + COG_*): revisados risk_weight, core, CIE-11, DOM-01, exclusions y alerts

**Definición.** Relleno de lagunas de memoria con relatos inventados que el paciente cree que son ciertos, sin intención deliberada de engañar al interlocutor.

**Rasgos requeridos**
- presencia de amnesia previa
- creencia de veracidad por parte del paciente
- naturaleza variable y moldeable ante sugerencias

**Marcador subjetivo:** El paciente relata actividades inexistentes con total convencimiento.
**Marcador conductual:** Contar historias detalladas sobre el día anterior cuando ha estado ingresado sin visitas o en coma.

**Sinónimos:** falso recuerdo _(clínico)_; relleno de memoria _(clínico)_

**Exclusiones**
- [[#MEM_008 · Confabulación espontánea]] Confabulación espontánea: COG_002 designa el fenómeno general de confabulación; MEM_008 especifica la producción espontánea no solicitada de relatos falsos.
- [[#MEM_009 · Confabulación provocada]] Confabulación provocada: COG_002 designa el fenómeno general; MEM_009 especifica la confabulación desencadenada ante preguntas directas del examinador.

> [!danger] Alertas
> - **neurological_note:** Característica del síndrome de Korsakoff, aunque no patognomónica: también aparece en lesiones frontales (p. ej. aneurisma de la comunicante anterior) y otras amnesias orgánicas.

**Notas docentes**
- Diferenciar de la mentira: el paciente no sabe que lo que dice es falso.
- Se clasifica en confabulación de 'momento' (relleno trivial) y 'fantástica' (relatos elaborados).

**Codificación:** cie11: `MB21.3` Confabulation · snomed_ct:
**Procedencia:** Korsakoff; Sims; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### COG_003 · Memoria de trabajo

- [ ] **Revisado por completo**

**Tipo:** capacidad · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Capacidad de mantener y manipular información en mente por segundos para ejecutar una tarea inmediata.

**Rasgos requeridos**
- retención breve de información
- manipulación activa
- desempeño en tareas inversas

**Marcador subjetivo:** El paciente puede referir dificultad para retener instrucciones breves.
**Marcador conductual:** Errores al repetir dígitos en orden inverso o invertir los meses del año.

**Sinónimos:** memoria de trabajo _(clínico)_

**Exclusiones**
- [[#COG_001 · Atención y concentración]] Atención y concentración: La atención sostiene el foco sobre un estímulo; la memoria de trabajo mantiene y manipula activamente la información durante segundos.
- [[#MEM_002 · Amnesia anterógrada]] Amnesia anterógrada: La memoria de trabajo opera en segundos sin consolidación; la amnesia anterógrada implica falla en consolidar recuerdos a largo plazo.

> [!danger] Alertas
> - **clinical_warning:** El déficit de memoria de trabajo puede observarse en delirium, TDAH, depresión y demencia; evaluar causa.
> - **diagnostic_warning:** Diferenciar de déficit de atención primario.

**Notas docentes**
- Dígitos hacia atrás es una prueba rápida y sensible para memoria de trabajo.
- Diferenciar el fallo de memoria de trabajo (bucle fonológico/manipulación inmediata) de la amnesia anterógrada episódica: el paciente puede fallar en dígitos inversos pero recordar eventos del día.

**Trampas cognitivas**
- Confundir falla por baja escolaridad con déficit de memoria de trabajo sin apoyo contextual.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### COG_004 · Orientación

- [ ] **Revisado por completo**

**Tipo:** capacidad · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-01 Conciencia y orientación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Estado de conciencia respecto a tiempo, lugar y persona, evaluado mediante preguntas directas sobre fecha, ubicación e identidad.

**Rasgos requeridos**
- orientación temporal
- orientación espacial
- orientación personal

**Marcador subjetivo:** El paciente puede referir confusión o desubicación en alguna de las dimensiones.
**Marcador conductual:** Respuestas correctas o erróneas sobre fecha, lugar o identidad durante la evaluación.

**Sinónimos:** orientación _(clínico)_

> [!danger] Alertas
> - **clinical_attention:** La desorientación temporal suele ser la primera en aparecer en trastornos orgánicos.

**Notas docentes**
- Valorar las tres dimensiones en orden (tiempo, lugar, persona) y registrar el patrón de error.
- La desorientación temporal suele aparecer primero en delirium y demencias; la desorientación aislada en persona con tiempo y lugar intactos orienta a causa disociativa o simulación.

**Trampas cognitivas**
- Confundir desorientación con falta de cooperación sin corroborar nivel de conciencia.

**Ejemplos**
- _patient_quote:_ No sé qué día es hoy... ¿estamos en 1995? ¿Dónde estoy? Esto parece mi casa pero no la reconozco.
- _observation:_ El paciente fracasa al identificar el día de la semana, el mes y el año actual. No reconoce el hospital como tal (desorientación espacial) y se muestra perplejo ante el entorno físico.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### COG_005 · Pensamiento abstracto/concreto

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 7A emd-y9e (CNS_* + COG_*): revisados risk_weight, core, CIE-11, DOM-01, exclusions y alerts

**Definición.** Aspecto del pensamiento referido a la capacidad de generalizar y usar conceptos más allá de su significado literal (abstracto) o la tendencia a quedarse anclado en los detalles sensoriales y literales (concreto).

**Rasgos requeridos**
- evaluación mediante interpretación de refranes
- evaluación mediante búsqueda de semejanzas
- vínculo con nivel de escolaridad

**Marcador subjetivo:** Incapacidad para entender el sentido figurado de las expresiones.
**Marcador conductual:** Interpretación literal de refranes (ej: 'Camarón que se duerme...' -> 'El camarón tiene sueño').

**Sinónimos:** literalismo _(clínico)_

**Exclusiones**
- [[#TALD_002 · Concretismo]] Concretismo: COG_005 refiere la función cognitiva general evaluada mediante refranes y semejanzas; TALD_002 operacionaliza el fenómeno observable de concretismo en la escala TALD.

> [!danger] Alertas
> - **diagnostic_warning:** El concretismo puede ser signo de esquizofrenia o de deterioro cognitivo (demencia).

**Notas docentes**
- El pensamiento concreto es normal en el desarrollo infantil (estadio sensorio-motor de Piaget).
- En adultos, el 'salto' al concretismo suele indicar una pérdida de la capacidad de jerarquización de conceptos.

**Codificación:** snomed_ct:
**Procedencia:** Goldstein; Sims; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### COG_006 · Déficit intelectual

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (cognitive_deficit)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 7A emd-y9e (CNS_* + COG_*): revisados risk_weight, core, CIE-11, DOM-01, exclusions y alerts

**Definición.** Limitación significativa y persistente del funcionamiento intelectual general (razonamiento, resolución de problemas, pensamiento abstracto, aprendizaje) acompañada de dificultades en el funcionamiento adaptativo, con inicio en el periodo del desarrollo.

**Rasgos requeridos**
- rendimiento intelectual significativamente por debajo de lo esperado para la edad
- compromiso del funcionamiento adaptativo (conceptual, social o práctico)
- inicio durante el periodo del neurodesarrollo

**Marcador subjetivo:** “Me cuesta mucho entender cuentas, leer textos largos o manejar dinero solo; siempre necesité ayuda en la escuela”.
**Marcador conductual:** Respuestas concretas, vocabulario limitado, dificultad en abstracción y cálculo acordes a un nivel de funcionamiento basal persistente.

**Sinónimos:** discapacidad intelectual _(clínico)_; trastorno del desarrollo intelectual _(clínico)_

**Exclusiones**
- [[#SPE_009 · Pararrespuestas (Vorbeireden)]] Pararrespuestas (Vorbeireden): En el déficit intelectual los errores reflejan limitación basal de capacidad; en las pararrespuestas hay indicios de comprensión con respuesta aproximada errónea.

> [!danger] Alertas
> - **clinical_assessment:** No diagnosticar por una sola entrevista; considerar nivel educativo, barreras culturales/lingüísticas y confirmar con historia del desarrollo y evaluación psicométrica.

**Notas docentes**
- En el examen mental permite contextualizar el nivel basal de abstracción, cálculo y vocabulario para no sobrediagnosticar deterioro adquirido o síntomas formales del pensamiento.
- Distinguir siempre del deterioro cognitivo adquirido (demencia) y del delirium por el curso longitudinal.

**Codificación:** cie11: `6A00` Disorders of intellectual development
**Procedencia:** CIE-11; psiquiatria_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## DEL

### DEL_001 · Apofanía

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Etapa de formación delirante en la que hechos neutros adquieren significado anormal intenso.

**Rasgos requeridos**
- percepción de significados en eventos aleatorios
- certeza subjetiva de revelación
- carácter autorreferencial de la experiencia

**Marcador subjetivo:** El paciente refiere: 'De repente entendí que la disposición de los autos en la calle era un código para mí'.
**Marcador conductual:** Búsqueda activa de patrones, perplejidad o actitud de 'ajá' (epifanía delirante).

**Sinónimos:** apofanía _(clínico)_

> [!danger] Alertas
> - **diagnostic_warning:** La apofanía (atribución de significado anómalo a estímulos neutros) es frecuente en esquizofrenia (6A20) y en el pródromo psicótico; diferenciar de ideas de referencia no delirantes.
> - **clinical_warning:** Descartar consumo de estimulantes/alucinógenos (6C40) y delirium (6D70) antes de atribuirla a psicosis primaria.

**Notas docentes**
- Exploración: preguntar si 'los demás hablan de él' o si 'la televisión le manda mensajes'.
- Diferencial: la apofanía es más bizarra y persistente que la suspicacia ansiosa; su presencia orienta a espectro psicótico.

**Trampas cognitivas**
- Confundir apofanía con simple suspicacia o desconfianza reactiva.
- No explorar el carácter autorreferencial (el paciente se siente aludido por estímulos neutros).

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_002 · BLIPS

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Síntomas psicóticos francos, breves (menos de una semana) e intermitentes que remiten espontáneamente sin tratamiento antipsicótico (Brief Limited Intermittent Psychotic Symptoms; criterio de alto riesgo clínico de psicosis en PACE/CAARMS).

**Rasgos requeridos**
- presencia clínica de blips
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador conductual:** Se documenta longitudinalmente: episodios psicóticos breves (<1 semana) autolimitados, con remisión espontánea.

**Sinónimos:** blips _(clínico)_

> [!danger] Alertas
> - **diagnostic_warning:** Los BLIPS son criterio de alto riesgo clínico de psicosis (PACE/CAARMS), no un diagnóstico; no iniciar antipsicótico de mantenimiento de forma rutinaria.
> - **clinical_warning:** Diferenciar de trastorno psicótico breve (6A23, >1 día y <1 mes) y de esquizofrenia (6A20, >1 mes).

**Notas docentes**
- Exploración: cuantificar duración exacta (días, no semanas) y confirmar remisión sin fármacos.
- Diferencial: si los síntomas persisten >1 semana, ya no son BLIPS; reconsiderar trastorno psicótico breve o esquizofrenia.

**Trampas cognitivas**
- Iniciar tratamiento antipsicótico prolongado sin cumplir criterios de trastorno psicótico.
- No documentar la remisión espontánea como criterio definitorio.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_003 · Celotipia (Síndrome de Otelo)

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Convicción delirante de infidelidad de la pareja, sostenida por inferencias anómalas e irreductible a la argumentación; lo que la define es la vía de la creencia, no su falsedad (la pareja puede de hecho ser infiel).

**Rasgos requeridos**
- convicción delirante de traición

**Marcador subjetivo:** Persigue pruebas de infidelidad inexistentes.
**Marcador conductual:** Vigilancia excesiva, interrogatorios constantes a la pareja.

**Sinónimos:** celotipia (síndrome de otelo) _(clínico)_

> [!danger] Alertas
> - **safety_attention:** Evaluar riesgo de violencia hacia la pareja (uxoricida/filicida); no confrontar directamente la creencia.

**Notas docentes**
- Exploración: preguntar por 'pruebas' de infidelidad y grado de convicción.
- Diferencial: celos no delirantes (egosintónicos, proporcionales) vs. celotipia delirante (convicción irreductible, riesgo de homicidio).

**Trampas cognitivas**
- Asumir que la infidelidad real descarta el delirio (lo definitorio es la vía de la creencia, no la falsedad).
- No evaluar riesgo de violencia hacia la pareja o terceros.

**Ejemplos**
- _patient_quote:_ Ella movió la cortina un centímetro a la izquierda; es la señal que le da a su amante para que sepa que yo ya llegué a casa.
- _observation:_ El paciente revisa el kilometraje del coche de su pareja, sus facturas telefónicas y la ropa interior buscando «pruebas» de una infidelidad inexistente, con una convicción irreductible.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_004 · Cristalización delirante

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Fijación y sistematización de ideas delirantes en un marco estable de interpretación de la realidad.

**Rasgos requeridos**
- presencia clínica de cristalización delirante
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador conductual:** Se documenta longitudinalmente: paso de incertidumbre inicial a relato delirante estructurado y fijo.

**Sinónimos:** cristalización delirante _(clínico)_

> [!danger] Alertas
> - **clinical_warning:** Descartar episodio maníaco (6A60) y causa orgánica (TCE frontal, sífilis, hipertiroidismo) en primer episodio.
> - **diagnostic_warning:** Diferenciar de autoestima elevada no delirante (hipomanía) y de grandiosidad culturalmente sancionada.

**Notas docentes**
- Exploración: preguntar por proyectos irreales (comprar un país, ser una deidad).
- Diferencial: en manía suele acompañarse de fuga de ideas e insomnio; en esquizofrenia es más bizarro y desorganizado.

**Trampas cognitivas**
- Confundir con autoestima elevada no delirante.
- No descartar causa orgánica en un primer episodio de grandiosidad.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_005 · Delirio de infestación (Ekbom)

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-wig (verificacion de literatura y fuentes primarias).

**Definición.** Convicción delirante fija e irreductible de estar infestado por parásitos u organismos cutáneos sin evidencia médica (síndrome de Ekbom clásico).

**Rasgos requeridos**
- convicción delirante de infestación parasitaria sin hallazgos médicos
- sensaciones cutáneas referidas (p. ej. formicación) interpretadas como parásitos
- conductas de rascado, desinfección o recolección de muestras ('signo de la caja de fósforos')

**Marcador subjetivo:** Tengo parásitos metidos debajo de la piel; los siento caminar aunque los médicos digan que no hay nada.
**Marcador conductual:** Presenta frascos o sobres con restos cutáneos/pelusas como supuesta prueba ('signo de la caja de fósforos'), se rasca produciendo excoriaciones y desinfecta repetidamente.

**Sinónimos:** delirio de infestación (ekbom) _(clínico)_

> [!danger] Alertas
> - **clinical_warning:** Descartar parasitosis real, delirium, abstinencia alcohólica e intoxicación por estimulantes antes de atribuir a trastorno delirante somático.

**Notas docentes**
- Preguntar si trae muestras ('signo de la caja de fósforos') y explorar consumo reciente de cocaína, metanfetaminas o fármacos dopaminérgicos.
- Precisar siempre el epónimo: síndrome de Ekbom = delirio de parasitosis; síndrome de Willis-Ekbom = piernas inquietas.

**Trampas cognitivas**
- Confundir el síndrome de Ekbom (delirio de parasitosis) con el síndrome de Willis-Ekbom (síndrome de piernas inquietas).
- Descartar la queja sin exploración dermatológica básica ni cribado de estimulantes.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_006 · Delirio de ruina/pobreza

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Creencia fija de ruina económica total pese a evidencia en contra.

**Rasgos requeridos**
- presencia clínica de delirio de ruina/pobreza
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Perdimos todo, estamos en la ruina absoluta y no vamos a tener ni para comer.
**Marcador conductual:** Se observan signos conductuales coherentes con delirio de ruina/pobreza en contexto clínico.

**Sinónimos:** delirio de ruina/pobreza _(clínico)_

> [!danger] Alertas
> - **suicide_risk:** Evaluar síntomas depresivos psicóticos graves y riesgo suicida asociado.

**Notas docentes**
- Exploración: preguntar por 'ruina' y planes de subsistencia.
- Diferencial: el delirio de ruina es típico de melancolía; su presencia obliga a evaluar riesgo suicida.

**Trampas cognitivas**
- Confundir con preocupación económica no delirante.
- No evaluar riesgo suicida (frecuente en melancolía).

**Ejemplos**
- _patient_quote:_ No queda ni un peso; nos van a sacar a la calle mañana y toda mi familia morirá de hambre por mi culpa, aunque vea mis ahorros sé que son falsos.
- _observation:_ El paciente se muestra extremadamente angustiado, rechaza comer para «no gastar lo que no tenemos» y está convencido de una quiebra financiera inminente y catastrófica.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_007 · Delirio grandioso

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Creencia fija de poseer poder, identidad o misión extraordinaria.

**Rasgos requeridos**
- presencia clínica de delirio grandioso
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Fui elegido para una misión especial y tengo capacidades que nadie más posee.
**Marcador conductual:** Se observan signos conductuales coherentes con delirio grandioso en contexto clínico.

**Sinónimos:** delirio grandioso _(clínico)_

> [!danger] Alertas
> - **safety_critical:** Evaluar riesgo suicida de forma urgente; el delirio de culpa es un factor de alto riesgo.
> - **diagnostic_warning:** Diferenciar de culpa no delirante (depresión leve) y de delirio de culpa en esquizofrenia.

**Notas docentes**
- Exploración: preguntar por 'pecados' o 'daños' cometidos.
- Diferencial: el delirio de culpa es típico de melancolía; su presencia obliga a evaluar riesgo suicida.

**Trampas cognitivas**
- Confundir con culpa no delirante (en depresión leve).
- No evaluar riesgo suicida.

**Ejemplos**
- _patient_quote:_ Tengo una línea directa con el presidente y soy el dueño secreto de las mayores empresas de tecnología del mundo.
- _observation:_ El paciente se muestra expansivo, da órdenes al personal de salud como si fueran sus empleados y planea inversiones millonarias a pesar de no contar con recursos básicos.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_008 · Delirio místico-religioso de mandato

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Creencia delirante religiosa con supuestas instrucciones divinas que dirigen la conducta.

**Rasgos requeridos**
- presencia clínica de delirio místico-religioso de mandato
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Dios me dio una orden directa y debo cumplir exactamente lo que me indicó.
**Marcador conductual:** Se observan signos conductuales coherentes con delirio místico-religioso de mandato en contexto clínico.

**Sinónimos:** delirio místico-religioso de mandato _(clínico)_

> [!danger] Alertas
> - **safety_attention:** Evaluar contenido del mandato percibido y riesgo de acto hetero o autoagresivo.

**Notas docentes**
- Exploración: preguntar si 'siente que está muerto' o si 'el mundo ya no existe'.
- Diferencial: el síndrome de Cotard es raro pero grave; obliga a evaluar riesgo suicida y a considerar depresión psicótica o esquizofrenia.

**Trampas cognitivas**
- Confundir con despersonalización (no delirante).
- No evaluar riesgo suicida (alto en Cotard).

**Ejemplos**
- _patient_quote:_ Dios me habló a través de la televisión y me ordenó que debo purificar la ciudad; soy el nuevo mesías elegido para esta misión.
- _observation:_ El paciente realiza rituales complejos o conductas de riesgo basadas en supuestas comunicaciones divinas, con una convicción absoluta de superioridad moral o mística.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_009 · Delirio persecutorio

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Creencia fija y falsa de que uno está siendo atacado, acosado, engañado, perseguido o espiado.

**Rasgos requeridos**
- creencia falsa
- temática persecutoria
- convicción sostenida

**Marcador subjetivo:** El paciente refiere que lo siguen, vigilan o intentan dañarlo.
**Marcador conductual:** Conductas de vigilancia, evitación o medidas de autoprotección basadas en la creencia.

**Sinónimos:** delirio paranoide _(clinical)_

> [!danger] Alertas
> - **safety_critical:** Explorar riesgo de violencia defensiva o huida ante ideas persecutorias intensas.

**Notas docentes**
- Registrar grado de convicción y nivel de sistematización del delirio.
- Diferenciar del recelo adaptativo o persecución real verificando fuentes colaterales y evaluando si existen autorreferencias o interpretaciones delirantes de hechos neutros.

**Trampas cognitivas**
- Confundir sospecha razonable en contextos reales con delirio.

**Ejemplos**
- _patient_quote:_ Sé que los vecinos instalaron cámaras en los enchufes de mi casa; me vigilan día y noche para robarme mis ideas.
- _observation:_ El paciente tapa las ventanas con papel aluminio, evita salir de casa y revisa constantemente la puerta por miedo a ser atacado por «la organización».

**Codificación:** snomed_ct: · cie11: `MB26.07` Persecutory delusion
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_010 · Delirio primario (Jaspers)

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Creencia delirante irreductible que surge sin derivación psicológica comprensible.

**Rasgos requeridos**
- presencia clínica de delirio primario (jaspers)
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Simplemente lo supe con certeza absoluta; no necesito pruebas ni explicaciones.
**Marcador conductual:** Se observan signos conductuales coherentes con delirio primario (jaspers) en contexto clínico.

**Sinónimos:** delirio primario (jaspers) _(clínico)_; delirio primario autóctono _(clínico)_

> [!danger] Alertas
> - **diagnostic_warning:** El delirio primario es un síntoma de primer rango de Schneider; sugiere esquizofrenia, pero su especificidad es moderada y debe integrarse con el resto del cuadro.
> - **clinical_warning:** Descartar causa orgánica (delirium, epilepsia, tóxico) en primer episodio.

**Notas docentes**
- Exploración: preguntar por el 'momento' en que la idea apareció y si la siente 'propia'.
- Diferencial: el delirio primario es autóctono; la idea sobrevalorada se origina en un rasgo de personalidad.

**Trampas cognitivas**
- Confundir delirio primario con idea sobrevalorada (ésta es menos firme y egosintónica).
- No explorar la 'vivencia' de la creencia (certeza subjetiva).

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_012 · Delirio querulante

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Convicción delirante de agravio que conduce a litigiosidad y quejas persistentes.

**Rasgos requeridos**
- presencia clínica de delirio querulante
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Me han perjudicado deliberadamente y voy a denunciar hasta que me hagan justicia.
**Marcador conductual:** Se observan signos conductuales coherentes con delirio querulante en contexto clínico.

**Sinónimos:** delirio querulante _(clínico)_

> [!danger] Alertas
> - **safety_critical:** Evaluar riesgo de acoso o amenazas a terceros (funcionarios, abogados, profesionales) y la escalada litigiosa.
> - **diagnostic_warning:** Diferenciar de reivindicación legítima y de trastorno paranoide de personalidad (6D10).

**Notas docentes**
- Exploración: preguntar por denuncias y 'pruebas' de la injusticia.
- Diferencial: el delirio querulante es persistente e irreductible; la reivindicación legítima cesa si se resuelve el conflicto.

**Trampas cognitivas**
- Confundir con reivindicación legítima.
- No evaluar riesgo de violencia hacia terceros.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_013 · Delirio referencial

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Atribución delirante fija de significado personal a eventos neutros.

**Rasgos requeridos**
- presencia clínica de delirio referencial
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Esos anuncios y los comentarios de la gente en la calle son mensajes dirigidos específicamente a mí.
**Marcador conductual:** Se observan signos conductuales coherentes con delirio referencial en contexto clínico.

**Sinónimos:** delirio referencial _(clínico)_

**Exclusiones**
- [[#DEL_020 · Ideas de referencia]] Ideas de referencia: En las ideas de referencia se conserva duda o insight parcial; en el delirio referencial la convicción es fija e irreductible.

> [!danger] Alertas
> - **diagnostic_warning:** Diferenciar de suspicacia ansiosa y de ideas de referencia no delirantes (presentes en población general).
> - **clinical_warning:** Descartar delirium (6D70) y consumo de estimulantes (6C40).

**Notas docentes**
- Exploración: preguntar si 'los demás hablan de él' o si 'la televisión le manda mensajes'.
- Diferencial: la idea de referencia delirante es más bizarra y persistente que la suspicacia ansiosa.

**Trampas cognitivas**
- Confundir con suspicacia o desconfianza reactiva.
- No explorar el carácter autorreferencial (el paciente se siente aludido por estímulos neutros).

**Ejemplos**
- _patient_quote:_ El presentador de las noticias me envió un código secreto al tocarse la corbata; me estaba avisando que el operativo ya comenzó.
- _observation:_ El paciente interpreta eventos neutros (gente riendo en la calle, matrículas de coches, anuncios) como mensajes directos o alusivos a su persona.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_014 · Delirio somático monotemático

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Delirio encapsulado centrado en una alteración corporal específica.

**Rasgos requeridos**
- presencia clínica de delirio somático monotemático
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Tengo el estómago completamente cerrado y podrido por dentro, aunque los estudios salgan normales.
**Marcador conductual:** Se observan signos conductuales coherentes con delirio somático monotemático en contexto clínico.

**Sinónimos:** delirio somático monotemático _(clínico)_

> [!danger] Alertas
> - **clinical_warning:** Descartar causa médica real antes de atribuir a delirio somático; solicitar estudios pertinentes.
> - **diagnostic_warning:** Diferenciar de trastorno de síntomas somáticos (6C20) y de hipocondría (6B23).

**Notas docentes**
- Exploración: preguntar por la 'causa' de la enfermedad y si cree que 'le están dañando' el cuerpo.
- Diferencial: el delirio somático es monotemático e irreductible; la hipocondría es egodistónica y fluctuante.

**Trampas cognitivas**
- No descartar causa médica real.
- Confundir con preocupación hipocondríaca (no delirante).

**Ejemplos**
- _patient_quote:_ Mi estómago se convirtió en piedra; ya no puedo digerir nada porque el órgano dejó de ser de carne para ser un mineral duro.
- _observation:_ El paciente acude reiteradamente a urgencias por «obstrucción intestinal», rechaza los resultados de los estudios imagenológicos normales y sostiene que los médicos «no tienen tecnología para ver el tipo de piedra en mi interior».

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_015 · Difusión del pensamiento

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Creencia de que los pensamientos propios se transmiten o son accesibles para otros.

**Rasgos requeridos**
- pérdida de privacidad del pensamiento

**Marcador subjetivo:** Dice que los demás pueden oír sus pensamientos.
**Marcador conductual:** Actúa con cautela por creer que sus ideas se difunden.

**Sinónimos:** difusión del pensamiento _(clínico)_

**Exclusiones**
- [[#DEL_022 · Inserción del pensamiento]] Inserción del pensamiento: En la difusión los pensamientos propios se transmiten hacia afuera; en la inserción pensamientos ajenos entran desde el exterior.
- [[#DEL_027 · Robo del pensamiento]] Robo del pensamiento: En la difusión los pensamientos se irradian o quedan accesibles a otros; en el robo son sustraídos dejando vacío mental.

> [!danger] Alertas
> - **diagnostic_warning:** La difusión del pensamiento es un síntoma de primer rango de Schneider; sugiere esquizofrenia (6A20), pero su especificidad es moderada.
> - **clinical_warning:** Descartar causa orgánica (epilepsia, delirium, tóxico) en primer episodio.

**Notas docentes**
- Exploración: preguntar si 'los demás pueden leerle el pensamiento' o si 'el pensamiento se le escapa'.
- Diferencial: la difusión del pensamiento es un fenómeno de pasividad; el pensamiento en voz alta es voluntario.

**Trampas cognitivas**
- Confundir con 'pensamiento en voz alta' o con la sensación de que otros 'adivinan' lo que piensa.
- No explorar la convicción de que el pensamiento 'sale' y es 'captado' por otros.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_016 · Erotomanía (Síndrome de Clérambault)

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Convicción delirante de que una persona (usualmente de estatus superior) está enamorada del paciente.

**Rasgos requeridos**
- presencia clínica de erotomanía (síndrome de clérambault)
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Esa persona está enamorada de mí en secreto; me lo demuestra con gestos sutiles aunque lo niegue.
**Marcador conductual:** Se observan signos conductuales coherentes con erotomanía (síndrome de clérambault) en contexto clínico.

**Sinónimos:** erotomanía (síndrome de clérambault) _(clínico)_

> [!danger] Alertas
> - **safety_critical:** Evaluar conductas de acercamiento, acoso o vigilancia hacia la persona objeto del delirio y el riesgo de violencia ante el rechazo.
> - **diagnostic_warning:** Diferenciar de enamoramiento no delirante y de trastorno delirante (6A24).

**Notas docentes**
- Exploración: preguntar por 'señales' de que la persona está enamorada.
- Diferencial: la erotomanía es un delirio; el enamoramiento no delirante es egosintónico y proporcional.

**Trampas cognitivas**
- Confundir con enamoramiento intenso no delirante.
- No evaluar riesgo de violencia o acoso.

**Ejemplos**
- _patient_quote:_ El famoso cirujano que salió en televisión me envió un mensaje oculto en su parpadeo; él me ama en secreto y está esperando el momento adecuado para venir por mí.
- _observation:_ El paciente escribe cartas diarias al hospital, intenta contactar a la persona por redes sociales y está convencido de que cualquier gesto público de esta es una muestra de afecto dirigida exclusivamente a él.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_017 · Fenómenos de pasividad

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Experiencias de control externo sobre pensamientos, emociones o actos propios.

**Rasgos requeridos**
- atribución externa
- pérdida de agencia

**Marcador subjetivo:** Dice que sus acciones o pensamientos son impuestos desde fuera.
**Marcador conductual:** Describe una fuerza externa que dirige su conducta o mente.

**Sinónimos:** fenómenos de control _(clinical)_

> [!danger] Alertas
> - **diagnostic_warning:** Los fenómenos de pasividad son síntomas de primer rango de Schneider; sugieren esquizofrenia (6A20).
> - **clinical_warning:** Descartar causa orgánica (epilepsia, delirium, tóxico) en primer episodio.

**Notas docentes**
- Exploración: preguntar si 'le controlan los actos' o si 'le imponen emociones'.
- Diferencial: los fenómenos de pasividad son un signo de psicosis; la influencia cultural es compartida y no egodistónica.

**Trampas cognitivas**
- Confundir con 'influencia' cultural o religiosa.
- No explorar la pérdida de propiedad del yo (los actos se sienten 'impuestos').

**Ejemplos**
- _patient_quote:_ No soy yo quien escribe esto; están moviendo mis manos con un control remoto desde el satélite, yo solo soy un títere.
- _observation:_ El paciente describe con perplejidad cómo sus movimientos o pensamientos no le pertenecen, atribuyendo el origen de su voluntad a una fuerza externa tecnológica o mística.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_018 · Humor delirante (Wahnstimmung)

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Atmósfera afectiva ominosa y de significación extraña previa a la organización delirante.

**Rasgos requeridos**
- atmósfera de irrealidad u ominosidad
- expectación de algo inminente y significativo
- tensión afectiva sin causa externa

**Marcador subjetivo:** El paciente dice: 'Algo extraño está pasando a mi alrededor, siento que el mundo ha cambiado pero no sé en qué'.
**Marcador conductual:** Vigilancia aumentada, perplejidad, actitud suspicaz ante el entorno.

**Sinónimos:** humor delirante (wahnstimmung) _(clínico)_

> [!danger] Alertas
> - **clinical_warning:** El humor delirante (Wahnstimmung) es un estado de perplejidad y extrañeza que precede a la cristalización del delirio; su presencia obliga a evaluar riesgo de psicosis inminente.
> - **diagnostic_warning:** Diferenciar de ansiedad intensa y de despersonalización/desrealización (6B66).

**Notas docentes**
- Exploración: preguntar si 'siente que algo extraño va a ocurrir' o si 'el mundo ha cambiado'.
- Diferencial: el humor delirante es un pródromo psicótico; la ansiedad no psicótica no conlleva la convicción de una revelación inminente.

**Trampas cognitivas**
- Confundir con ansiedad o perplejidad no psicótica.
- No explorar la 'sensación de que algo va a pasar' o de 'extrañeza' del mundo.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_019 · Idea delirante de culpa

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Convicción delirante de haber cometido un pecado o crimen imperdonable, a menudo con la creencia de merecer castigo extremo.

**Rasgos requeridos**
- convicción de culpa injustificada
- irreductibilidad a la lógica
- temática de pecado o crimen

**Marcador subjetivo:** El paciente refiere ser responsable de tragedias mundiales o pecados atroces.
**Marcador conductual:** Petición de castigo, rumiaciones melancólicas, llanto o agitación por sentimientos de culpa.

**Sinónimos:** delirio de culpa _(clínico)_

> [!danger] Alertas
> - **safety_critical:** El delirio de culpa se asocia a alto riesgo de suicidio por sentimiento de merecer la muerte.

**Notas docentes**
- Frecuente en la depresión psicótica o melancólica.
- Diferenciar de la culpa patológica no delirante (AFF_012) evaluando si existe certeza inmodificable de haber causado catástrofes imposibles o de merecer castigo extremo; explorar siempre riesgo suicida.

**Trampas cognitivas**
- Confundir con remordimiento normal o culpa reactiva proprocionada.

**Ejemplos**
- _patient_quote:_ Merezco estar muerto por lo que hice; causé la guerra en el otro continente por mis malos pensamientos, soy el ser más malvado que existe.
- _observation:_ El paciente se atribuye la responsabilidad de eventos catastróficos lejanos, pide ser arrestado por la policía y sostiene que su familia está sufriendo castigos divinos por sus faltas imaginarias.

**Codificación:** sin códigos
**Procedencia:** Jaspers; Sims; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_020 · Ideas de referencia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Interpretación autorreferencial de eventos neutros con insight parcial o duda conservada.

**Rasgos requeridos**
- presencia clínica de ideas de referencia
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** A veces siento que la gente habla de mí cuando paso, aunque sé que probablemente es impresión mía.
**Marcador conductual:** Se observan signos conductuales coherentes con ideas de referencia en contexto clínico.

**Sinónimos:** ideas de referencia _(clínico)_

**Exclusiones**
- [[#DEL_013 · Delirio referencial]] Delirio referencial: El delirio referencial implica convicción fija sin crítica; las ideas de referencia mantienen duda o insight parcial.

> [!danger] Alertas
> - **diagnostic_warning:** Evaluar el grado de convicción y fijeza para distinguir ideas de referencia (con duda) de delirio referencial franco (DEL_013).
> - **clinical_warning:** Explorar contexto: ansiedad social, rasgos esquizotípicos (6A22), pródromo psicótico o consumo de estimulantes (6C40).

**Notas docentes**
- Exploración: preguntar '¿qué tan seguro está de que hablan de usted o podría ser coincidencia?'.
- Diferencial: en la idea de referencia hay duda o atribución laxa; en el delirio referencial la convicción es plena e irreductible.

**Trampas cognitivas**
- Etiquetar automáticamente como 'delirio' sin explorar si existe duda o corregibilidad.
- Minimizar ideas de referencia persistentes sin valorar pródromo psicótico o riesgo.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_022 · Inserción del pensamiento

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Vivencia de que pensamientos ajenos son introducidos en la mente por una agencia externa.

**Rasgos requeridos**
- atribución externa
- experiencia de pensamiento ajeno

**Marcador subjetivo:** Siente que ideas extrañas fueron puestas en su mente.
**Marcador conductual:** Atribuye pensamientos específicos a una fuerza externa.

**Sinónimos:** inserción del pensamiento _(clínico)_

**Exclusiones**
- [[#DEL_015 · Difusión del pensamiento]] Difusión del pensamiento: En la inserción se introducen pensamientos ajenos; en la difusión los propios se transmiten al exterior.
- [[#DEL_027 · Robo del pensamiento]] Robo del pensamiento: En la inserción se añaden pensamientos ajenos; en el robo se extraen pensamientos propios.

> [!danger] Alertas
> - **diagnostic_warning:** La inserción del pensamiento es un síntoma de primer rango de Schneider; sugiere esquizofrenia (6A20).
> - **clinical_warning:** Descartar causa orgánica (epilepsia, delirium, tóxico) en primer episodio.

**Notas docentes**
- Exploración: preguntar si 'le meten pensamientos en la cabeza'.
- Diferencial: la inserción del pensamiento es un fenómeno de pasividad; las obsesiones son egodistónicas y reconocidas como propias.

**Trampas cognitivas**
- Confundir con 'pensamientos intrusivos' (obsesiones) o con 'inspiración' creativa.
- No explorar la convicción de que el pensamiento es 'ajeno' e 'impuesto'.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_023 · Intermetamorfosis

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Creencia de intercambio de identidades físicas y psicológicas entre personas.

**Rasgos requeridos**
- presencia clínica de intermetamorfosis
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Mi vecino y mi hermano intercambiaron de cuerpo y de mente; ahora uno es el otro.
**Marcador conductual:** Se observan signos conductuales coherentes con intermetamorfosis en contexto clínico.

**Sinónimos:** intermetamorfosis _(clínico)_

**Exclusiones**
- [[#DEL_028 · Síndrome de Capgras]] Síndrome de Capgras: En Capgras hay sustitución por un impostor idéntico; en la intermetamorfosis ocurre intercambio físico y psicológico de identidades.
- [[#DEL_030 · Síndrome de Fregoli]] Síndrome de Fregoli: En Fregoli una misma persona adopta múltiples apariencias; en la intermetamorfosis las personas intercambian sus identidades.

> [!danger] Alertas
> - **diagnostic_warning:** Diferenciar de prosopagnosia (déficit neurológico) y de delirio de Capgras/Fregoli.
> - **clinical_warning:** Descartar demencia (6D80) y causa orgánica en primer episodio.

**Notas docentes**
- Exploración: preguntar si 'su familiar es realmente quien dice ser'.
- Diferencial: la intermetamorfosis es un delirio; la prosopagnosia es un déficit neurológico sin convicción delirante.

**Trampas cognitivas**
- Confundir con prosopagnosia (déficit de reconocimiento facial).
- No explorar la convicción de 'sustitución'.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_024 · Interpretación delirante

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Atribución delirante de significado a una percepción normal y real.

**Rasgos requeridos**
- presencia clínica de interpretación delirante
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Vi un coche rojo estacionado afuera y entendí enseguida que era la señal de que vienen por mí.
**Marcador conductual:** Se observan signos conductuales coherentes con interpretación delirante en contexto clínico.

**Sinónimos:** interpretación delirante _(clínico)_

> [!danger] Alertas
> - **diagnostic_warning:** Diferenciar de interpretación no delirante (suspicacia) y de idea de referencia.
> - **clinical_warning:** Descartar delirium (6D70) y tóxico (6C40).

**Notas docentes**
- Exploración: pedir al paciente que explique 'qué significa' un estímulo neutro.
- Diferencial: la interpretación delirante es irreductible; la suspicacia cede con la evidencia.

**Trampas cognitivas**
- Confundir con suspicacia o interpretación no delirante.
- No explorar el carácter 'irreductible' de la interpretación.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_025 · Perplejidad delirante

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Desconcierto y extrañeza intensos durante fases iniciales de organización psicótica.

**Rasgos requeridos**
- presencia clínica de perplejidad delirante
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Todo alrededor se siente extraño y confuso; no logro entender qué está pasando conmigo ni con el mundo.
**Marcador conductual:** Se observan signos conductuales coherentes con perplejidad delirante en contexto clínico.

**Sinónimos:** perplejidad delirante _(clínico)_

> [!danger] Alertas
> - **clinical_warning:** La perplejidad delirante es un pródromo de psicosis; su presencia obliga a evaluar riesgo de descompensación.
> - **diagnostic_warning:** Diferenciar de ansiedad y de desrealización (6B66).

**Notas docentes**
- Exploración: preguntar si 'siente que algo extraño va a ocurrir'.
- Diferencial: la perplejidad delirante es un pródromo psicótico; la ansiedad no psicótica no conlleva la convicción de una revelación inminente.

**Trampas cognitivas**
- Confundir con ansiedad o perplejidad no psicótica.
- No explorar la 'sensación de revelación inminente'.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_026 · Revelación delirante (intuición delirante)

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Aparición súbita de certeza delirante plenamente formada sin mediación perceptiva necesaria.

**Rasgos requeridos**
- presencia clínica de revelación delirante (intuición delirante)
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** De repente me cayó la certeza de golpe, sin ver ni oír nada: supe la verdad al instante.
**Marcador conductual:** Se observan signos conductuales coherentes con revelación delirante (intuición delirante) en contexto clínico.

**Sinónimos:** revelación delirante (intuición delirante) _(clínico)_

> [!danger] Alertas
> - **diagnostic_warning:** La revelación delirante es un delirio primario; sugiere esquizofrenia (6A20) o trastorno delirante (6A24).
> - **clinical_warning:** Descartar causa orgánica (epilepsia, delirium) en primer episodio.

**Notas docentes**
- Exploración: preguntar cómo 'llegó' a esa convicción (sin evidencia).
- Diferencial: la revelación delirante es autóctona; el insight es un proceso reflexivo.

**Trampas cognitivas**
- Confundir con 'insight' o comprensión súbita no delirante.
- No explorar el carácter 'autóctono' de la revelación.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_027 · Robo del pensamiento

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Vivencia de que los pensamientos son extraídos o sustraídos por una fuerza externa.

**Rasgos requeridos**
- atribución externa
- sensación de vacío súbito

**Marcador subjetivo:** Refiere que le quitan ideas de la mente.
**Marcador conductual:** Describe vacíos mentales atribuidos a intervención externa.

**Sinónimos:** robo del pensamiento _(clínico)_

**Exclusiones**
- [[#DEL_015 · Difusión del pensamiento]] Difusión del pensamiento: En el robo los pensamientos son sustraídos; en la difusión se transmiten o quedan expuestos a otros.
- [[#DEL_022 · Inserción del pensamiento]] Inserción del pensamiento: En el robo se extraen pensamientos propios; en la inserción se introducen pensamientos ajenos.

> [!danger] Alertas
> - **diagnostic_warning:** El robo del pensamiento es un síntoma de primer rango de Schneider; sugiere esquizofrenia (6A20).
> - **clinical_warning:** Descartar causa orgánica (epilepsia, delirium, tóxico) en primer episodio.

**Notas docentes**
- Exploración: preguntar si 'le roban los pensamientos' o si 'se quedan en blanco' de forma inexplicable.
- Diferencial: el robo del pensamiento es un fenómeno de pasividad; el bloqueo es un síntoma de pensamiento.

**Trampas cognitivas**
- Confundir con 'olvido' o 'bloqueo' no delirante.
- No explorar la convicción de que el pensamiento es 'extraído' por otros.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_028 · Síndrome de Capgras

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Creencia de que personas cercanas han sido reemplazadas por impostores idénticos.

**Rasgos requeridos**
- atribución de identidad falsa a conocidos

**Marcador subjetivo:** Dice que su familiar es un impostor.
**Marcador conductual:** Desconfía de personas cercanas pese a reconocer su apariencia física.

**Sinónimos:** síndrome de capgras _(clínico)_

**Exclusiones**
- [[#DEL_030 · Síndrome de Fregoli]] Síndrome de Fregoli: En Capgras un conocido es reemplazado por un impostor; en Fregoli personas distintas son percibidas como una sola disfrazada.
- [[#DEL_023 · Intermetamorfosis]] Intermetamorfosis: En la intermetamorfosis hay intercambio de identidades físicas y psicológicas entre personas, no reemplazo por un doble impostor.

> [!danger] Alertas
> - **safety_attention:** Riesgo documentado de agresión hacia el supuesto impostor; evitar confrontación directa.

**Notas docentes**
- Exploración: preguntar si 'su familiar es realmente quien dice ser'.
- Diferencial: el síndrome de Capgras es un delirio; la prosopagnosia es un déficit neurológico sin convicción delirante.

**Trampas cognitivas**
- Confundir con prosopagnosia (déficit neurológico).
- No explorar la convicción de 'sustitución' por un impostor.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_029 · Síndrome de Cotard

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** — · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-02 — Re-firmado por adicion de teaching_notes (emd-as2). Contenido clinico nuclear (core, risk_weight, exclusions, alerts) sin cambios.

**Definición.** Delirio de negación de la propia existencia o de órganos internos.

**Rasgos requeridos**
- negación vital o corporal

**Marcador subjetivo:** Afirma estar muerto o no tener vísceras.
**Marcador conductual:** Negativismo grave, rechazo de alimentos por creer ser inmortal o estar muerto.

**Sinónimos:** delirio nihilista _(clínico)_; delirio de negación _(clínico)_

> [!danger] Alertas
> - **suicide_risk:** Riesgo alto de conducta suicida, autonegligencia extrema e inanición/deshidratación; evaluar seguridad y estado médico.

**Notas docentes**
- Explorar ideación nihilista corporal ("mis órganos se pudrieron") o existencial ("estoy muerto") y su grado de sistematización e irreductibilidad.
- Fuerte asociación con depresión psicótica grave, riesgo suicida elevado o inanición por rechazo de ingesta; descartar también demencias y lesión parietal o frontal.

**Ejemplos**
- _patient_quote:_ Mis órganos se pudrieron hace semanas; ya no tengo corazón ni intestinos, soy solo una cáscara vacía que camina.
- _observation:_ El paciente afirma estar muerto, puede presentar una falta de respuesta emocional extrema (nihilismo) y rechaza cualquier necesidad vital básica por considerarla innecesaria para un cadáver.

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_030 · Síndrome de Fregoli

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Creencia de que personas distintas son una sola que cambia de apariencia.

**Rasgos requeridos**
- presencia clínica de síndrome de fregoli
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** El enfermero, el chofer y el vecino son en realidad la misma persona disfrazada persiguiéndome.
**Marcador conductual:** Se observan signos conductuales coherentes con síndrome de fregoli en contexto clínico.

**Sinónimos:** síndrome de fregoli _(clínico)_

**Exclusiones**
- [[#DEL_028 · Síndrome de Capgras]] Síndrome de Capgras: En Fregoli varios desconocidos son una misma persona disfrazada; en Capgras un allegado es sustituido por un impostor idéntico.
- [[#DEL_023 · Intermetamorfosis]] Intermetamorfosis: En la intermetamorfosis se intercambian identidades entre personas; en Fregoli una sola persona cambia de apariencia.

> [!danger] Alertas
> - **diagnostic_warning:** Diferenciar de prosopagnosia y de delirio de Capgras.
> - **clinical_warning:** Descartar demencia (6D80) y causa orgánica.

**Notas docentes**
- Exploración: preguntar si 'diferentes personas son la misma'.
- Diferencial: el síndrome de Fregoli es un delirio; la prosopagnosia es un déficit neurológico.

**Trampas cognitivas**
- Confundir con prosopagnosia.
- No explorar la convicción de 'identidad única'.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### DEL_031 · Síntomas positivos atenuados

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 2 emd-y9e (DEL_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Experiencias psicóticas subumbrales con menor intensidad y preservación parcial de insight.

**Rasgos requeridos**
- presencia clínica de síntomas positivos atenuados
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** A veces creo oír susurros o sospecho de la gente, pero alcanzo a darme cuenta de que quizá no es real.
**Marcador conductual:** Se observan signos conductuales coherentes con síntomas positivos atenuados en contexto clínico.

**Sinónimos:** síntomas positivos atenuados _(clínico)_

> [!danger] Alertas
> - **diagnostic_warning:** Los síntomas positivos atenuados son criterio de alto riesgo (UHR); no constituyen un diagnóstico psicótico.
> - **clinical_warning:** Diferenciar de trastorno esquizotípico (6A22) y de rasgos de personalidad.

**Notas docentes**
- Exploración: preguntar por 'experiencias raras' y su grado de convicción.
- Diferencial: los síntomas atenuados son un criterio de riesgo; la psicosis franca cumple criterios de trastorno.

**Trampas cognitivas**
- Confundir con psicosis franca.
- No documentar el carácter atenuado/fluctuante.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## HIS

### HIS_001 · Folie à deux

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** cluster · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Síndrome en el cual una persona desarrolla un sistema delirante inducido por la estrecha relación con otra que ya presenta un delirio primario. Descrito por Lasègue y Falret (1877).

**Rasgos requeridos**
- delirio primario en un sujeto (inductor)
- delirio secundario en otro sujeto (inducido) que estaría ausente en aislamiento
- relación cercana y a menudo aislada socialmente

**Marcador subjetivo:** El paciente inducido comparte las mismas ideas delirantes que el inductor, a menudo con menor sistematización.
**Marcador conductual:** Pareja o familiares que sostienen creencias idénticas, a veces actuando en consecuencia.

**Sinónimos:** psicosis compartida _(clinical_modern)_; trastorno psicótico inducido _(clinical_modern)_

**Exclusiones**
- [[#DEL_010 · Delirio primario (Jaspers)]] Delirio primario (Jaspers): En la folie à deux el sistema delirante es inducido por la relación estrecha con un caso índice; en el delirio primario surge de forma autóctona sin inducción interpersonal.

> [!danger] Alertas
> - **safety_critical:** Evaluar riesgo compartido (auto/heteroagresión o conductas peligrosas conjuntas), realizar valoración clínica individual de cada sujeto y considerar separación terapéutica del caso índice.

**Notas docentes**
- La separación del par suele resolver el cuadro en el sujeto inducido.
- Evaluar siempre el grado de asimetría de poder o aislamiento social del par (caso índice dominante vs sujeto inducido) y descartar riesgo compartido de suicidio o violencia.

**Trampas cognitivas**
- No confundir con creencias compartidas culturalmente o por sectas sin base delirante.

**Ejemplos**
- _observation:_ Dos hermanas que viven juntas y aisladas: una tiene delirio paranoide sobre vecinos que las espían; la otra, sin antecedentes, termina compartiendo la misma convicción y vigilando con ella.

**Codificación:** cie11: `6A25.0` Induced delusional disorder · snomed_ct:
**Procedencia:** Lasègue; Falret; Psicopatología clásica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### HIS_002 · Moral insanity

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-15 Fenomenología histórica y conceptos clásicos (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Término acuñado por James Cowles Prichard (1835) para describir un trastorno caracterizado por una perversión patológica de los sentimientos, hábitos y conducta moral sin deterioro intelectual aparente ni delirios. Considerado precursor del trastorno antisocial de la personalidad y de la psicopatía.

**Rasgos requeridos**
- ausencia de delirio o alucinaciones
- preservación de las capacidades intelectuales
- conducta antisocial o inmoral persistente

**Marcador subjetivo:** El sujeto no experimenta remordimiento ni conciencia de transgresión.
**Marcador conductual:** Mentiras, fraudes, agresiones, falta de empatía, incapacidad para aprender del castigo.

**Sinónimos:** locura moral _(historical)_; insania moral _(historical)_

**Exclusiones**
- [[#HIS_007 · Locura lúcida]] Locura lúcida: La moral insanity (Prichard) focaliza la desviación afectivo-moral del carácter; la locura lúcida / manía sin delirio (Pinel) enfatiza la conducta impulsiva sin afectación del intelecto.

> [!danger] Alertas
> - **historical_note:** Concepto obsoleto y cargado de connotaciones morales. Su interés es histórico para entender la evolución hacia los trastornos de personalidad.

**Notas docentes**
- Influyó en el desarrollo de los conceptos de 'psicopatía' (Cleckley, Hare) y 'trastorno antisocial de la personalidad' (DSM).
- Concepto histórico de Prichard (1835) útil para comprender la evolución hacia el trastorno antisocial; en la clínica actual no debe usarse como etiqueta diagnóstica ni en informes forenses.

**Trampas cognitivas**
- No usar como diagnóstico actual; solo referencia histórica.

**Ejemplos**
- _observation:_ Paciente con inteligencia normal, sin síntomas psicóticos, que miente, roba y agrede repetidamente sin mostrar arrepentimiento ni aprender de las consecuencias.

**Codificación:** sin códigos
**Procedencia:** Prichard; Psiquiatría británica siglo XIX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### HIS_003 · Dipsomanía

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-12 Evaluación de riesgo (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Término usado en el siglo XIX para describir un deseo periódico, irresistible e incontrolable de ingerir bebidas alcohólicas, a menudo asociado a cambios de ánimo o estados mixtos. Diferenciado del alcoholismo crónico por su carácter paroxístico y la ausencia de intoxicación continua.

**Rasgos requeridos**
- episodios intermitentes de compulsión alcohólica
- sensación de pérdida de control durante el episodio
- periodos de abstinencia completa entre episodios

**Marcador subjetivo:** “De repente siento que necesito beber como si me fuera la vida en ello; después puedo estar meses sin tomar”.
**Marcador conductual:** Búsqueda activa de alcohol, consumo excesivo en pocas horas, seguido de remordimiento y abstinencia.

**Sinónimos:** dipsomania _(clinical_bilingual)_; deseo patológico de alcohol _(historical)_; Binge Drinking _(social/moderno)_

> [!danger] Alertas
> - **historical_note:** Término en desuso. Se solapa con conceptos actuales como 'binge drinking', 'dependencia episódica' o 'trastorno por consumo de alcohol con patrón de episodios'.

**Notas docentes**
- Fue una categoría muy influyente en el movimiento de la templanza y en la psiquiatría forense del siglo XIX.
- Diferenciar su uso histórico (crisis periódicas de ingesta alcohólica impulsiva) de los criterios actuales de trastorno por consumo de alcohol o episodios maníacos con desinhibición.

**Trampas cognitivas**
- No debe confundirse con la dependencia al alcohol diaria continua.

**Ejemplos**
- _observation:_ Varón de 45 años que bebe de forma controlada durante meses, pero presenta episodios cada 2-3 meses en los que consume más de una botella de licor en pocas horas, con amnesia parcial y conductas desinhibidas.

**Codificación:** sin códigos
**Procedencia:** Marcé; Magnan; Psiquiatría francesa siglo XIX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### HIS_004 · Poriomanía

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (historical_precursor); DOM-10 Funciones cognitivas (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Tendencia irresistible y periódica a la fuga o deambulación, a menudo con vagabundeo sin propósito, a veces asociada a amnesia del episodio. Término utilizado por la escuela francesa (Legrand du Saulle, Magnan) para describir una forma de impulsión motora.

**Rasgos requeridos**
- impulso súbito a alejarse del entorno habitual
- deambulación prolongada sin meta clara
- puede acompañarse de amnesia o estado crepuscular

**Marcador subjetivo:** “De pronto siento que debo irme, caminar sin rumbo; no puedo evitarlo”.
**Marcador conductual:** Ausencias del hogar por horas o días, encontrado en lugares lejanos sin recordar cómo llegó.

**Sinónimos:** fuga impulsiva _(clinical_historical)_; deambulación patológica _(clinical_historical)_

**Exclusiones**
- [[#MEM_017 · Fuga disociativa]] Fuga disociativa: La poriomanía es un concepto histórico francés de impulsión motora a la deambulación; la fuga disociativa es el síndrome vigente con amnesia autobiográfica y posible cambio de identidad.

> [!danger] Alertas
> - **historical_note:** Término en desuso. Sus manifestaciones se incluyen hoy en fuga disociativa, trastorno de control de impulsos o episodios complejos parciales.

**Notas docentes**
- Se diferencia de la fuga disociativa por la ausencia de asunción de nueva identidad y por el componente de impulsividad irrefrenable.
- En la evaluación contemporánea, toda deambulación impulsiva súbita obliga a descartar fuga disociativa (MEM_017), automatismos epilépticos crepusculares (CNS_003) y manía aguda.

**Trampas cognitivas**
- No confundir con conductas de evitación fóbica o con deambulación en demencias.

**Ejemplos**
- _observation:_ Paciente que cada pocas semanas abandona su domicilio y camina durante horas, hasta ser encontrado en otra ciudad sin recordar bien cómo llegó, sin cambiar de nombre ni profesión.

**Codificación:** sin códigos
**Procedencia:** Magnan; Legrand du Saulle; Psiquiatría francesa siglo XIX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### HIS_005 · Ninfomanía / Satiriasis

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-12 Evaluación de riesgo (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Términos históricos (siglos XVIII-XIX) para describir un deseo sexual incontrolable, excesivo y patológico en mujeres (ninfomanía) y hombres (satiriasis). Considerados hoy dentro de los trastornos del control de impulsos o la hipersexualidad (compulsión sexual).

**Rasgos requeridos**
- deseo sexual intenso, recurrente e incontrolable
- conductas sexuales desinhibidas y repetitivas
- malestar o deterioro funcional

**Marcador subjetivo:** “No puedo dejar de pensar en sexo; necesito tener relaciones varias veces al día, aunque no quiera”.
**Marcador conductual:** Búsqueda constante de parejas sexuales, masturbación excesiva, uso de pornografía adictivo.

**Sinónimos:** hipersexualidad patológica _(clinical_modern)_; nymphomania / satyriasis _(clinical_bilingual)_

> [!danger] Alertas
> - **historical_note:** Términos en desuso por su carga moral y de género. En la CIE-11 el cuadro clínico vigente es el trastorno por comportamiento sexual compulsivo (6C72), dentro de los trastornos del control de impulsos.

**Notas docentes**
- La hipersexualidad puede ser secundaria a trastorno bipolar (manía), lesiones neurológicas, o trastorno del control de impulsos primario.
- Ante un incremento brusco de la conducta sexual en adulto mayor o sin antecedente afectivo, descartar lesión frontal/temporal, fármacos dopaminérgicos y episodio maníaco antes de atribuirlo a rasgo.

**Trampas cognitivas**
- Patologizar una libido alta normal; debe causar malestar o deterioro.

**Ejemplos**
- _observation:_ Mujer de 35 años que refiere: “Tengo que tener sexo varias veces al día, si no, siento una tensión insoportable; he perdido mi trabajo por faltar para buscar encuentros”.

**Codificación:** sin códigos
**Procedencia:** Esquirol; Krafft-Ebing; Psiquiatría clásica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### HIS_006 · Furor uterino

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-15 Fenomenología histórica y conceptos clásicos (obsolete_concept)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Antigua entidad nosológica que atribuía la ninfomanía a una supuesta enfermedad del útero. Término usado en la medicina hipocrática y hasta el siglo XIX. Carece de validez actual.

**Sinónimos:** furia uterina _(historical)_

> [!danger] Alertas
> - **historical_note:** Concepto obsoleto y sexista. Solo interés histórico.

**Notas docentes**
- Ilustra cómo teorías anatómicas erróneas influyeron en la psiquiatría.
- Concepto obsoleto y sesgado de género del siglo XIX; su utilidad actual es estrictamente historiográfica y no tiene validez descriptiva en el examen mental moderno.

**Codificación:** sin códigos
**Procedencia:** Hipócrates; Galeno; Medicina antigua

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### HIS_007 · Locura lúcida

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-15 Fenomenología histórica y conceptos clásicos (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Término de Ulysse Trélat (La folie lucide, 1861), heredero de la «manía sin delirio» de Pinel (1801), que describía a pacientes con conducta desordenada e impulsiva, sin alteración de las facultades intelectuales ni delirios. Precursor del trastorno antisocial de la personalidad y de los trastornos del control de impulsos.

**Rasgos requeridos**
- excitación o impulsividad patológica
- ausencia de delirio o alucinaciones claros
- preservación del juicio en áreas no afectadas

**Marcador conductual:** Arrebatos de furia, conductas criminales sin justificación delirante.

**Sinónimos:** folie lucide _(histórico)_; manía sin delirio _(clinical_historical)_; manie sans délire _(clinical_historical)_

**Exclusiones**
- [[#HIS_002 · Moral insanity]] Moral insanity: La locura lúcida (Pinel) enfatiza la conducta desordenada e impulsiva sin delirio ni deterioro intelectual; la moral insanity (Prichard) enfatiza la desviación afectivo-moral del carácter.

> [!danger] Alertas
> - **historical_note:** Término histórico. La línea conceptual va de la manía sin delirio de Pinel (1801) a la moral insanity de Prichard (1835) y a la folie lucide de Trélat (1861), y luego a los trastornos de personalidad.

**Notas docentes**
- Pinel observó que algunos pacientes en Bicêtre tenían furia pero razonaban bien.
- Pinel describió cuadros con preservación del juicio formal junto a descontrol afectivo/impulsivo; hoy estos síntomas se desglosan entre manía sin psicosis, impulsividad y trastornos de conducta.

**Codificación:** sin códigos
**Procedencia:** Pinel; Psiquiatría francesa siglo XVIII

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### HIS_008 · Esquizofrenia simple (concepto histórico)

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-15 Fenomenología histórica y conceptos clásicos (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Subtipo de esquizofrenia descrito por Diem (1903) e incorporado por Bleuler, que se caracterizaba por un inicio insidioso, predominio de síntomas negativos (abulia, anhedonia, retraimiento) sin episodios psicóticos francos. Eliminado de las clasificaciones modernas (DSM-5, CIE-11) por falta de especificidad y solapamiento con otros trastornos.

**Rasgos requeridos**
- síntomas negativos prominentes
- ausencia de delirios o alucinaciones claros
- curso progresivo

**Marcador conductual:** Aislamiento progresivo, descuido personal, pérdida de funcionalidad.

**Sinónimos:** simple schizophrenia _(clinical_bilingual)_

> [!danger] Alertas
> - **historical_note:** Categoría obsoleta. Los casos que se diagnosticaban así hoy suelen considerarse trastorno esquizotípico de la personalidad, trastorno depresivo mayor con síntomas negativos, o síndrome negativo primario.

**Notas docentes**
- Su eliminación refleja el cambio hacia criterios más operativos y la necesidad de síntomas positivos para el diagnóstico de esquizofrenia.
- En la clínica moderna, un deterioro funcional progresivo con síntomas negativos prominentes y sin psicosis previa obliga a descartar depresión mayor crónica, espectro autista o demencia frontotemporal.

**Codificación:** sin códigos
**Procedencia:** Bleuler; Psiquiatría clásica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### HIS_009 · Psicosis tóxica

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-15 Fenomenología histórica y conceptos clásicos (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Término usado por Kraepelin y Bonhoeffer para describir psicosis agudas secundarias a intoxicaciones, infecciones o trastornos metabólicos, caracterizadas por delirium, alucinaciones y desorganización. Actualmente se engloban en 'delirium', 'trastorno psicótico inducido por sustancias' o 'trastorno psicótico debido a enfermedad médica'.

**Rasgos requeridos**
- inicio agudo
- relación temporal con agente tóxico o infeccioso
- fluctuación del nivel de conciencia

**Sinónimos:** psicosis exógena _(historical)_

> [!danger] Alertas
> - **historical_note:** Término en desuso; reemplazado por diagnósticos más específicos (delirium, psicosis inducida).

**Notas docentes**
- Bonhoeffer describió las 'psicosis exógenas' como un grupo limitado de reacciones (delirium, amnesia, estupor, etc.) independientemente del agente causal.
- El legado de Bonhoeffer sigue vigente: ante cualquier psicosis de inicio agudo con desorientación o alucinaciones visuales, priorizar cribado tóxico-metabólico como si fuera un delirium.

**Codificación:** sin códigos
**Procedencia:** Kraepelin; Bonhoeffer; Psiquiatría alemana siglo XX

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### HIS_010 · Neurosis de angustia

- [ ] **Revisado por completo**

**Tipo:** concepto_historico · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-15 Fenomenología histórica y conceptos clásicos (historical_precursor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Término freudiano (1895) para describir un cuadro de ansiedad flotante, ataques de angustia, fobias y síntomas somáticos, atribuido a acumulación de tensión sexual no descargada. En las clasificaciones actuales se corresponde con el trastorno de ansiedad generalizada, el trastorno de pánico y las fobias.

**Rasgos requeridos**
- ansiedad crónica o paroxística
- síntomas somáticos (palpitaciones, sudoración)
- ausencia de causa orgánica

**Sinónimos:** anxiety neurosis _(clinical_bilingual)_

> [!danger] Alertas
> - **historical_note:** Término histórico; en CIE-11 y DSM-5 se utilizan categorías más específicas (trastorno de pánico, ansiedad generalizada, etc.).

**Notas docentes**
- Freud la distinguió de la 'neurastenia' (fatiga) y de la 'neurosis obsesiva'.
- En el examen mental actual, los cuadros agrupados antes bajo 'neurosis de angustia' se diferencian específicamente entre trastorno de pánico (AFF_031), ansiedad generalizada (AFF_007) y somatización.

**Codificación:** sin códigos
**Procedencia:** Freud; Psicoanálisis; Psiquiatría dinámica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## INS

### INS_001 · Anosognosia

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression); DOM-10 Funciones cognitivas (associated_sign)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Incapacidad total, a menudo de base neurológica estricta (lesiones parietales derechas o frontales), para reconocer un déficit físico o cognitivo evidente (ej. hemiplejia, ceguera). Por extensión en psiquiatría, la falta total de reconocimiento de la psicosis severa, atribuida a déficit neurocognitivo frontal primario más que a defensas psicológicas.

**Rasgos requeridos**
- imposibilidad de reconocer el déficit propio
- incorregible con evidencia en contra
- origen patofisiológico orgánico/neurobiológico presunto

**Marcador subjetivo:** El paciente niega el problema por completo. Un paciente con hemiplejia dirá: 'puedo mover mi brazo izquierdo perfectamente'.
**Marcador conductual:** Intentos de usar el miembro paralizado (resultando en caídas); en psicosis, negativa total a recibir tratamiento por 'no estar enfermo'.

**Sinónimos:** ausencia de insight nuclear _(clínico)_; falta de conciencia de enfermedad (neurológica) _(clínico)_

**Exclusiones**
- [[#INS_011 · Negación psicológica]] Negación psicológica: La negación psicológica protege de la angustia de estar enfermo; la anosognosia es una 'ceguera' cognitiva real al defecto, sin angustia asociada.
- [[#SELF_002 · Anosognosia cognitiva]] Anosognosia cognitiva: INS_001 designa la anosognosia general (neurológica y psiquiátrica); SELF_002 especifica el déficit de reconocimiento sobre funciones cognitivas en demencias.
- [[#INS_008 · Insight nulo]] Insight nulo: INS_001 abarca el desconocimiento de déficits neurológicos o clínicos generales; INS_008 evalúa la ausencia total de conciencia de enfermedad psiquiátrica.

> [!danger] Alertas
> - **safety_critical:** Descartar lesión neurológica focal (parietal derecha o frontal) o deterioro neurocognitivo; en contexto psiquiátrico predice baja adherencia y riesgo de abandono terapéutico.

**Notas docentes**
- Contrastar la negación del paciente con el déficit objetivable en la exploración neurológica o neuropsicológica (hemiplejia, hemianopsia, déficit cognitivo).
- Diferenciar de negación psicológica adaptativa y de insight nulo psiquiátrico (INS_008): la anosognosia estricta apunta a disfunción parietal derecha o frontal.

> [!note]- Marcadores computables (3)
> - `reconocimiento_deficit` (string)
> - `incorporacion_feedback` (string)
> - `escala_insight` (string)

**Codificación:** cie11: `MB21.2` Anosognosia · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### INS_003 · Egosintonía

- [ ] **Revisado por completo**

**Tipo:** distincion_clinica · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Cualidad de un síntoma, impulso, idea o rasgo patológico por la cual el paciente lo percibe como aceptable, familiar, justificado y no conflictivo con su propia identidad, valores y auto-esquema subyacente. Fundamental en trastornos de personalidad, delirios y anorexia nerviosa. Disminuye casi a cero el insight.

**Rasgos requeridos**
- concordancia entre el síntoma y la identidad del sujeto
- ausencia de conflicto interno
- justificación del síntoma

**Marcador subjetivo:** (En T. Obsesivo de la Personalidad): 'Soy perfeccionista porque las cosas se deben hacer bien; los demás son mediocres'.
**Marcador conductual:** Rechazo al cambio o tratamiento de ese rasgo, minimización del impacto en otros.

**Sinónimos:** sintonía con el ego _(clínico)_; ego-syntonic _(clínico)_

**Exclusiones**
- [[#INS_004 · Egodistonía]] Egodistonía: En la egodistonía el síntoma causa repulsión e incongruencia consigo mismo.

**Notas docentes**
- Preguntar si el síntoma o rasgo le genera conflicto interno o si lo percibe como parte valiosa, coherente y justificada de su identidad.
- La egosintonía reduce drásticamente la demanda espontánea de ayuda y la adherencia (anorexia nerviosa, trastornos de personalidad, delirios); clave en el pronóstico terapéutico.

> [!note]- Marcadores computables (2)
> - `conflicto_yo_sintoma` (string)
> - `justificacion` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### INS_004 · Egodistonía

- [ ] **Revisado por completo**

**Tipo:** distincion_clinica · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Cualidad de un síntoma, pensamiento o impulso psíquico que es experimentado por el sujeto como inaceptable, repelente, angustiante, fuera de su control y totalmente incongruente con su sistema de valores o identidad central. Clásico de verdaderas compulsiones (TOC) y fobias. Tiende a preservar el insight.

**Rasgos requeridos**
- conflicto masivo entre síntoma e identidad
- rechazo subjetivo del síntoma
- reconocimiento de irracionalidad

**Marcador subjetivo:** (En TOC): 'Tengo estos pensamientos blasfemos constantes que me asquean, soy una persona religiosa, quiero pararlos pero no puedo, esto no tiene sentido'.
**Marcador conductual:** Lucha activa contra el síntoma, búsqueda desesperada de tratamiento para eliminar 'eso', angustia visible secundaria.

**Sinónimos:** ego-dystonic _(clínico)_; alineación sintomática _(clínico)_

**Exclusiones**
- [[#INS_003 · Egosintonía]] Egosintonía: El opuesto fenoménico directo. Diferencia, por ejemplo, los pensamientos restrictivos del TOC (egodistónicos) de los de la Anorexia Nerviosa (egosintónicos).

**Notas docentes**
- Indagar el nivel de angustia, rechazo y lucha activa contra el pensamiento o impulso intrusivo ("sé que es absurdo pero no puedo evitarlo").
- Orienta a TOC, fobias o depresión con insight preservado (INS_004 ↔ INS_003); distinguir de pensamientos impuestos donde se pierde la autoría del yo.

> [!note]- Marcadores computables (3)
> - `conflicto_yo_sintoma` (string)
> - `lucha_anti_sintoma` (string)
> - `insight` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### INS_005 · Insight completo

- [ ] **Revisado por completo**

**Tipo:** capacidad · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Reconocimiento pleno de que los signos y síntomas forman parte de una enfermedad, con comprensión de factores contribuyentes y cooperación terapéutica.

**Rasgos requeridos**
- reconocimiento de enfermedad
- atribución interna de síntomas
- disposición a tratamiento

**Marcador subjetivo:** El paciente expresa que su estado es parte de un trastorno y acepta ayuda.
**Marcador conductual:** Colabora con la evaluación y sigue recomendaciones de tratamiento.

**Sinónimos:** insight total _(clinical)_

**Exclusiones**
- [[#INS_008 · Insight nulo]] Insight nulo: Diferenciación necesaria por gradiente de conciencia de enfermedad.

> [!danger] Alertas
> - **clinical_warning:** El insight completo es un factor pronóstico favorable; su ausencia (insight parcial o ausente) obliga a evaluar adherencia y riesgo.
> - **diagnostic_warning:** Diferenciar de 'conocimiento intelectual' sin aceptación emocional.

**Notas docentes**
- El insight completo incluye comprensión intelectual y aceptación emocional del trastorno.
- Evitar confundir la mera repetición verbal de un diagnóstico ('tengo depresión porque me lo dijo el médico', insight intelectual) con la integración emocional y adherencia real al tratamiento.

**Trampas cognitivas**
- Asumir insight completo solo por cumplimiento momentáneo en urgencias.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### INS_006 · Insight emocional

- [ ] **Revisado por completo**

**Tipo:** distincion_clinica · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (baseline_reference)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** El grado más alto y curativo de conciencia de enfermedad. El paciente no solo reconoce intelectualmente su padecimiento y sus síntomas causados por éste, sino que asimila emocionalmente este hecho, lo que produce una modificación terapéutica en su actitud vital, conducta y manejo de los síntomas.

**Rasgos requeridos**
- reconocimiento cognitivo de la enfermedad
- resonancia afectiva proporcional
- modificación conductual (adherencia)

**Marcador subjetivo:** 'Entiendo que mi mente me juega trampas cuando estoy maníaco; ahora reconozco esos arranques de energía y sé que debo pedir ayuda inmediata'.
**Marcador conductual:** Adherencia completa, auto-monitoreo de síntomas prodrómicos, anticipación de recaídas.

**Sinónimos:** insight verdadero _(clínico)_; insight grado 6 _(clínico)_; conciencia plena _(clínico)_

**Exclusiones**
- [[#INS_007 · Insight intelectual]] Insight intelectual: El insight intelectual falla en la traducción conductual y afectiva.

**Notas docentes**
- Observar si la comprensión de enfermedad se traduce en cambios reales de conducta, autocuidado, prevención de recaídas y alianza terapéutica.
- Diferenciar de insight intelectual (INS_007): aquí la asimilación afectiva modifica la actitud vital, no es mera repetición verbal del diagnóstico.

> [!note]- Marcadores computables (3)
> - `integracion_emocional` (string)
> - `modificacion_conducta` (string)
> - `escala_insight` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### INS_007 · Insight intelectual

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** El paciente es capaz de articular racionalmente que tiene una enfermedad mental y que sus síntomas derivan de ella (es capaz de 'repetir' el diagnóstico del médico), pero este conocimiento no se traduce en un cambio emocional ni altera su comportamiento ante los síntomas.

**Rasgos requeridos**
- reconocimiento teórico del diagnóstico
- incapacidad para aplicar este conocimiento a la conducta
- disociación intelecto-afecto

**Marcador subjetivo:** 'El médico dice que tengo esquizofrenia y que las voces son mi cerebro fallando. Supongo que es verdad. (Pausa) Pero me dijeron que cruzara la calle corriendo...'
**Marcador conductual:** Adherencia irregular; verbalmente cooperador en consulta pero conductualmente guiado por la patología en casa.

**Sinónimos:** insight puramente cognitivo _(clínico)_; insight grado 4/5 _(clínico)_

**Exclusiones**
- [[#INS_006 · Insight emocional]] Insight emocional: El insight intelectual es 'saber sin sentir'; el emocional es la verdadera integración de ese conocimiento.
- [[#INS_009 · Insight parcial]] Insight parcial: En el insight intelectual el paciente repite racionalmente el diagnóstico sin cambio conductual; en el insight parcial reconoce solo algunos síntomas o los atribuye a causas ajenas.

**Notas docentes**
- Preguntar cómo explica su ingreso o tratamiento y observar si recita términos médicos sin modificar conductas de riesgo ni adherencia real.
- Trampa clínica frecuente: asumir buena conciencia de enfermedad solo porque el paciente conoce su diagnóstico verbalmente.

> [!note]- Marcadores computables (2)
> - `conocimiento_intelectual` (string)
> - `aplicacion_conductual` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### INS_008 · Insight nulo

- [ ] **Revisado por completo**

**Tipo:** capacidad · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Negación total de enfermedad mental o problemas, con atribución externa de los síntomas y rechazo o desconocimiento de la necesidad de tratamiento (evaluado en las tres dimensiones de David: reconocimiento de enfermedad, atribución de síntomas y necesidad de tratamiento; incluye la conceptualización neurobiológica de anosognosia psicótica).

**Rasgos requeridos**
- negación de enfermedad
- atribución externa de experiencias
- rechazo del tratamiento

**Marcador subjetivo:** El paciente afirma no estar enfermo y justifica los síntomas por causas externas reales.
**Marcador conductual:** Se opone a la evaluación o tratamiento y no reconoce preocupaciones del entorno.

**Sinónimos:** anosognosia psiquiátrica _(clinical)_; ausencia de insight psiquiátrico _(clínico)_; anosognosia psicótica _(clínico)_

**Exclusiones**
- [[#INS_005 · Insight completo]] Insight completo: Diferenciación necesaria por gradiente de conciencia de enfermedad.
- [[#INS_009 · Insight parcial]] Insight parcial: En el insight parcial existe reconocimiento incompleto de síntomas o necesidad de ayuda; en el insight nulo la negación de la enfermedad y la atribución externa son totales.
- [[#INS_001 · Anosognosia]] Anosognosia: INS_001 designa el constructo general (neurológico y psiquiátrico) de desconocimiento de déficit; INS_008 se centra en la ausencia total de conciencia de enfermedad psiquiátrica.

> [!danger] Alertas
> - **safety_critical:** El insight nulo (o anosognosia psicótica) es uno de los principales predictores de baja adherencia, recaída, hospitalización involuntaria y cronicidad; planificar seguimiento estrecho y red de apoyo.

**Notas docentes**
- Explorar discrepancia entre relato del paciente y reportes colaterales.
- Diferenciar de la negación psicológica (INS_011) observando si hay angustia defensiva al confrontar el déficit, y de la anosognosia neurológica (INS_001) en déficits motores o mnésicos focales.

**Trampas cognitivas**
- Confundir desconfianza situacional con anosognosia estructurada.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### INS_009 · Insight parcial

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Estado intermedio donde el sujeto reconoce que algunos de sus síntomas o cambios conductuales son anormales, pero los atribuye a causas externas ajenas a una enfermedad mental (ej. mal de ojo, estrés extremo, complots, virus físico), o reconoce la enfermedad pero niega los síntomas principales.

**Rasgos requeridos**
- reconocimiento de anormalidad parcial
- atribución causal errónea
- fluctuación

**Marcador subjetivo:** 'Sé que estoy más agitado y veo sombras, pero eso es por el estrés del trabajo que me quieren sacar', 'Tengo nervios, pero la persecución psíquica de mi vecino es real'.
**Marcador conductual:** Puede aceptar ciertas medicaciones ('para dormir' o 'para los nervios') pero rechaza las indicadas para sus síntomas nucleares.

**Sinónimos:** conciencia de enfermedad oscilante _(clínico)_; insight grado 2/3 _(clínico)_

**Exclusiones**
- [[#INS_007 · Insight intelectual]] Insight intelectual: El intelectual reconoce la enfermedad teóricamente pero falla en aplicarla a sus acciones.

**Notas docentes**
- Desglosar las tres dimensiones de David (reconocimiento de trastorno, atribución de síntomas y necesidad de tratamiento) para ubicar qué falla.
- Útil para diseñar psicoeducación dirigida: el paciente puede aceptar "estrés o nervios" y medicación sintomática aun negando el diagnóstico psicótico.

> [!note]- Marcadores computables (3)
> - `reconocimiento_anormalidad` (string)
> - `atribucion_causal` (string)
> - `escala_insight` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### INS_010 · Depresión postpsicótica

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-wig (verificacion de literatura y fuentes primarias).

**Definición.** Episodio depresivo que aparece tras la remisión de un brote psicótico agudo, al recuperarse el insight sobre el desajuste con la realidad y las pérdidas sufridas; conlleva riesgo suicida crítico y no debe confundirse con síntomas negativos.

**Rasgos requeridos**
- adquisición de insight rápida tras episodio psicótico
- angustia masiva secundaria
- riesgo afectivo severo derivado

**Marcador subjetivo:** '¿Qué he hecho? ¿Cómo pude creer eso? ¡Arruiné mi familia persiguiendo fantasmas!'
**Marcador conductual:** Aislamiento súbito coincidente con remisión de síntomas positivos, llanto, culpa, alto riesgo suicida de transición.

**Sinónimos:** noesis de recuperación _(fenomenológico)_; insight post-brote disparado _(clínico)_; depressive post-psychotic shift _(clínico)_

**Exclusiones**
- [[#AFF_013 · Depresión]] Depresión: La condición afectiva en este fenómeno está mecánicamente ligada a la adquisición del insight.

> [!danger] Alertas
> - **suicide_risk:** La noesis de recuperación (insight súbito tras un brote psicótico) precipita con frecuencia episodio depresivo post-psicótico y riesgo suicida; evaluar ideación, plan y medios, y monitorizar en las semanas posteriores.

**Notas docentes**
- Vigilar la transición tras la remisión de psicosis aguda cuando el paciente toma conciencia súbita de lo ocurrido y de sus pérdidas o actos del brote.
- Momento de altísimo riesgo de depresión postpsicótica y suicidio; diferenciar de síntomas negativos (sin tristeza ni culpa) y evaluar ideación autolítica activamente.

> [!note]- Marcadores computables (2)
> - `insight_reciente` (string)
> - `suicidio_riesgo` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### INS_011 · Negación psicológica

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-11 Juicio e insight (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Firmado en emd-nad (creacion de termino B).

**Definición.** Mecanismo de defensa o rechazo afectivo mediante el cual el paciente minimiza, evita o niega una realidad clínica dolorosa o amenazante pese a conservar la capacidad cognitiva para registrarla.

**Rasgos requeridos**
- rechazo o minimización del problema clínico o sus consecuencias
- preservación de la capacidad cognitiva básica de comprensión
- reactividad emocional (angustia, irritabilidad o evitación) ante la confrontación

**Marcador subjetivo:** El paciente expresa que 'no es para tanto' o cambia de tema con incomodidad cuando se mencionan datos objetivos.
**Marcador conductual:** Evitación de pruebas o citas, respuestas defensivas y malestar visible al confrontar consecuencias reales.

**Sinónimos:** negación defensiva _(clínico)_; denial _(clínico)_

**Exclusiones**
- [[#INS_001 · Anosognosia]] Anosognosia: La anosognosia es una incapacidad neurocognitiva genuina para registrar el déficit, sin angustia defensiva; la negación psicológica protege de la angustia.
- [[#INS_008 · Insight nulo]] Insight nulo: En el insight nulo psicótico falta atribución patológica por convicción delirante o déficit primario; la negación es un rechazo afectivo-defensivo.

**Notas docentes**
- Explore cómo reacciona el paciente ante pruebas objetivas o consecuencias concretas: en la negación aparece angustia, irritabilidad o evitación defensiva al confrontar el dato.
- No confundir con INS_001 Anosognosia ni con INS_008 Insight nulo: el paciente en negación percibe la amenaza emocional y se defiende de ella, mientras que en la anosognosia hay una falta genuina de registro del déficit.

**Codificación:** sin códigos
**Procedencia:** Freud; Amador; psicopatologia_general

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## JUD

### JUD_001 · Juicio

- [ ] **Revisado por completo**

**Tipo:** capacidad · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Capacidad para comprender situaciones, evaluar riesgos y prever consecuencias antes de decidir o actuar.

**Rasgos requeridos**
- comprensión de la situación
- evaluación de riesgos
- anticipación de consecuencias

**Marcador subjetivo:** El paciente explica cómo decidiría ante escenarios hipotéticos cotidianos.
**Marcador conductual:** Respuestas adecuadas o desajustadas a dilemas simples como encontrar una carta sellada o percibir humo en un cine.

**Sinónimos:** juicio _(clínico)_

**Exclusiones**
- [[#JUD_002 · Juicio de realidad]] Juicio de realidad: JUD_001 evalúa el juicio práctico y social (prever riesgos y consecuencias); JUD_002 evalúa la diferenciación entre mundo interno y realidad externa.

> [!danger] Alertas
> - **clinical_warning:** El juicio alterado puede reflejar psicosis, demencia, delirium o trastorno de personalidad; evaluar riesgo de daño.
> - **diagnostic_warning:** Diferenciar de juicio culturalmente diferente o de decisiones vitales no patológicas.

**Notas docentes**
- Registrar la lógica de la respuesta más que la literalidad.
- Evaluar con escenarios cotidianos concretos (qué haría si huele a gas, manejo de dinero o medicación) distinguiendo juicio práctico, juicio social y juicio de realidad (JUD_002).

**Trampas cognitivas**
- Interpretar respuestas culturalmente distintas como juicio pobre sin contexto.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### JUD_002 · Juicio de realidad

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-11 Juicio e insight (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 9 emd-y9e (CNT/INS/JUD/SELF): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Capacidad psíquica para distinguir entre los estímulos que provienen del mundo externo y los que provienen del mundo interno (pensamientos, fantasías), permitiendo una adaptación adecuada a las normas sociales y la lógica común.

**Rasgos requeridos**
- distinción yo/no-yo
- reconocimiento de la irrealidad de percepciones falsas
- congruencia con la realidad objetiva compartida

**Marcador subjetivo:** Incapacidad para dudar de la veracidad de una alucinación o un pensamiento delirante.
**Marcador conductual:** Conducta desorganizada o temeraria basada en premisas falsas que el paciente no puede corregir ante la evidencia.

**Sinónimos:** prueba de realidad _(clínico)_; sentido de la realidad _(clínico)_

**Exclusiones**
- [[#JUD_001 · Juicio]] Juicio: El juicio de realidad distingue lo interno de lo externo (criterio de psicosis); el juicio general refiere la capacidad práctica de valorar situaciones y consecuencias.

> [!danger] Alertas
> - **diagnostic_critical:** La pérdida del juicio de realidad es el criterio fundamental para definir el estado psicótico.

**Notas docentes**
- El juicio puede estar 'conservado', 'debilitado' o 'perdido'.
- No es lo mismo que 'insight' (conciencia de enfermedad), aunque están relacionados.

**Codificación:** snomed_ct:
**Procedencia:** Jaspers; Freud; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## MEM

### MEM_001 · Alteración de conciencia

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-01 Conciencia y orientación (primary_expression); DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por correccion de domain_links en Fase 2 de emd-l40; contenido clinico nuclear sin cambios.

**Definición.** Desviación del estado de vigilia lúcida con compromiso cuantitativo o cualitativo de la conciencia.

**Rasgos requeridos**
- presencia clínica de alteración de conciencia
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador conductual:** Se explora por nivel de vigilia y orientación; variable desde somnolencia leve hasta ausencia de respuesta.

**Sinónimos:** alteración de conciencia _(clínico)_

> [!danger] Alertas
> - **safety_critical:** La alteración de conciencia es un signo de alarma; descartar delirium (6D70), hipoglucemia, TCE (NA07) y tóxico (6C40).
> - **clinical_warning:** No atribuir a causa psiquiátrica sin descartar organicidad.

**Notas docentes**
- Exploración: valorar orientación, atención y respuesta a estímulos.
- Diferencial: la alteración de conciencia es un signo de alarma; la somnolencia fisiológica cede con el descanso.

**Trampas cognitivas**
- Confundir con somnolencia fisiológica.
- Atribuir a un cuadro psiquiátrico primario sin descartar hipoglucemia, hipoxia, sepsis o delirium.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_002 · Amnesia anterógrada

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Incapacidad para consolidar nuevos recuerdos tras el evento causal (traumatismo, anoxia, lesión límbica), con memoria remota relativamente preservada. El umbral de codificación está elevado o es inaccesible.

**Rasgos requeridos**
- inicio identificable
- preservación de memoria remota relativa
- incapacidad de aprendizaje de nueva información

**Marcador subjetivo:** El paciente no recuerda lo ocurrido momentos antes. Puede preguntar lo mismo repetidamente sin awareness de haberlo preguntado ya.
**Marcador conductual:** Pruebas de memoria inmediata y diferida anormales (RAVLT, WMS-IV); aprendizaje verbal y visuoespacial abolido.

**Sinónimos:** amnesia de fijación _(clínico)_; incapacidad de consolidar _(clínico)_; goldfish memory (coloquial) _(clínico)_

**Exclusiones**
- [[#MEM_007 · Amnesia retrógrada]] Amnesia retrógrada: La anterógrada afecta información post-lesión; la retrógrada afecta información pre-lesión.
- [[#COG_002 · Confabulación]] Confabulación: La confabulación es un fenómeno acompañante, no la amnesia en sí.

**Notas docentes**
- Evaluar con registro y evocación diferida de 3 a 5 palabras tras distracción (5 minutos) además de memoria de hechos recientes cotidianos.
- Diferenciar de déficit atencional severo (el paciente ni siquiera registra la información) y de amnesia anterógrada disociativa (MEM_003).

> [!note]- Marcadores computables (4)
> - `memoria_inmediata` (string)
> - `memoria_diferida` (string)
> - `aprendizaje_nueva_info` (string)
> - `memoria_remota` (string)

**Codificación:** cie11: `MB21.10` Anterograde amnesia · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_003 · Amnesia anterógrada disociativa

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Incapacidad de consolidar nueva información que mimetiza la amnesia orgánica pero sin sustrato neurológico identificable. Aparece típicamente en contextos de trauma agudo o estrés extremo.

**Rasgos requeridos**
- ausencia de lesión orgánica demostrable
- inicio relacionado a evento estresante
- patrón inconsistente con amnesias orgánicas

**Marcador subjetivo:** El paciente refiere no recordar lo que ocurrió, pero pruebas de priming implícito revelan procesamiento de la información.
**Marcador conductual:** Variabilidad inconsistente con lesión neurológica; buenos resultados en pruebas de memoria implícita.

**Sinónimos:** amnesia funcional anterógrada _(clínico)_; amnesia conversiva _(clínico)_

**Exclusiones**
- [[#MEM_002 · Amnesia anterógrada]] Amnesia anterógrada: La disociativa carece de sustrato neurológico y muestra inconsistencias en perfil de errores.
- [[#MEM_002 · Amnesia anterógrada]] Amnesia anterógrada: MEM_002 corresponde a amnesia anterógrada de base orgánica/neurológica; MEM_003 es un cuadro funcional/disociativo sin lesión estructural.
- [[#MEM_004 · Amnesia disociativa]] Amnesia disociativa: La amnesia disociativa típica es retrógrada/autobiográfica; MEM_003 compromete específicamente la consolidación anterógrada.

**Notas docentes**
- Explorar relación temporal con trauma agudo y discrepancias entre pruebas formales y desempeño funcional espontáneo en entrevista.
- Descartar siempre causa orgánica (TCE, hipoxia, amnesia global transitoria, intoxicación por benzodiacepinas) antes de asumir mecanismo disociativo.

> [!note]- Marcadores computables (3)
> - `memoria_implicita` (string)
> - `lesion_organica` (string)
> - `inicio_estresante` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_004 · Amnesia disociativa

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 7B emd-y9e (MEM_*): revisados risk_weight, core, CIE-11, DOM-01, exclusions y alerts

**Definición.** Incapacidad para recordar información autobiográfica importante, típicamente de naturaleza traumática o estresante, que no puede explicarse por el olvido ordinario ni por una enfermedad médica.

**Rasgos requeridos**
- presencia clínica de amnesia disociativa
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Tengo un hueco en la memoria: no consigo recordar nada de lo que pasó durante esos días.
**Marcador conductual:** Se observan signos conductuales coherentes con amnesia disociativa en contexto clínico.

**Sinónimos:** amnesia disociativa _(clínico)_; amnesia psicógena _(clínico)_; amnesia postraumática funcional _(clínico)_

**Exclusiones**
- [[#MEM_002 · Amnesia anterógrada]] Amnesia anterógrada: La amnesia anterógrada orgánica impide consolidar recuerdos nuevos por lesión neurológica; la amnesia disociativa bloquea el acceso a recuerdos autobiográficos generalmente traumáticos.
- [[#MEM_007 · Amnesia retrógrada]] Amnesia retrógrada: La amnesia retrógrada orgánica sigue el gradiente de Ribot tras una noxa neurológica; la disociativa es selectiva para información autobiográfica/traumática.
- [[#MEM_017 · Fuga disociativa]] Fuga disociativa: La fuga disociativa añade desplazamiento físico inesperado y confusión o asunción de nueva identidad a la amnesia disociativa.

> [!danger] Alertas
> - **clinical_warning:** Descartar amnesia orgánica (6D72), TCE (NA07) y epilepsia (8A60) antes de atribuir a disociación.
> - **diagnostic_warning:** No acusar de simulación; la amnesia disociativa es inconsciente.

**Notas docentes**
- Exploración: preguntar por 'vacíos' en la memoria de eventos traumáticos.
- Diferencial: la amnesia disociativa es inconsciente; la simulación es voluntaria.

**Trampas cognitivas**
- Confundir con simulación (no es voluntaria).
- Diagnosticar amnesia disociativa sin descartar traumatismo craneal, crisis epilépticas o amnesia global transitoria.

**Codificación:** cie11: `6B61` Dissociative amnesia https://id.who.int/icd/entity/1410185121 · snomed_ct:
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_005 · Amnesia global transitoria

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** cluster · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-wig (verificacion de literatura y fuentes primarias).

**Definición.** Episodio agudo, autolimitado (< 24 h, típicamente 4-8 h) de amnesia anterógrada y retrógrada intensa, con identidad preservada. El paciente formula repetidamente las mismas preguntas. Su etiología exacta no está establecida (se han propuesto mecanismos vasculares/venosos, migrañosos y epilépticos).

**Rasgos requeridos**
- duración < 24 horas
- identidad preservada
- preguntas repetitivas
- ausencia de déficits focales
- sin pérdida de conciencia

**Marcador subjetivo:** El paciente no sabe dónde está ni qué hizo las últimas horas. Pregunta repetidamente '¿qué hago aquí?' sin retener la respuesta.
**Marcador conductual:** Cuestionamiento repetitivo, deambulación confusa, sin déficits neurológicos focales acompañantes.

**Sinónimos:** AGT _(clínico)_; transient global amnesia _(clínico)_; TGA _(clínico)_

**Exclusiones**
- [[#MEM_004 · Amnesia disociativa]] Amnesia disociativa: La AGT tiene base neurológica transitoria, duración autolimitada (< 24 h) y preservación de identidad personal; la amnesia disociativa suele asociarse a trauma psíquico.
- [[#MEM_011 · Delirium]] Delirium: En AGT no hay fluctuación de conciencia ni inatención global.
- [[#MEM_030 · Amnesia por intoxicación]] Amnesia por intoxicación: La amnesia global transitoria ocurre sin intoxicación aguda y cursa con perplejidad y preguntas repetitivas; la amnesia por intoxicación es secundaria a consumo reciente.

**Notas docentes**
- Confirmar preservación de identidad personal, preguntas repetitivas ("¿dónde estoy?") y resolución completa en menos de 24 horas sin déficit focal.
- Diferenciar de amnesia epiléptica transitoria (episodios breves y recurrentes), delirium (MEM_011) y fuga disociativa (MEM_017, donde sí se pierde la identidad).

> [!note]- Marcadores computables (4)
> - `duración<24h` (string)
> - `identidad` (string)
> - `focal_deficit` (string)
> - `preguntas_repetitivas` (string)

**Codificación:** cie11: `MB21.12` Transient global amnesia · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_007 · Amnesia retrógrada

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Pérdida de recuerdos almacenados antes del evento causal. Típicamente adopta el gradiente temporal de Ribot: los recuerdos más recientes se pierden primero y los más remotos son los más resistentes.

**Rasgos requeridos**
- pérdida de información previa al evento
- gradiente temporal (Ribot)
- sin nueva amnesia anterógrada obligatoria

**Marcador subjetivo:** El paciente no recuerda episodios de su vida pasada. Puede reconocer a familiares pero no recordar eventos específicos con ellos.
**Marcador conductual:** Falla en preguntas de memoria autobiográfica; fallos en memoria semántica en casos severos.

**Sinónimos:** pérdida de recuerdos previos _(clínico)_; amnesia histórica _(clínico)_

**Exclusiones**
- [[#MEM_002 · Amnesia anterógrada]] Amnesia anterógrada: La retrógrada afecta el pasado; la anterógrada el futuro post-lesión.
- [[#MEM_004 · Amnesia disociativa]] Amnesia disociativa: La retrógrada orgánica tiene causa neurológica demostrable; la disociativa responde a trauma psíquico.

**Notas docentes**
- Explorar recuerdos autobiográficos previos al evento evaluando si sigue el gradiente de Ribot (se pierden primero los más recientes).
- Un gradiente invertido (pérdida de recuerdos remotos con preservación de recientes o amnesia selectiva de identidad) orienta a amnesia disociativa (MEM_004).

> [!note]- Marcadores computables (3)
> - `memoria_autobiografica` (string)
> - `gradiente_temporal` (string)
> - `memoria_semantica` (string)

**Codificación:** cie11: `MB21.11` Retrograde amnesia · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_008 · Confabulación espontánea

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Producción involuntaria e inconsciente de recuerdos falsos o distorsionados para llenar lagunas mnésicas, sin intención de engañar. El paciente cree en la veracidad de sus relatos. Clásicamente asociado al síndrome de Korsakoff.

**Rasgos requeridos**
- producción sin intención de engaño
- creencia del paciente en sus relatos
- relación con amnesia subyacente

**Marcador subjetivo:** El paciente relata eventos plausibles pero falsos; niega tener problemas de memoria.
**Marcador conductual:** Historias espontáneas no solicitadas con errores factuales verificables; consistencia interna variable.

**Sinónimos:** confabulación provista _(clínico)_; falsificación retrospectiva inconsciente _(clínico)_

**Exclusiones**
- [[#MEM_009 · Confabulación provocada]] Confabulación provocada: La espontánea emerge sin ser elicitada; la provocada aparece en respuesta a preguntas directas.
- [[#MEM_029 · Pseudología fantástica]] Pseudología fantástica: En la confabulación no hay intención de engaño ni beneficio secundario.
- [[#COG_002 · Confabulación]] Confabulación: COG_002 designa el fenómeno general de confabulación; MEM_008 especifica su forma espontánea no solicitada.

**Notas docentes**
- Observar si el paciente produce relatos fantásticos o inverosímiles sin provocación y con plena convicción de veracidad.
- Diferenciar de mentira patológica (pseudología fantástica) y de delirios estructurados: la confabulación varía de una entrevista a otra y rellena lagunas mnésicas orgánicas.

> [!note]- Marcadores computables (3)
> - `intencion_engano` (string)
> - `amnesia_subyacente` (string)
> - `critica` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_009 · Confabulación provocada

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Producción de recuerdos falsos en respuesta a preguntas directas o sugestión externa, sin intención de engaño. Fenómeno normal bajo hipnosis o sugestión intensa; patológico en contexto de amnesia orgánica.

**Rasgos requeridos**
- elicitada por pregunta directa
- respuesta incorrecta a demanda mnémica
- sin intención de engaño

**Marcador subjetivo:** Al preguntar al paciente sobre eventos específicos, ofrece respuestas plausibles pero incorrectas.
**Marcador conductual:** Respuestas incorrectas a preguntas de orientación o episódicas; sin corrección ante feedback.

**Sinónimos:** confabulación por sugestión _(clínico)_; confabulación elicitada _(clínico)_

**Exclusiones**
- [[#MEM_008 · Confabulación espontánea]] Confabulación espontánea: La provocada requiere estimulación externa; la espontánea emerge sin ella.
- [[#COG_002 · Confabulación]] Confabulación: COG_002 designa el fenómeno general; MEM_009 especifica la confabulación desencadenada ante preguntas directas.

**Notas docentes**
- Detectar respuestas plausibles pero falsas cuando el paciente intenta responder preguntas directas sobre eventos recientes que no recuerda.
- Diferenciar de confabulación espontánea (MEM_008, más grave y asociada a daño frontal o Korsakoff) y de sugestibilidad normal bajo presión del entrevistador.

> [!note]- Marcadores computables (3)
> - `elicitada` (string)
> - `correccion_con_feedback` (string)
> - `amnesia_subyacente` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_010 · Criptomnesia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Fenómeno por el cual el sujeto recuerda como propio y original algo que en realidad había visto, leído o escuchado previamente, sin conciencia de la fuente. No es plagio intencional. Puede ocurrir en sujetos sanos bajo carga cognitiva alta.

**Rasgos requeridos**
- atribución de creación original a material ajeno previo
- ausencia de conciencia de la fuente
- sin intención de plagio

**Marcador subjetivo:** El paciente presenta una idea o historia como propia sin saber que la leyó o escuchó antes.
**Marcador conductual:** Relatos o producciones que coinciden con material conocido sin reconocimiento de la fuente.

**Sinónimos:** memory illusion _(clínico)_; plagio inconsciente _(clínico)_; cryptomnesia _(clínico)_

**Diferencial**
- Plagio consciente: El plagio implica conocimiento de la fuente e intención de apropiación; la criptomnesia carece de ambos.

**Notas docentes**
- Explorar si el paciente reconoce al confrontarlo suavemente que la idea o relato pudo originarse en una lectura, conversación o sueño previo.
- Diferenciar de plagio intencional (hay ausencia de engaño consciente) y de confabulación orgánica; suele ocurrir en personas sanas o bajo sobrecarga cognitiva.

> [!note]- Marcadores computables (3)
> - `fuente_externa` (string)
> - `atribucion_propia` (string)
> - `intencion_plagio` (string)

**Codificación:** cie11: `MB21.Y`
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_011 · Delirium

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** cluster · **Riesgo:** 3 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-01 Conciencia y orientación (primary_expression); DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por correccion de domain_links en Fase 2 de emd-l40; contenido clinico nuclear sin cambios.

**Definición.** Síndrome neurocognitivo agudo caracterizado por alteración de la atención y de la conciencia del entorno, inicio agudo y curso fluctuante. Requiere evidencia de una causa médica, tóxica o de abstinencia, a menudo multifactorial y que no siempre llega a identificarse. Criterios DSM-5: alteración de la atención y la conciencia + alteración cognitiva adicional + inicio agudo y fluctuación + evidencia de causa fisiológica.

**Rasgos requeridos**
- inatención prominente
- inicio agudo (horas a días)
- fluctuación diurna
- causa médica subyacente
- curso reversible si se trata la causa

**Marcador conductual:** Fluctuación de conciencia, agitación o somnolencia, alucinaciones visuales, desorientación, dificultad para mantener atención. En grados leves puede referir confusión o extrañeza; en graves no es evaluable.

**Sinónimos:** síndrome confusional agudo _(clínico)_; estado confusional agudo _(clínico)_; encefalopatía metabólica _(clínico)_; acute confusional state _(clínico)_

**Exclusiones**
- [[#MOT_012 · Agitación psicomotora]] Agitación psicomotora: El delirium es un síndrome confusional agudo con alteración fluctuante de atención y conciencia; la agitación psicomotora puede ser solo una manifestación conductual.

**Diferencial**
- Demencia: La demencia es crónica, progresiva; el delirium es agudo y fluctuante.
- Esquizofrenia: En esquizofrenia no hay fluctuación de conciencia ni causa médica aguda.

> [!danger] Alertas
> - **medical_emergency:** Urgencia médica: identificar y tratar la causa orgánica subyacente; monitorizar signos vitales y nivel de conciencia.

**Notas docentes**
- Evaluar atención con pruebas simples (meses del año al revés, dígitos), inicio agudo en horas o días y fluctuación clínica entre turnos.
- Urgencia médica: buscar causas tratables (infección, fármacos anticolinérgicos, abstinencia, desequilibrio hidroelectrolítico) y no atribuir a demencia o psicosis primaria.

> [!note]- Marcadores computables (5)
> - `CAM` (string)
> - `atencion` (string)
> - `inicio` (string)
> - `fluctuacion` (string)
> - `causa_medica` (string)

**Codificación:** cie11: `6D70` · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_012 · Déjà senti

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Sensación de haber tenido anteriormente un estado emocional o pensamiento exacto al presente, sin referencia a un evento específico exterior. Más interno y emocional que el déjà vu (que es perceptivo-situacional). Descrito por Jackson en epilepsia temporal.

**Rasgos requeridos**
- familiaridad del estado interno (no perceptivo)
- sin referencia a evento externo
- breve duración

**Marcador subjetivo:** El paciente describe: 'esta sensación interna, este pensamiento exacto, lo he tenido antes', sin poder ubicarlo en un momento o lugar.
**Marcador conductual:** Frecuentemente asociado a aura epiléptica temporal; difícil de objetivar conductualmente.

**Sinónimos:** ya sentido _(clínico)_; familiaridad emocional espuria _(clínico)_

**Exclusiones**
- [[#MEM_013 · Déjà vu]] Déjà vu: El déjà senti es interno/emocional; el déjà vu es perceptivo-situacional (la escena exterior).

**Notas docentes**
- Preguntar si la sensación de familiaridad recae sobre una emoción o pensamiento interno ("sentí exactamente esto antes") más que sobre una escena externa.
- Diferenciar de déjà vu (MEM_013, perceptivo-situacional); si es frecuente, breve y estereotipado, investigar aura de epilepsia del lóbulo temporal.

> [!note]- Marcadores computables (3)
> - `familiaridad_interna` (string)
> - `referencia_evento_externo` (string)
> - `epilepsia_temporal` (string)

**Codificación:** cie11: `MB21.Y`
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_013 · Déjà vu

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Sensación subjetiva intensa de haber experimentado antes la situación presente, con conciencia simultánea de que es imposible. Transitorio (segundos). Patológico cuando es frecuente, intenso o prolongado (epilepsia temporal, despersonalización).

**Rasgos requeridos**
- familiaridad espuria ante situación nueva
- conciencia de imposibilidad
- transitoriedad
- sin pérdida de conciencia

**Marcador subjetivo:** El paciente reporta: 'tengo la sensación de que esto ya ocurrió antes, aunque sé que es la primera vez'.
**Marcador conductual:** Puede interrumpir conducta; si frecuente, descartar aura epiléptica o depersonalización.

**Sinónimos:** ya visto _(clínico)_; déjà vécue (ya vivido) _(clínico)_; sensación de familiaridad espuria _(clínico)_

**Exclusiones**
- [[#MEM_019 · Jamais vu]] Jamais vu: El jamais vu es la extrañeza de lo conocido; el déjà vu es la familiaridad de lo nuevo.
- [[#MEM_012 · Déjà senti]] Déjà senti: El déjà vu es familiaridad perceptivo-situacional externa; el déjà senti es familiaridad interna con un estado emocional o pensamiento.

**Diferencial**
- Aura epiléptica: El déjà vu epiléptico se repite estereotipadamente, frecuentemente con automatismos.

> [!danger] Alertas
> - **diagnostic_clue:** Si es frecuente o se asocia a aura, considerar epilepsia del lóbulo temporal.

**Notas docentes**
- Preguntar frecuencia, duración (segundos) y si el paciente conserva conciencia simultánea de que es imposible haber vivido esa escena.
- Episodios aislados son normales en población sana; si son frecuentes, prolongados o seguidos de desconexión o automatismos, descartar epilepsia del lóbulo temporal.

> [!note]- Marcadores computables (3)
> - `familiaridad_espuria` (string)
> - `conciencia_imposibilidad` (string)
> - `duracion<segundos` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_015 · Estado confusional

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** cluster · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-01 Conciencia y orientación (primary_expression); DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-03 — Re-firmado por correccion de domain_links en Fase 2 de emd-l40; contenido clinico nuclear sin cambios.

**Definición.** Desorientación temporoespacial sin los criterios completos de delirium (puede carecer de inatención global o fluctuación marcada). Término más amplio y descriptivo. Causas: médicas, psiquiátricas, psicogénicas.

**Rasgos requeridos**
- desorientación tiempo/lugar/situación
- sin criterios completos de delirium necesariamente

**Marcador subjetivo:** El paciente no sabe dónde está, qué hora es, qué día es; puede estar tranquilo o agitado.
**Marcador conductual:** Respuestas incorrectas a preguntas de orientación; conducta desorganizada leve.

**Sinónimos:** confusión mental _(clínico)_; confusional state _(clínico)_; desorientación sin delirium _(clínico)_

**Exclusiones**
- [[#MEM_011 · Delirium]] Delirium: El estado confusional es más inespecífico; el delirium requiere inatención prominente, inicio agudo y fluctuación.

**Notas docentes**
- Documentar orientación en tiempo, espacio y persona junto con pruebas formales de atención para determinar si cumple criterios completos de delirium (MEM_011).
- Evitar usar "confuso" como etiqueta vaga: precisar qué dominios fallan (atención, memoria, lenguaje) y buscar etiología médica subyacente.

> [!note]- Marcadores computables (3)
> - `orientacion` (string)
> - `atencion` (string)
> - `inicio` (string)

**Codificación:** cie11: `MB20.Y` · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_017 · Fuga disociativa

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** cluster · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression); DOM-01 Conciencia y orientación (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-wig (verificacion de literatura y fuentes primarias).

**Definición.** Episodio de viaje físico o deambulación inesperada fuera del hogar o lugar habitual, acompañado de amnesia autobiográfica para el pasado; la asunción de una identidad nueva es infrecuente y no se exige en DSM-5-TR ni CIE-11.

**Rasgos requeridos**
- viaje físico o deambulación inesperada
- amnesia autobiográfica del episodio o del pasado
- asunción de nueva identidad posible pero infrecuente (no exigible)
- sin sustrato orgánico agudo que lo explique

**Marcador subjetivo:** El paciente no puede explicar cómo llegó al lugar donde está ni quién era antes. Puede asumir nombre y profesión distintos.
**Marcador conductual:** Deambulación geográfica sin explicación; aparente normalidad superficial durante el episodio.

**Sinónimos:** fuga _(clínico)_; fuga psicogénica _(clínico)_; fugue state _(clínico)_; poriomania (término histórico) _(clínico)_

**Exclusiones**
- [[#MEM_004 · Amnesia disociativa]] Amnesia disociativa: La fuga es un sub-especificador de la amnesia disociativa que incluye el desplazamiento físico.

**Diferencial**
- Trastorno disociativo de identidad: En la fuga la fragmentación de identidad es episódica y no hay alternancia sistemática entre estados-ego.

> [!danger] Alertas
> - **safety_critical:** Descartar etiología orgánica o neurológica (epilepsia del lóbulo temporal, traumatismo craneal, intoxicación o demencia) antes de atribuir a causa disociativa; evaluar seguridad y vulnerabilidad durante el episodio.

**Notas docentes**
- Recabar historial de viajes inesperados y amnesia autobiográfica tras estresor o trauma severo, recordando que la asunción de una nueva identidad es rara y no es requisito diagnóstico.
- Descartar siempre epilepsia del lóbulo temporal, traumatismo craneoencefálico, intoxicación o demencia con deambulación errática; evaluar vulnerabilidad del paciente.

> [!note]- Marcadores computables (4)
> - `viaje_no_explicado` (string)
> - `identidad_nueva` (string)
> - `amnesia_autobiografica` (string)
> - `organico` (string)

**Codificación:** cie11: `6B61.0` Dissociative amnesia with dissociative fugue · snomed_ct:
**Procedencia:** Sims; Janet; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_018 · Inatención

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 7B emd-y9e (MEM_*): revisados risk_weight, core, CIE-11, DOM-01, exclusions y alerts

**Definición.** Incapacidad para focalizar, sostener o desplazar la atención de forma voluntaria.

**Rasgos requeridos**
- presencia clínica de inatención
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Me cuesta mantener la concentración; cualquier cosa me distrae y pierdo el hilo de lo que estaba haciendo.
**Marcador conductual:** Se observan signos conductuales coherentes con inatención en contexto clínico.

**Sinónimos:** inatención _(clínico)_

**Exclusiones**
- [[#COG_001 · Atención y concentración]] Atención y concentración: COG_001 designa la capacidad cognitiva general; MEM_018 refiere el síntoma de falla o déficit atencional.

> [!danger] Alertas
> - **clinical_warning:** Descartar delirium (6D70) y causa orgánica (hipoglucemia, tóxico).
> - **diagnostic_warning:** Diferenciar de distracción por ansiedad o falta de motivación.

**Notas docentes**
- Exploración: valorar la capacidad de mantener la atención en una tarea de 5 minutos.
- Diferencial: la inatención del delirium es fluctuante; la del TDAH es crónica.

**Trampas cognitivas**
- Confundir con 'no querer prestar atención'.
- Asumir TDAH o depresión sin descartar delirium hipoactivo, fármacos sedantes o alteración metabólica.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_019 · Jamais vu

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Sensación de extrañeza e irreconocibilidad ante situaciones, personas o lugares perfectamente conocidos. Inverso fenomenológico del déjà vu. Ocurre en depersonalización, epilepsia temporal, estados disociativos y fatiga extrema.

**Rasgos requeridos**
- extrañeza ante objeto conocido
- pérdida transitoria de familiaridad
- sin confusión verdadera

**Marcador subjetivo:** El paciente refiere: 'mi propia casa se siente completamente extraña, como si nunca la hubiera visto'.
**Marcador conductual:** Puede generar perplejidad, detención de la actividad, ocasionalmente ansiedad intensa.

**Sinónimos:** nunca visto _(clínico)_; extrañeza de lo familiar _(clínico)_; jamais vécu _(clínico)_

**Exclusiones**
- [[#SELF_006 · Desrealización]] Desrealización: La desrealización es más global y sostenida; el jamais vu es focal y transitorio.
- [[#MEM_013 · Déjà vu]] Déjà vu: Fenómenos inversos: familiaridad espuria vs. extrañeza de lo familiar.

> [!danger] Alertas
> - **diagnostic_clue:** Si es frecuente o se asocia a aura, considerar epilepsia del lóbulo temporal.

**Notas docentes**
- Indagar sensación súbita de extrañeza ante rostros, lugares u objetos cotidianos perfectamente conocidos, y si ocurre tras fatiga o estrés.
- Diferenciar de desrealización (SELF_006, sensación global de irrealidad del entorno) y de prosopagnosia (NEU_002, déficit neurológico persistente de reconocimiento facial).

> [!note]- Marcadores computables (3)
> - `extrañeza_conocido` (string)
> - `conciencia_conocimiento` (string)
> - `transitorio` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_020 · Memoria dependiente del estado

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Fenómeno por el cual la información codificada en un determinado estado fisiológico o emocional es recuperada más fácilmente cuando se vuelve a ese estado. Descrito experimentalmente con alcohol, benzodiazepinas, humor. Clínicamente relevante en pacientes con estados afectivos extremos.

**Rasgos requeridos**
- codificación en estado específico
- mejor recuperación en el mismo estado
- deterioro al cambiar de estado

**Marcador subjetivo:** El paciente reporta no recordar lo hecho en estado de intoxicación hasta volver a ese estado.
**Marcador conductual:** Disociación entre conducta en diferentes estados; puede parecer amnésico al sobrio sobre lo ocurrido en intoxicación.

**Sinónimos:** state-dependent memory _(clínico)_; state-dependent learning _(clínico)_; olvido por cambio de contexto _(clínico)_

**Exclusiones**
- [[#MEM_030 · Amnesia por intoxicación]] Amnesia por intoxicación: La amnesia por intoxicación implica fallo de codificación; la memoria dependiente del estado implica dificultad de recuperación inter-estados con codificación preservada.

**Notas docentes**
- Explorar si los recuerdos inaccesibles emergieron o desaparecieron al cambiar de estado afectivo extremo (manía o depresión) o farmacológico (alcohol o BZD).
- Diferenciar de amnesia orgánica (la recuperación al cambiar de estado es la clave) y de simulación (el patrón es involuntario y consistente con el estado).

> [!note]- Marcadores computables (3)
> - `estado_codificacion` (string)
> - `recuperacion_mismoestado` (string)
> - `transferencia_entre_estados` (string)

**Codificación:** cie11: `MB21.Y`
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_021 · Obnubilación

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-01 Conciencia y orientación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 7B emd-y9e (MEM_*): revisados risk_weight, core, CIE-11, DOM-01, exclusions y alerts

**Definición.** Grado leve a moderado de disminución del nivel de alerta, caracterizado por una reducción global de la claridad de la conciencia y una lentitud en los procesos psíquicos.

**Rasgos requeridos**
- disminución de la reactividad a estímulos externos
- dificultad para mantener la atención
- lentitud motora y verbal

**Marcador subjetivo:** El paciente se siente 'como en una nube' o con dificultad para pensar con claridad.
**Marcador conductual:** El paciente responde con retraso a las preguntas y parece necesitar estímulos más intensos para prestar atención.

**Sinónimos:** nublamiento de conciencia _(clínico)_

**Exclusiones**
- [[#MEM_011 · Delirium]] Delirium: La obnubilación es un nivel de alerta; el delirium es un síndrome que puede incluir obnubilación pero con desorganización y alucinaciones.
- [[#CNS_007 · Letargo]] Letargo: El letargo enfatiza la tendencia invencible al sueño; la obnubilación describe enturbiamiento global de la claridad de conciencia y lentitud psíquica.
- [[#MEM_025 · Sopor]] Sopor: La obnubilación es un descenso leve-moderado del nivel de alerta; el sopor es profundo y solo responde a estímulos dolorosos intensos.

> [!danger] Alertas
> - **diagnostic_warning:** Suele ser de origen orgánico (metabólico, tóxico o neurológico).

**Notas docentes**
- Se diferencia del estupor por ser un grado menor de afectación de la conciencia.
- Clásicamente descrito como un 'empañamiento' de la vigilia.

**Codificación:** cie11: `MB20.2` Clouding of consciousness · snomed_ct:
**Procedencia:** Jaspers; Sims; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_022 · Onirismo

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-01 Conciencia y orientación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-02 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Estado de la conciencia en el que el paciente vive una serie de vivencias alucinatorias visuales ricas y complejas, similares a un sueño, pero en estado de vigilia.

**Rasgos requeridos**
- predominio de alucinaciones visuales escenográficas
- participación afectiva intensa del sujeto en el contenido alucinatorio
- desorientación espacio-temporal variable

**Marcador subjetivo:** El paciente refiere estar 'viviendo una película' o un sueño despierto con gran realismo.
**Marcador conductual:** El paciente puede gesticular o hablar con personajes invisibles como si estuviera dentro de una escena onírica.

**Sinónimos:** estado oniroide _(clínico)_; delirio onírico _(clínico)_

**Exclusiones**
- [[#MEM_011 · Delirium]] Delirium: El onirismo es el componente fenoménico-alucinatorio del delirium.
- [[#CNS_004 · Estados oniroides / hipnagógicos patológicos]] Estados oniroides / hipnagógicos patológicos: El onirismo ocurre en vigilia (frecuente en cuadros tóxicos/febriles como delirium tremens); CNS_004 refiere fenómenos en la transición sueño-vigilia.

> [!danger] Alertas
> - **diagnostic_warning:** Frecuente en cuadros tóxicos (delirium tremens), infecciones graves y estados febriles.

**Notas docentes**
- Término de la escuela francesa (Régis) muy usado en psicopatología descriptiva clásica.
- Se diferencia de la alucinosis por la pérdida de la crítica de realidad y el compromiso de la conciencia.

**Codificación:** snomed_ct:
**Procedencia:** Régis; Ey; psicopatologia_francesa

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_023 · Paramnesia reduplicativa

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Creencia de que un lugar, persona, objeto o evento existe en dos versiones simultáneas. Descrito originalmente por Pick (1903). Asociado a daño frontal derecho + parietal. El hospital donde está el paciente 'existe en dos sitios' o hay 'otro hospital idéntico'.

**Rasgos requeridos**
- duplicación subjetiva del objeto/lugar/persona
- sustrato neurológico orgánico frecuente
- insight parcial posible

**Marcador subjetivo:** El paciente insiste en que existen dos versiones del mismo lugar: 'este hospital es una copia, el real está en otro sitio'.
**Marcador conductual:** Relato consistente de duplicación; puede generar conductas de búsqueda del lugar 'real'.

**Sinónimos:** reduplicative paramnesia _(clínico)_; síndrome de Pick _(clínico)_

**Exclusiones**
- [[#DEL_028 · Síndrome de Capgras]] Síndrome de Capgras: Capgras afecta a personas (impostores), la paramnesia reduplicativa afecta a lugares u objetos.
- [[#COG_002 · Confabulación]] Confabulación: La paramnesia reduplicativa tiene estructura temática específica (duplicación) y no es un relleno mnésico general.
- [[#COG_002 · Confabulación]] Confabulación: La confabulación rellena lagunas mnésicas de forma variable; la paramnesia reduplicativa es una creencia fija de duplicación de un lugar, persona u objeto.
- [[#MEM_028 · Paramnesia del espejo]] Paramnesia del espejo: La paramnesia reduplicativa duplica lugares o personas externas; la paramnesia del espejo desconoce la propia imagen reflejada como otra persona.

**Notas docentes**
- Preguntar específicamente si el paciente cree que el hospital o lugar actual existe duplicado en otro sitio idéntico simultáneamente.
- Diferenciar de síndrome de Capgras (DEL_028, sustitución de personas por impostores): la paramnesia reduplicativa suele asociarse a lesión frontal derecha y parietal.

> [!note]- Marcadores computables (3)
> - `duplicacion_objeto` (string)
> - `organico` (string)
> - `confabulacion_asociada` (string)

**Codificación:** cie11: `MB21.Y` · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_024 · Presque vu patológico

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-wig (verificacion de literatura y fuentes primarias).

**Definición.** Estado persistente y angustiante de tener una palabra, nombre o recuerdo 'en la punta de la lengua' sin poder acceder a él, que excede la frecuencia cotidiana ocasional e interfiere con la comunicación o genera malestar clínico.

**Rasgos requeridos**
- conciencia de poseer la información
- incapacidad de recuperación
- frecuencia o intensidad clínicamente significativa

**Marcador subjetivo:** El paciente reporta frustración intensa por incapacidad de acceder a palabras o nombres que 'sabe que sabe'.
**Marcador conductual:** Circunloquios frecuentes; pausas prolongadas; frustración evidente en el discurso.

**Sinónimos:** punta de la lengua patológico _(clínico)_; tip-of-the-tongue pathological _(clínico)_; anomia funcional _(clínico)_

**Diferencial**
- Anomia orgánica: La anomia orgánica implica pérdida de la representación léxica; el presque vu implica acceso bloqueado con representación preservada.

**Notas docentes**
- Observar frecuencia del bloqueo de recuperación léxica durante el habla espontánea y si genera frustración clínica significativa.
- Diferenciar de anomia orgánica (afasia anómica o deterioro neurocognitivo incipiente) mediante pruebas de denominación por confrontación visual.

> [!note]- Marcadores computables (3)
> - `conciencia_info` (string)
> - `recuperacion` (string)
> - `frecuencia` (string)

**Codificación:** cie11: `MB21.Y`
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_025 · Sopor

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 4 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-01 Conciencia y orientación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado en emd-nad (exclusion reciproca actualizada; pending_term_creation removido).

**Definición.** Estado de disminución profunda de la conciencia en el que el paciente solo puede ser despertado mediante estímulos muy intensos y repetidos (generalmente dolorosos).

**Rasgos requeridos**
- ausencia de respuesta a estímulos verbales
- respuesta motora defensiva ante estímulos dolorosos
- retorno inmediato al estado de inconsciencia al cesar el estímulo

**Marcador subjetivo:** Inaccesibilidad a la vivencia subjetiva durante el estado.
**Marcador conductual:** El paciente permanece con los ojos cerrados, inmóvil, y solo emite gruñidos o retira una extremidad ante un pellizco externo.

**Sinónimos:** letargo profundo _(clínico)_; semicoma _(clínico)_

**Exclusiones**
- [[#CNS_002 · Coma]] Coma: El coma implica arreactividad completa sin respuesta de despertar; en el sopor hay respuesta breve ante estímulos dolorosos intensos.
- [[#MEM_011 · Delirium]] Delirium: El delirium cursa con inatención y nivel de conciencia fluctuante, no únicamente depresión profunda sostenida del despertar.
- [[#CNS_011 · Estupor orgánico]] Estupor orgánico: El sopor describe el nivel general de vigilancia reducida; el estupor orgánico especifica el cuadro de etiología neurológica o tóxico-metabólica.

> [!danger] Alertas
> - **diagnostic_critical:** Urgencia médica. Indica compromiso cerebral severo.

**Notas docentes**
- Situado en la escala de gravedad entre la somnolencia y el coma.
- Evaluar siempre mediante la escala de Glasgow.

**Codificación:** snomed_ct: · cie11: `MB20.0` Stupor
**Procedencia:** Clásica; neuropatologia

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_026 · Síndrome de Korsakoff

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** cluster · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Síndrome amnésico crónico caracterizado por amnesia anterógrada grave, confabulación (espontánea y provocada), desorientación temporal intensa y relativa preservación de la conciencia. Típicamente secuela del síndrome de Wernicke (encefalopatía tiamínica). Lesiones en cuerpos mamilares y núcleo dorsomedial del tálamo.

**Rasgos requeridos**
- amnesia anterógrada grave
- confabulación
- desorientación temporoespacial
- relativa lucidez
- antecedente de encefalopatía de Wernicke o alcoholismo

**Marcador subjetivo:** El paciente fabrica respuestas plausibles pero falsas cuando se le pregunta por eventos recientes. No tiene conciencia de confabular.
**Marcador conductual:** Confabulación espontánea (relatos no solicitadas) y provocada (respuesta incorrecta a preguntas directas). Desorientación temporal severa.

**Sinónimos:** psicosis de Korsakoff _(clínico)_; síndrome amnésico-confabulatorio _(clínico)_; Korsakoff's syndrome _(clínico)_

**Exclusiones**
- [[#MEM_002 · Amnesia anterógrada]] Amnesia anterógrada: Korsakoff incluye confabulación sistemática y es un síndrome con sustrato tiamínico definido.
- [[#MEM_002 · Amnesia anterógrada]] Amnesia anterógrada: La amnesia anterógrada es un síntoma aislado; el síndrome de Korsakoff combina amnesia anterógrada grave, confabulación y desorientación temporal.

**Diferencial**
- Demencia: En Korsakoff los dominios cognitivos distintos a la memoria están relativamente preservados en fases iniciales.

> [!danger] Alertas
> - **safety_critical:** Si existe sospecha de encefalopatía de Wernicke activa o riesgo de progresión, administrar tiamina parenteral antes de glucosa y descartar otras causas de síndrome amnésico agudo.

**Notas docentes**
- Evaluar amnesia anterógrada severa, desorientación temporal marcada y presencia de confabulación con conciencia relativamente clara.
- Indagar antecedente de consumo crónico de alcohol, desnutrición o hiperémesis; ante sospecha de encefalopatía de Wernicke activa, administrar tiamina parenteral antes de glucosa.

> [!note]- Marcadores computables (4)
> - `confabulacion` (string)
> - `amnesia_anterograda` (string)
> - `conciencia` (string)
> - `orientacion_temporal` (string)

**Codificación:** cie11: `5B5A.11` Korsakoff syndrome · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_027 · Hipermnesia traumática

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Recuerdo excesivamente vívido, detallado e involuntario de un evento traumático, que se impone en la conciencia y puede ser tan intenso que se vive como una reviviscencia (similar a flashback). Se diferencia del flashback por su carácter predominantemente mnésico (no multisensorial necesariamente) y por la conservación del insight.

**Rasgos requeridos**
- recuerdo involuntario y muy vívido de un trauma
- cualidad de 'actualidad' pero con conciencia de que es un recuerdo
- asociado a malestar y evitación

**Marcador subjetivo:** “No puedo dejar de recordar aquel día con todo detalle; es como si estuviera viendo una película muy real, pero sé que es un recuerdo”.
**Marcador conductual:** Angustia al evocar el recuerdo, conductas de evitación de desencadenantes.

**Sinónimos:** memoria intrusiva _(clinical)_; traumatic hypermnesia _(clinical_bilingual)_

**Exclusiones**
- [[#PER_013 · Flashback]] Flashback: En el flashback hay pérdida transitoria del juicio de realidad y cualidad multisensorial; en la hipermnesia se mantiene el insight.

> [!danger] Alertas
> - **clinical_attention:** Central en el TEPT; puede confundirse con síntomas psicóticos si no se explora el insight.

**Notas docentes**
- La hipermnesia traumática es un recuerdo, no una alucinación.
- Diferenciar del flashback (PER_013) evaluando si el paciente mantiene conciencia de estar recordando el pasado frente a revivirlo sensorialmente como si ocurriera en el presente.

**Trampas cognitivas**
- Diagnosticar psicosis por la vividez del recuerdo sin explorar la conciencia de irrealidad.

**Ejemplos**
- _observation:_ Paciente con TEPT: “Cada vez que oigo un coche frenar, recuerdo el accidente con todos los detalles: el ruido, el color del otro coche, la posición de las manos. Sé que es un recuerdo, pero es muy real”.

**Codificación:** sin códigos
**Procedencia:** Janet; van der Kolk; Trauma studies; TEPT

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_028 · Paramnesia del espejo

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Creencia de que la propia imagen reflejada en un espejo es otra persona (a menudo un impostor o un familiar). Asociado a lesiones frontales derechas, demencias (especialmente Alzheimer y Lewy) y a veces a psicosis.

**Rasgos requeridos**
- reconocimiento de que la imagen es la suya pero con atribución errónea de identidad
- o no reconocimiento de sí mismo en el espejo
- no se debe a agnosia visual primaria

**Marcador subjetivo:** “Hay una señora en el espejo que me sigue; no sé quién es”.
**Marcador conductual:** Hablarle al espejo, intentar comunicarse con el 'otro', o cubrir los espejos.

**Sinónimos:** mirror misidentification _(clinical_bilingual)_; síndrome del espejo _(clinical)_

**Exclusiones**
- [[#DEL_028 · Síndrome de Capgras]] Síndrome de Capgras: Capgras afecta a personas reales; aquí afecta al reflejo.
- [[#MEM_023 · Paramnesia reduplicativa]] Paramnesia reduplicativa: La paramnesia del espejo afecta el reconocimiento de la propia imagen reflejada; la reduplicativa postula duplicación de lugares, objetos o personas.

> [!danger] Alertas
> - **neurological_warning:** Frecuente en demencia de cuerpos de Lewy y en daño prefrontal derecho.

**Notas docentes**
- Se diferencia de la prosopagnosia porque aquí la imagen es reconocida como humana pero no como uno mismo.
- Explorar el reconocimiento ante el espejo junto con pruebas de prosopagnosia familiar y descartar deterioro cognitivo parietal derecho, demencia avanzada o síndrome de Capgras (DEL_028).

**Trampas cognitivas**
- No confundir con alucinación visual (el reflejo es real, la interpretación es errónea).

**Ejemplos**
- _observation:_ Paciente con demencia avanzada: al mirarse al espejo dice: “¿Quién es esa vieja? ¡Que se vaya!”, y trata de agredir el espejo.

**Codificación:** sin códigos
**Procedencia:** Mendez; Breen; Neuropsiquiatría; Demencias

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_029 · Pseudología fantástica

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Firmado en emd-nad (creacion de termino B).

**Definición.** Elaboración reiterada de relatos fantásticos, grandiosos o inverosímiles que el paciente presenta como reales de forma desproporcionada a cualquier beneficio práctico inmediato, con conciencia parcial o fluctuante de su falsedad.

**Rasgos requeridos**
- relatos elaborados e inverosímiles con núcleo de realidad distorsionado
- desproporción respecto a ganancia material externa clara
- modulabilidad parcial ante preguntas neutras de verificación

**Marcador subjetivo:** El paciente narra hazañas, vínculos o tragedias improbables con implicación dramática.
**Marcador conductual:** Discurso fluido, teatral y cambiante en detalles biográficos cuando se contrasta con datos objetivos.

**Sinónimos:** mitomanía _(clínico)_; mentira patológica _(clínico)_; pseudologia fantastica _(clínico)_

**Exclusiones**
- [[#MEM_008 · Confabulación espontánea]] Confabulación espontánea: En la confabulación espontánea no hay intención de engaño ni ganancia relacional, y existe un déficit mnésico orgánico subyacente.

**Notas docentes**
- Contraste los relatos grandiosos o inverosímiles con fuentes colaterales y observe cómo cambia la historia cuando se formulan preguntas neutras de verificación sin confrontación hostil.
- Diferenciar de MEM_008 Confabulación espontánea (sin intención de engaño ni ganancia relacional, asociada a amnesia orgánica) y de un delirio estructurado (convicción fija no modulable por el interlocutor).

**Codificación:** sin códigos
**Procedencia:** Delbrück; Sims; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MEM_030 · Amnesia por intoxicación

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Firmado en emd-nad (creacion de termino B).

**Definición.** Fallo agudo en la consolidación de nuevos recuerdos durante un episodio de intoxicación por alcohol, benzodiacepinas u otras sustancias psicoactivas, pese a conservarse la capacidad de interactuar en el momento.

**Rasgos requeridos**
- laguna mnésica circunscrita a un periodo de intoxicación
- fallo primario de codificación/consolidación hipocampal
- conducta aparentemente preservada durante el episodio

**Marcador subjetivo:** El paciente refiere no recordar en absoluto o solo de forma fragmentaria lo ocurrido tras beber o consumir sedantes.
**Marcador conductual:** Incapacidad posterior para evocar eventos ocurridos mientras deambulaba o conversaba bajo intoxicación.

**Sinónimos:** blackout _(coloquial/clínico)_; laguna alcohólica _(clínico)_; amnesia anterógrada por sustancias _(clínico)_

**Exclusiones**
- [[#MEM_020 · Memoria dependiente del estado]] Memoria dependiente del estado: En la memoria dependiente del estado hubo codificación preservada y la dificultad radica en recuperar el recuerdo fuera del estado farmacológico; en la amnesia por intoxicación falla la codificación.
- [[#MEM_005 · Amnesia global transitoria]] Amnesia global transitoria: La amnesia global transitoria cursa con perplejidad y preguntas repetitivas en ausencia de intoxicación aguda, con recuperación espontánea en menos de 24 horas.

**Notas docentes**
- Pregunte por lagunas en bloque tras consumo reciente de alcohol, benzodiacepinas o sedantes, y distinga entre fragmentación parcial (recuerdo con pistas) y blackout completo.
- Diferenciar de MEM_020 Memoria dependiente del estado (recuperación bloqueada por cambio de estado con codificación conservada) y de MEM_005 Amnesia global transitoria; en intoxicación aguda el fallo es de consolidación.

**Codificación:** sin códigos
**Procedencia:** Goodwin; Oyebode; psicopatologia_descriptiva

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## MOT

### MOT_001 · Apraxia constructiva

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression); DOM-10 Funciones cognitivas (cognitive_deficit)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 8 emd-y9e (AKT/CAT/MOT/NEG/VOL): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Incapacidad para organizar o ensamblar elementos espaciales en dibujos o construcciones.

**Rasgos requeridos**
- presencia clínica de apraxia constructiva
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador conductual:** Se objetiva al solicitar copia de figuras geométricas o construcciones espaciales; el paciente falla en la organización visoespacial aunque el trazo motor sea normal.

**Sinónimos:** apraxia constructiva _(clínico)_

**Exclusiones**
- [[#MOT_002 · Apraxia ideacional]] Apraxia ideacional: La apraxia constructiva compromete el ensamblaje visoespacial; la ideacional altera la secuencia conceptual de actos complejos con objetos.
- [[#MOT_003 · Apraxia ideomotora]] Apraxia ideomotora: La apraxia constructiva afecta dibujos o construcciones espaciales; la ideomotora impide ejecutar gestos a la orden o imitación.

> [!danger] Alertas
> - **neurological_warning:** La apraxia constructiva sugiere lesión parietal derecha; descartar ictus, tumor o demencia.
> - **clinical_warning:** Diferenciar de déficit motor o visual.

**Notas docentes**
- Exploración: pedir al paciente que copie un cubo o un reloj.
- Diferencial: la apraxia constructiva es un déficit visuoespacial; el déficit motor afecta la ejecución.

**Trampas cognitivas**
- Atribuir la copia deformada de figuras a paresia o temblor sin explorar la capacidad visuoespacial.
- No explorar la 'dificultad visuoespacial'.

**Ejemplos**
- _observation:_ En la copia de un cubo, el paciente dibuja líneas desconectadas y pierde la perspectiva; en el reloj, coloca números fuera del círculo o apiñados en un cuadrante, y las manecillas no guardan relación con la hora indicada. El trazo es relativamente firme, pero la organización visuoespacial es defectuosa.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MOT_002 · Apraxia ideacional

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 8 emd-y9e (AKT/CAT/MOT/NEG/VOL): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Pérdida del plan conceptual de actos complejos y del uso secuencial correcto de objetos.

**Rasgos requeridos**
- presencia clínica de apraxia ideacional
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador conductual:** Se observa dificultad para secuenciar pasos de tareas cotidianas con objetos (p. ej., preparar café).

**Sinónimos:** apraxia ideacional _(clínico)_

**Exclusiones**
- [[#MOT_001 · Apraxia constructiva]] Apraxia constructiva: La apraxia ideacional afecta el plan conceptual de tareas secuenciales; la constructiva altera la organización espacial.
- [[#MOT_003 · Apraxia ideomotora]] Apraxia ideomotora: En la ideacional se pierde la secuencia del acto complejo; en la ideomotora se conserva el plan pero falla la ejecución de gestos simples a la orden.

> [!danger] Alertas
> - **neurological_warning:** La apraxia ideacional sugiere lesión frontal o demencia; descartar causa estructural.
> - **clinical_warning:** Diferenciar de déficit motor y de apraxia ideomotora.

**Notas docentes**
- Exploración: pedir al paciente que 'prepare un café' o 'se ponga una camisa'.
- Diferencial: la apraxia ideacional afecta la secuencia; la ideomotora afecta la ejecución de un acto aislado.

**Trampas cognitivas**
- Interpretar la pérdida del plan secuencial de uso de objetos como debilidad muscular o torpeza elemental.
- No explorar la 'secuenciación' de actos.

**Ejemplos**
- _observation:_ Al pedirle “muéstreme cómo prepararía y enviaría una carta”, el paciente pega la estampilla en una hoja suelta, sella el sobre vacío, luego intenta meter la carta por el borde ya sellado. Ante corrección, parece no captar el orden funcional de la tarea.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MOT_003 · Apraxia ideomotora

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression); DOM-10 Funciones cognitivas (cognitive_deficit)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 8 emd-y9e (AKT/CAT/MOT/NEG/VOL): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Incapacidad para ejecutar gestos por orden o imitación con función motora elemental preservada.

**Rasgos requeridos**
- presencia clínica de apraxia ideomotora
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador conductual:** Se detecta al pedir gestos simbólicos por orden verbal o imitación, sin déficit motor primario.

**Sinónimos:** apraxia ideomotora _(clínico)_

**Exclusiones**
- [[#MOT_001 · Apraxia constructiva]] Apraxia constructiva: La apraxia ideomotora afecta gestos transitivos o intransitivos a la orden; la constructiva afecta el ensamblaje espacial.
- [[#MOT_002 · Apraxia ideacional]] Apraxia ideacional: En la ideomotora falla la ejecución del gesto simple; en la ideacional se desorganiza la secuencia conceptual completa de una tarea.

> [!danger] Alertas
> - **neurological_warning:** La apraxia ideomotora sugiere lesión parietal izquierda; descartar ictus o tumor.
> - **clinical_warning:** Diferenciar de déficit motor y de apraxia ideacional.

**Notas docentes**
- Exploración: pedir al paciente que 'haga adiós con la mano' o 'use un peine'.
- Diferencial: la apraxia ideomotora mejora con imitación; el déficit motor no.

**Trampas cognitivas**
- Confundir la incapacidad de ejecutar un gesto a la orden con paresia cuando el movimiento automático está conservado.
- No explorar la 'ejecución a la orden'.

**Ejemplos**
- _observation:_ Ante “haga como si usara un cepillo de dientes”, el paciente coloca la mano en posición incorrecta, usa el dedo como “objeto” (body-part-as-object) y realiza movimientos cortos y desorganizados. Cuando se le entrega un cepillo real, logra una secuencia más adecuada, aunque algo torpe.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MOT_004 · Catalepsia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 8 emd-y9e (AKT/CAT/MOT/NEG/VOL): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Mantenimiento involuntario de una postura corporal forzada o incómoda durante un periodo prolongado de tiempo.

**Rasgos requeridos**
- mantenimiento de posturas impuestas por el examinador o asumidas espontáneamente
- resistencia mínima al cambio de posición
- ausencia de fatiga aparente a pesar de la incomodidad de la postura

**Marcador subjetivo:** El paciente a menudo no puede explicar por qué permanece inmóvil.
**Marcador conductual:** El paciente permanece con un brazo levantado o en una posición antinatural durante minutos u horas.

**Sinónimos:** postura inducida _(clínico)_

**Exclusiones**
- [[#VOL_004 · Flexibilidad cérea]] Flexibilidad cérea: La flexibilidad cérea es la cualidad de resistencia al movimiento (como moldear cera); la catalepsia es el mantenimiento de la postura resultante.

> [!danger] Alertas
> - **diagnostic_critical:** Signo cardinal de catatonía; requiere evaluación urgente de causas orgánicas o psiquiátricas graves.

**Notas docentes**
- A menudo asociada al 'almohadilllo psíquico' (permanecer con la cabeza levantada de la cama).
- Diferenciar de la catalepsia en el sueño o narcolepsia (que es pérdida de tono).

**Codificación:** snomed_ct:
**Procedencia:** Kahlbaum; Leonhard; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MOT_005 · Discinesia

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Movimientos involuntarios, repetitivos y sin propósito, que afectan frecuentemente cara, boca y extremidades.

**Rasgos requeridos**
- carácter involuntario
- falta de propósito
- asociación con antipsicóticos (especialmente tardía)

**Marcador subjetivo:** Puede no notar los movimientos o sentirlos como algo ajeno a su voluntad.
**Marcador conductual:** Masticación, succión, protrusión de lengua, parpadeo o movimientos coreiformes de dedos.

**Sinónimos:** discinesia _(clínico)_

**Exclusiones**
- [[#MOT_006 · Distonía aguda]] Distonía aguda: La discinesia consiste en movimientos repetitivos coreoatetósicos; la distonía aguda produce contracciones musculares sostenidas y posturas torsionales.
- [[#MOT_010 · Tics]] Tics: Los tics son súbitos, parcialmente suprimibles y precedidos de urgencia premonitoria; la discinesia es involuntaria y carece de urgencia premonitoria.
- [[#AKT_001 · Acatisia]] Acatisia: La acatisia se acompaña de inquietud interna egodistónica con necesidad de moverse; la discinesia es un movimiento involuntario sin esa urgencia.

> [!danger] Alertas
> - **safety_critical:** Evaluar si es discinesia tardía por uso crónico de bloqueadores dopaminérgicos.

**Notas docentes**
- Usar escala AIMS para cuantificar severidad.
- Diferenciar las discinesias tardías (movimientos coreoatetósicos bucolinguofaciales o distales tras exposición crónica a bloqueadores D2) de los tics voluntarios/suprimibles (MOT_010) y de la acatisia (AKT_001).

**Trampas cognitivas**
- No confundir con manierismos o tics; la discinesia es coreo-atetoide y no tiene finalidad aparente.

**Ejemplos**
- _observation:_ Paciente con tratamiento crónico con antipsicóticos presenta protrusión lingual intermitente, movimientos de masticación, fruncimiento de labios y muecas; los movimientos aumentan con activación/ansiedad, disminuyen al dormir y el paciente no logra suprimirlos de forma sostenida pese a intentarlo.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MOT_006 · Distonía aguda

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Contracciones musculares sostenidas que causan posturas anómalas o movimientos repetitivos torsionales.

**Rasgos requeridos**
- contracción sostenida
- postura anómala
- relación temporal con antipsicóticos

**Marcador subjetivo:** Dolor o tensión muscular intensa, sensación de 'lengua trabada' o cuello girado.
**Marcador conductual:** Tortícolis, crisis oculogiras, trismus o posturas distónicas de extremidades.

**Sinónimos:** distonía aguda _(clínico)_

**Exclusiones**
- [[#MOT_005 · Discinesia]] Discinesia: La distonía aguda produce contracciones sostenidas dolorosas y posturas anómalas (p. ej. crisis oculógira); la discinesia son movimientos repetitivos fluidos.

> [!danger] Alertas
> - **safety_critical:** En casos graves puede haber laringoespasmo (emergencia médica).

**Notas docentes**
- Típico efecto secundario extrapiramidal temprano por bloqueo D2.
- Urgencia incómoda y reversible: preguntar por inicio reciente o aumento de antipsicóticos/antieméticos y evaluar compromiso laríngeo o crisis oculógiras; responde rápido a anticolinérgicos parenterales.

**Trampas cognitivas**
- Confundir distonía con agitación o conducta psicótica, llevando a aumentar el antipsicótico causante.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MOT_007 · Estereotipia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** — · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-02 — Re-firmado por adicion de teaching_notes (emd-as2). Contenido clinico nuclear (core, risk_weight, exclusions, alerts) sin cambios.

**Definición.** Repetición persistente y mecánica de movimientos, posturas o palabras sin finalidad aparente.

**Rasgos requeridos**
- carácter repetitivo
- falta de meta o propósito
- ritmicidad o estereotipia

**Marcador subjetivo:** Puede referir que no puede evitar el movimiento o no ser consciente de él.
**Marcador conductual:** Balanceo, golpeteo, giros de manos o repetición de frases de forma iterativa.

**Sinónimos:** estereotipia motora _(clínico)_; movimiento estereotipado _(clínico)_

**Exclusiones**
- [[#SPE_003 · Ecolalia]] Ecolalia: Ecolalia es repetición de lo dicho por otros; estereotipia verbal es repetición de palabras propias.
- [[#MOT_008 · Manierismos]] Manierismos: La estereotipia es repetición mecánica sin finalidad aparente; el manierismo es un gesto estilizado o exagerado con propósito o significado para el sujeto.
- [[#MOT_010 · Tics]] Tics: Las estereotipias son rítmicas, prolongadas y sin urgencia premonitoria; los tics son súbitos, breves y no rítmicos.

**Notas docentes**
- Observar si el movimiento o vocalización es rítmico, repetitivo, prolongado y carente de finalidad comunicativa o urgencia premonitoria.
- Diferenciar de manierismos (MOT_008, gestos estilizados con propósito idiosincrásico) y tics (MOT_010, súbitos, breves y parcialmente suprimibles).

**Ejemplos**
- _observation:_ Durante toda la entrevista el paciente realiza balanceo anteroposterior constante y frota el pulgar contra el índice en ciclos idénticos, sin relación con preguntas, emoción o estímulos externos. Si se le pide detenerse, lo hace brevemente y reanuda el patrón.

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MOT_008 · Manierismos

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Movimientos voluntarios estilizados o exagerados que parecen extraños, pero tienen un propósito o significado para el paciente.

**Rasgos requeridos**
- movimientos voluntarios
- patrón estilizado o exagerado
- significado personal

**Marcador subjetivo:** El paciente puede explicar la finalidad o significado del gesto.
**Marcador conductual:** Gestos o acciones repetitivas que caricaturizan movimientos normales.

**Sinónimos:** manierismos _(clínico)_

**Exclusiones**
- [[#MOT_007 · Estereotipia]] Estereotipia: Los manierismos conservan una intención comunicativa o simbólica idiosincrásica; las estereotipias son repeticiones mecánicas carentes de propósito.

> [!danger] Alertas
> - **diagnostic_warning:** Los manierismos son un signo catatónico; su presencia obliga a explorar el resto de signos (Bush-Francis) y a descartar catatonía (6A4Z).
> - **clinical_warning:** Diferenciar de estereotipia y de tics.

**Notas docentes**
- Diferenciar manierismos de estereotipias o tics por su intencionalidad aparente.
- Pregunte al paciente si el gesto cumple algún propósito o ritual y observe si aparece dentro de un cuadro psicótico o catatónico (p. ej. habla manierista TALD_009 o catatonia).

**Trampas cognitivas**
- Asumir automáticamente desorganización psicótica sin explorar contexto cultural.

**Ejemplos**
- _observation:_ Cada vez que entra alguien, el paciente ejecuta un saludo rígido y ceremonioso, con giro del tronco y reverencia prolongada. Al caminar, adopta puntillas con brazos en postura “coreográfica”, sin razón funcional y con cualidad afectada.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MOT_010 · Tics

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Movimientos o vocalizaciones súbitos, rápidos, recurrentes y no rítmicos.

**Rasgos requeridos**
- inicio súbito
- no rítmico
- carácter involuntario o semivoluntario

**Marcador subjetivo:** Sensación premonitoria de urgencia física que se alivia tras el tic.
**Marcador conductual:** Parpadeo, sacudidas de hombros, muecas faciales o ruidos vocales.

**Sinónimos:** tics _(clínico)_

> [!danger] Alertas
> - **clinical_warning:** Los tics pueden ser transitorios o crónicos; descartar síndrome de Tourette (8A05.0) si hay tics motores y vocales.
> - **diagnostic_warning:** Diferenciar de estereotipia y de manierismo.

**Notas docentes**
- Anotar si son motores o vocales, simples o complejos.
- Preguntar por la sensación premonitoria de tensión y el alivio tras ejecutar el tic, así como por la capacidad de suprimirlo brevemente de forma voluntaria (lo que los distingue de mioclonías o corea).

**Trampas cognitivas**
- Confundir tics con estereotipias (éstas son rítmicas).

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MOT_011 · Retardo psicomotor

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-u0e (codigo CIE-11 MMS verificado). Contenido clinico nuclear sin cambios.

**Definición.** Enlentecimiento visible y generalizado de la actividad motora espontánea, la mímica, la postura y la velocidad de ejecución de los actos, habitualmente acompañado de reducción del volumen y ritmo del habla.

**Rasgos requeridos**
- reducción observable de la velocidad y amplitud motora
- enlentecimiento en marcha, gestualidad o mímica facial
- persistencia durante la entrevista sin bloqueo focal aislado

**Marcador subjetivo:** El paciente describe sentir el cuerpo pesado o 'en cámara lenta'.
**Marcador conductual:** Movimientos pausados, postura encorvada, hipomimia y latencia prolongada al ejecutar acciones simples.

**Sinónimos:** enlentecimiento psicomotor _(clínico)_; inhibición psicomotora _(clínico)_; psychomotor retardation _(clínico)_

**Exclusiones**
- [[#VOL_001 · Abulia]] Abulia: La abulia es la falla específica en la iniciación o sostenimiento del acto voluntario; el retardo es enlentecimiento motor generalizado.
- [[#CNS_006 · Lentitud del pensamiento (bradipsiquia)]] Lentitud del pensamiento (bradipsiquia): La bradipsiquia alude al enlentecimiento del curso ideativo; el retardo psicomotor describe la expresión motora y conductual observable.

**Notas docentes**
- Observe latencia de inicio del movimiento, parpadeo, braceo al caminar, volumen vocal y tiempo de respuesta antes de atribuirlo solo a falta de cooperación.
- Diferenciar de VOL_001 Abulia (déficit de iniciativa volitiva sin enlentecimiento motor generalizado), de CNS_006 Bradipsiquia (enlentecimiento cognitivo-ideativo) y de parkinsonismo farmacológico o catatonia incipiente.

**Codificación:** cie11: `MB23.N` Psychomotor retardation
**Procedencia:** Kraepelin; Oyebode; psicopatologia_descriptiva

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### MOT_012 · Agitación psicomotora

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 3 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-u0e (codigo CIE-11 MMS verificado). Contenido clinico nuclear sin cambios.

**Definición.** Estado de hiperactividad motora excesiva, desorganizada y no productiva, acompañada de tensión interna intensa, inquietud incoercible y riesgo de descontrol conductual.

**Rasgos requeridos**
- hiperactividad motora excesiva sin propósito organizado sostenido
- tensión afectiva o conductual visible
- dificultad o incapacidad para permanecer quieto durante la entrevista

**Marcador subjetivo:** El paciente refiere desesperación interna, urgencia por moverse o sensación de pérdida de control.
**Marcador conductual:** Deambulación incesante, gesticulación brusca, incapacidad para sentarse y posible escalada verbal o física.

**Sinónimos:** excitación psicomotriz _(clínico)_; psychomotor agitation _(clínico)_

**Exclusiones**
- [[#VOL_005 · Hiperbulia]] Hiperbulia: La hiperbulia implica exceso de iniciativa y acciones dirigidas a metas; la agitación psicomotora cursa con inquietud motora desorganizada sin propósito.
- [[#AKT_001 · Acatisia]] Acatisia: La acatisia es una inquietud subjetiva y motora inducida por fármacos enfocada en miembros inferiores sin desorganización conductual global primaria.
- [[#VOL_007 · Impulsividad]] Impulsividad: La impulsividad se manifiesta en actos súbitos no reflexivos; la agitación psicomotora es un estado sostenido de hiperactividad desorganizada.
- [[#MEM_011 · Delirium]] Delirium: El delirium es un síndrome confusional agudo con fluctuación de la atención y conciencia; la agitación psicomotora es un signo que puede ocurrir con o sin delirium.

> [!danger] Alertas
> - **safety_critical:** Evaluar riesgo inmediato de auto o heteroagresión y descartar delirium, hipoxia, hipoglucemia, intoxicación, abstinencia o acatisia grave antes de sedar.

**Notas docentes**
- Evalúe seguridad del entorno, signos vitales, nivel de conciencia y desorganización conductual antes de cualquier contención o sedación.
- No atribuir automáticamente a psicosis o manía: descartar MEM_011 Delirium, abstinencia/intoxicación, hipoxia/hipoglucemia, AKT_001 Acatisia grave (que empeora al subir antipsicóticos) y VOL_005 Hiperbulia.

**Codificación:** cie11: `MB23.M` Psychomotor agitation
**Procedencia:** Oyebode; psiquiatria_de_urgencias

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## NEG

### NEG_001 · Aislamiento/retraimiento social

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** cluster · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-09 Estado afectivo (ánimo y afecto) (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Pérdida persistente del interés, la motivación y la capacidad de obtener satisfacción del contacto con otras personas (familia, pareja, amigos), con retirada progresiva de la vida social respecto al nivel previo. Síntoma negativo frecuente en el pródromo, los episodios y las fases crónicas del espectro esquizofrénico, y en cuadros depresivos crónicos.

**Rasgos requeridos**
- desvinculación activa o pasiva (por pérdida volitiva) del seno relacional familiar e interaccional esperado
- cronificación al avanzar sin respuesta funcional a incentivos psicosociales
- infuncionalidad autolimitadora extrema resultante de esa carencia del vínculo.

**Marcador subjetivo:** Incomodidad vacía en la cercanía relacional, 'Prefiero por mucho vivir sólo con esto que adentro en el trato se pierde sentido', o directamente no sienten absolutamente la 'falta/hambre de contacto' mamífero o primatesco inherente a la normalidad del paciente (A-socialidad nuclear plana no carenciada en sí, solo una inercia al asilamiento no doloroso).
**Marcador conductual:** Despido, no ir a escuela, no responder el teléfono jamás, habitar espacios físicos restringidos limitando su territorio basal a su alcoba todo el año incluso sin manías (o psicosis directas en su momento actuante persecutorio agudo, el aislamiento es una elección/estado inercial general basal).

**Sinónimos:** Asocialidad primaria patológica _(clínico)_; anhedonia/apatía social combinada _(clínico)_; social withdrawal _(clínico)_; asociality _(clínico)_

**Diferencial**
- Fobia Social / TEPT: El fóbico siente altísimo terror orgánico (sudor, pánico, hiperarousal afectivo de miedo) a la evaluación social pero tiene vivo el hambre y deseo natural interno de interaccionar (aunque lo castre su fobia agudamente y llore); en la Asocialidad Esquizofrénica base, el constructo/motor o 'chip' del drive subyacente social (relacionarse, conectar) se ha apagado o dañado. El individuo se apartó progresiva y completamente y no desea el lazo de ninguna clase.

**Notas docentes**
- Explorar trayectoria longitudinal desde el nivel premórbido ("¿cuándo dejó de ver a sus amigos?") y si el aislamiento cursa con indiferencia o deseo frustrado.
- Diferenciar de evitación por fobia social, paranoia persecutoria o agorafobia: en el retraimiento negativo primario predomina la abulia y asocialidad.

> [!note]- Marcadores computables (2)
> - `contactos_interpersonales_basales_mensuales` (string)
> - `esfuerzo_sociable_funcional` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### NEG_002 · Alogia

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression); DOM-06 Pensamiento: curso y forma (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por correccion de domain_links en Fase 2 de emd-l40; contenido clinico nuclear sin cambios.

**Definición.** Empobrecimiento del pensamiento que se infiere del habla: reducción de la cantidad de habla espontánea (pobreza del habla) o de la información que transmite (pobreza del contenido), sin alteración del aparato fonador. Síntoma negativo nuclear de la esquizofrenia; también se observa en demencias avanzadas.

**Rasgos requeridos**
- 1) defecto visible cuantitativo (producción pobre referida como 'pobreza del habla'): cantidad paupérrima en respuestas o iniciativa locutiva, y 2) defecto visible cualitativo ('pobreza del contenido'): producción verbonasal pero vacía repitiendo un loop sin hilar asociación nueva y resolutiva real.

**Marcador subjetivo:** Casi nulamente reportado en fase clínica o en defectuales crónicos, si logran, dicen 'mi mente simplemente no encuentra para decir nada'/'vacío mental general crónico (no es la pausa interceptiva ni obnubilación)'.
**Marcador conductual:** Brevedad monosilábica predominante ante el esfuerzo interrogativo del entrevistador, vaciamiento conceptual, repetición ecolálica funcional sin creatividad sintáctica alguna o pausas largas para elaborar una idea trivial simplotónica de muy baja complejidad sintáctica o argumental para su capacidad educativa previa basal.

**Sinónimos:** empobrecimiento ideativo severo _(clínico)_

**Exclusiones**
- [[#SPE_012 · Afasia]] Afasia: En la afasia hay una lesión focal del lenguaje con errores de expresión o comprensión, que el paciente suele vivir con malestar; en la alogia el sistema lingüístico está conservado y lo que falta es contenido ideativo, sin malestar por ello.
- [[#CNS_006 · Lentitud del pensamiento (bradipsiquia)]] Lentitud del pensamiento (bradipsiquia): En la bradipsiquia el pensamiento fluye lento pero puede ser rico en contenido; en la alogia hay reducción masiva de la producción o del contenido ideativo.
- [[#SPE_007 · Mutismo]] Mutismo: El mutismo es ausencia total de emisión verbal; la alogia abarca la pobreza cuantitativa o cualitativa del habla y del pensamiento.
- [[#TALD_021 · Pobreza del habla]] Pobreza del habla: TALD_021 operacionaliza la reducción cuantitativa de habla en la escala TALD; la alogia integra además la pobreza de contenido y el déficit asociativo negativo.

> [!danger] Alertas
> - **diagnostic_error:** Evaluar diagnóstico diferencial con depresión melancólica grave, afasia, sedación farmacológica y deterioro neurocognitivo antes de atribuir a síntoma negativo primario.

**Notas docentes**
- Evaluar tanto fluidez espontánea (latencia y longitud de respuestas) como contenido informativo (respuestas largas pero vacías) en entrevista abierta.
- Descartar depresión melancólica con bradipsiquia (CNS_006), sedación por antipsicóticos, afasia (SPE_012) y deterioro cognitivo antes de concluir alogia primaria.

> [!note]- Marcadores computables (2)
> - `cantidad_expresión_ideas_nuevas_interacción` (string)
> - `PANSS_SubescalaN_Alogia` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### NEG_003 · Deterioro o descuido grave del autocuidado/higiene (síndrome negativo/defecto)

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-02 Apariencia general (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por correccion de domain_links en Fase 2 de emd-l40; contenido clinico nuclear sin cambios.

**Definición.** Abandono persistente del aseo, la higiene, la alimentación y el cuidado de la apariencia, por falta de iniciativa y de interés (abulia, embotamiento), en una persona que antes se cuidaba. Signo del síndrome negativo o de defecto en psicosis graves; puede llevar a desnutrición, infecciones y marginación.

**Rasgos requeridos**
- negligencia global y crónica al status higiénico adaptativo funcional normativo previo y de la sociedad y del propio cuerpo (baño, ropaje, insalubres acumulaciones en su hogar por desorganización + abulia sin fin productivo o delusivo central).

**Marcador subjetivo:** Subjetivamente egosintónico de forma pasiva ('¿Por qué me deben lavar, para qué quiero yo otro aspecto? no me importa la sociedad que me ve').
**Marcador conductual:** Pésimo y abandonado mal estado odontoestomatológico, desaseo crónico por falta de volición, engrasamiento visible y descuido absoluto de infecciones por pura negligencia psicopatológicamente mediada por embotamiento afectivo volitivo extremo y de aislamiento que subyace de origen.

**Sinónimos:** Avolición grave enfocada al si-mismo (self-care neglect en psicosis/demencia severa - NO el Sindrome de Diogenes / Senil per se) _(clínico)_

**Diferencial**
- Negligencia en Melancolía Severa Aguda o de TOC paralizante Agudo: El abandono transitorio en la fase melancólica o ansiosa incapacitante es temporal al ciclo de brote base; en la esquizofrenia esto representa el deterioro deficitario crónico estabilizado que 'corroía/emborronaba' inexorable y silenciosamente la capacidad ejecutiva premórbida previa.

> [!danger] Alertas
> - **safety_critical:** Riesgo elevado de abandono, desnutrición, deshidratación, infecciones médicas y vulnerabilidad social; evaluar capacidad de autocuidado y necesidad de apoyo o protección.

**Notas docentes**
- Inspeccionar vestimenta, higiene corporal, estado dental y nutricional, y corroborar con red familiar condiciones del domicilio.
- Diferenciar de abandono agudo en melancolía severa, TOC paralizante o demencia; en fases avanzadas puede exigir activación de trabajo social o soporte domiciliario.

> [!note]- Marcadores computables (2)
> - `BPRS/PANSS` (string)
> - `índices_básicos_vida_diaria` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## NEU

### NEU_001 · Agnosia visual

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Incapacidad de reconocer objetos, rostros o formas a través de la vía visual a pesar de una agudeza visual, campos visuales y funciones cognitivas básicas preservadas. Se debe a lesiones en áreas de asociación occipitotemporales (vía ventral).

**Rasgos requeridos**
- preservación de la percepción elemental (forma, color, movimiento)
- incapacidad de identificar el significado del objeto
- no explicable por demencia o afasia

**Marcador subjetivo:** “Veo esto pero no sé qué es; puedo describirlo pero no nombrarlo ni usarlo”.
**Marcador conductual:** Falla en pruebas de nombrar objetos, emparejar por categoría, o imitar el uso de utensilios comunes.

**Sinónimos:** ceguera psíquica _(clinical_historical)_; visual agnosia _(clinical_bilingual)_

**Exclusiones**
- [[#PER_010 · Alucinación verdadera]] Alucinación verdadera: En la agnosia no hay percepción falsa, sino falla de reconocimiento.
- [[#NEU_002 · Prosopagnosia]] Prosopagnosia: La agnosia visual compromete el reconocimiento de objetos o formas en general; la prosopagnosia es un déficit selectivo del reconocimiento de rostros familiares.

> [!danger] Alertas
> - **neurological_warning:** Sugiere lesión cortical en la vía ventral (occipitotemporal). Descartar tumor, ACV, demencia.

**Notas docentes**
- Se divide en aperceptiva (no integra la forma) y asociativa (ve la forma pero no la identifica).
- Comprobar que la agudeza visual y los campos visuales están conservados y verificar si el paciente reconoce el objeto al tocarlo (estereognosia) o escucharlo para confirmar modalidad exclusivamente visual.

**Trampas cognitivas**
- Confundir con afasia óptica (donde falla el nombrar pero puede demostrar uso gestual).

**Ejemplos**
- _observation:_ El paciente no puede nombrar un lápiz, pero describe: “Es alargado, amarillo, de madera con punta negra”. Al pedirle que lo use, lo toma y garabatea, demostrando que percibe la función pero no puede nombrar.

**Codificación:** cie11: `MB4B.1` Agnosia · snomed_ct:
**Procedencia:** Lissauer; Freud; Neuropsicología; Neurología

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### NEU_002 · Prosopagnosia

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-10 Funciones cognitivas (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Incapacidad específica para reconocer rostros familiares, incluyendo el propio en el espejo, a pesar de una percepción visual intacta de otros objetos. Puede ser congénita (desarrollo) o adquirida (lesión fusiforme).

**Rasgos requeridos**
- preservación del reconocimiento de otros objetos
- fracaso en identificación de personas por su cara
- puede reconocer a personas por voz o contexto

**Marcador subjetivo:** “No distingo a mis amigos hasta que me hablan; todos los rostros se me parecen”.
**Marcador conductual:** No identifica fotografías de familiares, se guía por ropa o peinados.

**Sinónimos:** ceguera para rostros _(patient_report)_; face blindness _(clinical_bilingual)_

**Exclusiones**
- [[#DEL_028 · Síndrome de Capgras]] Síndrome de Capgras: En Capgras el rostro es reconocido pero se cree que es un impostor; en prosopagnosia no hay reconocimiento perceptivo.
- [[#NEU_001 · Agnosia visual]] Agnosia visual: La prosopagnosia afecta selectivamente el reconocimiento facial preservando otros objetos; la agnosia visual compromete de forma más amplia objetos y formas.

> [!danger] Alertas
> - **diagnostic_clue:** Puede ser congénito (a menudo subdiagnosticado) o adquirido tras lesión temporooccipital derecha.

**Notas docentes**
- El paciente con prosopagnosia puede saber si un rostro es humano o no, pero no distinguir identidades.
- Preguntar si reconoce a familiares por la voz, la vestimenta o la forma de caminar; diferenciar del síndrome de Capgras (DEL_028), donde sí reconoce el rostro pero cree que es un impostor.

**Trampas cognitivas**
- Atribuir a falta de atención o demencia sin pruebas específicas.

**Ejemplos**
- _observation:_ Paciente que no reconoce a su esposa en la sala de espera hasta que ella habla; describe: “Veo una mujer, pero no sé si es ella o una extraña”.

**Codificación:** snomed_ct:
**Procedencia:** Bodamer (1947); Neurología cognitiva

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### NEU_003 · Síndrome de Charles Bonnet

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Presencia de alucinaciones visuales complejas, lúcidas y con insight conservado en personas con deterioro visual significativo, sin otras causas neurológicas o psiquiátricas.

**Rasgos requeridos**
- alucinaciones visuales (figuras, personas, animales, escenas)
- conciencia de la irrealidad (insight)
- deterioro visual (macular, glaucoma, catarata)
- ausencia de delirium o psicosis

**Marcador subjetivo:** “Veo personas pequeñas vestidas de colores caminando sobre la mesa; sé que no están ahí, es por mis ojos”.
**Marcador conductual:** Puede describir las imágenes con detalle, pero no interactúa con ellas como reales.

**Sinónimos:** alucinosis visual del anciano _(clinical)_; Charles Bonnet syndrome _(clinical_bilingual)_

**Exclusiones**
- [[#PER_011 · Alucinosis]] Alucinosis: El síndrome de Charles Bonnet es una causa específica de alucinosis.
- [[#NEU_004 · Alucinosis peduncular]] Alucinosis peduncular: El síndrome de Charles Bonnet se debe a deaferentación por deterioro visual periférico; la alucinosis peduncular se origina en lesiones vasculares o tumorales del mesencéfalo o tálamo.

> [!danger] Alertas
> - **management_warning:** No requiere antipsicóticos; la explicación y la mejora visual (si es posible) son lo principal.

**Notas docentes**
- El insight suele estar intacto, pero en algunos casos puede haber duda inicial.
- Explorar siempre agudeza visual (cataratas, degeneración macular) y tranquilizar al paciente sobre la naturaleza benigna y no psicótica del fenómeno cuando el juicio de realidad está conservado.

**Trampas cognitivas**
- Diagnosticar psicosis o demencia por las alucinaciones sin explorar la agudeza visual.

**Ejemplos**
- _observation:_ Mujer de 80 años con degeneración macular avanzada refiere: “Veo niños jugando en la esquina de la habitación; cuando les hablo, desaparecen. Sé que es por la vista”.

**Codificación:** cie11: `9D56` Visual release hallucinations · snomed_ct:
**Procedencia:** Charles Bonnet; de Morsier; Oftalmología; Neuropsiquiatría geriátrica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### NEU_004 · Alucinosis peduncular

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Alucinaciones visuales vívidas, a menudo complejas (figuras, animales, escenas), con insight preservado, asociadas a lesiones del mesencéfalo (pedúnculos cerebrales) o tálamo. Descrita por Lhermitte (1922).

**Rasgos requeridos**
- alucinaciones visuales lúcidas
- conciencia de irrealidad (insight)
- lesión estructural en mesencéfalo o tálamo (infarto, tumor, inflamación)

**Marcador subjetivo:** “Veo animales y personas que sé que no existen, pero son tan reales como si estuvieran ahí”.
**Marcador conductual:** Describe las alucinaciones con detalle, no actúa como si fueran reales.

**Sinónimos:** alucinosis de Lhermitte _(clinical)_; peduncular hallucinosis _(clinical_bilingual)_

**Exclusiones**
- [[#PER_011 · Alucinosis]] Alucinosis: La alucinosis peduncular es una subcategoría etiológica.
- [[#NEU_003 · Síndrome de Charles Bonnet]] Síndrome de Charles Bonnet: La alucinosis peduncular responde a lesión central mesencefálica/talámica; el síndrome de Charles Bonnet ocurre por pérdida visual periférica sin lesión encefálica focal.

> [!danger] Alertas
> - **neurological_warning:** Sospechar lesión vascular o tumoral en mesencéfalo; realizar neuroimagen urgente.

**Notas docentes**
- Las alucinaciones suelen ser más floridas y con mayor insight que en el delirium.
- Requiere neuroimagen urgente (RM cerebral) por su asociación clásica a lesiones mesencefálicas, talámicas o pontinas (vasculares, tumorales o desmielinizantes).

**Trampas cognitivas**
- Atribuir a psicosis funcional y retrasar el diagnóstico neurológico.

**Ejemplos**
- _observation:_ Paciente con infarto talámico refiere: “Veo soldados marchando en mi habitación, sé que no son reales, pero los veo claramente”.

**Codificación:** snomed_ct:
**Procedencia:** Lhermitte; van Bogaert; Neurología; Neurooftalmología

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### NEU_005 · Síndrome de la mano alienígena

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Fenómeno en el cual una extremidad (generalmente la mano) realiza movimientos involuntarios, complejos y dirigidos a un objetivo, que el paciente no reconoce como propios o siente que actúa con voluntad propia. Asociado a lesiones del cuerpo calloso, lóbulo frontal medial o parietal.

**Rasgos requeridos**
- movimientos involuntarios de una mano
- sensación de que la mano actúa por sí misma
- el paciente puede intentar sujetar la mano con la otra

**Marcador subjetivo:** “Mi mano izquierda me agarra la ropa y yo no la controlo; a veces me da golpes sin querer”.
**Marcador conductual:** Una mano desabotona la camisa mientras la otra la abotona; la mano alienígena interfiere con acciones voluntarias.

**Sinónimos:** mano extraña _(clinical)_; alien hand syndrome _(clinical_bilingual)_

**Exclusiones**
- [[#SELF_001 · Actos impuestos (pasividad volitiva)]] Actos impuestos (pasividad volitiva): En la mano alienígena no suele haber atribución a una fuerza externa personalizada; es más un fallo del control motor.
- [[#MOT_003 · Apraxia ideomotora]] Apraxia ideomotora: En la mano alienígena los movimientos son propositivos, en la apraxia hay falla en la ejecución del plan motor.

> [!danger] Alertas
> - **neurological_warning:** Lesión típica: cuerpo calloso + lóbulo frontal medial (síndrome de desconexión).

**Notas docentes**
- Se diferencia de la apraxia ideomotora porque los movimientos son complejos y propositivos, aunque no deseados.
- Diferenciar de los actos impuestos psicóticos (SELF_001): en la mano alienígena el paciente reconoce el movimiento anómalo como neurológico ('mi mano actúa sola') sin atribuirlo a un agente externo delirante.

**Trampas cognitivas**
- Confundir con discinesia o corea; en mano alienígena los movimientos son más organizados.

**Ejemplos**
- _observation:_ Paciente con lesión del cuerpo calloso: la mano izquierda agarra un objeto y no lo suelta; la mano derecha intenta liberarlo, creando una lucha entre ambas manos.

**Codificación:** snomed_ct:
**Procedencia:** Brion; Jedynak; Goldstein; Neuropsiquiatría; Neurología conductual

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### NEU_006 · Comportamiento de utilización

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Tendencia a utilizar objetos del entorno de forma automática e inapropiada cuando se presentan, sin poder inhibir la acción. Descrito por Lhermitte (1983) en lesiones frontales.

**Rasgos requeridos**
- uso forzado de objetos colocados frente al paciente
- incapacidad de inhibir la acción
- el paciente reconoce lo inapropiado pero no puede evitarlo

**Marcador subjetivo:** “Veo unas gafas y me las pongo aunque no las necesite; no puedo evitarlo”.
**Marcador conductual:** Toma un martillo y comienza a golpear sin que se le haya pedido; bebe de un vaso vacío; usa un peine aunque tenga el pelo liso.

**Sinónimos:** utilization behaviour _(clinical_bilingual)_; conducta de agarre automático _(clinical)_

**Exclusiones**
- [[#CAT_003 · Mitmachen y Mitgehen]] Mitmachen y Mitgehen: En mitgehen la respuesta es al movimiento del examinador; en utilización es al objeto.

> [!danger] Alertas
> - **neurological_warning:** Sugiere lesión del lóbulo frontal (áreas premotoras y cinguladas).

**Notas docentes**
- Es una forma de 'desinhibición conductual' relacionada con el fenómeno de 'dependencia ambiental'.
- Evaluar colocando objetos cotidianos (peine, bolígrafo, vaso) al alcance sin dar instrucciones y observar si el paciente los manipula compulsivamente; orienta a disfunción prefrontal.

**Trampas cognitivas**
- Interpretar como oposicionismo o negativismo; es todo lo contrario: obediencia exagerada al objeto.

**Ejemplos**
- _observation:_ El examinador coloca un cepillo de dientes sobre la mesa; el paciente lo toma y comienza a cepillarse los dientes aunque acabe de hacerlo.

**Codificación:** snomed_ct:
**Procedencia:** Lhermitte; Neurología conductual; Neuropsicología

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### NEU_007 · Paratonía (Gegenhalten)

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Resistencia involuntaria al movimiento pasivo que aumenta en proporción a la fuerza aplicada por el examinador, sin que el paciente pueda relajarse. Se diferencia del negativismo porque no es una oposición activa, sino una rigidez modulada por la intensidad del estímulo.

**Rasgos requeridos**
- aumento de resistencia al movimiento pasivo
- resistencia proporcional a la fuerza del examinador
- el paciente no puede inhibirla voluntariamente

**Marcador subjetivo:** “No puedo dejar de tensarme cuando me mueven; es automático”.
**Marcador conductual:** Al intentar flexionar el brazo del paciente, ofrece más resistencia cuanto más fuerte se empuja; al cesar la fuerza, el brazo no queda fijo como en catalepsia.

**Sinónimos:** resistencia involuntaria _(clinical)_; paratonia _(clinical_bilingual)_

**Exclusiones**
- [[#VOL_009 · Negativismo]] Negativismo: El negativismo es una oposición activa y a menudo deliberada; la paratonía es involuntaria y proporcional.
- [[#VOL_004 · Flexibilidad cérea]] Flexibilidad cérea: En flexibilidad cérea la resistencia es plástica y constante; en paratonía es proporcional.

> [!danger] Alertas
> - **clinical_attention:** Frecuente en lesiones frontales y demencias (especialmente Alzheimer avanzado).

**Notas docentes**
- Es un signo de 'dependencia ambiental' del tono muscular.
- Explorar pidiendo al paciente que relaje el brazo mientras se moviliza pasivamente a distintas velocidades; la resistencia aumenta proporcionalmente al intento de mover la extremidad, a diferencia de la rueda dentada (NEU_008).

**Trampas cognitivas**
- Confundir con rigidez extrapiramidal (parkinsoniana) donde la resistencia es constante (cogwheel).

**Ejemplos**
- _observation:_ Al explorador que intenta mover el codo, el paciente opone más resistencia cuanto más rápido o fuerte se mueve; si se mueve muy lentamente, la resistencia disminuye.

**Codificación:** snomed_ct:
**Procedencia:** Kleist; Duensing; Neurología; Psiquiatría geriátrica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### NEU_008 · Rigidez en rueda dentada

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-u0e (codigo CIE-11 MMS verificado). Contenido clinico nuclear sin cambios.

**Definición.** Signo motor extrapiramidal caracterizado por una resistencia intermitente y escalonada percibida durante la movilización pasiva de una articulación, debida a la superposición de temblor sobre hipertonía rígida.

**Rasgos requeridos**
- resistencia escalonada o en saltos rítmicos a la movilización pasiva
- independencia respecto a la velocidad del movimiento pasivo (diferente de espasticidad)
- asociación frecuente a bloqueo dopaminérgico o parkinsonismo

**Marcador subjetivo:** El paciente puede referir rigidez o torpeza en extremidades.
**Marcador conductual:** Al flexionar y extender pasivamente muñeca o codo se palpan resaltos rítmicos regulares.

**Sinónimos:** signo de Negro _(neurológico)_; cogwheel rigidity _(clínico)_

**Exclusiones**
- [[#VOL_004 · Flexibilidad cérea]] Flexibilidad cérea: La flexibilidad cérea presenta resistencia plástica uniforme y mantenimiento de posturas impuestas, sin resaltos rítmicos extrapiramidales.
- [[#NEU_007 · Paratonía (Gegenhalten)]] Paratonía (Gegenhalten): La paratonía aumenta de forma proporcional a la fuerza aplicada por el examinador y no presenta el patrón rítmico en saltos de la rueda dentada.

> [!danger] Alertas
> - **management_warning:** Signo extrapiramidal frecuente por antagonistas D2 (antipsicóticos, metoclopramida); revisar medicación y vigilar progresión si aparece fiebre o disautonomía.

**Notas docentes**
- Realice movilización pasiva lenta y continua de muñeca y codo (con maniobra de Froment en la extremidad contralateral) buscando resaltos rítmicos superpuestos a la hipertonía.
- Diferenciar de VOL_004 Flexibilidad cérea (plasticidad moldeable uniforme), de NEU_007 Paratonía (resistencia proporcional al esfuerzo) y de la rigidez en 'tubo de plomo' del SNM_001 Síndrome neuroléptico maligno.

**Codificación:** cie11: `MB47.8` Muscular hypertonia
**Procedencia:** Negro; neuropsiquiatria_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## NSC

### NSC_001 · Saliencia aberrante

- [ ] **Revisado por completo**

**Tipo:** constructo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (neurobiological_substrate); DOM-08 Sensopercepción (neurobiological_substrate)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 10 emd-y9e (APP/NEU/NSC/PHM/SOM): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Mecanismo neurocognitivo por el cual estímulos neutros o irrelevantes adquieren una significación anómala, intensa y a menudo amenazante, contribuyendo a la formación de delirios y alucinaciones (Kapur, 2003).

**Rasgos requeridos**
- asignación de significado desproporcionado a estímulos banales
- experiencia subjetiva de novedad, relevancia o extrañeza sin causa objetiva
- puede preceder o acompañar síntomas psicóticos positivos

**Marcador subjetivo:** “De repente todo me llama la atención, como si todo fuera importante o escondiera un mensaje”.
**Marcador conductual:** Hipervigilancia, fijación en detalles triviales, imposibilidad de filtrar estímulos irrelevantes.

**Sinónimos:** significación anómala _(clinical)_; aberrant salience _(clinical_bilingual)_

**Exclusiones**
- [[#DEL_018 · Humor delirante (Wahnstimmung)]] Humor delirante (Wahnstimmung): La saliencia aberrante es un constructo neurocognitivo teórico (Kapur); el humor delirante (Wahnstimmung) es el fenómeno clínico observable/reportado de extrañeza y significación inminente.

> [!danger] Alertas
> - **conceptual_note:** Constructo teórico, no síntoma directamente observable. Útil para integrar neurobiología y fenomenología.

**Notas docentes**
- Central en la teoría dopaminérgica de la psicosis.
- Explica por qué los delirios suelen comenzar con una 'atmósfera delirante' (Wahnstimmung).

**Trampas cognitivas**
- Aplicar el término como si fuera un síntoma clínico primario sin evidencia empírica directa.

**Ejemplos**
- _patient_quote:_ De repente, las nubes, los carteles, todo tenía un significado especial, como si el universo me hablara.

**Codificación:** sin códigos
**Procedencia:** Kapur; Neuroscience; Neuropsiquiatría; Psicosis

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### NSC_002 · Metacognición

- [ ] **Revisado por completo**

**Tipo:** capacidad · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (cognitive_insight); DOM-10 Funciones cognitivas (cognitive_domain)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Capacidad de reflexionar sobre los propios procesos cognitivos, monitorizar el conocimiento y regular la conducta basada en esa reflexión. Incluye conocimiento metacognitivo (saber sobre el propio saber) y regulación metacognitiva (control de la cognición).

**Rasgos requeridos**
- capacidad de autoobservación cognitiva
- capacidad de evaluar la certeza o validez de los propios pensamientos
- capacidad de modificar estrategias cognitivas ante el error

**Marcador subjetivo:** “Me doy cuenta de que a veces confundo mis pensamientos con la realidad; puedo parar y revisar si es lógico”.
**Marcador conductual:** Pausas para corregir el discurso, expresión de dudas razonables sobre la propia memoria o percepción.

**Sinónimos:** pensar sobre el pensar _(patient_report)_

**Exclusiones**
- [[#INS_007 · Insight intelectual]] Insight intelectual: El insight es un tipo de conocimiento metacognitivo sobre la enfermedad; la metacognición es un dominio más amplio.
- [[#PHM_005 · Déficit metacognitivo]] Déficit metacognitivo: NSC_002 describe la capacidad cognitiva general de metacognición; PHM_005 describe su alteración clínica en esquizofrenia o TOC.

**Notas docentes**
- Su déficit es central en la esquizofrenia (pobre insight) y en el TOC (metacogniciones disfuncionales).
- Evaluar preguntando cómo monitorea sus propios pensamientos ('¿cómo sabe cuándo está seguro de una idea?') y distinguir déficit metacognitivo de simple bajo nivel educativo.

**Trampas cognitivas**
- Confundir con inteligencia general; un paciente inteligente puede tener pobre metacognición.

**Ejemplos**
- _observation:_ El paciente refiere: “Cuando me pongo ansioso, sé que mis pensamientos se vuelven catastróficos sin motivo; entonces intento relajarme y cambiar el foco”.

**Codificación:** sin códigos
**Procedencia:** Flavell; Wells; Psicología cognitiva; Esquizofrenia; TOC

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### NSC_003 · Anomalía del sentido de agencia

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression); DOM-07 Pensamiento: contenido (prodromal_marker)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Alteración de la sensación de ser el iniciador y controlador de las propias acciones. Puede presentarse como disminución (las acciones se sienten automáticas, no propias) o exageración (sobrerreflexividad sobre cada movimiento). Diferente de los fenómenos de pasividad donde hay atribución externa explícita.

**Rasgos requeridos**
- vivencia de extrañeza respecto al origen de la acción propia
- ausencia de atribución delirante a una fuerza externa (a diferencia de actos impuestos)
- preservación parcial del juicio de realidad

**Marcador subjetivo:** “Muevo la mano, pero no siento que yo la haya movido; es como si se moviera sola, aunque sé que soy yo”.
**Marcador conductual:** Movimientos torpes, vacilantes, necesidad de verificar visualmente las propias acciones.

**Sinónimos:** no me siento autor de mis actos _(patient_report)_; sense of agency _(clinical_bilingual)_

**Exclusiones**
- [[#SELF_001 · Actos impuestos (pasividad volitiva)]] Actos impuestos (pasividad volitiva): En los actos impuestos hay atribución explícita a una fuerza externa; aquí hay extrañeza sin atribución.

> [!danger] Alertas
> - **clinical_attention:** Puede ser un marcador prodrómico de esquizofrenia (EASE).

**Notas docentes**
- Se distingue de la despersonalización porque ésta afecta al yo global, no específicamente a la agencia motora.
- Explorar en qué medida el paciente se siente autor de sus acciones e intenciones; en estados prodrómicos aparece como extrañeza sutil sin elaboración delirante de control externo (DEL_017).

**Trampas cognitivas**
- Interpretar como mera torpeza motora o falta de coordinación.

**Ejemplos**
- _observation:_ “Cuando escribo, no siento que los trazos los haga yo; mis dedos se mueven pero yo solo observo”. No lo atribuye a un agente externo, solo reporta falta de propiedad sobre la acción.

**Codificación:** sin códigos
**Procedencia:** Parnas; Sass; EASE; Fenomenología; Esquizofrenia

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## PER

### PER_001 · Acoasmas

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Alucinaciones auditivas elementales no verbales, como zumbidos, silbidos o ruidos simples.

**Rasgos requeridos**
- presencia clínica de acoasmas
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Escucho zumbidos, chasquidos o silbidos claros cuando no hay ningún ruido alrededor.
**Marcador conductual:** Se observan signos conductuales coherentes con acoasmas en contexto clínico.

**Sinónimos:** acoasmas _(clínico)_

**Exclusiones**
- [[#PER_014 · Ilusión]] Ilusión: En los acoasmas no existe estímulo acústico externo; en la ilusión se malinterpreta un sonido real.

> [!danger] Alertas
> - **clinical_warning:** Descartar delirium (6D70), epilepsia del lóbulo temporal (8A60) y tóxico (6C40).
> - **diagnostic_warning:** Diferenciar de ilusión auditiva (estímulo real distorsionado).

**Notas docentes**
- Exploración: preguntar si 'escucha voces' y si 'está seguro de que son reales'.
- Diferencial: la alucinación auditiva es sin estímulo; la ilusión distorsiona un sonido real.

**Trampas cognitivas**
- Confundir con ilusión (en ésta hay estímulo real).
- Asumir origen psiquiátrico sin descartar organicidad.

**Ejemplos**
- _observation:_ Refiere sonidos elementales sin lenguaje: “Oigo zumbidos, pitidos, chasquidos o pasos”, sin palabras articuladas ni voces. Puede localizarlo “como si viniera del pasillo”, pero no identifica contenido semántico (alucinación auditiva no formada).

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_002 · Alucinaciones auditivas comentadoras

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Voces que narran en tercera persona las acciones del paciente mientras ocurren.

**Rasgos requeridos**
- presencia clínica de alucinaciones auditivas comentadoras
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Una voz va narrando todo lo que hago en el momento: 'ahora se levantó, ahora abrió la puerta'.
**Marcador conductual:** Se observan signos conductuales coherentes con alucinaciones auditivas comentadoras en contexto clínico.

**Sinónimos:** alucinaciones auditivas comentadoras _(clínico)_

**Exclusiones**
- [[#PER_003 · Alucinaciones auditivas dialogantes]] Alucinaciones auditivas dialogantes: Las comentadoras narran las acciones del paciente en tercera persona; las dialogantes son dos o más voces conversando entre sí.

> [!danger] Alertas
> - **safety_critical:** Explorar contenido imperativo (riesgo suicida/heteroagresivo).
> - **diagnostic_warning:** Diferenciar de alucinación funcional (evocada por estímulo real).

**Notas docentes**
- Exploración: preguntar qué dicen las voces y si 'le ordenan' algo.
- Diferencial: las voces comentadoras son típicas de esquizofrenia; las funcionales aparecen solo con ruido de fondo.

**Trampas cognitivas**
- No explorar el contenido (imperativas = riesgo).
- Asumir que toda alucinación auditiva es psicótica.

**Ejemplos**
- _observation:_ Escucha una voz en tercera persona que narra su conducta: “Ahora se está poniendo los zapatos… ahora va hacia la puerta… está buscando las llaves”. El paciente la describe como externa, persistente y no controlable, y ajusta conducta (se detiene, mira alrededor, responde a la voz).

**Codificación:** cie11: `MB27.20` Auditory hallucinations https://id.who.int/icd/entity/20703444 · snomed_ct:
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_003 · Alucinaciones auditivas dialogantes

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Dos o más voces que dialogan entre sí, usualmente acerca del paciente.

**Rasgos requeridos**
- presencia clínica de alucinaciones auditivas dialogantes
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Oigo dos voces conversando entre ellas y discutiendo sobre mí como si estuvieran en el cuarto.
**Marcador conductual:** Se observan signos conductuales coherentes con alucinaciones auditivas dialogantes en contexto clínico.

**Sinónimos:** alucinaciones auditivas dialogantes _(clínico)_

**Exclusiones**
- [[#PER_002 · Alucinaciones auditivas comentadoras]] Alucinaciones auditivas comentadoras: Las dialogantes conversan entre sí sobre el paciente; las comentadoras narran continuamente sus actos.

> [!danger] Alertas
> - **clinical_warning:** Descartar delirium (6D70) y tóxico (6C40).
> - **diagnostic_warning:** Diferenciar de alucinación auditiva simple.

**Notas docentes**
- Exploración: preguntar si 'las voces hablan entre ellas'.
- Diferencial: las voces dialogantes son un síntoma de esquizofrenia; el pensamiento en voz alta es voluntario.

**Trampas cognitivas**
- Confundir con pensamiento en voz alta.
- No explorar el carácter 'dialogante' de las voces.

**Ejemplos**
- _observation:_ Refiere dos o más voces que conversan entre sí sobre él: una dice “Es un inútil” y otra responde “Déjalo”. El paciente se asume como objeto de la conversación, se muestra reactivo (ansioso/irritable) y reporta ser espectador pasivo.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_004 · Alucinaciones cenestésicas

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Percepciones corporales o viscerales anómalas sin correlato somático objetivo.

**Rasgos requeridos**
- presencia clínica de alucinaciones cenestésicas
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Siento corrientes y movimientos extraños por dentro de mis órganos, como si algo se desplazara en mi interior.
**Marcador conductual:** Se observan signos conductuales coherentes con alucinaciones cenestésicas en contexto clínico.

**Sinónimos:** alucinaciones cenestésicas _(clínico)_

> [!danger] Alertas
> - **clinical_warning:** Descartar delirium (6D70), tóxico (6C40) y causa neurológica.
> - **diagnostic_warning:** Diferenciar de alucinación táctil simple.

**Notas docentes**
- Exploración: pedir al paciente que describa la sensación ('como si...').
- Diferencial: la alucinación cenestésica es bizarra; el dolor orgánico tiene correlato médico.

**Trampas cognitivas**
- Confundir con dolor orgánico.
- No explorar la naturaleza 'extraña' de la sensación.

**Ejemplos**
- _observation:_ Describe sensaciones internas extrañas y no fisiológicas: “Siento que me estiran los intestinos” o “hay electricidad en mis venas”. La cualidad es somática profunda, localizada “por dentro”, con vivencia de extrañeza corporal y, a veces, atribuciones explicativas secundarias.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_005 · Alucinaciones hipnagógicas

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression); DOM-13 Integración clínica (anti-omisión) (differential_anchor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Percepciones falsas durante la transición de vigilia a sueño.

**Rasgos requeridos**
- relación temporal con inicio del sueño
- modalidad perceptiva definida
- curso episódico y breve

**Marcador subjetivo:** Describe imágenes o sonidos al quedarse dormido.
**Marcador conductual:** Episodios breves ligados al inicio del sueño.

**Sinónimos:** alucinaciones al quedarme dormido _(patient_report)_

**Exclusiones**
- [[#PER_010 · Alucinación verdadera]] Alucinación verdadera: Las alucinaciones verdaderas no dependen de la transición sueño-vigilia y pueden ocurrir durante el día.
- [[#PER_021 · Pseudoalucinación]] Pseudoalucinación: En pseudoalucinación predomina la atribución interna, no el anclaje a sueño.
- [[#PER_006 · Alucinaciones hipnopómpicas]] Alucinaciones hipnopómpicas: Las hipnagógicas ocurren al iniciar el sueño; las hipnopómpicas ocurren al despertar.

> [!danger] Alertas
> - **management_warning:** Si son frecuentes, angustiantes o se acompañan de somnolencia diurna/cataplejía, explorar trastornos del sueño antes de clasificar como psicosis.

**Notas docentes**
- Son comunes en población general; el anclaje temporal al inicio del sueño es el dato clave.
- Registrar frecuencia, angustia, somnolencia diurna y uso de sustancias/hipnóticos.

**Trampas cognitivas**
- Codificar como psicosis por omitir el vínculo con el sueño.
- No preguntar si ocurren solo al conciliar el sueño.

**Ejemplos**
- _observation:_ En el tránsito a quedarse dormido, el paciente ve destellos/patrones geométricos brillantes o escucha que alguien dice su nombre; se sobresalta y se despierta, y reconoce el contexto temporal (“justo cuando me estaba durmiendo”). El fenómeno se vincula al inicio del sueño, con breve duración.

> [!note]- Marcadores computables (3)
> - `sleep_transition` (categorical): hipnagogica, hipnopompica, no_relacionada
> - `sensory_modality` (categorical): auditiva, visual, olfatoria, gustativa, tactil, somatica, mixta, no_especificada
> - `daytime_occurrence` (boolean)

**Codificación:** cie11: `MB27.23` Hypnagogic hallucinations
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_006 · Alucinaciones hipnopómpicas

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression); DOM-13 Integración clínica (anti-omisión) (differential_anchor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Percepciones falsas durante la transición de sueño a vigilia.

**Rasgos requeridos**
- relación temporal con el despertar
- modalidad perceptiva definida
- curso episódico y breve

**Marcador subjetivo:** Refiere imágenes o sonidos al despertar.
**Marcador conductual:** Episodios breves ligados al despertar.

**Sinónimos:** alucinaciones al despertar _(patient_report)_

**Exclusiones**
- [[#PER_010 · Alucinación verdadera]] Alucinación verdadera: Las alucinaciones verdaderas pueden ocurrir fuera de transiciones sueño-vigilia.
- [[#PER_005 · Alucinaciones hipnagógicas]] Alucinaciones hipnagógicas: Las hipnopómpicas ocurren al despertar; las hipnagógicas ocurren en la transición vigilia-sueño.

> [!danger] Alertas
> - **management_warning:** Si coexisten con parálisis del sueño, somnolencia diurna o cataplejía, priorizar evaluación de trastorno del sueño.

**Notas docentes**
- Son comunes; la temporalidad al despertar define el fenómeno.
- Registrar parálisis del sueño y factores precipitantes (privación de sueño, sustancias).

**Trampas cognitivas**
- Asumir psicosis sin documentar temporalidad al despertar.
- No diferenciar de delirium si el paciente está confuso de forma sostenida.

**Ejemplos**
- _observation:_ Al despertar por la mañana, con ojos abiertos, ve por segundos una figura al pie de la cama que se desvanece al aumentar el estado de alerta. Puede decir: “Fue al abrir los ojos; luego ya no estaba”. La clave es la aparición en el despertar y desaparición con vigilia plena.

> [!note]- Marcadores computables (3)
> - `sleep_transition` (categorical): hipnagogica, hipnopompica, no_relacionada
> - `sensory_modality` (categorical): auditiva, visual, olfatoria, gustativa, tactil, somatica, mixta, no_especificada
> - `daytime_occurrence` (boolean)

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_007 · Alucinación extracampina

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Alucinación que se percibe fuera del campo sensorial fisiológico normal del individuo.

**Rasgos requeridos**
- localización externa clara
- posición fuera del rango normal de visión, audición o tacto
- concepción espacial de la alucinación

**Marcador subjetivo:** El paciente refiere 'ver' a alguien parado exactamente detrás de él o en otra habitación a través de paredes opacas.
**Marcador conductual:** Girar la cabeza bruscamente hacia zonas fuera de su campo visual; conductas de evitación de objetos 'invisibles' pero situados espacialmente.

**Sinónimos:** alucinación fuera de campo _(clínico)_

**Exclusiones**
- [[#PER_022 · Sentido de presencia]] Sentido de presencia: En el sentido de presencia hay convicción de alguien cercano sin percepción sensorial; en la extracampina existe percepción sensorial definida fuera del campo fisiológico.

> [!danger] Alertas
> - **clinical_differentiation:** Distinguir de pseudoalucinación, sentido de presencia y error de localización; verificar si la percepción ocurre realmente fuera del campo sensorial fisiológico.

**Notas docentes**
- Es un fenómeno espacialmente paradójico. El paciente no 'siente' que está ahí, 'lo ve' con los ojos de la mente pero proyectado fuera del rango visual.
- Diferenciar del 'Sentido de presencia' donde no hay imagen sensorial clara.

**Trampas cognitivas**
- Confundir con una idea delirante de seguimiento si el paciente no describe una cualidad sensorial clara.

**Codificación:** snomed_ct: · cie11: `MB27.2Y` Other specified hallucinations
**Procedencia:** Sims; Bleuler; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_008 · Alucinación funcional

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Percepción alucinatoria que se produce solo en presencia de un estímulo sensorial real en la misma modalidad, persistiendo de forma paralela a este.

**Rasgos requeridos**
- presencia de un estímulo real (disparador)
- alucinación en la misma modalidad que el estímulo
- coexistencia del estímulo real y la percepción falsa

**Marcador subjetivo:** El paciente refiere oír voces solo cuando hay ruidos de fondo (agua, tráfico, motores).
**Marcador conductual:** Búsqueda de ruidos para 'activar' o 'enmascarar' voces; detenerse cuando el ruido real cesa.

**Sinónimos:** alucinación desencadenada _(clínico)_

**Exclusiones**
- [[#PER_014 · Ilusión]] Ilusión: En la ilusión el estímulo real se transforma; en la alucinación funcional, se perciben ambos simultáneamente.
- [[#PER_009 · Alucinación refleja]] Alucinación refleja: En la funcional el estímulo real y la alucinación comparten modalidad sensorial; en la refleja pertenecen a modalidades distintas.

> [!danger] Alertas
> - **diagnostic_critical:** Frecuente en esquizofrenia; requiere distinción precisa de la ilusión para evaluar gravedad del juicio de realidad.

**Notas docentes**
- El ejemplo clásico es oír voces en el ruido del motor de un avión o en el caer del agua del grifo.
- La alucinación cesa inmediatamente cuando el estímulo real desaparece.

**Trampas cognitivas**
- Confundir con pareidolia, donde hay un esfuerzo proactivo por dar forma al ruido.

**Codificación:** snomed_ct:
**Procedencia:** Sims; Fish; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_009 · Alucinación refleja

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Un estímulo real en una modalidad sensorial produce una alucinación inmediata en una modalidad sensorial diferente.

**Rasgos requeridos**
- estímulo real presente
- alucinación en modalidad distinta al estímulo
- vínculo causal subjetivo inmediato

**Marcador subjetivo:** El paciente refiere sentir sensaciones físicas o ver colores al escuchar sonidos específicos.
**Marcador conductual:** Reacciones físicas (sobresalto, frotarse la piel) ante sonidos debido a la percepción alucinatoria táctil/visual.

**Sinónimos:** sinestesia patológica _(clínico)_

**Exclusiones**
- [[#PER_008 · Alucinación funcional]] Alucinación funcional: En la refleja el estímulo desencadenante está en otra modalidad sensorial; en la funcional ocurre en la misma modalidad.

> [!danger] Alertas
> - **toxicological_warning:** Se describe en intoxicación por alucinógenos (LSD, mescalina), patología del lóbulo temporal y esquizofrenia.

**Notas docentes**
- A diferencia de la sinestesia constitucional, esta es intrusiva, a menudo displacentera y surge en el contexto de un trastorno o intoxicación.
- Ejemplo: El sonido de una llave girando produce una sensación de pinchazo en el costado.

**Trampas cognitivas**
- Confundir con metáforas poéticas o asociaciones de ideas normales.

**Codificación:** cie11: `MB27.Z` Hallucinations · snomed_ct:
**Procedencia:** Sims; Oyebode; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_010 · Alucinación verdadera

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.1
**Dominios:** DOM-08 Sensopercepción (primary_expression); DOM-12 Evaluación de riesgo (risk_factor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Percepción sin estímulo externo con cualidad de realidad y localización externa.

**Rasgos requeridos**
- atribución externa del fenómeno
- convicción de realidad
- independencia del control voluntario

**Marcador subjetivo:** Afirma oír/ver algo real fuera de sí mismo.
**Marcador conductual:** Responde a estímulos inexistentes como si fueran reales.

**Sinónimos:** alucinación _(clinical)_; voces externas _(patient_report)_

**Exclusiones**
- [[#PER_021 · Pseudoalucinación]] Pseudoalucinación: En la pseudoalucinación existe atribución interna y juicio de realidad conservado.
- [[#PER_014 · Ilusión]] Ilusión: La ilusión requiere un estímulo real malinterpretado.
- [[#PER_011 · Alucinosis]] Alucinosis: En la alucinosis se conserva el juicio de realidad (insight de irrealidad); en la alucinación verdadera hay convicción de realidad.

> [!danger] Alertas
> - **diagnostic_error:** Confirmar atribución externa, convicción de realidad y modalidad sensorial antes de codificar.
> - **organic_warning:** ALERTA: Alucinaciones visuales verdaderas sugieren etiología orgánica (p. ej., delirium o demencias) antes que psiquiátrica pura.

**Notas docentes**
- La clave no es el contenido, sino el locus y la convicción.
- Registrar modalidad sensorial y grado de insight.

**Trampas cognitivas**
- Confundir pseudoalucinaciones o intrusiones con alucinaciones verdaderas.
- No especificar modalidad, perdiendo información diagnóstica y de riesgo.

**Ejemplos**
- _observation:_ El paciente señala una silla vacía y afirma: “Ahí está un perro negro, sentado; lo veo claramente”. Describe ubicación en el espacio externo, con corporeidad y perspectiva (“está a dos metros, de lado”), intenta apartarse para “no tocarlo” y mantiene convicción de realidad. No logra suprimir la experiencia ni duda de su carácter perceptivo pese a ausencia de estímulo.

> [!note]- Marcadores computables (3)
> - `external_attribution` (boolean)
> - `reality_conviction` (ordinal_0_3): 0=duda, 1=parcial, 2=alta, 3=delirante
> - `sensory_modality` (categorical): auditiva, visual, olfatoria, gustativa, tactil, somatica, mixta, no_especificada

**Codificación:** cie11: `MB27.2` Hallucinations
**Procedencia:** Jaspers; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_011 · Alucinosis

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression); DOM-10 Funciones cognitivas (risk_marker)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Alucinación con juicio de realidad preservado; reconoce la irrealidad de la experiencia.

**Rasgos requeridos**
- atribución externa del fenómeno
- ausencia de estímulo real
- juicio de realidad conservado

**Marcador subjetivo:** Dice que sabe que lo percibido no es real.
**Marcador conductual:** Describe la experiencia sin actuar como si fuera real.

**Sinónimos:** alucinación con insight _(clinical_descriptive)_

**Exclusiones**
- [[#PER_010 · Alucinación verdadera]] Alucinación verdadera: En la alucinación verdadera el juicio de realidad está perdido.
- [[#PER_021 · Pseudoalucinación]] Pseudoalucinación: La pseudoalucinación se percibe en el espacio interno, no externo.

> [!danger] Alertas
> - **diagnostic_clue:** Si es visual en adulto mayor con déficit visual, considerar Síndrome de Charles Bonnet. Evitar antipsicóticos de rutina.
> - **diagnostic_clue:** Si es auditiva, explorar abstinencia alcohólica u otras causas tóxicas.

**Notas docentes**
- Clave diferencial: lugar externo + insight conservado.
- Es más frecuente en etiologías neurológicas o tóxicas que psiquiátricas primarias.

**Trampas cognitivas**
- Diagnosticar psicosis solo por localización externa.
- No explorar agudeza visual o consumo de sustancias.

**Ejemplos**
- _observation:_ Paciente mayor con deterioro visual (contexto compatible con Charles Bonnet) refiere ver “personitas con ropa de colores caminando sobre la mesa”. Agrega: “Sé que no están ahí; son mis ojos/mi cabeza, pero las veo igual”. Conserva juicio de realidad, no organiza conducta delirante alrededor del fenómeno y puede describirlo con distancia crítica.

> [!note]- Marcadores computables (2)
> - `external_attribution` (boolean)
> - `reality_conviction` (ordinal_0_3): 0=pleno insight, 1=duda leve, 2=convicción parcial, 3=convicción delirante

**Codificación:** sin códigos
**Procedencia:** Ey; Jaspers; Neurología conductual

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_012 · Distorsión perceptiva visual

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.1
**Dominios:** DOM-08 Sensopercepción (primary_expression); DOM-10 Funciones cognitivas (risk_marker)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Alteración de la calidad, tamaño o intensidad de la percepción visual de objetos reales.

**Rasgos requeridos**
- estímulo visual real presente
- distorsión consistente de tamaño, forma o proporción
- insight conservado

**Marcador subjetivo:** Describe micropsia, macropsia o deformación de objetos.
**Marcador conductual:** Señala cambios en tamaño/color sin perder el objeto real.

**Sinónimos:** dismorfopsia visual _(clínico)_

**Exclusiones**
- [[#PER_010 · Alucinación verdadera]] Alucinación verdadera: Existe estímulo visual real y el juicio de realidad está conservado.
- [[#PER_014 · Ilusión]] Ilusión: La distorsión es geométrica y sistemática, no una mala interpretación puntual.
- [[#PER_011 · Alucinosis]] Alucinosis: La alucinosis ocurre sin estímulo real.

> [!danger] Alertas
> - **safety_critical:** ALERTA: Metamorfopsia de inicio súbito puede indicar patología macular o desprendimiento de retina. Priorizar evaluación oftalmológica, especialmente si es monocular.
> - **diagnostic_clue:** Considerar etiología neurológica (migraña con aura, epilepsia occipital/parietal, lesiones corticales) ante distorsiones visuales sistemáticas.
> - **diagnostic_clue:** En niños o adolescentes, valorar Síndrome de Alicia en el País de las Maravillas.
> - **diagnostic_clue:** Explorar consumo de alucinógenos/HPPD y fármacos asociados si los síntomas son persistentes o con rastros/halos.

**Notas docentes**
- Diferenciar: si es monocular, sospechar retina/mácula (Oftalmología). Si es binocular, sospechar corteza (Neurología).
- Las micropsias/macropsias pueden aparecer en AIWS (p. ej., asociado a migraña o infecciones en población pediátrica).
- Registrar duración, lateralidad y desencadenantes (sueño, estrés, sustancias).

**Trampas cognitivas**
- Asumir etiología central y retrasar evaluación oftalmológica en metamorfopsia aguda.
- Codificar como alucinación por no documentar estímulo real.
- Omitir historia de sustancias/fármacos en distorsiones persistentes.

**Ejemplos**
- _observation:_ El paciente describe cambios de cualidad sin objeto “nuevo”: “Los colores están demasiado brillantes, como saturados” o “los contornos ondulan”. Reconoce que el objeto sigue siendo el mismo (“la pared es pared”), pero con alteración de intensidad/forma percibida, sin llegar a una figura externa inexistente.

> [!note]- Marcadores computables (6)
> - `real_stimulus_present` (boolean)
> - `distortion_type` (categorical): metamorfopsia, micropsia, macropsia, teleopsia, pelopsia
> - `insight_preserved` (boolean)
> - `sensory_modality` (categorical): visual
> - `onset` (categorical): agudo, subagudo, cronico, no_claro
> - `laterality` (categorical): monocular, binocular, no_claro

**Codificación:** sin códigos
**Procedencia:** Head; Critchley; Neurología; Oftalmología; Toxicología

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_013 · Flashback

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression); DOM-10 Funciones cognitivas (etiological_anchor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Re-experimentación involuntaria, vívida y multisensorial de un evento traumático previo, con pérdida parcial o total de la orientación temporal en el presente.

**Rasgos requeridos**
- contenido mnémico traumático específico
- cualidad perceptiva de actualidad
- desencadenante emocional o sensorial

**Marcador subjetivo:** El paciente siente que el evento pasado está ocurriendo nuevamente, no solo recordándolo.
**Marcador conductual:** Conductas defensivas congruentes con el trauma, desconexión del entorno actual.

**Sinónimos:** reviviscencia _(clinical_formal)_; volver a vivirlo _(patient_report)_

**Exclusiones**
- [[#PER_010 · Alucinación verdadera]] Alucinación verdadera: El flashback es una intrusión de memoria autobiográfica, no una percepción sin referente.
- [[#PER_011 · Alucinosis]] Alucinosis: En la alucinosis el insight se conserva de forma estable; en el flashback suele perderse transitoriamente.

> [!danger] Alertas
> - **management_warning:** Diferenciar de psicosis aguda. Priorizar contención, ansiolisis y evaluación de TEPT antes de antipsicóticos.

**Notas docentes**
- Es una intrusión de memoria en el sistema perceptivo.
- Frecuente presentación olfatoria o somática.
- La congruencia biográfica es la clave diagnóstica.

**Trampas cognitivas**
- Etiquetar como esquizofrenia a un paciente con TEPT severo.
- No investigar desencadenantes ambientales.

**Ejemplos**
- _observation:_ Superviviente de accidente describe re-experimentación súbita: “De golpe estoy otra vez atrapado en el coche; huelo gasolina, siento el golpe en el pecho y oigo el metal”, con desanclaje momentáneo del presente (queda “ida/o”, mirada fija, taquipnea), y luego reorienta progresivamente al entorno actual. La cualidad central es vivencia de “ahora mismo”, no un recuerdo narrativo voluntario.

> [!note]- Marcadores computables (3)
> - `trauma_history` (boolean)
> - `sensory_overlay` (boolean)
> - `present_time_disorientation` (boolean)

**Codificación:** sin códigos
**Procedencia:** Janet; Trauma studies

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_014 · Ilusión

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Percepción distorsionada o malinterpretada de un estímulo real existente.

**Rasgos requeridos**
- existencia de estímulo real
- distorsión perceptiva
- corregible con clarificación

**Marcador subjetivo:** El paciente reconoce el error al examinar mejor el estímulo.
**Marcador conductual:** Confunde sombras, ruidos o formas reales con otros objetos o figuras.

**Sinónimos:** malinterpretación perceptiva _(clinical)_

**Exclusiones**
- [[#PER_010 · Alucinación verdadera]] Alucinación verdadera: En la alucinación no existe estímulo externo real.
- [[#PER_001 · Acoasmas]] Acoasmas: La ilusión parte de un estímulo real deformado; los acoasmas son sonidos elementales sin estímulo externo.

> [!danger] Alertas
> - **clinical_warning:** La ilusión es una distorsión de un estímulo real; descartar causa orgánica (delirium, tóxico) si es persistente.
> - **diagnostic_warning:** Diferenciar de alucinación (sin estímulo).

**Notas docentes**
- Frecuentes en fatiga, ansiedad, baja iluminación o estados confusionales leves.
- No equivalen a psicosis.

**Trampas cognitivas**
- Interpretar ilusiones aisladas como síntoma psicótico.
- No explorar condiciones ambientales o atencionales.

**Ejemplos**
- _observation:_ En penumbra interpreta un estímulo real de forma errónea: ve un abrigo en el perchero y lo percibe como “alguien agazapado”. Al encender la luz corrige de inmediato: “Ah, es el abrigo”. Hay estímulo presente y la corrección ocurre con mejor información sensorial.

> [!note]- Marcadores computables (2)
> - `real_stimulus_present` (boolean)
> - `correctable_with_attention` (boolean)

**Codificación:** cie11: `MB27.4` Illusions
**Procedencia:** Jaspers; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_015 · Imagen eidética

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Percepciones vívidas de imágenes previas retenidas en la mente que se proyectan en el espacio exterior sin necesidad de un estímulo actual.

**Rasgos requeridos**
- proyección en el espacio externo
- vividura sensorial similar a la percepción real
- control voluntario parcial sobre la aparición/desaparición

**Marcador subjetivo:** El paciente refiere ver imágenes de objetos o escenas previas con total claridad sobre superficies.
**Marcador conductual:** El individuo observa fijamente un punto en el espacio como si viera algo real.

**Sinónimos:** eidetismo _(clínico)_; proyección eidética _(clínico)_

**Exclusiones**
- [[#PER_010 · Alucinación verdadera]] Alucinación verdadera: La imagen eidética suele ser reconocida como no real o dependiente de una percepción previa.

**Notas docentes**
- Frecuente en la infancia; se considera una variante normal en ciertos rangos de edad.
- Distinguir de alucinaciones post-consumo de alucinógenos.

**Trampas cognitivas**
- Patologizar el eidetismo en niños sin otros síntomas acompañantes.

**Ejemplos**
- _patient_quote:_ Si cierro los ojos y luego los abro mirando a la pared, sigo viendo la página del libro que estaba leyendo con todo detalle, puedo incluso leer las letras.

**Codificación:** snomed_ct:
**Procedencia:** Sims; Jaspers; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_016 · Macropsia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Distorsión visual en la que los objetos se perciben más grandes de lo real.

**Rasgos requeridos**
- presencia clínica de macropsia
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Veo los objetos y las manos mucho más grandes de su tamaño normal.
**Marcador conductual:** Se observan signos conductuales coherentes con macropsia en contexto clínico.

**Sinónimos:** macropsia _(clínico)_

> [!danger] Alertas
> - **neurological_warning:** Descartar lesión occipitoparietal, epilepsia y migraña.
> - **clinical_warning:** Descartar tóxico (alucinógenos) y delirium.

**Notas docentes**
- Exploración: preguntar si 'los objetos se ven más grandes'.
- Diferencial: la macropsia es una distorsión visual; la ilusión distorsiona un objeto real.

**Trampas cognitivas**
- Descartar macropsia como simple ilusión afectiva sin indagar alteración del tamaño percibido.
- Omitir estudio de migraña con aura, epilepsia occipitoparietal o lesión estructural ante macropsia.

**Ejemplos**
- _observation:_ Percibe aumento del tamaño aparente: “La taza se ve enorme, como gigante”. Puede coexistir con conservación parcial de realidad (“sé que suena raro, pero la veo enorme”) o con ansiedad; el rasgo definitorio es la distorsión de escala.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_017 · Metamorfopsia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Distorsión perceptiva de forma y contorno de objetos reales.

**Rasgos requeridos**
- presencia clínica de metamorfopsia
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Las líneas rectas y los bordes de los objetos se ven torcidos o deformados.
**Marcador conductual:** Se observan signos conductuales coherentes con metamorfopsia en contexto clínico.

**Sinónimos:** metamorfopsia _(clínico)_

> [!danger] Alertas
> - **neurological_warning:** Descartar lesión occipitoparietal, epilepsia y migraña.
> - **clinical_warning:** Descartar tóxico y delirium.

**Notas docentes**
- Exploración: preguntar si 'las formas cambian'.
- Diferencial: la metamorfopsia es una distorsión visual; la ilusión distorsiona un objeto real.

**Trampas cognitivas**
- Reducir la distorsión de contornos o caras (metamorfopsia) a una ilusión visual inespecífica.
- No valorar patología oftalmológica (mácula/retina) ni lesión occipitoparietal ante metamorfopsia.

**Ejemplos**
- _observation:_ Al mirar el rostro del entrevistador describe deformación dinámica: “Se le derriten los rasgos / se le mueven los ojos”. Reconoce la identidad (“sé que es usted”) pero percibe alteración de forma/contorno, no un objeto completamente distinto.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_018 · Micropsia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Distorsión visual en la que los objetos se perciben más pequeños de lo real.

**Rasgos requeridos**
- presencia clínica de micropsia
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Todo alrededor se ve diminuto y alejado, como si fuera de juguete.
**Marcador conductual:** Se observan signos conductuales coherentes con micropsia en contexto clínico.

**Sinónimos:** micropsia _(clínico)_

> [!danger] Alertas
> - **neurological_warning:** Descartar lesión occipitoparietal, epilepsia y migraña.
> - **clinical_warning:** Descartar tóxico y delirium.

**Notas docentes**
- Exploración: preguntar si 'los objetos se ven más pequeños'.
- Diferencial: la micropsia es una distorsión visual; la ilusión distorsiona un objeto real.

**Trampas cognitivas**
- Interpretar la micropsia como mera ilusión por distancia o fatiga sin explorar dismegalopsia.
- Asumir origen psiquiátrico sin descartar epilepsia temporal, aura migrañosa o encefalitis ante micropsia.

**Ejemplos**
- _observation:_ Percibe disminución de tamaño o lejanía aparente: “Las personas se ven diminutas, como muy lejos; como si estuviera viendo con binoculares al revés”. Se consigna como distorsión de escala, a veces episódica.

**Codificación:** snomed_ct: · cie11: `9D54` Visual illusions
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_019 · Palinopsia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Persistencia o recurrencia patológica de una imagen visual tras desaparecer el estímulo.

**Rasgos requeridos**
- presencia clínica de palinopsia
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Cuando dejo de mirar un objeto, su imagen sigue quedándose frente a mis ojos durante un rato.
**Marcador conductual:** Se observan signos conductuales coherentes con palinopsia en contexto clínico.

**Sinónimos:** palinopsia _(clínico)_

> [!danger] Alertas
> - **neurological_warning:** Persistente o de inicio reciente obliga a descartar lesión occipitoparietal, crisis epilépticas, migraña o efecto de fármacos y alucinógenos (HPPD); valorar neuroimagen.
> - **clinical_warning:** Descartar tóxico y delirium.

**Notas docentes**
- Exploración: preguntar si 'la imagen permanece' tras retirar el objeto.
- Diferencial: la palinopsia patológica persiste minutos u horas; la imagen consecutiva normal dura segundos.

**Trampas cognitivas**
- Confundir con imagen consecutiva normal (fisiológica).
- Tratar la palinopsia persistente como fenómeno benigno sin descartar lesión occipital, crisis o HPPD.

**Ejemplos**
- _observation:_ Tras ver un coche rojo, minutos después sigue viendo su “imagen” superpuesta en el campo visual al mirar otros lugares (“se queda pegada la silueta”). Refiere persistencia/recurrencia de la imagen más allá del estímulo, con carácter de posimagen patológica.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_020 · Pareidolia

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.1
**Dominios:** DOM-08 Sensopercepción (primary_expression); DOM-13 Integración clínica (anti-omisión) (differential_anchor); DOM-10 Funciones cognitivas (risk_marker)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Percepción de formas significativas en estímulos ambiguos o aleatorios.

**Rasgos requeridos**
- estímulo real ambiguo presente
- interpretación con patrón reconocible
- corregible o modulable con atención/clarificación

**Marcador subjetivo:** Ve caras o figuras en nubes o manchas.
**Marcador conductual:** Describe interpretaciones lúdicas de estímulos vagos.

**Sinónimos:** ver caras en las nubes _(patient_report)_

**Exclusiones**
- [[#PER_010 · Alucinación verdadera]] Alucinación verdadera: La pareidolia requiere estímulo real; la alucinación ocurre sin estímulo.

> [!danger] Alertas
> - **early_warning:** ALERTA: Pareidolias recurrentes en adultos mayores pueden asociarse a enfermedad por cuerpos de Lewy. Considerar evaluación cognitiva y pesquisa de alteraciones de sueño REM.

**Notas docentes**
- Útil como ejemplo pedagógico de ilusión: estímulo presente + interpretación.
- En adultos mayores, documentar frecuencia y coexistencia de fluctuaciones cognitivas, parkinsonismo o alteraciones del sueño.

**Trampas cognitivas**
- Codificar como alucinación por no documentar estímulo real.
- Descartar automáticamente como 'normal' cuando es recurrente en >60.

**Ejemplos**
- _observation:_ Observa estímulos ambiguos (nubes, vetas de madera, baldosas) y percibe “caras” o “animales”, pero conserva reconocimiento de la ambigüedad: “Sé que son manchas, pero mi cerebro arma una cara”. Es una atribución perceptiva sobre un patrón real, con insight y sin convicción psicótica.

> [!note]- Marcadores computables (5)
> - `real_stimulus_present` (boolean)
> - `stimulus_ambiguity` (ordinal_0_3): 0=baja, 1=leve, 2=moderada, 3=alta
> - `correctable_with_attention` (boolean)
> - `frequency` (categorical): aislada, ocasional, recurrente
> - `age_years` (integer)

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_021 · Pseudoalucinación

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression); DOM-13 Integración clínica (anti-omisión) (differential_anchor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Experiencia perceptiva vívida en espacio interno, sin objetividad plena.

**Rasgos requeridos**
- conservación del juicio de realidad
- atribución interna del fenómeno
- ausencia de convicción delirante asociada

**Marcador subjetivo:** Refiere voces 'dentro de la cabeza' o imágenes en la mente.
**Marcador conductual:** Menor respuesta conductual externa que en alucinación verdadera.

**Sinónimos:** voz interna _(patient_report)_; alucinación psíquica _(clinical_historical)_

**Exclusiones**
- [[#PER_010 · Alucinación verdadera]] Alucinación verdadera: En la alucinación verdadera existe atribución externa y pérdida del juicio de realidad.
- [[#PER_011 · Alucinosis]] Alucinosis: La pseudoalucinación se vive en el espacio interno sin objetividad plena; la alucinosis se percibe como externa pero con insight de irrealidad.

> [!danger] Alertas
> - **diagnostic_clue:** Las pseudoalucinaciones son frecuentes en trastornos de personalidad y disociativos; no codificar automáticamente como esquizofrenia.

**Notas docentes**
- Clave diferencial: lugar interno (dentro de la cabeza, ante el 'ojo mental').
- Suele haber insight de que es 'mi propia mente la que lo crea', aunque se viva como intrusivo.

**Trampas cognitivas**
- Sobre-diagnosticar psicosis por la presencia de 'voces' sin explorar el locus.
- Ignorar el malestar subjetivo por considerarlas 'menos reales' que las alucinaciones verdaderas.

**Ejemplos**
- _observation:_ El paciente relata: “Oigo la voz de mi padre, pero dentro de mi cabeza, como con el oído de la mente”. La vivencia es vívida y con cualidad de “voz”, pero localizada en el espacio interno/subjetivo; puede reconocer que no proviene del ambiente (“no viene de afuera”) y la describe como experiencia mental intrusiva más que percepción externa.

**Codificación:** sin códigos
**Procedencia:** Kandinsky; Jaspers; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_022 · Sentido de presencia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** La fuerte convicción o sensación de que alguien está presente en las proximidades, a pesar de la ausencia total de estímulos sensoriales que lo justifiquen.

**Rasgos requeridos**
- sensación de proximidad física de otra entidad
- ausencia de imagen visual o sonido claro
- certeza subjetiva de la presencia

**Marcador subjetivo:** El paciente dice: 'Sé que hay alguien detrás de mí, siento su calor/presencia, aunque no oigo ni veo nada'.
**Marcador conductual:** Mirar frecuentemente hacia atrás, cerrar puertas con llave innecesariamente, mostrar hipervigilancia.

**Sinónimos:** presencia fantasmagórica _(clínico)_; Anwesenheit _(clínico)_

**Exclusiones**
- [[#PER_007 · Alucinación extracampina]] Alucinación extracampina: En la extracampina hay una cualidad visual clara; en el sentido de presencia es una 'cuasi-percepción' sin imagen.

> [!danger] Alertas
> - **neurological_note:** Asociado frecuentemente a fatiga extrema, duelos recientes, enfermedad de Parkinson o patología del lóbulo parietal.

**Notas docentes**
- Jaspers lo describió como una 'vivencia de presencia'
- Es un fenómeno fronterizo entre la percepción y el pensamiento (idea delirante).

**Trampas cognitivas**
- Atribuir siempre a un delirio paranoide sin explorar la cualidad fenomenológica de la vivencia.

**Codificación:** snomed_ct:
**Procedencia:** Jaspers; Sims; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PER_023 · Sonorización del pensamiento (Gedankenlautwerden)

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 3 emd-y9e (PER_*): revisados risk_weight, core, exclusions y alerts

**Definición.** Vivencia auditiva de los propios pensamientos como si sonaran externamente.

**Rasgos requeridos**
- presencia clínica de sonorización del pensamiento (gedankenlautwerden)
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador subjetivo:** Escucho mis propios pensamientos en voz alta, como si sonaran fuera de mi cabeza.
**Marcador conductual:** Se observan signos conductuales coherentes con sonorización del pensamiento (gedankenlautwerden) en contexto clínico.

**Sinónimos:** sonorización del pensamiento (gedankenlautwerden) _(clínico)_

**Exclusiones**
- [[#DEL_015 · Difusión del pensamiento]] Difusión del pensamiento: En la difusión los pensamientos se escapan y otros acceden a ellos; en la sonorización el paciente los oye él mismo en voz alta.
- [[#PER_010 · Alucinación verdadera]] Alucinación verdadera: En la alucinación verbal externa la voz es percibida como ajena; en la sonorización el paciente reconoce que se trata de su propio pensamiento.

> [!danger] Alertas
> - **diagnostic_warning:** La sonorización del pensamiento es un síntoma de primer rango de Schneider; sugiere esquizofrenia (6A20).
> - **clinical_warning:** Descartar causa orgánica (epilepsia, delirium).

**Notas docentes**
- Exploración: preguntar si 'los demás pueden oír sus pensamientos'.
- Diferencial: la sonorización es un fenómeno de pasividad; el pensamiento en voz alta es voluntario.

**Trampas cognitivas**
- Confundir con 'pensar en voz alta' voluntario.
- No explorar la convicción de que 'otros lo oyen'.

**Ejemplos**
- _observation:_ El paciente dice: “En cuanto pienso algo, lo oigo en voz alta, como un eco afuera”. Diferencia entre “pensar” y “oír” y ubica el fenómeno como auditivo externo, sincronizado con el contenido del pensamiento, con malestar por exposición/“publicidad” de su mente.

**Codificación:** sin códigos
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## PHM

### PHM_001 · Alteración del campo de conciencia (EASE)

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression); DOM-10 Funciones cognitivas (associated_symptom)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Vivencia de que el campo de la conciencia (el espacio de la experiencia presente) está anormalmente estrechado, fragmentado o difuso. El paciente siente que solo puede atender a un aspecto de la realidad a la vez, o que los objetos parecen "recortados" o faltos de contexto. Descrito en la EASE (Examination of Anomalous Self-Experience).

**Rasgos requeridos**
- sensación de que la atención no puede abarcar la escena completa
- los objetos o personas parecen aislados, sin fondo
- pérdida de la totalidad del campo experiencial

**Marcador subjetivo:** “Solo puedo ver una cosa a la vez; lo demás se borra” o “las cosas están como flotando, sin contexto”.
**Marcador conductual:** Mirada fija en un punto, dificultad para cambiar el foco atencional.

**Sinónimos:** estrechamiento del campo atencional _(clinical)_; disturbance of the field of awareness _(clinical_bilingual)_

**Exclusiones**
- [[#MEM_018 · Inatención]] Inatención: La inatención es un déficit cognitivo; aquí es una alteración cualitativa de la vivencia del campo.

> [!danger] Alertas
> - **clinical_attention:** Marcador temprano de trastorno del espectro esquizofrénico (EASE).

**Notas docentes**
- Relacionado con la pérdida de la 'evidencia natural' (Blankenburg).
- Preguntar si siente que su atención o presencia 'se estrecha' o queda absorbida en detalles irrelevantes del entorno; útil en la detección temprana de trastornos del espectro esquizofrénico (escala EASE).

**Trampas cognitivas**
- No confundir con ansiedad o fatiga atencional.

**Ejemplos**
- _observation:_ “Cuando miro a una persona, el fondo desaparece; es como si la viera aislada, sin el cuarto. Me cuesta ver el conjunto”.

**Codificación:** sin códigos
**Procedencia:** Parnas; Møller; EASE; Psicopatología fenomenológica; Esquizofrenia

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PHM_002 · Rapto de atención (EASE)

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Fenómeno en el cual la atención es capturada de manera súbita e involuntaria por un estímulo externo trivial, interrumpiendo la línea de pensamiento o acción, y generando una sensación de que el estímulo 'exige' ser atendido. Descrito en la EASE.

**Rasgos requeridos**
- captura atencional involuntaria por estímulos banales
- sensación de que el estímulo 'tira' de la atención
- dificultad para desengancharse

**Marcador subjetivo:** “De repente mi atención se va a una mota de polvo en la pared y no puedo dejar de mirarla; me cuesta volver a la conversación”.
**Marcador conductual:** Pausas BRUSCAS en el habla para mirar algo irrelevante; fijación ocular en detalles sin propósito.

**Sinónimos:** captura involuntaria de la atención _(clinical)_; attentional capture _(clinical_bilingual)_

**Exclusiones**
- [[#PER_014 · Ilusión]] Ilusión: En la ilusión hay una interpretación errónea; en el rapto no hay distorsión, solo captura.

> [!danger] Alertas
> - **clinical_attention:** Frecuente en pródromos de esquizofrenia y en estados de hiperreflexividad.

**Notas docentes**
- Se diferencia de la distractibilidad en la manía (donde hay cambio rápido de interés) por la cualidad de 'imposición' y la dificultad de desenganche.
- Explorar si objetos o estímulos neutros 'atrapan' la atención de manera pasiva e involuntaria impidiendo continuar la conversación, y distinguirlo de obsesiones o fuga de ideas.

**Trampas cognitivas**
- Atribuir a falta de interés o aburrimiento.

**Ejemplos**
- _observation:_ Mientras habla, el paciente se detiene y mira fijamente una mancha en la pared: “Es que esa mancha me llamó la atención; no puedo dejar de mirarla aunque quiera seguir la conversación”.

**Codificación:** sin códigos
**Procedencia:** Parnas; EASE; Psicopatología fenomenológica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PHM_003 · Pérdida de la perspectiva (EASE)

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Incapacidad o dificultad para adoptar una perspectiva diferente de la propia, ya sea en el espacio (ver algo desde otro ángulo), en el tiempo (imaginar el pasado o futuro), o en lo social (ponerse en el lugar del otro). Forma parte de los trastornos de la ipseidad en la EASE.

**Rasgos requeridos**
- dificultad para cambiar el punto de vista espacial o temporal
- incapacidad para descentrarse cognitiva o afectivamente
- no se debe a un déficit intelectual

**Marcador subjetivo:** “No puedo imaginarme cómo ve esa mesa una persona sentada al otro lado; solo veo desde mis ojos”.
**Marcador conductual:** Interpretaciones literales y egocéntricas; falla en tareas de teoría de la mente.

**Sinónimos:** déficit de perspectiva _(clinical)_; loss of perspective _(clinical_bilingual)_

**Exclusiones**
- [[#COG_005 · Pensamiento abstracto/concreto]] Pensamiento abstracto/concreto: El pensamiento concreto es una dificultad de abstracción; la pérdida de perspectiva es más amplia (espacial, temporal, social).

**Notas docentes**
- Se relaciona con la alteración de la teoría de la mente en esquizofrenia.
- Explorar si el paciente siente que pierde su punto de vista centrado en primera persona o se confunde con la perspectiva ajena; diferenciar de despersonalización (SELF_005) y transitivismo (SELF_011).

**Trampas cognitivas**
- Confundir con falta de empatía o egocentrismo normal.

**Ejemplos**
- _observation:_ “Si me pongo al otro lado de la mesa, no puedo imaginar cómo se ve desde allí; solo existe mi punto de vista”.

**Codificación:** sin códigos
**Procedencia:** Parnas; EASE; Psicopatología fenomenológica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PHM_004 · Anomalías de la vivencia del tiempo

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Alteración de la experiencia subjetiva del tiempo, que puede manifestarse como aceleración, enlentecimiento, fragmentación, detención o pérdida de la continuidad temporal. No se debe a fármacos ni a trastornos afectivos puros (aunque puede coexistir).

**Rasgos requeridos**
- cambio cualitativo en la vivencia del paso del tiempo
- no atribuible a intoxicación o privación de sueño
- puede ser prodrómico de psicosis

**Marcador subjetivo:** “El tiempo se ha detenido, como si estuviéramos en el mismo momento para siempre” o “el tiempo pasa en pedazos, no hay continuidad”.
**Marcador conductual:** Relatos de que los segundos duran minutos o viceversa; desorientación temporal sin confusión.

**Sinónimos:** distorsión del tiempo subjetivo _(clinical)_; time experience disturbance _(clinical_bilingual)_

**Exclusiones**
- [[#CNS_006 · Lentitud del pensamiento (bradipsiquia)]] Lentitud del pensamiento (bradipsiquia): La bradipsiquia es lentitud objetiva del pensamiento; aquí es alteración cualitativa del tiempo.

> [!danger] Alertas
> - **clinical_attention:** Puede ser un marcador prodrómico de esquizofrenia (EASE).

**Notas docentes**
- Diferente de la aceleración maníaca (donde el tiempo 'vuela' subjetivamente) porque incluye fenómenos de fragmentación o detención.
- Preguntar directamente cómo percibe el paso del tiempo ('¿siente que se detiene, se fragmenta o va distinto?') y distinguirlo de la lentitud subjetiva depresiva o la desorientación temporal orgánica.

**Trampas cognitivas**
- Atribuir a simple aburrimiento o impaciencia.

**Ejemplos**
- _observation:_ “A veces siento que el tiempo se para y yo quedo congelado; luego de repente pasa muy rápido y no sé cómo llegué al final del día”.

**Codificación:** sin códigos
**Procedencia:** Minkowski; EASE; Psicopatología fenomenológica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PHM_005 · Déficit metacognitivo

- [ ] **Revisado por completo**

**Tipo:** constructo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression); DOM-10 Funciones cognitivas (associated_deficit)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Alteración de la capacidad de reflexionar sobre los propios procesos cognitivos y emocionales, así como de integrar esa reflexión para guiar la conducta adaptativa. Se ha descrito especialmente en esquizofrenia (déficit en la 'metacognición narrativa') y en TOC.

**Rasgos requeridos**
- dificultad para identificar y nombrar los propios pensamientos y emociones
- incapacidad para formar una narrativa coherente de la propia experiencia
- pobreza en la regulación cognitiva y emocional

**Marcador subjetivo:** “No sé por qué pienso lo que pienso; las cosas pasan y ya”.
**Marcador conductual:** Discurso pobre en reflexión, atribuciones causales externas, conducta rígida sin corrección de errores.

**Sinónimos:** pobreza metacognitiva _(clinical)_; metacognitive deficit _(clinical_bilingual)_

**Exclusiones**
- [[#NSC_002 · Metacognición]] Metacognición: El déficit metacognitivo es la ausencia de la capacidad; metacognición es el constructo general.

> [!danger] Alertas
> - **clinical_attention:** Es un predictor de mala adherencia y peor funcionamiento psicosocial.

**Notas docentes**
- Se relaciona con el concepto de 'insight' pero es más amplio (incluye regulación emocional y toma de perspectiva).
- Diferenciar la dificultad para reflexionar sobre estados mentales propios o ajenos (déficit metacognitivo) de la falta específica de conciencia de enfermedad (insight, INS_008).

**Trampas cognitivas**
- Confundir con baja inteligencia o falta de educación.

**Ejemplos**
- _observation:_ El paciente no puede explicar por qué dejó la medicación; dice simplemente “se me acabó” y no anticipa consecuencias; al preguntarle cómo se siente, responde “bien, no sé” sin más elaboración.

**Codificación:** sin códigos
**Procedencia:** Semerari; Lysaker; Dimaggio; Psicoterapia cognitiva; Esquizofrenia

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PHM_006 · Alteración de la teoría de la mente

- [ ] **Revisado por completo**

**Tipo:** constructo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-03 Actitud e interacción (cognitive_deficit)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Dificultad para atribuir estados mentales (creencias, intenciones, deseos, emociones) a uno mismo o a los demás, y para predecir la conducta basada en dichas atribuciones. Central en el trastorno del espectro autista, pero también presente en esquizofrenia (especialmente síntomas negativos y paranoia) y trastornos de personalidad límite.

**Rasgos requeridos**
- incapacidad para inferir las intenciones de otros
- dificultad para entender que otros pueden tener creencias falsas
- tendencia a interpretar las acciones de otros como directamente causadas por eventos externos

**Marcador subjetivo:** “No sé por qué hizo eso; no entiendo qué piensa la gente”.
**Marcador conductual:** Falla en pruebas de falsa creencia (Sally-Anne), conducta social ingenua o desajustada, falta de empatía.

**Sinónimos:** mentalización alterada _(clinical)_; theory of mind deficit _(clinical_bilingual)_

**Exclusiones**
- [[#PHM_003 · Pérdida de la perspectiva (EASE)]] Pérdida de la perspectiva (EASE): La alteración de la teoría de la mente evalúa la inferencia de estados mentales ajenos; la pérdida de perspectiva en la EASE abarca además las dimensiones espacial y temporal.

**Notas docentes**
- En esquizofrenia, el déficit de teoría de la mente se asocia a síntomas paranoides (sobreinterpretación de intenciones hostiles).
- Evaluar mediante preguntas sobre las intenciones o emociones del entrevistador o terceros (falsa creencia, ironía, metáforas) y distinguir déficit primario de suspicacia paranoide reactiva.

**Trampas cognitivas**
- No confundir con falta de inteligencia; la teoría de la mente es un dominio específico.

**Ejemplos**
- _observation:_ El paciente no comprende por qué su amigo se enfadó cuando él no acudió a la cita; dice: “Yo no llegué, pero él podía ir solo, no entiendo su reacción”.

**Codificación:** sin códigos
**Procedencia:** Premack; Woodruff; Baron-Cohen; Frith; Neurociencia cognitiva; Autismo; Esquizofrenia

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PHM_007 · Interocepción aberrante

- [ ] **Revisado por completo**

**Tipo:** constructo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-08 Sensopercepción (primary_expression); DOM-09 Estado afectivo (ánimo y afecto) (risk_factor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-09 — Interocepcion aberrante reubicada: DOM-14 (docencia, output-only) no puede ser expresion principal; hogar clinico es DOM-08 sensopercepcion como primary_expression. Sin cambio de contenido clinico.

**Definición.** Percepción anómala de las sensaciones viscerales y corporales internas (latido cardíaco, respiración, hambre, saciedad, temperatura), que puede ser aumentada (hipersensibilidad) o disminuida (insensibilidad). Relacionado con trastornos de ansiedad, pánico, trastornos alimentarios, depresión y alexitimia.

**Rasgos requeridos**
- sensación exagerada o atenuada de señales corporales
- malestar o desconexión respecto al propio cuerpo
- puede llevar a catastrofización o a ignorar señales de alarma

**Marcador subjetivo:** “Siento cada latido de mi corazón como si fuera un martillazo” o “no siento hambre nunca, como por obligación”.
**Marcador conductual:** Búsqueda excesiva de atención médica (hipocondría) o descuido de necesidades básicas.

**Sinónimos:** alteración de la sensación corporal interna _(clinical)_; aberrant interoception _(clinical_bilingual)_

**Exclusiones**
- [[#SOM_002 · Hipocondría]] Hipocondría: La hipocondría es la preocupación cognitiva por la enfermedad; la interocepción aberrante es una alteración perceptiva basal.

**Notas docentes**
- La interocepción aumentada es típica en el trastorno de pánico; la disminuida, en la anorexia nerviosa.
- Preguntar por la percepción de latidos, respiración o saciedad corporal y diferenciar la hipervigilancia interoceptiva ansiosa de las alucinaciones cenestésicas (PER_004) o delirios somáticos (DEL_014).

**Trampas cognitivas**
- Atribuir a quejas somáticas inespecíficas sin explorar la dimensión perceptiva.

**Ejemplos**
- _observation:_ Paciente con trastorno de pánico: “Siento que mi corazón late muy fuerte y rápido; eso me da miedo y creo que voy a infartar” (hipersensibilidad interoceptiva).

**Codificación:** sin códigos
**Procedencia:** Craig; Khalsa; Paulus; Neurociencia afectiva; Psiquiatría de enlace

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### PHM_008 · Anomalías del sentido de pertenencia

- [ ] **Revisado por completo**

**Tipo:** fenómeno · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Vivencia de que el propio cuerpo, pensamientos o sentimientos no le pertenecen completamente, sin llegar a la atribución delirante externa. Se experimenta como una extrañeza o falta de familiaridad con uno mismo. Forma parte del trastorno de la ipseidad en la EASE.

**Rasgos requeridos**
- sensación de que los pensamientos o el cuerpo son 'como de otro'
- no hay atribución a una fuerza externa específica
- preservación del juicio de realidad (insight)

**Marcador subjetivo:** “Mis manos son mías pero no las siento como mías; hay como una distancia”.
**Marcador conductual:** Tocarse repetidamente para verificar la pertenencia, o mirarse en el espejo con extrañeza.

**Sinónimos:** ipseidad alterada _(clinical)_; sense of ownership _(clinical_bilingual)_

**Exclusiones**
- [[#SELF_005 · Despersonalización]] Despersonalización: La despersonalización incluye esta sensación, pero la anomalía del sentido de pertenencia es más específica y no siempre con la cualidad de 'como en un sueño'.

**Notas docentes**
- Se diferencia de los fenómenos de pasividad porque no hay agente externo.
- Explorar si el paciente siente sus pensamientos o cuerpo como 'propios pero distantes o sin calor de familiaridad' (dimensión de ipseidad) frente a la inserción o pasividad franca (DEL_022/DEL_017).

**Trampas cognitivas**
- No confundir con falta de interés por el propio cuerpo.

**Ejemplos**
- _observation:_ “Miro mis manos y sé que son mías, pero se sienten como si no lo fueran; es difícil de explicar, como si hubiera un vidrio entre ellas y yo”.

**Codificación:** sin códigos
**Procedencia:** Parnas; EASE; Psicopatología fenomenológica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## RSK

### RSK_001 · Riesgo autolítico (general)

- [ ] **Revisado por completo**

**Tipo:** factor_de_riesgo · **Granularidad:** atomic · **Riesgo:** 3 · **Estado:** — · **Versión:** 1.0.0
**Dominios:** DOM-12 Evaluación de riesgo (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Presencia de cualquier ideación, conducta o planificación dirigida a causarse daño a sí mismo, sin especificar el tipo o nivel de inminencia.

**Rasgos requeridos**
- Potencial de daño autoinfligido
- Puede o no haber intencionalidad letal clara

**Sinónimos:** Riesgo de suicidio _(clínico)_

> [!danger] Alertas
> - **safety_critical:** Requiere evaluación urgente de la inminencia, intencionalidad letal y planificación.
> - **safety_critical:** Activar protocolos de seguridad y prevención del suicidio si se confirma.

**Notas docentes**
- Término paraguas que incluye desde ideación suicida pasiva hasta intento suicida. Útil cuando no se puede o no se ha especificado el nivel exacto de riesgo.
- Nunca cerrar la evaluación de riesgo con una etiqueta general: desglosar siempre ideación (RSK_006), acceso a medios (RSK_002), conducta preparatoria (RSK_005), intentos previos (RSK_007) y red de apoyo (RSK_004).

**Codificación:** sin códigos
**Relacionados:** [[#RSK_006 · Ideación suicida]] (broadens), [[#RSK_007 · Intento suicida]] (broadens)
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### RSK_002 · Acceso a medios letales

- [ ] **Revisado por completo**

**Tipo:** factor_de_riesgo · **Granularidad:** atomic · **Riesgo:** 5 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-12 Evaluación de riesgo (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-28 — Lote 1 emd-y9e: revisados risk_weight, core, exclusions y alerts

**Definición.** Disponibilidad física de medios letales para suicidio.

**Rasgos requeridos**
- disponibilidad práctica (no solo ideación)
- medio con potencial letal

**Marcador subjetivo:** Reconoce acceso a armas, fármacos u otros medios.
**Marcador conductual:** Posee o tiene a mano medios letales.

**Sinónimos:** tiene arma _(colateral)_; guardó pastillas _(colateral)_; tiene cuerda/cuchillos _(clinical_descriptive)_

> [!danger] Alertas
> - **safety_critical:** Acceso directo a medios letales incrementa inminencia. Priorizar restricción de medios y plan de seguridad/contención.

**Notas docentes**
- El acceso a medios puede cambiar el riesgo en horas aunque el ánimo no cambie.
- Separar 'tiene idea' de 'tiene medio' reduce errores de disposición.

**Trampas cognitivas**
- Confiar solo en autoinforme; corroborar con colateral/entorno cuando sea posible.
- No preguntar por acopio de fármacos 'legales' (polifarmacia, recetas, opioides).

**Ejemplos**
- _observation:_ Confirma disponibilidad inmediata de un medio potencialmente letal (arma en casa; acceso profesional a tóxicos/medicación). El dato clínico relevante es accesibilidad concreta (dónde está, si está asegurada) más que una mención abstracta.

> [!note]- Marcadores computables (4)
> - `means_category` (categorical): arma_fuego, farmacos, tóxicos_pesticidas, asfixia, altura, cortantes, otros
> - `access_level` (ordinal_0_3): 0=sin_acceso, 1=posible, 2=probable, 3=directo_inmediato
> - `barriers_present` (ordinal_0_3): 0=none, 1=baja, 2=moderada, 3=alta
> - `means_secured` (boolean)

**Codificación:** sin códigos
**Procedencia:** Evaluación clínica de riesgo; Restricción de medios; Urgencias

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### RSK_003 · Autolesión no suicida (NSSI)

- [ ] **Revisado por completo**

**Tipo:** conducta · **Granularidad:** atomic · **Riesgo:** 3 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-12 Evaluación de riesgo (secondary_expression); DOM-09 Estado afectivo (ánimo y afecto) (coping_mechanism)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-wig (verificacion de literatura y fuentes primarias).

**Definición.** Daño deliberado al cuerpo sin intención suicida, con función de alivio emocional.

**Rasgos requeridos**
- daño tisular directo autoinfligido
- ausencia de intención letal en el acto
- múltiples funciones posibles (regulación afectiva/alivio, autocastigo, comunicación interpersonal)

**Marcador subjetivo:** Dice hacerse daño para calmar tensión o vacío.
**Marcador conductual:** Cortes, quemaduras u otras lesiones autoinfligidas.

**Sinónimos:** cortarse _(patient_report)_; hacerme daño para calmarme _(patient_report)_; cutting _(patient_report)_

**Exclusiones**
- [[#RSK_007 · Intento suicida]] Intento suicida: El intento implica intención de morir en el episodio; la NSSI no.
- [[#RSK_005 · Conducta suicida preparatoria]] Conducta suicida preparatoria: La preparatoria busca posibilitar un suicidio futuro; la NSSI busca alivio/regulación en el presente.

> [!danger] Alertas
> - **clinical_differentiation:** Diferenciar intención: preguntar explícitamente por el acto ('¿quería morir o aliviar?') y por ideación paralela. NSSI aumenta riesgo suicida futuro, pero no equivale a intento.
> - **safety_critical:** Si la severidad médica es alta (sutura/amenaza vital) o la intención es incierta, tratar como alto riesgo hasta clarificar.

**Notas docentes**
- No reducir la NSSI a 'llamar la atención' ni únicamente a alivio emocional: cumple funciones variadas (regulación afectiva, autocastigo, comunicación de malestar).
- Puede coexistir con ideación suicida: separar 'acto' vs 'estado mental' e intención letal evita errores de disposición.

**Trampas cognitivas**
- Clasificar automáticamente como intento sin evaluar intención en el acto.
- Minimizar riesgo longitudinal por repetición, habituación al daño y aumento de letalidad con el tiempo.

**Ejemplos**
- _observation:_ Presenta cortes superficiales/quemaduras realizados para modular afecto (“para aliviar tensión”, “para dejar de sentirme así”), y niega intención de morir. La función reportada es regulación emocional/auto-castigo, con conducta repetitiva y patrón de alivio breve.

> [!note]- Marcadores computables (6)
> - `tissue_damage` (boolean)
> - `suicidal_intent_in_act` (categorical): no, incierto, si
> - `relief_or_regulation_function` (boolean)
> - `method_category` (categorical): corte, quemadura, golpe, rascado, mordida, otros
> - `medical_severity` (ordinal_0_3): 0=superficial, 1=requiere_curacion, 2=requiere_sutura, 3=amenaza_vida
> - `chronicity` (ordinal_0_3): 0=primer_episodio, 1=esporadica, 2=recurrente, 3=cronica

**Codificación:** sin códigos
**Procedencia:** Linehan; Gunderson; DBT; Urgencias psiquiátricas

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### RSK_004 · Capacidad de colaboración para seguridad

- [ ] **Revisado por completo**

**Tipo:** modificador · **Granularidad:** atomic · **Riesgo:** 4 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression); DOM-12 Evaluación de riesgo (risk_modifier)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-28 — Lote 1 emd-y9e: revisados risk_weight, core, exclusions y alerts

**Definición.** Grado de colaboración con el plan de seguridad y tratamiento.

**Rasgos requeridos**
- comprensión suficiente del riesgo
- disposición a aceptar medidas
- probabilidad razonable de cumplimiento

**Marcador subjetivo:** Expresa disposición (o no) a seguir el plan de seguridad.
**Marcador conductual:** Coopera con medidas de seguridad y seguimiento.

**Sinónimos:** puede comprometerse a pedir ayuda _(clinical_descriptive)_; capacidad de acuerdo de seguridad _(clinical_descriptive)_

> [!danger] Alertas
> - **safety_critical:** Colaboración nula o baja en presencia de ideación/plan/medios eleva la necesidad de contención y supervisión.

**Notas docentes**
- No es un 'contrato'. Es una estimación clínica operacional basada en comprensión, consistencia y soporte.
- Si hay delirium/intoxicación/psicosis desorganizada, la capacidad suele ser baja aunque el paciente 'acepte'.

**Trampas cognitivas**
- Confundir asentimiento verbal con capacidad real de colaboración.
- Ignorar soporte externo y barreras prácticas (vivienda, acceso a teléfono, vigilancia).

**Ejemplos**
- _observation:_ Acepta medidas de seguridad y ayuda: acuerda contactar a familiar/servicio de urgencias si aumenta el impulso, permite retirar medios, identifica señales de alarma y muestra disposición a seguimiento. La evidencia es conductual (acepta acciones), no sólo verbal (“sí, sí”).

> [!note]- Marcadores computables (4)
> - `collaboration_capacity` (ordinal_0_3): 0=nula (rechaza/impedido por desorganización o intoxicación), 1=baja (acepta verbalmente pero inconsistente), 2=moderada (acepta y comprende parcialmente), 3=alta (acepta, comprende y tiene soporte)
> - `intoxication_or_delirium_present` (boolean)
> - `psychosis_severity` (ordinal_0_3)
> - `support_available_now` (boolean)

**Codificación:** sin códigos
**Procedencia:** Evaluación clínica de capacidad funcional; Urgencias; Manejo de crisis

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### RSK_005 · Conducta suicida preparatoria

- [ ] **Revisado por completo**

**Tipo:** conducta · **Granularidad:** atomic · **Riesgo:** 4 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-12 Evaluación de riesgo (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Conductas de preparación para suicidio (planificación, ensayo, acumulación de medios).

**Rasgos requeridos**
- acción observable o verificable
- finalidad autolítica
- ausencia de evento autolesivo consumado en el episodio

**Marcador subjetivo:** Reconoce haber planificado o preparado el acto.
**Marcador conductual:** Búsqueda de medios, notas o preparación logística.

**Sinónimos:** conducta preparatoria _(clinical_descriptive)_; preparativos para suicidarse _(clinical_descriptive)_

**Exclusiones**
- [[#RSK_007 · Intento suicida]] Intento suicida: En el intento existe acto autolesivo con intención de morir; aquí no hay lesión/acto autolesivo en el episodio.
- [[#RSK_003 · Autolesión no suicida (NSSI)]] Autolesión no suicida (NSSI): En NSSI no hay intención ni preparación para morir; la conducta preparatoria implica intencionalidad letal.

> [!danger] Alertas
> - **safety_critical:** Conducta preparatoria es un marcador de alta inminencia. No trivializar aunque niegue ideación.

**Notas docentes**
- Es el mejor predictor clínico cuando el paciente niega ideación por vergüenza o temor a hospitalización.
- Preguntar explícitamente por cierre de asuntos, cartas de despedida, regalos de objetos personales, búsqueda de métodos o ensayos previos aunque niegue ideación actual.

**Trampas cognitivas**
- Confiar en negación verbal sin explorar conducta preparatoria y acceso a medios.
- Registrar como 'ideación' y perder el matiz conductual (impacta disposición).

**Ejemplos**
- _observation:_ Sin haberse lesionado aún, realiza actos de preparación: escribe cartas de despedida, ordena documentos, “se despide” inusualmente, o acumula medicación “por si acaso”. El rasgo central es conducta orientada a posibilitar un intento, más allá de la ideación.

> [!note]- Marcadores computables (4)
> - `preparatory_act_present` (boolean)
> - `preparatory_act_type` (categorical): adquisicion_medios, acopio_medios, ensayo, nota, despedidas, seleccion_lugar_tiempo
> - `means_access` (ordinal_0_3): 0=no, 1=indirecto, 2=probable, 3=directo
> - `secrecy_level` (ordinal_0_3): 0=abierto, 1=parcial, 2=secreto, 3=oculto_activamente

**Codificación:** sin códigos
**Procedencia:** Psicopatología descriptiva; Urgencias; Prevención del suicidio

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### RSK_006 · Ideación suicida

- [ ] **Revisado por completo**

**Tipo:** estado · **Granularidad:** atomic · **Riesgo:** 3 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-12 Evaluación de riesgo (primary_expression); DOM-11 Juicio e insight (modifier); DOM-09 Estado afectivo (ánimo y afecto) (risk_context)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-28 — Lote 1 emd-y9e: revisados risk_weight, core, exclusions y alerts

**Definición.** Pensamientos sobre quitarse la vida, desde deseo pasivo hasta planes específicos.

**Rasgos requeridos**
- contenido autolítico (muerte propia intencional)
- repetición o persistencia en el periodo actual

**Marcador subjetivo:** Refiere ideas de muerte o suicidio.
**Marcador conductual:** Expresa verbalmente intencionalidad o planificación.

**Sinónimos:** pensamientos de suicidio _(patient_report)_; pensar en quitarse la vida _(patient_report)_; desear no despertar _(patient_report)_

**Exclusiones**
- [[#RSK_007 · Intento suicida]] Intento suicida: El intento implica un evento conductual autolesivo con intención de morir; la ideación es cognitivo-afectiva.

> [!danger] Alertas
> - **safety_critical:** Si hay plan + acceso a medios + horizonte corto, escalar a evaluación de inminencia y disposición de seguridad.

**Notas docentes**
- Separar ideación pasiva vs activa reduce falsos positivos y guía la intensidad de intervención.
- La ideación puede existir sin depresión mayor; no asumir etiología.

**Trampas cognitivas**
- Tratar la ideación como un ítem dicotómico sin gradación (plan/medios/tiempo/intención).
- Asumir que negar ideación descarta riesgo sin corroborar conducta preparatoria.

**Ejemplos**
- _observation:_ El paciente verbaliza muerte como deseo o pensamiento recurrente: “A veces pienso que estarían mejor sin mí” y/o “quisiera no despertar”. Al explorar, describe frecuencia y grado de intencionalidad variable, sin acciones concretas en ese momento (ideación, no conducta).

> [!note]- Marcadores computables (6)
> - `si_present` (boolean)
> - `si_type` (categorical): pasiva, activa, mixta
> - `intent_level` (ordinal_0_3): 0=ausente, 1=ambivalente, 2=moderada, 3=alta
> - `plan_present` (boolean)
> - `means_access` (ordinal_0_3): 0=no, 1=indirecto, 2=probable, 3=directo
> - `timeframe` (categorical): sin_plazo, semanas, dias, horas

**Codificación:** sin códigos
**Procedencia:** Psicopatología descriptiva; Urgencias psiquiátricas; Evaluación de riesgo

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### RSK_007 · Intento suicida

- [ ] **Revisado por completo**

**Tipo:** evento · **Granularidad:** atomic · **Riesgo:** 5 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-12 Evaluación de riesgo (primary_expression); DOM-13 Integración clínica (anti-omisión) (severity_anchor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Acto autolesivo con intención de morir, independientemente del resultado.

**Rasgos requeridos**
- acto autolesivo o conducta autoinfligida
- intención de morir (al menos parcial o fluctuante en el episodio)

**Marcador subjetivo:** Refiere intención de morir durante el acto.
**Marcador conductual:** Lesiones compatibles con intento y contexto de letalidad.

**Sinónimos:** me intenté matar _(patient_report)_; suicide attempt _(clinical_bilingual)_

**Exclusiones**
- [[#RSK_003 · Autolesión no suicida (NSSI)]] Autolesión no suicida (NSSI): En NSSI la finalidad primaria no es morir; puede haber regulación emocional o comunicación de malestar.
- [[#RSK_005 · Conducta suicida preparatoria]] Conducta suicida preparatoria: En la conducta preparatoria aún no se ejecutó el acto autolesivo, aunque exista planificación o acumulación de medios.

> [!danger] Alertas
> - **safety_critical:** Intento suicida reciente implica evaluación de inminencia, medios, protección y disposición. Evitar altas sin plan de seguridad y contención.

**Notas docentes**
- Separar letalidad médica de intención evita errores: métodos de baja letalidad pueden tener intención alta, y viceversa.
- Diferenciar siempre intento suicida (presencia de cualquier grado de intención de morir) de autolesión no suicida (RSK_003, regulación afectiva sin intención letal), evaluando circunstancias de rescate.

**Trampas cognitivas**
- Inferir intención solo por el método (falacia).
- No registrar probabilidad de rescate y planificación.

**Ejemplos**
- _observation:_ Ingresa tras ingerir sobredosis con intención declarada de morir, o relata intento previo de ahorcamiento. Se documenta acción autolesiva con intención suicida (aunque el resultado haya sido no letal), incluyendo método, letalidad percibida y rescate.

> [!note]- Marcadores computables (5)
> - `attempt_occurred` (boolean)
> - `method_category` (categorical): intoxicacion, corte, asfixia, caida, arma_fuego, otros
> - `medical_lethality` (ordinal_0_3): 0=baja, 1=moderada, 2=alta, 3=muy_alta
> - `intent_level` (ordinal_0_3): 0=ambivalente, 1=baja, 2=moderada, 3=alta
> - `rescue_probability` (ordinal_0_3): 0=alta, 1=moderada, 2=baja, 3=muy_baja

**Codificación:** sin códigos
**Procedencia:** Descriptiva clínica; Urgencias; Prevención del suicidio

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### RSK_008 · Riesgo de violencia hacia otros

- [ ] **Revisado por completo**

**Tipo:** estado_de_riesgo · **Granularidad:** atomic · **Riesgo:** 5 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-12 Evaluación de riesgo (primary_expression); DOM-04 Psicomotricidad y conación (risk_context); DOM-11 Juicio e insight (modifier)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-28 — Lote 1 emd-y9e: revisados risk_weight, core, exclusions y alerts

**Definición.** Probabilidad de agresión verbal o física hacia otras personas.

**Rasgos requeridos**
- marcadores actuales de intención o activación
- potencial de daño a terceros

**Marcador subjetivo:** Expresa hostilidad o ideación agresiva.
**Marcador conductual:** Amenazas, intimidación o conducta violenta previa.

**Sinónimos:** heteroagresión _(clinical_descriptive)_; amenazas a terceros _(clinical_descriptive)_

**Exclusiones**
- [[#AFF_023 · Ira]] Ira: La ira es estado afectivo; el riesgo de violencia requiere intención/medios/desinhibición y evaluación de inminencia.

> [!danger] Alertas
> - **safety_critical:** Si hay amenaza dirigida + acceso a medios + agitación elevada, activar medidas inmediatas de contención y seguridad del entorno.

**Notas docentes**
- Separar emoción (ira) de riesgo operativo (amenaza, objetivo, medios, desinhibición).
- El riesgo aumenta con intoxicación, delirium, psicosis imperativa y antecedente de violencia.

**Trampas cognitivas**
- Asumir que la ausencia de psicosis descarta violencia (la desinhibición tóxica puede ser suficiente).
- Ignorar un objetivo específico (target) como marcador de inminencia.

**Ejemplos**
- _observation:_ Expresa intención específica (“voy a matar a mi vecino”) o describe órdenes alucinatorias de daño, con aumento de agitación, hostilidad y conducta de aproximación (buscar a la persona, portar objeto para agredir). Se consigna el componente de amenaza, especificidad y organización conductual, además de antecedentes recientes de agresión.

> [!note]- Marcadores computables (6)
> - `threats_present` (boolean)
> - `targeted_person_present` (boolean)
> - `intent_to_harm` (ordinal_0_3): 0=ninguna, 1=ambivalente, 2=moderada, 3=alta
> - `agitation_level` (ordinal_0_3): 0=calmo, 1=tenso, 2=agitado, 3=violento_inminente
> - `means_access_for_violence` (ordinal_0_3): 0=no, 1=posible, 2=probable, 3=directo
> - `disinhibition_present` (boolean)

**Codificación:** sin códigos
**Procedencia:** Evaluación de riesgo conductual; Urgencias; Psiquiatría forense aplicada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## SELF

### SELF_001 · Actos impuestos (pasividad volitiva)

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression); DOM-07 Pensamiento: contenido (associated_delusion)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 9 emd-y9e (CNT/INS/JUD/SELF): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Vivencia de que las acciones corporales propias (movimientos, actos) son ejecutadas por una agencia o fuerza externa, no por la propia voluntad.

**Rasgos requeridos**
- la acción se percibe como ajena a la voluntad
- atribución a una fuerza externa
- percepción de ser un autómata o títere

**Marcador subjetivo:** Dice que 'algo' o 'alguien' controla sus movimientos o lo obliga a actuar.
**Marcador conductual:** Movimientos que el paciente describe como involuntarios o ajenos a su control real.

**Sinónimos:** sentirse como un títere _(patient_report)_; me mueven los brazos _(patient_report)_; made acts _(clinical_bilingual)_

**Exclusiones**
- [[#SELF_009 · Impulsos impuestos]] Impulsos impuestos: En los actos impuestos se describe la acción ya en curso o realizada; en los impulsos, es la urgencia de actuar lo que se siente impuesto.

> [!danger] Alertas
> - **clinical_severity:** Es un síntoma de primer rango de Schneider. Sugiere un trastorno psicótico (esquizofrenia u otros); los síntomas de primer rango tienen especificidad moderada y deben integrarse con el resto del cuadro.

**Notas docentes**
- Fundamental para la detección de fenómenos de pasividad.
- Diferenciar de tics o movimientos coreicos donde no hay atribución de agencia externa, solo falta de control.

**Trampas cognitivas**
- No explorar la atribución (¿quién cree que lo mueve?).
- Confundir con despersonalización donde el acto se siente extraño pero propio.

**Ejemplos**
- _observation:_ “Mi mano se mueve, pero no soy yo quien la mueve; me manipulan”. Describe pérdida de agencia sobre actos voluntarios, con atribución a fuerza externa y experiencia de ser “marioneta”, aun observando que el movimiento ocurre en su cuerpo.

> [!note]- Marcadores computables (2)
> - `agency_external` (boolean)
> - `passivity_phenomenon` (boolean)

**Codificación:** sin códigos
**Procedencia:** Schneider; Sims; Psicopatología clásica; Síntomas de primer rango

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SELF_002 · Anosognosia cognitiva

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression); DOM-03 Actitud e interacción (associated_defect)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 9 emd-y9e (CNT/INS/JUD/SELF): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Falla neurobiológica para reconocer déficits en funciones cognitivas (memoria, lenguaje, funciones ejecutivas).

**Rasgos requeridos**
- presencia de déficit cognitivo objetivo
- ausencia de autoconciencia del déficit
- no es una negación psicógena

**Marcador subjetivo:** Afirma que su memoria o capacidades están 'como siempre' a pesar de errores evidentes.
**Marcador conductual:** Se sorprende o se enfada cuando se le señalan errores cognitivos; no usa estrategias compensatorias.

**Sinónimos:** no se da cuenta de sus fallos de memoria _(colateral)_; niega sus olvidos _(patient_report)_

**Exclusiones**
- [[#INS_001 · Anosognosia]] Anosognosia: La anosognosia es el término general neurológico.

> [!danger] Alertas
> - **clinical_warning:** Es un marcador cardinal en la enfermedad de Alzheimer moderada-grave; predice mayor carga para el cuidador.

**Notas docentes**
- Diferenciar de la depresión donde el paciente a menudo sobreestima sus déficits (pseudodemencia).
- La anosognosia se asocia a menudo con disfunción del lóbulo frontal o del hemisferio derecho.

**Trampas cognitivas**
- Confundir con falta de interés o desmotivación.
- Intentar 'convencer' al paciente con lógica; la anosognosia no responde a la persuasión.

**Ejemplos**
- _observation:_ Paciente con demencia comete fallos severos (olvida citas, repite preguntas), pero insiste: “Mi memoria está perfecta” y se irrita ante sugerencias de apoyo. La evidencia es discrepancia persistente y falta de reconocimiento del déficit cognitivo.

> [!note]- Marcadores computables (1)
> - `cognitive_gap_awareness` (boolean)

**Codificación:** sin códigos
**Procedencia:** Sims; Mendez; Neuropsicología; Demencias

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SELF_004 · Autoscopia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression); DOM-10 Funciones cognitivas (associated_symptom)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 9 emd-y9e (CNT/INS/JUD/SELF): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Visión de uno mismo (o de alguna parte de uno mismo) desde fuera del propio cuerpo.

**Rasgos requeridos**
- percepción extracorpórea de la propia imagen
- conciencia de estar en la posición del observador
- vívidamente visual

**Marcador subjetivo:** Describe verse a sí mismo desde arriba, desde atrás o en un espejo inexistente.
**Marcador conductual:** Relata experiencias extracorpóreas visivas con asombro o desapego.

**Sinónimos:** fenómeno del doble _(clinical_descriptive)_; experiencia extracorpórea _(patient_report)_; autoscopy _(clinical_bilingual)_

**Exclusiones**
- [[#SELF_005 · Despersonalización]] Despersonalización: La autoscopia es una alteración visual/espacial del yo; la despersonalización es un sentimiento de extrañeza cualitativa sin necesariamente verse por fuera.

> [!danger] Alertas
> - **neurological_warning:** La autoscopia puede ser un síntoma de actividad de focos epilépticos temporoparietales o lesiones encefálicas.

**Notas docentes**
- Diferenciar de 'autoscopia interna' (ver órganos internos, raro y psicótico).
- A menudo asociada a migraña, fatiga, epilepsia o estados disociativos graves.

**Trampas cognitivas**
- No explorar la posición del observador (¿dónde está 'usted' mientras se mira?).
- Tratar como una alucinación visual simple sin el componente de identidad personal.

**Ejemplos**
- _observation:_ El paciente relata ver “su doble” en el espacio externo (como una imagen exacta de sí mismo), con descripción visual localizada y detallada. Reconoce que “ese soy yo” pero lo percibe como figura en el ambiente, lo cual genera temor/perplejidad.

> [!note]- Marcadores computables (1)
> - `out_of_body` (boolean)

**Codificación:** sin códigos
**Procedencia:** Schilder; Lhermitte; Neuropatología; Psicopatología descriptiva

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SELF_005 · Despersonalización

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression); DOM-09 Estado afectivo (ánimo y afecto) (associated_symptom)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 9 emd-y9e (CNT/INS/JUD/SELF): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Sentimiento de extrañeza o falta de realidad sobre uno mismo (cuerpo, mente o funciones).

**Rasgos requeridos**
- sentimiento de desapego o extrañeza interna
- conciencia de irrealidad (insight preservado)
- no es un delirio

**Marcador subjetivo:** Describe sentirse como un observador ajeno de su cuerpo o procesos mentales.
**Marcador conductual:** Relata sentimientos de extrañeza interna con angustia o perplejidad.

**Sinónimos:** sentirse como un autómata _(patient_report)_; estar fuera de uno mismo _(patient_report)_; depersonalization _(clinical_bilingual)_

**Exclusiones**
- [[#SELF_006 · Desrealización]] Desrealización: La desrealización se refiere a la extrañeza del entorno; la despersonalización a la extrañeza de uno mismo.

> [!danger] Alertas
> - **clinical_differentiation:** Diferenciar de delirios de control (actos impuestos) donde el insight es nulo. Aquí el paciente sabe que es él, pero se siente extraño.

**Notas docentes**
- Frecuente en trastornos de ansiedad, trauma y consumo de sustancias.
- No implica necesariamente psicosis; el juicio de realidad suele estar intacto.

**Trampas cognitivas**
- Confundir con anhedonia (falta de placer) o con depresión (falta de energía).
- Asumir que es un síntoma psicótico sin evaluar el insight.

**Ejemplos**
- _observation:_ La paciente describe experiencia de extrañeza del yo: “Me siento como un títere… como si yo no estuviera dentro de mí”. Mantiene juicio de realidad (“sé que soy yo, pero se siente raro”), con vivencia de automatismo/irrealidad personal, a veces acompañada de embotamiento emocional y autoobservación intensa.

> [!note]- Marcadores computables (2)
> - `as_if_quality` (boolean)
> - `insight_preserved` (boolean)

**Codificación:** cie11: `MB27.0` Depersonalisation
**Procedencia:** Sims; Mellor; Psicopatología descriptiva; Trastornos disociativos

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SELF_006 · Desrealización

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression); DOM-09 Estado afectivo (ánimo y afecto) (associated_symptom)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 9 emd-y9e (CNT/INS/JUD/SELF): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Sentimiento de extrañeza o falta de realidad sobre el entorno externo.

**Rasgos requeridos**
- entorno percibido como artificial, lejano o distorsionado
- insight conservado sobre la anomalía perceptiva
- no es una alucinación ni un delirio

**Marcador subjetivo:** Describe el mundo como una película, un escenario o que hay un velo entre él y el entorno.
**Marcador conductual:** Relata extrañeza ante objetos o personas familiares; puede haber perplejidad.

**Sinónimos:** el mundo parece de cartón _(patient_report)_; percepción de película _(patient_report)_; derealization _(clinical_bilingual)_

**Exclusiones**
- [[#SELF_005 · Despersonalización]] Despersonalización: La desrealización es externa (entorno); la despersonalización es interna (uno mismo). Suelen coexistir.

> [!danger] Alertas
> - **clinical_differentiation:** Diferenciar de distorsiones visuales (PER_012) donde hay cambios geométricos reales en la percepción. Aquí es la 'cualidad de realidad' lo que falla.

**Notas docentes**
- Común en crisis de angustia y fatiga extrema.
- El paciente a menudo teme 'estar volviéndose loco' debido a la extrañeza de la experiencia.

**Trampas cognitivas**
- No preguntar explícitamente por el entorno cuando el paciente describe ansiedad.
- Tratar como un síntoma psicótico per se.

**Ejemplos**
- _observation:_ Refiere extrañeza del entorno: “El mundo se ve plano, como un escenario; los sonidos vienen de lejos”. Reconoce que el ambiente “es real”, pero se percibe sin familiaridad habitual, como si mediara una “pantalla” o distancia.

> [!note]- Marcadores computables (2)
> - `world_unreal_quality` (boolean)
> - `insight_preserved` (boolean)

**Codificación:** cie11: `MB27.1` Derealisation
**Procedencia:** Sims; Descriptive psychopathology; Trastornos disociativos; Psicopatología clásica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SELF_007 · Disminución de la autoafección

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 9 emd-y9e (CNT/INS/JUD/SELF): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Pérdida del sentimiento inmediato, tácito y prerreflexivo de ser el sujeto de la propia experiencia y de estar 'vivo' en el mundo.

**Rasgos requeridos**
- sentimiento de falta de vitalidad en la conciencia
- pérdida del 'yo' como centro de gravedad de la experiencia
- pre-reflexivo (no es un pensamiento, es una sensación de ser)

**Marcador subjetivo:** Describe que sus experiencias no se sienten como 'suyas' o que le falta un núcleo interno.
**Marcador conductual:** Relata sentimientos de vacío ontológico o de ser un espectador pasivo de su propia vida.

**Sinónimos:** falta de presencia _(patient_report)_; sentirse hueco _(patient_report)_; diminished self-affection _(clinical_bilingual)_

**Exclusiones**
- [[#AFF_006 · Anhedonia]] Anhedonia: La anhedonia es pérdida de placer; la autoafección es pérdida del sentido de 'ser' el sujeto de la experiencia.
- [[#SELF_008 · Hiperreflexividad]] Hiperreflexividad: La disminución de la autoafección es la pérdida del sentido tácito de ser sujeto; la hiperreflexividad es el polo complementario de autoobservación excesiva de procesos normalmente automáticos.
- [[#SELF_010 · Pérdida de la evidencia natural]] Pérdida de la evidencia natural: La disminución de la autoafección afecta la presencia prerreflexiva del yo; la pérdida de la evidencia natural afecta la familiaridad tácita del mundo y el sentido común.

> [!danger] Alertas
> - **clinical_significance:** Es un síntoma central en el espectro esquizofrénico (EASE), a menudo presente en etapas prodrómicas.

**Notas docentes**
- Es un concepto de la fenomenología contemporánea (Parnas, Sass).
- Diferente a la despersonalización clásica por ser más profundo y ontológico.

**Trampas cognitivas**
- Confundir con abulia o falta de motivación.
- Ignorar por ser un síntoma difícil de describir por el paciente.

**Ejemplos**
- _observation:_ Describe que sus experiencias no se sienten como “suyas”: “Soy como un espectador de mi propia vida… falta el centro que lo une todo”. No es un delirio, sino una alteración de la vitalidad del yo; relata falta de “presencia” o un yo disminuido.

> [!note]- Marcadores computables (1)
> - `core_self_disturbance` (boolean)

**Codificación:** sin códigos
**Procedencia:** Parnas; Sass; EASE; Psicopatología fenomenológica; Espectro esquizofrénico

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SELF_008 · Hiperreflexividad

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 9 emd-y9e (CNT/INS/JUD/SELF): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Autoobservación excesiva e involuntaria de procesos corporales o mentales que normalmente son tácitos o automáticos.

**Rasgos requeridos**
- atención focalizada en el yo como objeto
- pérdida de la transparencia en la acción
- sentimiento de extrañamiento ante lo observado

**Marcador subjetivo:** Dice que no puede dejar de mirar cómo respira, cómo piensa o cómo se mueve su lengua.
**Marcador conductual:** Describe un monitoreo constante de sus propios procesos internos con perplejidad.

**Sinónimos:** autoobservación obsesiva _(clinical_descriptive)_; mirarse por dentro _(patient_report)_

**Exclusiones**
- [[#SELF_007 · Disminución de la autoafección]] Disminución de la autoafección: La hiperreflexividad es objetivación excesiva de lo tácito; la disminución de la autoafección es el debilitamiento del sentido inmediato de presencia propia.
- [[#SELF_010 · Pérdida de la evidencia natural]] Pérdida de la evidencia natural: La hiperreflexividad se dirige hacia procesos internos propios; la pérdida de la evidencia natural compromete el sentido común y la familiaridad con lo cotidiano.

> [!danger] Alertas
> - **clinical_significance:** Es un trastorno de la ipseidad (yo) clave en el espectro esquizofrénico.

**Notas docentes**
- Lo automático se vuelve 'objeto' para el sujeto.
- Concepto central en el modelo de Sass y Parnas sobre la esquizofrenia.

**Trampas cognitivas**
- Tratar como un síntoma de ansiedad simple (aunque puede ocurrir, el matiz fenomenológico es distinto).
- No explorar la cualidad de 'extraño' que adquiere el proceso observado.

**Ejemplos**
- _observation:_ “No puedo evitar vigilar cómo muevo mi lengua para hablar o cómo respiro; se siente raro, como si fuera de otro”. Describe un monitoreo excesivo de procesos automáticos que ahora se vuelven “objetos” de atención involuntaria.

> [!note]- Marcadores computables (1)
> - `hyperreflexivity_present` (boolean)

**Codificación:** sin códigos
**Procedencia:** Sass; Parnas; EASE; Psicopatología fenomenológica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SELF_009 · Impulsos impuestos

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression); DOM-07 Pensamiento: contenido (associated_delusion)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Vivencia de impulsos de acción atribuidos a una fuerza o agencia externa, no sentidos como propios.

**Rasgos requeridos**
- impulso o urgencia sentida como ajena
- atribución externa de la agencia del impulso
- puede o no llevar a la acción

**Marcador subjetivo:** Describe que 'le meten ganas' de hacer algo que él no quiere, o que alguien más decide sus impulsos.
**Marcador conductual:** Relata la lucha contra impulsos que siente que no son suyos.

**Sinónimos:** me obligan a querer hacer algo _(patient_report)_; impulsos extraños _(patient_report)_

**Exclusiones**
- [[#SELF_001 · Actos impuestos (pasividad volitiva)]] Actos impuestos (pasividad volitiva): En los actos es la acción ejecutada; aquí es la intención o urgencia previa.

> [!danger] Alertas
> - **clinical_severity:** Es un fenómeno de pasividad, síntoma de primer rango. Evaluar riesgo de conducta si el impulso es hacia la agresión o autolesión.

**Notas docentes**
- Diferenciar de las compulsiones del TOC, donde el impulso es propio pero indeseado (egodistónico); aquí es ajeno (no-yo).
- Explorar si el paciente percibe una fuerza o agente externo que impone el impulso (síntoma de primer rango de Schneider) frente a un impulso propio que rechaza con angustia.

**Trampas cognitivas**
- Malinterpretar como falta de control de impulsos común.
- No preguntar por el sentimiento de 'propiedad' del impulso.

**Ejemplos**
- _observation:_ Relata: “Me mandaron las ganas de salir corriendo; alguien puso el impulso en mí”. Diferencia el impulso de una idea propia, ubicando la agencia en el exterior (pasividad), con experiencia de pérdida de control volitivo inicial.

> [!note]- Marcadores computables (1)
> - `agency_external` (boolean)

**Codificación:** sin códigos
**Procedencia:** Schneider; Sims; Psicopatología descriptiva; Esquizofrenia

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SELF_010 · Pérdida de la evidencia natural

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 9 emd-y9e (CNT/INS/JUD/SELF): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Pérdida de la familiaridad tácita, del sentido común implícito y de la evidencia inmediata de la vida cotidiana.

**Rasgos requeridos**
- pérdida de la intuición sobre el mundo social y físico
- perplejidad ante lo cotidiano
- necesidad de reflexionar sobre cosas que antes eran obvias

**Marcador subjetivo:** Describe que tiene que 'pensar' cómo saludar, cómo usar una silla o qué significa una mirada, cosas que antes hacía sin pensar.
**Marcador conductual:** Conducta perpleja o indecisa ante situaciones sociales o físicas simples.

**Sinónimos:** todo parece nuevo y extraño _(patient_report)_; perder el sentido común _(patient_report)_

**Exclusiones**
- [[#SELF_007 · Disminución de la autoafección]] Disminución de la autoafección: La pérdida de la evidencia natural afecta el anclaje en el mundo compartido; la disminución de la autoafección compromete la vivencia inmediata de sí mismo.
- [[#SELF_008 · Hiperreflexividad]] Hiperreflexividad: La pérdida de la evidencia natural es extravío del sentido común implícito; la hiperreflexividad es escrutinio excesivo e involuntario de procesos mentales o corporales.

> [!danger] Alertas
> - **clinical_significance:** Es un síntoma 'trema' o prodrómico de la esquizofrenia, descrito originalmente por Blankenburg.

**Notas docentes**
- Es el sentimiento de que el 'sentido común' ya no funciona.
- Frecuente en pacientes jóvenes que inician un proceso psicótico.

**Trampas cognitivas**
- Confundir con timidez o fobia social.
- Minimizar el síntoma por parecer 'filosófico' o abstracto.

**Ejemplos**
- _observation:_ Describe pérdida de naturalidad: “Tengo que pensar cómo se saluda o para qué sirve una cuchara; lo obvio ya no es obvio”. Presenta perplejidad ante situaciones cotidianas, requiriendo esfuerzo reflexivo para lo que antes era automático.

> [!note]- Marcadores computables (1)
> - `loss_of_obviousness` (boolean)

**Codificación:** sin códigos
**Procedencia:** Blankenburg; EASE; Psicopatología fenomenológica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SELF_011 · Transitivismo

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-11 Juicio e insight (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 9 emd-y9e (CNT/INS/JUD/SELF): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Alteración de los límites del yo en la que el paciente atribuye sus propias experiencias, síntomas o acciones a otros, o viceversa.

**Rasgos requeridos**
- pérdida de la demarcación yo-otro
- atribución cruzada de estados internos
- ocurre en un contexto de conciencia clara (no es confusión global)

**Marcador subjetivo:** Afirma que el médico es el que está triste (estándolo el paciente) o que él siente el dolor físico de otra persona.
**Marcador conductual:** Acciones que demuestran una falla en la discriminación de la identidad de las vivencias.

**Sinónimos:** confusión de personas _(clinical_descriptive)_; sentir lo que otros sienten _(patient_report)_

**Exclusiones**
- [[#DEL_015 · Difusión del pensamiento]] Difusión del pensamiento: El transitivismo altera los límites del yo atribuyendo experiencias, síntomas o acciones propias a otros o viceversa; la difusión del pensamiento refiere específicamente la creencia de que los pensamientos se propagan y son accesibles a los demás.

> [!danger] Alertas
> - **clinical_severity:** Suele indicar un proceso psicótico agudo o una desorganización grave de la personalidad.

**Notas docentes**
- Diferenciar de la empatía normal: aquí hay una convicción de que la vivencia es del otro o viceversa, no solo una resonancia afectiva.
- Fue descrito clásicamente en la esquizofrenia y en cuadros orgánicos focales.

**Trampas cognitivas**
- Malinterpretar como una defensa proyectiva simple (mecanismo de defensa).
- Ignorar el síntoma por parecer una metáfora del paciente.

**Ejemplos**
- _observation:_ Durante la entrevista, afirma convencido: “Usted es el que tiene dolor de estómago hoy” (estando él con el síntoma) o proyecta su propio estado afectivo como si perteneciera físicamente al otro, con falla en la frontera del yo.

> [!note]- Marcadores computables (1)
> - `ego_boundary_loss` (boolean)

**Codificación:** sin códigos
**Procedencia:** Wernicke; Jaspers; Psicopatología clásica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## SER

### SER_001 · Síndrome serotoninérgico

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 5 · **Estado:** — · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression); DOM-12 Evaluación de riesgo (risk_factor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 1 emd-y9e: revisados risk_weight, core, exclusions y alerts

**Definición.** Síndrome tóxico por exceso de serotonina con alteraciones autonómicas, neuromusculares y mentales.

**Rasgos requeridos**
- clonus
- hiperreflexia
- hipertermia
- alteración autonómica

**Marcador subjetivo:** Ansiedad o confusión de inicio agudo tras cambios farmacológicos.
**Marcador conductual:** Clonus, hiperreflexia, temblor, hipertermia y agitación.

**Sinónimos:** toxicidad serotoninérgica _(clinical)_

**Exclusiones**
- [[#SNM_001 · Síndrome neuroléptico maligno]] Síndrome neuroléptico maligno: El SNM cursa con rigidez sostenida tipo 'tubo de plomo' y menor prominencia de clonus/hiperreflexia.

> [!danger] Alertas
> - **safety_critical:** Emergencia toxicológica. Suspender agentes serotoninérgicos y escalar manejo según severidad.

**Notas docentes**
- La midriasis apoya el diferencial frente a SNM en cuadros con hipertermia.
- Buscar cambios recientes: adición, aumento de dosis o combinación inadvertida de fármacos.

**Trampas cognitivas**
- Confundir con ansiedad severa o agitación psicótica y añadir fármacos que agravan el cuadro.
- No detectar gatillos no psiquiátricos (analgésicos, antibióticos, triptanes).

**Ejemplos**
- _observation:_ Tras iniciar ISRS y Tramadol, presenta agitación, midriasis, diaforesis, clonus inducible en tobillos e hiperreflexia. Se documenta la relación temporal con el fármaco y la tríada de alteraciones autonómicas, neuromusculares y del estado mental.

**Codificación:** cie11: `8D85` Autonomic nervous system disorder due to substances · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## SNM

### SNM_001 · Síndrome neuroléptico maligno

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 5 · **Estado:** — · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression); DOM-10 Funciones cognitivas (secondary_expression); DOM-12 Evaluación de riesgo (risk_factor)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Lote 1 emd-y9e: revisados risk_weight, core, exclusions y alerts

**Definición.** Reacción adversa grave a antipsicóticos con rigidez intensa, hipertermia e inestabilidad autonómica.

**Rasgos requeridos**
- rigidez muscular generalizada
- hipertermia
- alteración del estado mental
- inestabilidad autonómica

**Marcador subjetivo:** Malestar severo con confusión o estupor.
**Marcador conductual:** Rigidez tipo 'tubo de plomo', fiebre alta, alteración autonómica.

**Sinónimos:** SNM _(clinical_acronym)_

**Exclusiones**
- [[#SER_001 · Síndrome serotoninérgico]] Síndrome serotoninérgico: El serotoninérgico se caracteriza por clonus e hiperreflexia; el SNM por rigidez sostenida sin clonus predominante.
- [[#CAT_001 · Catatonia maligna]] Catatonia maligna: La catatonía maligna no requiere exposición a neurolépticos y suele presentar signos catatónicos nucleares.

> [!danger] Alertas
> - **safety_critical:** Emergencia médica. Suspender neurolépticos, iniciar manejo hospitalario inmediato y monitorización estrecha.

**Notas docentes**
- El laboratorio (CPK) no sustituye el reconocimiento clínico, pero refuerza el diferencial frente a otras causas de fiebre y rigidez.
- Considerar diferencial con catatonía maligna y causas infecciosas/metabólicas.

**Trampas cognitivas**
- Atribuir la fiebre a infección y retrasar el reconocimiento del síndrome.
- Continuar antipsicóticos por interpretar rigidez o estupor como empeoramiento psiquiátrico.

**Ejemplos**
- _observation:_ Paciente en tratamiento con Haloperidol desarrolla rigidez muscular intensa (“tubo de plomo”), fiebre de 39°C, estupor y taquicardia. El laboratorio muestra CPK > 10.000 UI/L. Se consigna la rigidez extrapiramidal severa y la inestabilidad autonómica como hallazgos cardinales.

**Codificación:** cie11: `8A0Y` Other specified movement disorders · snomed_ct:
**Procedencia:** Maudsley Psychopharmacology

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## SOM

### SOM_001 · Dismorfofobia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-wig (verificacion de literatura y fuentes primarias).

**Definición.** Preocupación excesiva por un defecto percibido en la apariencia física que es inexistente o apenas visible para los demás.

**Rasgos requeridos**
- preocupación centrada en la apariencia física
- defecto mínimo o imaginario
- malestar clínicamente significativo

**Marcador subjetivo:** El paciente se siente 'deforme' o 'monstruoso' por un detalle (ej: forma de la nariz, piel) que los demás no notan.
**Marcador conductual:** Mirarse excesivamente al espejo (o evitarlo), camuflaje excesivo con maquillaje o ropa, búsqueda de cirugías estéticas.

**Sinónimos:** trastorno dismórfico corporal _(clínico)_; fealdad imaginaria _(clínico)_

**Exclusiones**
- [[#SOM_002 · Hipocondría]] Hipocondría: La dismorfofobia se centra en un defecto estético percibido de la apariencia física; la hipocondría se centra en el temor persistente a padecer una enfermedad médica grave.
- [[#DEL_014 · Delirio somático monotemático]] Delirio somático monotemático: En DSM-5-TR el trastorno dismórfico corporal con insight ausente/creencias delirantes sobre un defecto físico sigue siendo TDC (no pasa a delirio somático); DEL_014 aplica a delirios somáticos no estéticos (enfermedad o ausencia de órgano).

> [!danger] Alertas
> - **diagnostic_warning:** Elevado riesgo de suicidio y de insatisfacción post-quirúrgica si se recurre a cirugías estéticas.

**Notas docentes**
- Morselli acuñó el término en 1886.
- A menudo se clasifica dentro del espectro obsesivo-compulsivo.

**Codificación:** snomed_ct:
**Procedencia:** Morselli; Sims; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SOM_002 · Hipocondría

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 10 emd-y9e (APP/NEU/NSC/PHM/SOM): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Preocupación persistente y miedo a tener o desarrollar una enfermedad médica grave, basada en una interpretación errónea de síntomas corporales normales o menores.

**Rasgos requeridos**
- preocupación por la salud física
- interpretación catastrófica de sensaciones corporales
- persistencia a pesar de evaluaciones médicas negativas

**Marcador subjetivo:** El paciente refiere temor constante a estar enfermo y describe con detalle sensaciones que atribuye a patologías graves.
**Marcador conductual:** Búsqueda repetida de atención médica, auto-exploración frecuente o evitación de información médica.

**Sinónimos:** ansiedad por la salud _(clínico)_; preocupación somática _(clínico)_

**Exclusiones**
- [[#DEL_014 · Delirio somático monotemático]] Delirio somático monotemático: En la hipocondría hay una preocupación/miedo que puede ser cuestionado (idea sobrevalorada o ansiosa); en el delirio la certeza es absoluta e inamovible.
- [[#SOM_001 · Dismorfofobia]] Dismorfofobia: La hipocondría gira en torno al miedo a tener una enfermedad médica grave; la dismorfofobia se enfoca en un defecto físico o estético percibido.

**Notas docentes**
- Diferenciar de la somatización pura, donde el foco está en el síntoma mismo; en la hipocondría el foco es el *significado* (la enfermedad temida).
- A menudo se asocia con rasgos de personalidad obsesiva.

**Codificación:** snomed_ct:
**Procedencia:** Sims; Fish; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## SPE

### SPE_001 · Aprosodia

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression); DOM-09 Estado afectivo (ánimo y afecto) (associated_sign)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Pérdida de la prosodia o entonación, ritmo y modulación emocional del lenguaje hablado.

**Rasgos requeridos**
- discurso monótono y sin inflexiones
- incapacidad para expresar o decodificar el matiz emocional a través del tono
- estructura gramatical conservada

**Marcador subjetivo:** Puede no notar el cambio o referir que los demás 'no entienden cómo se siente'.
**Marcador conductual:** Voz plana, 'robótica', sin variaciones de volumen o ritmo según el contexto emocional.

**Sinónimos:** habla monótona _(clinical_descriptive)_; pérdida de la melodía del habla _(clinical_descriptive)_; aprosodia _(clinical_bilingual)_

**Exclusiones**
- [[#AFF_010 · Aplanamiento afectivo]] Aplanamiento afectivo: El afecto plano es la falta de expresión emocional global (rostro, gestos, voz); la aprosodia es específicamente la falla en el componente melódico del habla.

> [!danger] Alertas
> - **neurological_warning:** Frecuente en lesiones del hemisferio derecho (especialmente frontoparietales), enfermedad de Parkinson y esquizofrenia (síntomas negativos).

**Notas docentes**
- Diferenciar aprosodia motora (dificultad para producir tono) de aprosodia sensorial (dificultad para entender el tono ajeno).
- Evaluar tanto la entonación espontánea al hablar de temas emotivos como la capacidad de reconocer emoción en la voz del entrevistador; descartar lesión del hemisferio derecho, parkinsonismo y depresión grave.

**Trampas cognitivas**
- Interpretar como desinterés, aburrimiento o falta de empatía del paciente.
- Confundir con depresión sin evaluar otros componentes motores.

**Ejemplos**
- _observation:_ Habla sin inflexiones, con un tono constante y monótono que no varía según el contenido emocional (“voz robótica”). Se pierde la melodía del lenguaje que normalmente subraya el afecto o la intención (pregunta, exclamación).

> [!note]- Marcadores computables (1)
> - `monotonous_speech` (boolean)

**Codificación:** sin códigos
**Procedencia:** Ross (1981); Neurología conductual; Neuropsicología

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SPE_002 · Disartria

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression); DOM-04 Psicomotricidad y conación (associated_sign)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Trastorno de la articulación de la palabra debido a una alteración en el control neuromuscular de los órganos fonadores.

**Rasgos requeridos**
- comprensión, gramática y léxico conservados
- falla en la ejecución motora del habla (articulación, respiración, resonancia)
- puede afectar velocidad y ritmo

**Marcador subjetivo:** Refiere que se le 'traba la lengua' o que los demás no le entienden bien al hablar.
**Marcador conductual:** Emisión verbal borrosa, poco nítida, 'pastosa' o con esfuerzo articulatorio evidente.

**Sinónimos:** dificultad para articular _(clinical)_; lengua pesada _(patient_report)_; hablar arrastrado _(patient_report)_; dysarthria _(clinical_bilingual)_

**Exclusiones**
- [[#SPE_012 · Afasia]] Afasia: En la afasia el problema es del lenguaje (simbólico/gramatical); en la disartria es del habla (motor/articulatorio).

> [!danger] Alertas
> - **neurological_warning:** Una disartria de inicio agudo obliga a descartar enfermedad cerebrovascular (ACV) o intoxicación aguda.

**Notas docentes**
- Diferenciar de la dislalia (problema de aprendizaje articulatorio en la infancia) y de la afasia.
- Evaluar articulación con frases de prueba ('tres tristes tigres', 'pa-ta-ka') y buscar signos bulbares o cerebelosos; en intoxicación aguda o iatrogenia (litio, benzodiacepinas) aparece de forma aguda.

**Trampas cognitivas**
- Asumir que el paciente tiene un déficit intelectual porque habla de forma borrosa.
- Minimizar una disartria leve como 'cansancio' sin descartar organicidad.

**Ejemplos**
- _observation:_ Emisión verbal borrosa, “pastosa” o “como con la lengua pesada”, dificultando la inteligibilidad. El lenguaje (gramática y contenido) es correcto, pero la ejecución motora de la articulación está alterada.

> [!note]- Marcadores computables (1)
> - `articulation_impairment` (boolean)

**Codificación:** cie11: `MA80.2` Dysarthria
**Procedencia:** Neurología clínica; Fonoaudiología; Medicina interna

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SPE_003 · Ecolalia

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression); DOM-04 Psicomotricidad y conación (associated_symptom)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Repetición automática, involuntaria y a menudo monótona de las últimas palabras o frases dichas por otra persona.

**Rasgos requeridos**
- repetición inmediata o diferida (eco)
- falta de intención comunicativa original o adaptada
- independiente del contenido del mensaje

**Marcador subjetivo:** No suele reportarlo el paciente; puede no ser consciente de la repetición.
**Marcador conductual:** Repite las palabras finales del examinador en lugar de responder o como preámbulo a la respuesta.

**Sinónimos:** repetición del examinador _(clinical_descriptive)_; habla en espejo _(clinical_descriptive)_; echolalia _(clinical_bilingual)_

**Exclusiones**
- [[#SPE_008 · Palilalia]] Palilalia: La palilalia es la repetición de las *propias* palabras; la ecolalia es la de las palabras de otros.

> [!danger] Alertas
> - **clinical_warning:** Frecuente en catatonia, trastornos del espectro autista, demencias avanzadas y cuadros orgánicos frontales.

**Notas docentes**
- Diferenciar la ecolalia funcional (usada para procesar lenguaje en TEA) de la ecológica o psicótica (automática e irrelevante).
- Diferenciar la repetición involuntaria en espejo del interlocutor (ecolalia) de la palilalia (SPE_008, repetición de las propias palabras finales) y verificar si forma parte de un síndrome catatónico.

**Trampas cognitivas**
- Confundir con una respuesta afirmativa si el paciente repite la última palabra de una pregunta cerrada.

**Ejemplos**
- _observation:_ El examinador pregunta: “¿Cómo durmió anoche?” y el paciente responde: “Dormió anoche”, sin aportar información y repitiendo la entonación final. Se consigna como repetición automática y no informativa de la emisión ajena.

> [!note]- Marcadores computables (2)
> - `repetition_present` (boolean)
> - `echo_latency` (categorical): inmediata, demorada

**Codificación:** cie11: `MB23.9` Echolalia
**Procedencia:** Sims; Jaspers; Psicopatología clásica; Neuropsiquiatría

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SPE_004 · Latencia de respuesta aumentada

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Retraso anormal en el tiempo que transcurre entre una pregunta y el inicio de la respuesta.

**Rasgos requeridos**
- retraso temporal observable

**Marcador subjetivo:** El paciente parece requerir esfuerzo para procesar o iniciar el habla.
**Marcador conductual:** Silencios prolongados tras las intervenciones del examinador.

**Sinónimos:** latencia de respuesta aumentada _(clínico)_

**Exclusiones**
- [[#THO_003 · Bloqueo del pensamiento]] Bloqueo del pensamiento: En la latencia aumentada hay retraso al iniciar la respuesta; en el bloqueo el discurso se interrumpe súbitamente a mitad de una frase ya iniciada.
- [[#CNS_006 · Lentitud del pensamiento (bradipsiquia)]] Lentitud del pensamiento (bradipsiquia): La latencia aumentada mide el intervalo antes de hablar; la bradipsiquia designa el enlentecimiento global del curso del pensamiento.

> [!danger] Alertas
> - **clinical_warning:** La latencia de respuesta aumentada puede observarse en depresión, esquizofrenia y causas orgánicas (parkinsonismo, hipotiroidismo).
> - **diagnostic_warning:** Diferenciar de bradipsiquia orgánica y de inhibición psicomotora.

**Notas docentes**
- Frecuente en depresión melancólica, esquizofrenia (síntomas negativos) o estados confusionales.
- Medir el tiempo real desde el fin de la pregunta hasta el inicio de la respuesta; diferenciar bloqueo del pensamiento (THO_003, interrupción súbita a mitad de frase) de latencia prolongada constante.

**Trampas cognitivas**
- Confundir con 'no querer responder'.
- Atribuir la latencia verbal únicamente a depresión sin valorar parkinsonismo, hipotiroidismo o sedación farmacológica.

**Ejemplos**
- _observation:_ Silencios prolongados tras las intervenciones del examinador; el paciente parece requerir un esfuerzo inusual para procesar la información o iniciar el habla. Se documenta un retraso temporal observable en el inicio de la respuesta.

**Codificación:** sin códigos
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SPE_005 · Logoclonia

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Repetición espasmódica e involuntaria de la última sílaba de una palabra o frase.

**Rasgos requeridos**
- repetición específica de la sílaba final
- frecuencia alta y rítmica
- no es una corrección del habla

**Marcador subjetivo:** No suele ser reportado por el paciente de forma espontánea.
**Marcador conductual:** Discurso interrumpido sistemáticamente por la repetición de sílabas finales (por ej. 'mañana-na-na-na-na').

**Sinónimos:** perseveración silábica final _(clinical_descriptive)_

**Exclusiones**
- [[#SPE_008 · Palilalia]] Palilalia: La palilalia suele repetir palabras o frases completas; la logoclonia se restringe a la sílaba final.

> [!danger] Alertas
> - **clinical_warning:** Suele indicar procesos neurodegenerativos avanzados (demencia de Alzheimer, demencias frontotemporales).

**Notas docentes**
- Diferenciar del tartamudeo (espasmopemia) que suele ocurrir al inicio de la palabra.
- Observar si la iteración recae específicamente sobre la última sílaba de las palabras; orienta fuertemente a deterioro neurológico avanzado (demencia, parkinsonismo, lesiones subcorticales).

**Trampas cognitivas**
- Atribuir erróneamente a 'nerviosismo' o ansiedad social.

**Ejemplos**
- _observation:_ Repite rítmicamente la última sílaba de la última palabra: “Tengo mucha ham-bre-bre-bre-bre”. Es un fenómeno iterativo de carácter espasmódico, frecuente en organicidad avanzada.

> [!note]- Marcadores computables (1)
> - `syllable_repetition` (boolean)

**Codificación:** sin códigos
**Procedencia:** Neurología clínica; Neuropsicología

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SPE_006 · Logorrea

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-02 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Aumento excesivo en la cantidad y velocidad del lenguaje hablado, que resulta difícil de interrumpir y a menudo asocia presión del habla.

**Rasgos requeridos**
- flujo verbal continuo
- dificultad para ser interrumpido
- aceleración del ritmo

**Marcador subjetivo:** El paciente siente una necesidad imperiosa de hablar sin parar.
**Marcador conductual:** Discurso ininterrumpido durante toda la entrevista que impide el intercambio comunicativo normal.

**Sinónimos:** verborrea _(clínico)_; flujo verbal incesante _(clínico)_

**Exclusiones**
- [[#SPE_010 · Presión de habla]] Presión de habla: La logorrea se refiere a la cantidad; la presión del habla a la urgencia y dificultad de interrupción (suelen coexistir).

> [!danger] Alertas
> - **diagnostic_warning:** Característico de episodios maníacos, hipertiroidismo o intoxicación por estimulantes.

**Notas docentes**
- Se diferencia del pensamiento acelerado (taquipsiquia) en que es la manifestación verbal externa.
- A menudo el discurso pierde coherencia por la velocidad.

**Codificación:** snomed_ct:
**Procedencia:** Sims; Fish; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SPE_007 · Mutismo

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression); DOM-03 Actitud e interacción (secondary_expression); DOM-04 Psicomotricidad y conación (associated_sign); DOM-09 Estado afectivo (ánimo y afecto) (associated_symptom)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Ausencia total o casi total de producción verbal en un sujeto con capacidad física de habla y conciencia conservada.

**Rasgos requeridos**
- ausencia persistente de respuesta verbal
- preservación aparente de la conciencia
- no es una afasia global ni una anartria

**Marcador subjetivo:** No hay reporte verbal directo; puede comunicarse por gestos o escritura si es mutismo selectivo o parcial.
**Marcador conductual:** El paciente permanece en silencio absoluto ante cualquier forma de interpelación o estímulo social.

**Sinónimos:** no habla nada _(colateral)_; silencio absoluto _(clinical_descriptive)_; mutism _(clinical_bilingual)_

**Exclusiones**
- [[#CNS_002 · Coma]] Coma: En el coma hay pérdida de conciencia; en el mutismo la vigilia suele estar conservada.
- [[#CAT_004 · Mutismo catatónico]] Mutismo catatónico: El mutismo general puede tener múltiples etiologías (depresión grave, selectivo, orgánico); el mutismo catatónico se integra en un síndrome catatónico con signos psicomotores.
- [[#SPE_012 · Afasia]] Afasia: En el mutismo el sistema lingüístico está preservado pero no hay emisión; en la afasia existe alteración neurológica adquirida del procesamiento del lenguaje.

> [!danger] Alertas
> - **safety_critical:** El mutismo puede ser parte de una catatonia o de un cuadro depresivo grave con riesgo de inanición y deshidratación.

**Notas docentes**
- Diferenciar mutismo acinético (orgánico, por lesiones frontales/diencefálicas) de mutismo catatónico (psiquiátrico) y mutismo selectivo (ansioso).
- Evaluar si existe comunicación no verbal preservada (escritura, señas, contacto visual) y descartar causas orgánicas urgentes (mutismo acinético, afasia motora grave, estupor orgánico CNS_011) antes de asumir origen psiquiátrico.

**Trampas cognitivas**
- Asumir que el paciente es 'obstinado' o que no quiere hablar a propósito sin evaluar estados de estupor.
- No descartar afasia motora grave si el paciente parece despierto.

**Ejemplos**
- _observation:_ Ausencia total de respuesta verbal durante toda la entrevista, a pesar de estar despierto y con ojos abiertos. Puede o no haber comunicación no verbal preservada (por ej. seguimiento ocular o gestos mínimos).

> [!note]- Marcadores computables (1)
> - `verbal_output` (boolean)

**Codificación:** cie11: `MB23.D` Mutism
**Procedencia:** Jaspers; Kahlbaum; Psiquiatría clásica; Neurología

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SPE_008 · Palilalia

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression); DOM-04 Psicomotricidad y conación (associated_sign)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Repetición involuntaria de las propias palabras o frases emitidas, a menudo con velocidad creciente y volumen decreciente.

**Rasgos requeridos**
- repetición de la propia emisión lingual
- carácter perseverativo
- frecuentemente asociada a trastornos de los ganglios basales

**Marcador subjetivo:** Puede notar dificultad para 'frenar' el discurso o para dejar de repetir una idea.
**Marcador conductual:** Repetición con velocidad progresiva (taquifemia) de sus últimas sílabas o palabras.

**Sinónimos:** auto-repetición _(clinical_descriptive)_; iteración verbal _(clinical_descriptive)_; palilalia _(clinical_bilingual)_

**Exclusiones**
- [[#SPE_003 · Ecolalia]] Ecolalia: La palilalia es autorrepetición; la ecolalia es repetición de otros.
- [[#SPE_005 · Logoclonia]] Logoclonia: La palilalia repite palabras o frases completas propias; la logoclonia se restringe a la repetición espasmódica de la sílaba final.

> [!danger] Alertas
> - **neurological_warning:** Altamente característica de la enfermedad de Parkinson, parálisis supranuclear progresiva y síndrome de Tourette.

**Notas docentes**
- Se diferencia del tartamudeo común por la ubicación de la repetición (final de frase o palabra) y la aceleración progresiva.
- Observar si el paciente repite sus propias palabras o frases finales con volumen decreciente y velocidad creciente (palilalia afónica); orienta a patología extrapiramidal o neurocognitiva.

**Trampas cognitivas**
- Confundir con logoclonia (repetición de sílabas solamente).

**Ejemplos**
- _observation:_ Al terminar una frase, el paciente repite las últimas palabras varias veces con velocidad creciente y volumen decreciente: “...ya me voy, voy, voy, voy”. Se diferencia de la ecolalia porque repite su propia producción verbal.

> [!note]- Marcadores computables (1)
> - `self_repetition` (boolean)

**Codificación:** sin códigos
**Procedencia:** Neurología clínica; Neuropsiquiatría; Trastornos del movimiento

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SPE_009 · Pararrespuestas (Vorbeireden)

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression); DOM-06 Pensamiento: curso y forma (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Emisión de respuestas que, aunque incorrectas o absurdas, evidencian que el paciente ha comprendido el núcleo de la pregunta pero la elude.

**Rasgos requeridos**
- comprensión preservada del tema de la pregunta
- falta de respuesta directa al centro de la cuestión
- no es una afasia ni un déficit cognitivo simple

**Marcador subjetivo:** No suele reportarlo; puede parecer que 'se hace el loco'.
**Marcador conductual:** Si se le pregunta '¿cuántas patas tiene un perro?', responde 'cinco' o describe el color del pelo en lugar del número.

**Sinónimos:** hablar de lado _(clinical_historical)_; respuestas aproximadas _(clinical_descriptive)_; para-respuesta _(clínico)_; crosstalk _(clinical_bilingual)_

**Exclusiones**
- [[#COG_006 · Déficit intelectual]] Déficit intelectual: En el déficit el error es por falta de capacidad; en la pararrespuesta hay evidencia de que *entendió* la pregunta pero falla el enlace a la respuesta correcta.
- [[#THO_010 · Tangencialidad]] Tangencialidad: En las pararrespuestas el paciente comprende el núcleo de la pregunta y lo elude con una respuesta aproximada o absurda; en la tangencialidad se desvía involuntariamente sin alcanzar la meta.

> [!danger] Alertas
> - **clinical_significance:** Es el rasgo definitorio del síndrome de Ganser (pseudodemencia histérica) y también se observa en esquizofrenia.

**Notas docentes**
- Diferenciar del descarrilamiento (donde se pierde el hilo por completo) y de la ensalada de palabras (desorganización total).
- Explorar si las respuestas aproximadas ('2+2=5', 'el caballo tiene 5 patas') muestran comprensión tácita de la pregunta (típico del síndrome de Ganser) frente a la incoherencia o afasia receptiva.

**Trampas cognitivas**
- Creer que el paciente se está burlando del examinador.
- Confundir con una simulación de enfermedad.

**Ejemplos**
- _observation:_ Ante la pregunta “¿cuántas patas tiene un perro?”, el paciente responde “cinco” o describe el color del pelo en lugar del número. Se evidencia que ha comprendido el núcleo de la pregunta pero la elude con una respuesta aproximada o absurda.

> [!note]- Marcadores computables (1)
> - `approximate_answer` (boolean)

**Codificación:** tald_scale:
**Procedencia:** Ganser; Jaspers; Psiquiatría clásica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SPE_010 · Presión de habla

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Aumento significativo en la velocidad y cantidad de habla, difícil de interrumpir.

**Rasgos requeridos**
- velocidad aumentada
- carácter incontenible

**Marcador subjetivo:** El paciente siente urgencia por hablar.
**Marcador conductual:** Habla rápida, ruidosa y voluminosa, frecuentemente asociada a fuga de ideas.

**Sinónimos:** taquilalia _(clinical)_; habla presionada _(clínico)_

**Exclusiones**
- [[#SPE_006 · Logorrea]] Logorrea: La logorrea enfatiza la cantidad excesiva de habla; la presión de habla destaca la urgencia incoercible y la dificultad para interrumpir al paciente.
- [[#THO_006 · Fuga de ideas]] Fuga de ideas: La presión de habla es un signo de velocidad y volumen verbal; la fuga de ideas es un trastorno del curso del pensamiento con saltos temáticos rápidos.

> [!danger] Alertas
> - **diagnostic_warning:** La presión de habla es un síntoma de manía (6A60); su presencia obliga a evaluar episodio maníaco.
> - **clinical_warning:** Descartar tóxico (estimulantes) y delirium.

**Notas docentes**
- Signo cardinal de manía o hipomanía.
- Observar si resulta difícil o imposible interrumpir al paciente y si el volumen/urgencia del habla se acompaña de fuga de ideas (THO_006); diferenciar de la taquilalia ansiosa simple (interrumpible).

**Trampas cognitivas**
- Confundir con locuacidad no patológica.
- No evaluar el riesgo de impulsividad.

**Ejemplos**
- _observation:_ Habla rápida, ruidosa y voluminosa, difícil de interrumpir, frecuentemente asociada a fuga de ideas. El paciente siente una urgencia incontenible por hablar, manifestando un aumento significativo en la velocidad y cantidad del discurso.

**Codificación:** cie11: `MB23.L` Pressured speech · tald_scale:
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SPE_011 · Verbigeración

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression); DOM-04 Psicomotricidad y conación (associated_sign)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Repetición estereotipada, rítmica y monótona de palabras o frases sin finalidad comunicativa, a menudo carentes de sentido en el contexto.

**Rasgos requeridos**
- repetición persistente (no solo una vez)
- falta de conexión con el diálogo
- tono de voz monótono

**Marcador subjetivo:** Generalmente no es consciente de la repetición como tal.
**Marcador conductual:** El paciente emite una frase o palabra continuamente, como un cántico o letanía, ignorando las preguntas.

**Sinónimos:** perseverancia verbal monótona _(clinical_descriptive)_; verbigeration _(clinical_bilingual)_

**Exclusiones**
- [[#SPE_008 · Palilalia]] Palilalia: La palilalia repite las últimas palabras propias con velocidad creciente y volumen decreciente; la verbigeración es una repetición estereotipada, rítmica y monótona sin finalidad comunicativa.
- [[#SPE_003 · Ecolalia]] Ecolalia: La ecolalia repite las palabras del interlocutor; la verbigeración repite de forma autónoma y estereotipada palabras o frases propias.
- [[#THO_009 · Perseveración]] Perseveración: La perseveración repite una respuesta previa ante preguntas nuevas; la verbigeración emite frases o palabras como letanía autónoma al margen del intercambio.

> [!danger] Alertas
> - **clinical_warning:** Frecuente en estados catatónicos, esquizofrenia desorganizada y etapas terminales de demencias.

**Notas docentes**
- Diferenciar de la perseveración post-afásica donde el paciente intenta comunicarse pero se queda 'pegado' en una palabra.
- Diferenciar la repetición monótona y vacía de frases estereotipadas (frecuente en catatonia y esquizofrenia crónica) de la perseveración temática (THO_009) con contenido adaptado al contexto.

**Trampas cognitivas**
- Interpretar como una respuesta deliberada a la entrevista.

**Ejemplos**
- _observation:_ El paciente repite una frase o palabra continuamente, como un cántico o letanía, ignorando las preguntas. Se consigna como una repetición estereotipada, rítmica y monótona de palabras o frases sin finalidad comunicativa.

> [!note]- Marcadores computables (1)
> - `stereotyped_speech` (boolean)

**Codificación:** sin códigos
**Procedencia:** Kahlbaum; Sims; Psiquiatría clásica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### SPE_012 · Afasia

- [ ] **Revisado por completo**

**Tipo:** síndrome · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-11-29 — Lote 6 emd-y9e (SPE_*): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Alteración adquirida del procesamiento simbólico del lenguaje (comprensión, expresión, nominación, repetición, lectura o escritura) secundaria a lesión o disfunción cerebral focal, generalmente del hemisferio dominante.

**Rasgos requeridos**
- compromiso del sistema lingüístico (fonológico, léxico, sintáctico o semántico)
- origen adquirido por lesión o disfunción cerebral
- no explicable únicamente por déficit motor articulatorio o inhibición volitiva

**Marcador subjetivo:** “Sé lo que quiero decir pero no me salen las palabras, o escucho hablar a la gente y no logro entender qué significan las frases”.
**Marcador conductual:** Anomia, parafasias, agramatismo, habla no fluente o fluente vacía, o falla en la comprensión y repetición de órdenes verbales.

**Sinónimos:** trastorno adquirido del lenguaje _(clínico)_; disfasia adquirida _(clínico)_

**Exclusiones**
- [[#SPE_002 · Disartria]] Disartria: La disartria afecta la articulación motora del habla preservando el lenguaje simbólico; la afasia compromete el lenguaje mismo.
- [[#CAT_004 · Mutismo catatónico]] Mutismo catatónico: En el mutismo catatónico hay inhibición psicomotora/volitiva del habla con sistema lingüístico intacto.
- [[#THO_007 · Incoherencia]] Incoherencia: La afasia fluente (p. ej. Wernicke) produce jergafasia por lesión focal del lenguaje con signos neurológicos; la incoherencia es un trastorno formal del pensamiento.
- [[#SPE_007 · Mutismo]] Mutismo: En el mutismo hay ausencia de emisión verbal con sistema lingüístico intacto; en la afasia no fluente o global hay alteración estructural del lenguaje.

> [!danger] Alertas
> - **neurological_warning:** Una afasia fluente (p. ej. Wernicke) puede confundirse con incoherencia o ensalada de palabras psicótica; evaluar siempre signos focales y etiología cerebrovascular.

**Notas docentes**
- Evaluar sistemáticamente fluencia, comprensión, repetición y nominación para distinguir afasias fluentes, no fluentes y globales.
- Diagnóstico diferencial indispensable ante discurso aparentemente incoherente de inicio agudo en urgencias.

**Codificación:** cie11: `MA80.0` Aphasia
**Procedencia:** Broca; Wernicke; neurologia_conductual; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## TALD

### TALD_001 · Bloqueo

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 5B emd-y9e (TALD_*): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Bloqueo percibido y reportado de una línea de pensamiento en curso ('perder el hilo'). Incluye el 'Desvanecimiento' (Fading), que es una atenuación lenta del pensamiento en lugar de una terminación repentina. El bloqueo es notado subjetivamente por el paciente.

**Marcador subjetivo:** Reportado por el paciente

**Sinónimos:** Bloqueo _(clínico)_

**Exclusiones**
- [[#TALD_024 · Ruptura del pensamiento]] Ruptura del pensamiento: El bloqueo (TALD) es la experiencia subjetiva reportada por el paciente (incluye fading); la ruptura es la interrupción súbita objetivamente observable por el examinador.
- [[#THO_003 · Bloqueo del pensamiento]] Bloqueo del pensamiento: TALD_001 evalúa específicamente la dimensión subjetiva dentro de la escala TALD; THO_003 designa el concepto psicopatológico general.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno reportado por el paciente.

**Notas docentes**
- Concepto TALD_022 de la escala TALD.
- Fenómeno subjetivo (a diferencia de la Ruptura del pensamiento TALD_024, que es observada): indagar si el paciente percibe que la mente se queda en blanco.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_002 · Concretismo

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression); DOM-05 Habla y lenguaje (secondary_expression); DOM-10 Funciones cognitivas (cognitive_deficit)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Dificultad en la comprensión de oraciones o frases abstractas/figuradas (ej. proverbios, metáforas, chistes). El paciente se adhiere al significado concreto de las palabras.

**Marcador conductual:** Observable en la entrevista clínica

**Sinónimos:** Concretismo _(clínico)_

**Exclusiones**
- [[#COG_005 · Pensamiento abstracto/concreto]] Pensamiento abstracto/concreto: El concretismo es el fenómeno observable de adherencia literal en el discurso; COG_005 refiere la función cognitiva general evaluada mediante pruebas de abstracción.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno observable por el evaluador.

**Notas docentes**
- Concepto TALD_021 de la escala TALD.
- Evaluar con interpretación de proverbios o metáforas; distinguir de déficit intelectual premórbido o barrera idiomática/cultural.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_003 · Descarrilamiento

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Un patrón de habla espontánea en el que las ideas se 'salen de la vía' hacia otros pensamientos que están clara pero oblicuamente relacionados. Pueden decirse cosas en yuxtaposición que carecen de una relación significativa, o el paciente puede cambiar idiosincrásicamente de un marco de referencia a otro. A veces puede haber conexiones vagas entre las ideas. Una manifestación es un deslizamiento lento y constante, de modo que el hablante se aleja cada vez más de la pista sin darse cuenta de que su respuesta ya no tiene conexión con la pregunta.

**Rasgos requeridos**
- pérdida de continuidad lógica en el discurso
- desvío del tema central sin retorno
- vínculos asociativos débiles entre frases

**Marcador conductual:** Observable en la entrevista clínica

**Sinónimos:** Descarrilamiento _(clínico)_

**Exclusiones**
- [[#THO_001 · Asociaciones laxas]] Asociaciones laxas: En el descarrilamiento las ideas se deslizan progresivamente fuera de la vía con conexiones oblicuas; las asociaciones laxas aluden de forma general a vínculos remotos o idiosincrásicos.
- [[#THO_010 · Tangencialidad]] Tangencialidad: La tangencialidad se observa en respuestas oblicuas a preguntas; el descarrilamiento ocurre en el flujo espontáneo del discurso.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno observable por el evaluador.

**Notas docentes**
- Concepto TALD_002 de la escala TALD.
- Escuchar fragmentos de habla espontánea sin interrumpir; en el descarrilamiento las ideas se desvían oblicuamente manteniendo cierta relación asociativa.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_004 · Disfunción expresiva del lenguaje

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 5B emd-y9e (TALD_*): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** El paciente nota que le es difícil encontrar las palabras adecuadas. Mientras habla, nota que la elección de palabras, la precisión lingüística y la fluidez están afectadas.

**Marcador subjetivo:** Reportado por el paciente

**Sinónimos:** Disfunción Expresiva del Lenguaje _(clínico)_

**Exclusiones**
- [[#SPE_012 · Afasia]] Afasia: TALD_004 describe una dificultad subjetiva percibida para elegir palabras o mantener fluidez; la afasia es un síndrome neurológico adquirido por lesión cerebral focal.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno reportado por el paciente.

**Notas docentes**
- Concepto TALD_027 de la escala TALD.
- Fenómeno subjetivo de dificultad para hallar palabras; diferenciar de afasia expresiva neurológica y de pobreza del habla objetiva (TALD_021).

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_005 · Disfunción receptiva del lenguaje

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 5B emd-y9e (TALD_*): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Los significados de las palabras o frases solo pueden captarse o entenderse de forma incompleta, con esfuerzo o en absoluto (en conversaciones, películas, radio, etc.).

**Marcador subjetivo:** Reportado por el paciente

**Sinónimos:** Disfunción Receptiva del Lenguaje _(clínico)_

**Exclusiones**
- [[#SPE_012 · Afasia]] Afasia: TALD_005 describe una dificultad subjetiva reportada para captar significados; la afasia receptiva es un síndrome neurológico adquirido por lesión cerebral focal.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno reportado por el paciente.

**Notas docentes**
- Concepto TALD_026 de la escala TALD.
- Indagar si el paciente requiere relectura o repetición para captar frases; descartar hipoacusia, afasia de Wernicke y déficit atencional por delirium.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_006 · Disfunción de la iniciativa e intencionalidad

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 5B emd-y9e (TALD_*): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** El paciente experimenta subjetivamente una falta de iniciativa, 'energía' y de intencionalidad del pensamiento. Puede resultar en la incapacidad de realizar actividades de la vida diaria por falta de un concepto rector.

**Marcador subjetivo:** Reportado por el paciente

**Sinónimos:** Disfunción de la Iniciativa e Intencionalidad _(clínico)_

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno reportado por el paciente.

**Notas docentes**
- Concepto TALD_028 de la escala TALD.
- Explorar vivencia de falta de impulso para iniciar pensamientos; diferenciar de apatía afectiva, depresión melancólica y bradipsiquia orgánica.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_007 · Disociación del pensamiento

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** El contenido de una frase, oración o pensamiento no tiene referencia a lo que se ha dicho antes. En contraste con el Descarrilamiento, donde los puentes asociativos aún son reconocibles, se refiere al estado en el que las palabras, oraciones y pensamientos no tienen relación entre sí. En los casos severos, la coherencia dentro de una oración o incluso dentro de palabras individuales está ausente (habla dispersa).

**Marcador conductual:** Observable en la entrevista clínica

**Sinónimos:** Disociación del Pensamiento _(clínico)_

**Exclusiones**
- [[#TALD_003 · Descarrilamiento]] Descarrilamiento: En el descarrilamiento aún son reconocibles puentes asociativos oblicuos; en la disociación del pensamiento no hay relación entre frases u oraciones.
- [[#THO_007 · Incoherencia]] Incoherencia: La disociación (Zerfahrenheit) es un concepto de la escala TALD para la pérdida de conexión entre enunciados; la incoherencia incluye además la ruptura sintáctica global y la ensalada de palabras.
- [[#THO_001 · Asociaciones laxas]] Asociaciones laxas: En las asociaciones laxas persisten nexos remotos; en la disociación del pensamiento el vínculo entre ideas está ausente.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno observable por el evaluador.

**Notas docentes**
- Concepto TALD_004 de la escala TALD.
- En la disociación hay ruptura total entre frases consecutivas (más grave que el descarrilamiento); valorar grado de incoherencia.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_009 · Habla manierista

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Para el observador, el habla (selección de palabras, estructura de la oración, articulación o prosodia) parece afectada y ornamentada, excéntrica, antinatural, pomposa, exagerada, sofisticada, estilizada o florida.

**Marcador conductual:** Observable en la entrevista clínica

**Sinónimos:** Habla Manierista _(clínico)_

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno observable por el evaluador.

**Notas docentes**
- Concepto TALD_011 de la escala TALD.
- Observar afectación artificial en léxico, sintaxis o prosodia; diferenciar de pedantería cultural, habla teatral histriónica o neologismos.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_011 · Interferencia del pensamiento

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 5B emd-y9e (TALD_*): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Pensamientos o ideas intrusivas que no pertenecen a la línea de pensamiento actual. Pueden estar vinculados a estímulos externos y suelen ser afectivamente neutros.

**Marcador subjetivo:** Reportado por el paciente

**Sinónimos:** Interferencia del Pensamiento _(clínico)_

**Exclusiones**
- [[#DEL_022 · Inserción del pensamiento]] Inserción del pensamiento: En la interferencia los pensamientos intrusivos se reconocen como propios y suelen ser afectivamente neutros; en la inserción se vivencian como impuestos desde el exterior.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno reportado por el paciente.

**Notas docentes**
- Concepto TALD_029 de la escala TALD.
- Distinguir pensamientos intrusivos egodistónicos (obsesiones) de inserción delirante del pensamiento (DEL_022) mediante el sentido de propiedad.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_012 · Neologismos

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Formaciones de palabras nuevas que no corresponden a las convenciones léxicas. La mayoría no son directamente inteligibles. En casos extremos, el paciente puede usar un lenguaje artificial propio.

**Marcador conductual:** Observable en la entrevista clínica

**Sinónimos:** Neologismos _(clínico)_

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno observable por el evaluador.

**Notas docentes**
- Concepto TALD_014 de la escala TALD.
- Confirmar que la palabra nueva no sea un modismo regional, jerga profesional ni error parafásico aislado (TALD_014/TALD_015).

**Codificación:** tald_scale: · cie11: `MB25.2` Neologisms
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_014 · Parafasia fonémica

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Error en la selección o secuenciación de los fonemas de una palabra (sonidos o sílabas sustituidos, omitidos o transpuestos), con articulación motora conservada. El hablante suele reconocer su error e intenta corregirlo.

**Marcador conductual:** Observable en la entrevista clínica

**Sinónimos:** Parafasia Fonémica _(clínico)_

**Exclusiones**
- [[#SPE_002 · Disartria]] Disartria: La parafasia fonémica es un error en la selección o secuenciación de fonemas del lenguaje; la disartria es un trastorno motor de la articulación.
- [[#TALD_015 · Parafasia semántica]] Parafasia semántica: La parafasia fonémica altera sonidos o sílabas de la palabra; la semántica sustituye la palabra por otra relacionada por significado.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno observable por el evaluador.

**Notas docentes**
- Concepto TALD_013 de la escala TALD.
- Anotar sustituciones u omisiones de fonemas; si aparecen de inicio agudo o con otros signos focales, descartar afasia de conducción o lesión vascular.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_015 · Parafasia semántica

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Sustitución de la palabra correcta por otra inapropiada pero semánticamente relacionada con ella. El hablante puede o no reconocer su error e intentar corregirlo.

**Marcador conductual:** Observable en la entrevista clínica

**Sinónimos:** Parafasia Semántica _(clínico)_

**Exclusiones**
- [[#TALD_014 · Parafasia fonémica]] Parafasia fonémica: La parafasia semántica sustituye una palabra por otra de significado afín; la fonémica deforma la estructura sonora de la palabra.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno observable por el evaluador.

**Notas docentes**
- Concepto TALD_012 de la escala TALD.
- Observar sustituciones por palabras del mismo campo semántico; descartar afasia anómica/fluente o demencia semántica antes de atribuir a psicosis.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_017 · Pensamiento inhibido

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** El proceso de pensamiento es experimentado por el paciente como enlentecido, frenado o inhibido, como si pensara contra una resistencia interna que no puede superar. Puede llegar a la experiencia subjetiva de no poder pensar en absoluto.

**Marcador subjetivo:** Reportado por el paciente

**Sinónimos:** Pensamiento Inhibido _(clínico)_

**Exclusiones**
- [[#CNS_006 · Lentitud del pensamiento (bradipsiquia)]] Lentitud del pensamiento (bradipsiquia): El pensamiento inhibido enfatiza la vivencia subjetiva de frenado contra una resistencia interna; la bradipsiquia designa el enlentecimiento general del curso ideativo.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno reportado por el paciente.

**Notas docentes**
- Concepto TALD_025 de la escala TALD.
- Experiencia subjetiva de pensar contra resistencia; diferenciar de latencia aumentada observable (SPE_004) y depresión inhibida.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_018 · Pensamiento restringido

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Restricción en el rango de contenido, adherencia a uno o pocos temas, o fijación en unas pocas ideas clave. El paciente tiene dificultades para cambiar de tema o regresa constantemente al inicial.

**Marcador conductual:** Observable en la entrevista clínica

**Sinónimos:** Pensamiento Restringido _(clínico)_

**Exclusiones**
- [[#TALD_020 · Pobreza de pensamiento]] Pobreza de pensamiento: El pensamiento restringido es la adherencia observable a pocos temas o ideas clave; la pobreza de pensamiento es la vivencia subjetiva de escasez o falta de imaginación ideativa.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno observable por el evaluador.

**Notas docentes**
- Concepto TALD_018 de la escala TALD.
- Identificar fijación monotemática voluntaria o rígida; distinguir de perseveración orgánica (THO_009) y de idea sobrevalorada/delirante.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_019 · Pobreza de contenido del habla

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Aunque las respuestas son lo suficientemente largas, transmiten poca información. El lenguaje tiende a ser vago, a menudo excesivamente abstracto o concreto, repetitivo y estereotipado.

**Rasgos requeridos**
- discurso vago u oscuro
- repetición de frases hechas
- poca información transmitida a pesar de fluidez relativa

**Marcador conductual:** Observable en la entrevista clínica

**Sinónimos:** Pobreza de Contenido del Habla _(clínico)_

**Exclusiones**
- [[#TALD_021 · Pobreza del habla]] Pobreza del habla: En la pobreza de contenido la cantidad de habla es adecuada pero transmite poca información; en la pobreza del habla está reducida la cantidad de producción verbal.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno observable por el evaluador.

**Notas docentes**
- Concepto TALD_017 de la escala TALD.
- Medir densidad informativa del discurso: habla abundante pero vacía de contenido concreto (distinto de la brevedad de la pobreza del habla TALD_021).

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_020 · Pobreza de pensamiento

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 5B emd-y9e (TALD_*): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** El paciente tiene la sensación de que su pensamiento es poco imaginativo y restringido a solo unos pocos temas. Puede o no acompañarse de sentimientos desagradables.

**Marcador subjetivo:** Reportado por el paciente

**Sinónimos:** Pobreza de Pensamiento _(clínico)_

**Exclusiones**
- [[#TALD_019 · Pobreza de contenido del habla]] Pobreza de contenido del habla: La pobreza de pensamiento es la vivencia subjetiva de escasez ideativa; la pobreza de contenido del habla es la observación objetiva de discurso vago o vacío.
- [[#TALD_021 · Pobreza del habla]] Pobreza del habla: La pobreza de pensamiento es subjetiva (reportada); la pobreza del habla es la reducción objetiva en la cantidad de habla espontánea.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno reportado por el paciente.

**Notas docentes**
- Concepto TALD_024 de la escala TALD.
- Experiencia subjetiva de estrechez imaginativa; diferenciar de pobreza de contenido observable (TALD_019) y anhedonia cognitiva.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_021 · Pobreza del habla

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-05 Habla y lenguaje (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Restricción en la cantidad de habla espontánea; las respuestas tienden a ser breves, concretas y no elaboradas. Rara vez se proporciona información adicional no solicitada y las respuestas pueden ser monosilábicas.

**Rasgos requeridos**
- reducción en la cantidad de palabras producidas
- respuestas extremadamente breves
- discurso lento y laborioso

**Marcador conductual:** Observable en la entrevista clínica

**Sinónimos:** Pobreza del Habla _(clínico)_

**Exclusiones**
- [[#TALD_019 · Pobreza de contenido del habla]] Pobreza de contenido del habla: En la pobreza del habla las respuestas son breves o monosilábicas; en la pobreza de contenido la longitud es suficiente pero el aporte informativo es mínimo.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno observable por el evaluador.

**Notas docentes**
- Concepto TALD_020 de la escala TALD.
- Cuantificar respuestas monosilábicas o breves sin elaboración espontánea; diferenciar de mutismo selectivo, timidez y bradipsiquia.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_022 · Presión/agalopamiento de ideas

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 5B emd-y9e (TALD_*): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Numerosos pensamientos con contenido variado saltan o se imponen en la mente, alternando rápidamente. El paciente no puede controlar ni suprimir estos pensamientos que aparecen y desaparecen.

**Rasgos requeridos**
- velocidad de habla aumentada
- dificultad para interrumpir al paciente
- impulso irrefrenable de hablar

**Marcador subjetivo:** Reportado por el paciente

**Sinónimos:** Presión/Agalopamiento de Ideas _(clínico)_

**Exclusiones**
- [[#THO_006 · Fuga de ideas]] Fuga de ideas: La presión/agalopamiento de ideas es la experiencia subjetiva de pensamientos rápidos e incontrolables; la fuga de ideas es el fenómeno formal observable de saltos temáticos acelerados.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno reportado por el paciente.

**Notas docentes**
- Concepto TALD_030 de la escala TALD.
- Indagar sensación subjetiva de avalancha de ideas rápidas; distinguir de fuga de ideas observable (THO_006) y taquipsiquia ansiosa.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_023 · Rumiación

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-07 Pensamiento: contenido (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 5B emd-y9e (TALD_*): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** El paciente está constantemente ocupado con temas mayormente desagradables que giran sobre lo mismo sin llegar a ninguna conclusión. Es difícil interrumpir estos procesos y se experimentan como desagradables o tortuosos.

**Marcador subjetivo:** Reportado por el paciente

**Sinónimos:** Rumiación _(clínico)_

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno reportado por el paciente.

**Notas docentes**
- Concepto TALD_023 de la escala TALD.
- Explorar contenido repetitivo, desagradable y sin resolución; diferenciar de obsesiones (egodistónicas con compulsión) y preocupación ansiosa.

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### TALD_024 · Ruptura del pensamiento

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Interrupción repentina, observada objetivamente, de una línea de pensamiento previamente fluida. El fenómeno puede ocurrir a mitad de una oración y por ninguna razón aparente.

**Marcador conductual:** Observable en la entrevista clínica

**Sinónimos:** Ruptura del Pensamiento _(clínico)_

**Exclusiones**
- [[#TALD_001 · Bloqueo]] Bloqueo: La ruptura es la interrupción objetivamente observada en el discurso; el bloqueo TALD designa la vivencia subjetiva reportada por el paciente.
- [[#THO_003 · Bloqueo del pensamiento]] Bloqueo del pensamiento: TALD_024 operacionaliza la observación objetiva dentro de la escala TALD; THO_003 abarca el signo/síntoma general.

> [!danger] Alertas
> - **clinical_assessment:** Parte de la Escala TALD (Thought and Language Disturbance Scale). Fenómeno observable por el evaluador.

**Notas docentes**
- Concepto TALD_008 de la escala TALD.
- Signo objetivo observado por el entrevistador (corte súbito del habla); diferenciar de crisis de ausencia, distracción externa o bloqueo subjetivo (TALD_001).

**Codificación:** tald_scale:
**Procedencia:** tald_scale; psicopatologia_clinica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## THO

### THO_001 · Asociaciones laxas

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Pérdida de la conexión lógica normal entre ideas, con vínculos remotos o idiosincrásicos.

**Rasgos requeridos**
- conexiones ilógicas o débiles
- comprensibilidad disminuida
- mantenimiento de la estructura gramatical básica (a diferencia de la incoherencia)

**Marcador subjetivo:** Describe que sus ideas se conectan de formas que otros no entienden.
**Marcador conductual:** Discurso que salta entre temas con hilos conductores muy débiles.

**Sinónimos:** asociaciones laxas _(clínico)_

**Exclusiones**
- [[#THO_007 · Incoherencia]] Incoherencia: En las asociaciones laxas aún persisten vínculos remotos o idiosincrásicos entre ideas; en la incoherencia se pierde totalmente la estructura lógica y sintáctica.

> [!danger] Alertas
> - **diagnostic_warning:** Las asociaciones laxas son un síntoma de desorganización del pensamiento; sugieren esquizofrenia (6A20) o manía (6A60).
> - **clinical_warning:** Descartar delirium (6D70) y tóxico (6C40).

**Notas docentes**
- Exploración: valorar si el discurso 'se va por las ramas' sin llegar a una conclusión.
- Diferencial: las asociaciones laxas son un signo de desorganización; el pensamiento creativo mantiene un hilo conductor.

**Trampas cognitivas**
- Confundir con pensamiento creativo o culturalmente diferente.
- No explorar la 'pérdida de finalidad' del discurso.

**Ejemplos**
- _observation:_ Discurso que salta entre temas con hilos conductores muy débiles o basados en vínculos idiosincrásicos (“Ayer comí pollo, porque los pájaros vuelan y los aviones son de metal”). Se mantiene la estructura gramatical, pero la conexión lógica es remota o incomprensible.

**Codificación:** cie11: `MB25.02` Disorganised thinking
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### THO_002 · Asociación por consonancia (clang)

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression); DOM-05 Habla y lenguaje (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Asociación de ideas guiada por rima o sonido de palabras en lugar de significado lógico.

**Rasgos requeridos**
- presencia clínica de asociación por consonancia (clang)
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador conductual:** Se identifica en el discurso espontáneo por asociaciones guiadas por rima o sonido, ajenas al contenido.

**Sinónimos:** asociación por consonancia (clang) _(clínico)_; glosomanía _(clínico)_; clanging _(clinical_bilingual)_

**Exclusiones**
- [[#THO_006 · Fuga de ideas]] Fuga de ideas: En el clang las asociaciones están guiadas específicamente por rima o sonido; en la fuga de ideas predomina la aceleración del curso con saltos temáticos rápidos.

> [!danger] Alertas
> - **diagnostic_warning:** La asociación por consonancia (clang) es un signo de desorganización; sugiere manía o esquizofrenia.
> - **clinical_warning:** Descartar tóxico (estimulantes) y delirium.

**Notas docentes**
- Exploración: observar si el paciente 'rima' o 'alitera' sin sentido.
- Diferencial: el clang es involuntario; el juego de palabras es voluntario y contextualizado.

**Trampas cognitivas**
- Confundir con juego de palabras voluntario.
- No explorar la 'pérdida de sentido' por el sonido.

**Ejemplos**
- _observation:_ El discurso se ve guiado por la rima o el sonido de las palabras más que por su significado lógico (“Vengo de la cita, con la tacita, que es de plata, la gata, mata”). Es frecuente en estados de manía grave.

**Codificación:** tald_scale:
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### THO_003 · Bloqueo del pensamiento

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Interrupción súbita e involuntaria del hilo del pensamiento.

**Rasgos requeridos**
- cese brusco del discurso
- incapacidad para retomar el tema
- frecuencia alta en esquizofrenia

**Marcador subjetivo:** Dice que 'se le borró la mente' o que le 'robaron la idea'.
**Marcador conductual:** Se detiene a mitad de una frase y permanece en silencio, pareciendo perplejo.

**Sinónimos:** bloqueo del pensamiento _(clínico)_

> [!danger] Alertas
> - **diagnostic_warning:** El bloqueo del pensamiento es un síntoma de esquizofrenia (6A20); puede confundirse con distracción.
> - **clinical_warning:** Descartar causa orgánica (epilepsia, delirium).

**Notas docentes**
- Exploración: observar si el paciente 'se queda en blanco' a mitad de frase.
- Diferencial: el bloqueo es brusco y sin causa aparente; la distracción es por estímulo externo.

**Trampas cognitivas**
- Confundir con distracción atencional.
- No explorar la 'interrupción brusca' del discurso.

**Ejemplos**
- _observation:_ Se detiene a mitad de una frase y permanece en silencio absoluto durante varios segundos, pareciendo perplejo o ausente. Al recuperar el habla, refiere que “se le borró la mente” o que le “robaron la idea”, siendo incapaz de retomar el tema previo.

**Codificación:** cie11: `MB25.3` Thought blocking
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### THO_004 · Circunstancialidad

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Discurso sobrecargado de detalles innecesarios y parentéticos que retrasan el alcance de la meta comunicativa, pero sin perderla.

**Rasgos requeridos**
- prolixidad de detalles
- incapacidad para distinguir lo esencial de lo accesorio
- mantenimiento de la meta-dirección (eventualmente responde)

**Marcador subjetivo:** Refiere que 'necesita explicar todo bien' para que se le entienda.
**Marcador conductual:** Relato minucioso, lento, con múltiples digresiones que finalmente vuelven al tema original.

**Sinónimos:** pensamiento detallista _(clinical)_

**Exclusiones**
- [[#THO_010 · Tangencialidad]] Tangencialidad: En la circunstancialidad se llega a la meta; en la tangencialidad se pierde el hilo y no se alcanza la respuesta.

> [!danger] Alertas
> - **diagnostic_warning:** La circunstancialidad es un trastorno del pensamiento que puede observarse en epilepsia, trastornos de personalidad y esquizofrenia; no es patognomónica.
> - **clinical_warning:** Descartar delirium y tóxico si es de inicio agudo.

**Notas docentes**
- Diferenciar de rasgos de personalidad perfeccionista o ansiedad social (donde el detalle es por precisión) frente a síntoma psicopatológico (donde se pierde la jerarquía).
- Observe si el paciente finalmente responde a la pregunta tras los rodeos excesivos; si nunca llega al punto original, reclasificar como tangencialidad (THO_010).

**Trampas cognitivas**
- Interrumpir precozmente y no verificar si el paciente alcanza la meta (meta-direction).

**Ejemplos**
- _observation:_ Relato extremadamente minucioso y lento, cargado de digresiones y detalles parentéticos sobre el clima, la ropa o la hora, lo que retrasa significativamente la respuesta central. Aunque se pierde en lo accesorio, finalmente logra volver al tema original y responder a la pregunta.

> [!note]- Marcadores computables (3)
> - `excessive_details` (boolean)
> - `goal_attained` (boolean)
> - `speech_tempo` (categorical): lento, normal, rapido

**Codificación:** cie11: `MB25.00` Circumstantiality
**Procedencia:** Jaspers; Schneider; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### THO_006 · Fuga de ideas

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Aceleración extrema del pensamiento con salto rápido entre temas, a menudo por asociaciones por asonancia o juegos de palabras.

**Rasgos requeridos**
- taquipsiquia marcada
- asociaciones por cercanía fonética o circunstancial
- presión del habla

**Marcador subjetivo:** Describe que sus pensamientos van 'más rápido que su boca'.
**Marcador conductual:** Habla incesante con cambios bruscos de tema.

**Sinónimos:** fuga de ideas _(clínico)_

**Exclusiones**
- [[#THO_002 · Asociación por consonancia (clang)]] Asociación por consonancia (clang): La fuga de ideas es aceleración del pensamiento con asociaciones comprensibles; en el clang el enlace depende únicamente del sonido o la rima.
- [[#SPE_010 · Presión de habla]] Presión de habla: La fuga de ideas es un trastorno del curso del pensamiento; la presión de habla describe la velocidad y cantidad aumentada de la emisión verbal.
- [[#THO_007 · Incoherencia]] Incoherencia: En la fuga de ideas se conserva cierta lógica o hilo comprensible pese a la velocidad; en la incoherencia la estructura lógica y sintáctica está rota.

> [!danger] Alertas
> - **diagnostic_warning:** La fuga de ideas es un síntoma cardinal de manía (6A60); su presencia obliga a evaluar episodio maníaco.
> - **clinical_warning:** Descartar tóxico (estimulantes) y delirium.

**Notas docentes**
- Exploración: valorar si el discurso 'salta' de un tema a otro sin pausa.
- Diferencial: la fuga de ideas es involuntaria y con pérdida de meta; el pensamiento acelerado voluntario mantiene la meta.

**Trampas cognitivas**
- Confundir con pensamiento acelerado no patológico.
- No evaluar el riesgo de conductas impulsivas.

**Ejemplos**
- _observation:_ Habla incesante con cambios bruscos de tema; el paciente describe que sus pensamientos van “más rápido que su boca”. Se observa taquipsiquia marcada con asociaciones por cercanía fonética (asonancia) o circunstancial, dificultando el seguimiento del hilo conductor.

**Codificación:** cie11: `MB25.1` Flight of ideas
**Procedencia:** consenso_editorial; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### THO_007 · Incoherencia

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression); DOM-05 Habla y lenguaje (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-02 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Pérdida total de la estructura lógica y sintáctica del pensamiento y lenguaje; el discurso es incomprensible. Puede manifestarse desde discurso ininteligible hasta ensalada de palabras (emisión de palabras sueltas sin conexión gramatical).

**Rasgos requeridos**
- ausencia de nexos lógicos entre palabras o frases
- desorganización de la sintaxis
- ininteligibilidad del mensaje global

**Marcador subjetivo:** No hay reporte claro; puede percatarse de que 'no le entienden' sin poder rectificar.
**Marcador conductual:** Habla caótica, emisión de palabras sueltas o fragmentos sin sentido gramatical.

**Sinónimos:** discurso ininteligible _(clinical_descriptive)_; word salad _(clinical_bilingual)_; ensalada de palabras _(clínico)_

**Exclusiones**
- [[#THO_001 · Asociaciones laxas]] Asociaciones laxas: En las asociaciones laxas hay vínculos remotos o idiosincrásicos; en la incoherencia el vínculo se ha perdido totalmente.
- [[#THO_008 · Paralogia]] Paralogia: En la paralogia se mantiene una estructura formal aparente con premisas o inferencias anómalas; en la incoherencia se pierde la estructura lógica y sintáctica.
- [[#THO_006 · Fuga de ideas]] Fuga de ideas: En la fuga de ideas el discurso acelerado mantiene puentes asociativos reconocibles; en la incoherencia el discurso es ininteligible y asintáctico.

> [!danger] Alertas
> - **safety_critical:** Incoherencia de inicio agudo obliga a descartar delirium o patología orgánica cerebral (ictus, encefalitis).

**Notas docentes**
- Es el grado máximo de desorganización del pensamiento.
- Documentar si aparece en conciencia clara (esquizofrenia) o nublada (delirium).

**Trampas cognitivas**
- Asumir psicosis crónica sin valorar nivel de conciencia.
- No diferenciar de afasia sensorial severa.

**Ejemplos**
- _observation:_ Habla caótica con pérdida total de nexos lógicos y desorganización de la sintaxis (“Ayer el sol porque verde cuando correr”), resultando en una ininteligibilidad absoluta del mensaje global.

> [!note]- Marcadores computables (2)
> - `syntax_broken` (boolean)
> - `comprehensibility` (ordinal_0_3): 0=normal, 1=difícil, 2=mínima, 3=nula

**Codificación:** cie11: `MB25.03` Incoherence
**Procedencia:** Oyebode; Jaspers; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### THO_008 · Paralogia

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-02 — Re-firmado por emd-o5d (reclasificacion term_kind / normalizacion de nombre). Contenido clinico nuclear sin cambios.

**Definición.** Trastorno de la forma del pensamiento en el que el paciente utiliza razonamientos que parecen seguir una estructura lógica pero que llegan a conclusiones absurdas o erróneas basadas en premisas falsas o asociaciones idiosincrásicas.

**Rasgos requeridos**
- apariencia de razonamiento deductivo
- conclusiones que no siguen la lógica convencional
- mantenimiento de la estructura gramatical

**Marcador subjetivo:** El paciente defiende sus argumentos como verdades lógicas e irrefutables.
**Marcador conductual:** Discurso argumentativo que utiliza conectores lógicos ('por lo tanto', 'en consecuencia') para unir ideas que no guardan relación causal real.

**Sinónimos:** pensamiento ilógico _(clínico)_; lógica anómala _(clínico)_

**Exclusiones**
- [[#THO_007 · Incoherencia]] Incoherencia: En la paralogia hay una estructura formal que se mantiene; en la incoherencia la estructura misma está rota.

> [!danger] Alertas
> - **diagnostic_warning:** Frecuente en trastornos esquizofrénicos y ciertos trastornos delirantes crónicos.

**Notas docentes**
- Término clásico que ayuda a describir el 'pensamiento delireoide'.
- A menudo relacionado con la 'metonimia' y el uso de metáforas como realidades.

**Codificación:** snomed_ct:
**Procedencia:** Kleist; Jaspers; psicopatologia_alemana

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### THO_009 · Perseveración

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-13 — Lote 5A emd-y9e (THO_*): revisados risk_weight, core, CIE-11, exclusions y alerts

**Definición.** Repetición persistente de una respuesta previa ante estímulos nuevos.

**Rasgos requeridos**
- presencia clínica de perseveración
- consistencia fenomenológica durante la entrevista
- impacto clínico observable o referido

**Marcador conductual:** Se objetiva cuando el paciente repite una respuesta previa ante preguntas o estímulos distintos.

**Sinónimos:** perseveración _(clínico)_

> [!danger] Alertas
> - **clinical_warning:** La perseveración es un signo de disfunción frontal; descartar demencia (6D80), lesión frontal y epilepsia.
> - **diagnostic_warning:** Diferenciar de estereotipia (movimiento repetitivo) y de obsesión (egodistónica).

**Notas docentes**
- Exploración: observar si el paciente 'vuelve' a la misma idea una y otra vez.
- Diferencial: la perseveración es involuntaria; la obsesión es egodistónica y reconocida como propia.

**Trampas cognitivas**
- Confundir con obsesión (egodistónica).
- Pasar por alto lesión frontal, demencia o estado postictal al observar perseveración verbal o motora.

**Ejemplos**
- _observation:_ Repetición persistente de una respuesta previa (“Tengo 45 años”) ante estímulos nuevos y diferentes (“¿Cuál es su ocupación?” - “45 años”). Se observa una incapacidad para cambiar el foco de atención o la respuesta motora verbal.

**Codificación:** cie11: `MB21.9` Perseveration
**Procedencia:** Sims; Robinson; Mendez; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### THO_010 · Tangencialidad

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 0 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-06 Pensamiento: curso y forma (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-d4n (segunda teaching_note completada). Contenido clinico nuclear sin cambios.

**Definición.** Falla en la meta-dirección del pensamiento; el discurso se desvía del tema central y no llega a la meta o respuesta esperada.

**Rasgos requeridos**
- digresión del tema original
- incapacidad para volver al hilo central
- vínculo semántico laxo o ausente con la meta esperada

**Marcador subjetivo:** Puede no ser consciente de la desviación o referir que 'se le olvidó lo que iba a decir'.
**Marcador conductual:** Responde de forma oblicua o irrelevante a las preguntas, alejándose progresivamente del objetivo.

**Sinónimos:** perderse por las ramas _(patient_report)_

**Exclusiones**
- [[#THO_004 · Circunstancialidad]] Circunstancialidad: La circunstancialidad alcanza la meta eventualmente; la tangencialidad no.

> [!danger] Alertas
> - **diagnostic_warning:** La tangencialidad es un trastorno del pensamiento que sugiere esquizofrenia (6A20) o manía (6A60).
> - **clinical_warning:** Descartar delirium y tóxico.

**Notas docentes**
- Dato clave: ¿Se respondió la pregunta original? Si no, y hay vínculo con el tema: tangencialidad.
- Diferenciar de la circunstancialidad (THO_004, donde sí regresa al objetivo), de la evasividad deliberada y de las pararrespuestas (SPE_009).

**Trampas cognitivas**
- Confundir con oposicionismo; en tangencialidad hay intento de respuesta pero descarrilado semánticamente.

**Ejemplos**
- _observation:_ El paciente responde de forma oblicua o solo parcialmente relacionada con la pregunta, alejándose progresivamente del objetivo inicial sin llegar a responderlo nunca (“¿Dónde vive usted?” - “Las casas de ahora son muy caras y la gente no tiene trabajo”). Se rompe la meta-dirección del pensamiento.

> [!note]- Marcadores computables (2)
> - `goal_attained` (boolean)
> - `semantic_link_preserved` (boolean)

**Codificación:** cie11: `MB25.01` Tangentiality
**Procedencia:** Jaspers; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 


---

## VOL

### VOL_001 · Abulia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Pérdida severa o ausencia de la capacidad para iniciar, sostener y completar acciones voluntarias dirigidas a metas, a pesar de preservar la capacidad motora y el conocimiento de lo que se debe hacer. Etimológicamente: 'sin voluntad'. Berrios la ubica como el trastorno central del dominio volitivo.

**Rasgos requeridos**
- ausencia de iniciativa de acción
- incapacidad de sostener acción iniciada por otros
- preservación de capacidad motora (no es paresia)

**Marcador subjetivo:** El paciente refiere querer hacer cosas pero darse cuenta de que 'la orden no llega a los músculos', 'no puedo empezar'.
**Marcador conductual:** Inmovilidad prolongada, docilidad extrema, requiere que otros inicien cada paso de una secuencia (ej. comer, vestirse).

**Sinónimos:** falta de voluntad _(clínico)_; aboulia _(clínico)_; parálisis de la voluntad _(clínico)_

**Exclusiones**
- [[#AFF_009 · Apatía]] Apatía: La apatía es falta de motivación/interés; la abulia es la incapacidad ejecutiva de la acción voluntaria (pueden coexistir).
- [[#MOT_011 · Retardo psicomotor]] Retardo psicomotor: El retardo es lentitud generalizada; la abulia es la falla específica en la iniciación/sostenimiento del acto voluntario.
- [[#VOL_006 · Hipobulia]] Hipobulia: La hipobulia es una disminución parcial de la iniciativa; la abulia designa la pérdida severa o ausencia de capacidad para iniciar y sostener actos voluntarios.

> [!danger] Alertas
> - **safety_critical:** Descartar lesión frontal o subcortical, depresión melancólica grave, catatonia o parkinsonismo; en grados severos vigilar ingesta, hidratación y deterioro funcional grave.

**Notas docentes**
- Explorar si el paciente conserva el conocimiento de qué debería hacer y la fuerza motora, pero falla en iniciar y sostener la acción dirigida a metas.
- Diferenciar de apatía (AFF_009, déficit afectivo-motivacional) y de depresión con retardo psicomotor; descartar lesión prefrontal o de ganglios basales.

> [!note]- Marcadores computables (3)
> - `iniciativa_motora` (string)
> - `mantenimiento_accion` (string)
> - `paresia` (string)

**Codificación:** cie11: `MB22.0` Avolition · snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### VOL_002 · Ambivalencia volitiva

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Coexistencia simultánea de impulsos o intenciones de acción opuestos, lo que resulta en parálisis de la acción, bloqueo o movimientos inacabados repetitivos. Clásico síntoma fundamental de Bleuler.

**Rasgos requeridos**
- intenciones de acción opuestas simultáneas
- bloqueo o vacilación motora resultante

**Marcador subjetivo:** El paciente relata querer hacer la acción y, al mismo instante exacto, querer no hacerla, quedando atrapado.
**Marcador conductual:** El paciente extiende la mano para saludar y la retira repetidamente; da un paso al frente y uno atrás; bloqueos de movimiento en transiciones.

**Sinónimos:** parálisis por decisión _(clínico)_

**Diferencial**
- Bloqueo motor parkinsoniano (freezing): El freezing es puramente motor; la ambitendencia tiene un componente de intencionalidad vacilante observable mentalmente.

**Notas docentes**
- Observar vacilaciones motoras repetidas (acercar y retirar la mano, iniciar un paso y frenar) o parálisis decisional ante tareas simples.
- Diferenciar de bloqueo motor parkinsoniano (freezing) y de ambitendencia (ARC_001, manifestación motora extrema en serie catatónica).

> [!note]- Marcadores computables (2)
> - `impulsos_opuestos` (string)
> - `bloqueo_motor` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### VOL_003 · Ecopraxia

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Imitación automática, repetitiva y no intencional de los movimientos o posturas de otra persona. El sujeto no puede suprimir la tendencia a imitar, reflejando una falla en la inhibición frontal de los 'esquemas de acción' observados. Frecuente en catatonía, Tourette y delírium.

**Rasgos requeridos**
- imitación motora
- naturaleza automática/no voluntaria
- incapacidad de supresión

**Marcador subjetivo:** Ocasionalmente el paciente reconoce que no quiso hacerlo pero 'su cuerpo copió' al otro.
**Marcador conductual:** El entrevistador se cruza de brazos y el paciente instantáneamente hace lo mismo; copia tics o gestos ajenos.

**Sinónimos:** imitación automática _(clínico)_; ecocinesis _(clínico)_

**Exclusiones**
- [[#CAT_005 · Obediencia automática]] Obediencia automática: En la ecopraxia se copia la acción visualizada; en la obediencia automática se sigue la orden verbal sin vacilar.

**Diferencial**
- Imitación social (mirroring): El mirroring es sutil y facilita el rapport; la ecopraxia es burda, grosera y no contextual.

**Notas docentes**
- Observar si el paciente imita de forma automática e involuntaria gestos o posturas del examinador sin instrucción previa.
- Diferenciar de obediencia automática (CAT_005, cumplimiento de órdenes verbales) y de imitación social normal; buscar otros signos frontales o catatónicos.

> [!note]- Marcadores computables (3)
> - `imitacion_motora` (string)
> - `intencionalidad` (string)
> - `supresion` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### VOL_004 · Flexibilidad cérea

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-08 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Tono muscular característico donde el paciente permite ser moldeado por el examinador en posturas bizarras, ofreciendo una resistencia inicial leve, plástica y constante (como moldear cera), manteniendo luego la postura antigravitatoria impuesta por tiempo prolongado. Signo muy característico de catatonía.

**Rasgos requeridos**
- resistencia plástica al movimiento pasivo inicial
- mantenimiento de la postura impuesta

**Marcador subjetivo:** No reportable durante el estado. Ocasionalmente referida a posteriori como estado de suspensión motor.
**Marcador conductual:** El examinador levanta el brazo del paciente sobre su cabeza; la extremidad cede con resistencia plástica y se queda fija en el aire largo tiempo (catalepsia).

**Sinónimos:** catalepsia cerosa _(clínico)_; waxy flexibility _(clínico)_; flexibilitas cerea _(clínico)_

**Exclusiones**
- [[#NEU_008 · Rigidez en rueda dentada]] Rigidez en rueda dentada: La patología extrapiramidal (parkinsonismo) tiene cata escalonada por temblor superpuesto, distinto de la plasticidad constante de la cera.
- [[#NEU_007 · Paratonía (Gegenhalten)]] Paratonía (Gegenhalten): La paratonía es una resistencia involuntaria que aumenta en proporción a la fuerza aplicada por el examinador, sin oposición activa; la flexibilidad cérea ofrece una resistencia plástica constante y luego mantiene la postura impuesta.
- [[#MOT_004 · Catalepsia]] Catalepsia: La catalepsia es el mantenimiento pasivo de posturas; la flexibilidad cérea añade la resistencia plástica inicial característica al moldear el miembro.
- [[#CAT_003 · Mitmachen y Mitgehen]] Mitmachen y Mitgehen: En la flexibilidad cérea existe resistencia plástica inicial y mantenimiento postural; en Mitmachen/Mitgehen el miembro cede con presión mínima sin resistencia.
- [[#CAT_002 · Estupor catatónico]] Estupor catatónico: El estupor catatónico es la ausencia global de reactividad psicomotora; la flexibilidad cérea es un signo motor específico del tono al moldeamiento pasivo.

> [!danger] Alertas
> - **safety_critical:** Signo muy característico de catatonia: evaluar síndrome catatónico completo, descartar etiología médica o tóxica y vigilar riesgo de inmovilidad, deshidratación, tromboembolismo y catatonia maligna.

**Notas docentes**
- Explorar movilizando suavemente un brazo para detectar resistencia plástica inicial leve y mantenimiento prolongado de la postura antigravitatoria.
- Signo patognomónico de catatonia: diferenciar de paratonía (NEU_007, resistencia proporcional a la fuerza) y rigidez en rueda dentada parkinsoniana.

> [!note]- Marcadores computables (2)
> - `resistencia_pasiva` (string)
> - `catalepsia_postural` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### VOL_005 · Hiperbulia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Aumento patológico y desproporcionado de la actividad voluntaria y las iniciativas, caracterizado por la multiplicación de propósitos, proyectos y decisiones, frecuentemente impulsivas o temerarias. Típico de estados maníacos.

**Rasgos requeridos**
- aumento de iniciativas
- multiplicidad de propósitos
- frecuentemente ineficaz por dispersión

**Marcador subjetivo:** El paciente siente que 'puede con todo', siente un impulso irresistible a actuar e iniciar proyectos.
**Marcador conductual:** Inicio simultáneo de múltiples tareas (frecuentemente inconclusas), hiperactividad dirigida a metas (aunque cambiantes).

**Sinónimos:** aumento patológico de la voluntad _(clínico)_; hyperboulia _(clínico)_

**Exclusiones**
- [[#MOT_012 · Agitación psicomotora]] Agitación psicomotora: La hiperbulia implica acciones dirigidas a metas (aunque desorganizadas); la agitación son movimientos sin propósito.

**Notas docentes**
- Indagar multiplicación simultánea de proyectos, decisiones impulsivas e inicio de múltiples actividades sin llegar a concluirlas.
- Diferenciar de agitación psicomotora (inquietud motora desorganizada sin propósito, no confundir con RSK_001 que es riesgo autolítico): en la hiperbulia maníaca hay exceso de iniciativa y propósitos.

> [!note]- Marcadores computables (3)
> - `iniciativas_multiples` (string)
> - `finalizacion_tareas` (string)
> - `mania_sindrome` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### VOL_006 · Hipobulia

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 1 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Grado menor de abulia. Disminución de la capacidad para iniciar y sostener actos voluntarios. El sujeto puede realizar rutinas simples pero fracasa en tareas que requieren esfuerzo volitivo sostenido o toma de decisiones complejas.

**Rasgos requeridos**
- disminución de iniciativa
- fatiga volitiva rápida
- preservación de rutinas simples

**Marcador subjetivo:** El paciente refiere que todo cuesta 'un esfuerzo enorme', posterga decisiones, siente que su voluntad es débil.
**Marcador conductual:** Procrastinación severa, abandono de tareas a la mitad, dependencia de otros para decisiones importantes.

**Sinónimos:** voluntad debilitada _(clínico)_; hipoabulia _(clínico)_

**Exclusiones**
- [[#VOL_001 · Abulia]] Abulia: La hipobulia es un déficit cuantitativamente menor, permitiendo alguna acción autónoma pobre.

**Notas docentes**
- Evaluar qué actividades cotidianas mantiene (rutinas simples) y cuáles abandona (tareas complejas que exigen planificación y esfuerzo sostenido).
- Diferenciar de abulia (VOL_001, grado severo) y de fatiga somática médica (anemia, hipotiroidismo) o sedación farmacológica.

> [!note]- Marcadores computables (3)
> - `iniciativa_motora` (string)
> - `esfuerzo_sostenido` (string)
> - `rutinas` (string)

**Codificación:** sin códigos
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### VOL_007 · Impulsividad

- [ ] **Revisado por completo**

**Tipo:** síntoma · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.1.0
**Dominios:** DOM-04 Psicomotricidad y conación (primary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-02 — Re-firmado en emd-nad (exclusion reciproca actualizada; pending_term_creation removido).

**Definición.** Predisposición a reacciones rápidas y no planificadas ante estímulos internos o externos, sin considerar las consecuencias negativas para uno mismo o para los demás.

**Rasgos requeridos**
- urgencia de actuar
- ausencia de reflexión previa
- dificultad para posponer la gratificación

**Marcador subjetivo:** El paciente siente una 'presión interna' para actuar que solo se alivia realizando la conducta.
**Marcador conductual:** Gastos excesivos, conductas de riesgo, ataques de ira súbitos o interrupciones constantes en el habla.

**Sinónimos:** descontrol de impulsos _(clínico)_; actuación _(clínico)_; impulsividad patológica _(clínico)_

**Exclusiones**
- [[#AFF_032 · Raptus]] Raptus: La impulsividad es una predisposición sostenida a actuar sin planificación; el raptus es una descarga motora o conductual súbita, violenta y explosiva gatillada por un pico afectivo.
- [[#MOT_012 · Agitación psicomotora]] Agitación psicomotora: La impulsividad se expresa como actos súbitos no reflexivos; la agitación psicomotora es un estado sostenido de hiperactividad desorganizada.

> [!danger] Alertas
> - **diagnostic_critical:** Factor de riesgo mayor para conductas autolesivas o violentas.

**Notas docentes**
- Puede ser un rasgo estable de personalidad o un síntoma agudo (manía, intoxicación).
- Distinguir del 'acto compulsivo' (donde hay lucha interna y ansiedad si no se realiza).

**Codificación:** snomed_ct:
**Procedencia:** Sims; Oyebode; psicopatologia_clasica

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

### VOL_009 · Negativismo

- [ ] **Revisado por completo**

**Tipo:** signo · **Granularidad:** atomic · **Riesgo:** 2 · **Estado:** active · **Versión:** 1.0.0
**Dominios:** DOM-04 Psicomotricidad y conación (secondary_expression)
**Firma previa:** revisado · Dr. Cesar Celada · 2026-12-04 — Re-firmado por emd-43o (ARC_004/013 a concepto_historico / domain_links.context poblado). Contenido clinico nuclear sin cambios.

**Definición.** Resistencia obstinada, inmotivada y frecuentemente automática a todas las instrucciones, sugerencias o intentos de movilización externa. Puede ser pasivo (hacer nada) o activo (hacer lo exactamente opuesto). Signo cardinal de la catatonía.

**Rasgos requeridos**
- resistencia a instrucciones/movimientos
- inmotivada (sin razón lógica aparente)
- pasiva (no hacer) o activa (hacer lo opuesto)

**Marcador subjetivo:** Suele ser inaccesible el relato subjetivo; no parece haber una 'decisión' consciente de oponerse.
**Marcador conductual:** Negativismo motor (rigidez proporcional a la fuerza que ejerce el examinador al intentar mover un miembro), mutismo negativista, evitación visual activa.

**Sinónimos:** resistencia inmotivada _(clínico)_; negativismo pasivo/activo _(clínico)_

**Exclusiones**
- [[#APP_005 · Oposicionismo]] Oposicionismo: El oposicionismo (ej. trastorno negativista desafiante) tiene intención interpersonal, rebeldía y carga afectiva irritable; el negativismo catatónico es frío, automático y psicomotor.

> [!danger] Alertas
> - **safety_critical:** Signo cardinal de catatonia: vigilar rechazo de ingesta, hidratación y medicación y evaluar causa orgánica o progresión a catatonia maligna.

**Notas docentes**
- Distinguir entre negativismo pasivo (no responder ni moverse ante la indicación) y activo (ejecutar exactamente la acción contraria).
- Diferenciar de oposicionismo conductual deliberado u hostilidad: el negativismo catatónico es automático, inmotivado y resistente a persuasión o negociación.

> [!note]- Marcadores computables (3)
> - `resistencia_instrucciones` (string)
> - `motivacion_logica` (string)
> - `catatonia_sindrome` (string)

**Codificación:** snomed_ct:
**Procedencia:** sin fuente registrada

#### Revisión manual
- [ ] Definición y rasgos
- [ ] Sinónimos
- [ ] Exclusiones y diferencial
- [ ] Alertas y riesgo
- [ ] Notas docentes, trampas y ejemplos
- [ ] Códigos CIE-11 / SNOMED

**Decisión:** 
**Notas:** 

