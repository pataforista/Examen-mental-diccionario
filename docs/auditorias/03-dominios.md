# Auditoría: Dominios y listas del Integrador

> Generado con `npm run lexicon:audit` el 2026-12-09. La tabla se regenera con los datos actuales; **lo que escribas en «Decisión» se conserva**. Al corregirse, un caso pasa a «Resueltos» con su decisión.

## Qué revisa

La relación entre cada término y los 15 dominios del examen mental: los enlaces del término (`domain_links`) y las listas de descriptores de cada dominio, que alimentan el Integrador y la vista Dominios.

## Por qué importa

Un término mal ubicado no aparece donde el clínico lo busca, y un descriptor enlazado al concepto equivocado lleva a la ficha equivocada.

## Cómo decidir

- **El dominio lo lista, pero el término no lo declara:** decide la relación (expresión principal, signo asociado, contexto de riesgo…) y agrégala al término.
- **Posible enlace por sinónimo:** enlaza solo si es el mismo concepto. Ejemplo: la taquilalia (habla rápida) no equivale a la presión del habla.
- **No figura en las listas de su dominio (`fuera-de-listas`, informativo):** el Integrador solo enlaza descriptores operativos con correspondencia 1:1. Quedan aceptados como **ruido legítimo** (sin forzar `accepted_terms` ni `term_links` artificiales): síndromes, dimensiones o términos paraguas desglosados en grados/subtipos, variantes fenoménicas específicas y conceptos históricos o teóricos (`emd-l40`).

## Cómo corregir

Relación del término: `domain_links` en su archivo. Listas: `npm run term:new … --lista DOM-xx/subcomponente` para términos nuevos, o en el archivo del dominio `accepted_terms` (respetando el orden clínico) más `term_links`.

Después de corregir: `npm run build:lexicon`, `npm test` y vuelve a generar esta auditoría.

## Clasificación de los casos

Criterio clínico registrado en `docs/auditorias/03-dominios-gaps-aceptados.json` (2026-12-09), fuente de verdad de esta tabla. Para reclasificar un término, edita ese archivo y vuelve a generar la auditoría; no se anota en los JSON de término porque es criterio editorial, no contenido clínico (evita re-firmas).

- **`ruido_legitimo`** (52) — El término no puede ni debe ser un descriptor del Integrador (es el eje de la dimensión, un síndrome, un término paraguas, un concepto histórico o un constructo fenomenológico). No es deuda.
- **`gap_aceptado`** (101) — Existe un descriptor cercano pero se decidió deliberadamente NO enlazar: daría falsa precisión, rompería una escala observacional o exigiría migrar datos sin ganancia clínica.
- **`deuda_real`** (0) — Debería resolverse: falta un descriptor que clínicamente sí corresponde.

| Clasificación | Casos |
|---|---:|
| `gap_aceptado` · constructo_sin_descriptor | 1 |
| `gap_aceptado` · descriptor_disyuntivo | 2 |
| `gap_aceptado` · equivalencia_dudosa | 6 |
| `gap_aceptado` · escala_observacional | 2 |
| `gap_aceptado` · subtipo_de_generico | 6 |
| `gap_aceptado` · variante_fenomenica | 84 |
| `ruido_legitimo` · concepto_historico | 2 |
| `ruido_legitimo` · constructo_fenomenologico | 19 |
| `ruido_legitimo` · eje_de_dimension | 15 |
| `ruido_legitimo` · eje_de_escala | 1 |
| `ruido_legitimo` · sindrome_o_paraguas | 15 |
| **Total** | **153** |

### Procedencia de cada clasificación

- **`clinical_review`** (18) — Clasificación decidida explícitamente por el clínico, caso por caso. No requiere revisión adicional.
- **`rule_based`** (135) — Clasificación asignada por regla (term_kind, granularity, prefijo o coincidencia con el subcomponente). Defendible bajo el criterio de emd-l40, pero no revisada clínicamente de forma individual: conviene verificarla cuando aparezca un caso de uso real que toque el término (OSCE nuevo, consumidor del Integrador, petición clínica), no en un barrido masivo.

Criterios aplicados:

- Síndrome, estado, término paraguas o concepto histórico sin descriptor exacto en el Integrador → ruido_legitimo.
- El término nombra la dimensión misma (el subcomponente) → ruido_legitimo: un eje nunca es valor de sí mismo.
- Descriptor disyuntivo (X_o_Y) → gap_aceptado: representa una disyunción observacional de cribado, no el mapeo de un constructo.
- Descriptor de escala observacional → gap_aceptado: no se divide por etiología; la etiología va en differential_context del término. La etiología es un eje distinto del nivel, no un valor del nivel (Laureys 2005).
- Subtipo de un descriptor ya poseído por un término genérico → gap_aceptado: enlazar el genérico a un subtipo da falsa precisión.
- Equivalencia dudosa entre término y descriptor → gap_aceptado: solo se enlaza si es el mismo concepto.
- Falta un grado clínico real en la escala → deuda_real.
- Alcance de nivel_de_conciencia: es una escala de wakefulness (nivel de alerta), no de awareness (contenido). No agota la conciencia; el contenido se evalúa en DOM-10, DOM-11 y el subcomponente orientacion de DOM-01. Un wakefulness conservado con awareness ausente se registra combinando dominios, no con un único término.
- No se crean términos en lexicon/terms/ para síndromes clínicos que no sean signos del examen mental (p. ej. estado vegetativo, estado de conciencia mínima). Su lugar, si algún día hacen falta, es un campo related_disorders del término, igual que se decidió para SOM_001/SOM_002 en emd-ccd.

### Referencias que respaldan el criterio

- Laureys S. The neural correlate of (un)awareness: lessons from the vegetative state. Trends Cogn Sci. 2005;9(12):556-559. — *ámbito: `DOM-01.nivel_de_conciencia`*
  - La conciencia tiene dos ejes: wakefulness/arousal (nivel) y awareness (contenido). La escala alerta → somnolencia → obnubilación → sopor → estupor → coma es una escala de wakefulness; el sopor es un punto de ese continuo, no un sinónimo de estupor.
  - La etiología es un eje distinto que se cruza con el nivel: en un mismo nivel bajo de wakefulness conviven causas orgánicas, psiquiátricas, tóxicas y postictales. Por eso el descriptor de escala no se divide por etiología.
  - nivel_de_conciencia no agota la conciencia: la awareness se evalúa en otros dominios (DOM-10 cognición, DOM-11 juicio e insight, y el subcomponente orientacion de DOM-01). Un paciente con wakefulness conservado y awareness ausente se registra combinando dominios, no con un solo término.
  - **Límites:** El artículo no define «sopor» (terminología clínica europea, no neuroscientífica) ni aborda la distinción sopor/estupor, que es clínica (arousability ante estímulos dolorosos). No contradice la decisión: la respalda y le pone límites.

## Casos pendientes (153)

### No figura en las listas de su dominio (Integrador y vista Dominios) (153)

| Término o campo | Hallazgo | Decisión | Clasificación |
|---|---|---|---|
| AFF_002 · Alexitimia <!-- k:794c6176f5 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| AFF_003 · Ambivalencia <!-- k:e04f741a06 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| AFF_005 · Angustia <!-- k:9a7b7de532 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · descriptor_disyuntivo |
| AFF_007 · Ansiedad <!-- k:a2272a2128 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · descriptor_disyuntivo |
| AFF_011 · Atimia <!-- k:d88c669bc2 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| AFF_012 · Culpa patológica <!-- k:7607a84a36 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| AFF_013 · Depresión <!-- k:65a5643de8 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| AFF_015 · Embotamiento afectivo <!-- k:bb10e1ea49 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| AFF_019 · Hipomanía <!-- k:8f91893400 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| AFF_020 · Hipotimia <!-- k:05e26dadc0 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| AFF_023 · Ira <!-- k:bf54cb756e --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| AFF_027 · Manía <!-- k:016a49f3b1 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| AFF_028 · Miedo <!-- k:2afc3923a8 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| AFF_031 · Pánico <!-- k:1270a11063 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| AFF_032 · Raptus <!-- k:ea8786ddc0 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| AFF_033 · Rigidez afectiva <!-- k:208529c433 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| AFF_034 · Sentimientos impuestos <!-- k:64d69f6447 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| AFF_036 · Ánimo elevado <!-- k:e1d4eed8a3 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · equivalencia_dudosa |
| APP_001 · Actitud hacia el entrevistador <!-- k:383fd7ca05 --> | expresión principal en DOM-03, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| APP_002 · Aliño e higiene <!-- k:c00d37c4e7 --> | expresión principal en DOM-02, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| APP_003 · Contacto visual <!-- k:ba0cfc5cfe --> | expresión principal en DOM-03, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| APP_004 · Facies y mímica <!-- k:24057c02e3 --> | expresión principal en DOM-02, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| ARC_007 · Ecmnesia <!-- k:b81ab964fd --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · concepto_historico |
| ARC_008 · Hipermnesia <!-- k:3c4db2095a --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · concepto_historico |
| CAT_001 · Catatonia maligna <!-- k:9325cc19ed --> | expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| CAT_003 · Mitmachen y Mitgehen <!-- k:4cad69cbe2 --> | expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| CAT_004 · Mutismo catatónico <!-- k:4d9bb9deb5 --> | expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · subtipo_de_generico |
| CNS_003 · Estado crepuscular <!-- k:a3c558d339 --> | expresión principal en DOM-01, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| CNS_004 · Estados oniroides / hipnagógicos patológicos <!-- k:9490eb8460 --> | expresión principal en DOM-01, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| CNS_005 · Estupor psiquiátrico <!-- k:6875018e0b --> | expresión principal en DOM-01, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · escala_observacional |
| CNS_007 · Letargo <!-- k:672ec497d0 --> | expresión principal en DOM-01, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · equivalencia_dudosa |
| CNS_009 · Síncope <!-- k:5206b228d3 --> | expresión principal en DOM-01, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| CNS_010 · Trance <!-- k:db35259732 --> | expresión principal en DOM-01, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| CNS_011 · Estupor orgánico <!-- k:01cfd6ed75 --> | expresión principal en DOM-01, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · escala_observacional |
| CNT_001 · Idea sobrevalorada <!-- k:a1d97fc877 --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| CNT_002 · Obsesión <!-- k:47c7143f5b --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| COG_001 · Atención y concentración <!-- k:a81f2a516f --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| COG_003 · Memoria de trabajo <!-- k:65838d3b92 --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| COG_004 · Orientación <!-- k:932f1f2033 --> | expresión principal en DOM-01, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| COG_005 · Pensamiento abstracto/concreto <!-- k:bd26e17213 --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_001 · Apofanía <!-- k:5d3b5e7601 --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_002 · BLIPS <!-- k:db492bcef9 --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_004 · Cristalización delirante <!-- k:6005b83d82 --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_005 · Delirio de infestación (Ekbom) <!-- k:b7890e1e94 --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_008 · Delirio místico-religioso de mandato <!-- k:2fc272335a --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_010 · Delirio primario (Jaspers) <!-- k:7e34932e64 --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_012 · Delirio querulante <!-- k:f85aba087a --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_018 · Humor delirante (Wahnstimmung) <!-- k:21ba5362ec --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_020 · Ideas de referencia <!-- k:099a08b600 --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_022 · Inserción del pensamiento <!-- k:ce2181ab1a --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_023 · Intermetamorfosis <!-- k:e8a4eabeb0 --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_024 · Interpretación delirante <!-- k:30c5e7bc7e --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_025 · Perplejidad delirante <!-- k:29bec12d88 --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_026 · Revelación delirante (intuición delirante) <!-- k:7ba95e057d --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| DEL_028 · Síndrome de Capgras <!-- k:c73bcc7865 --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| DEL_030 · Síndrome de Fregoli <!-- k:7b9ad6e6e3 --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| DEL_031 · Síntomas positivos atenuados <!-- k:4043b8682f --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| INS_001 · Anosognosia <!-- k:5ac3e69c3d --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| INS_005 · Insight completo <!-- k:d2ce28c852 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| INS_009 · Insight parcial <!-- k:7550b4159d --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| INS_011 · Negación psicológica <!-- k:a4fe78731a --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| JUD_001 · Juicio <!-- k:cd7fa95cea --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| JUD_002 · Juicio de realidad <!-- k:a87cff9227 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| MEM_001 · Alteración de conciencia <!-- k:5c47d5b582 --> | expresión principal en DOM-01, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| MEM_003 · Amnesia anterógrada disociativa <!-- k:91a81d6204 --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · subtipo_de_generico |
| MEM_004 · Amnesia disociativa <!-- k:55a65ff56c --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| MEM_005 · Amnesia global transitoria <!-- k:232b7fe3d0 --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| MEM_011 · Delirium <!-- k:830a889819 --> | expresión principal en DOM-01, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| MEM_015 · Estado confusional <!-- k:b9380273d1 --> | expresión principal en DOM-01, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| MEM_017 · Fuga disociativa <!-- k:7a5077ada9 --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| MEM_018 · Inatención <!-- k:e82a089d9f --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| MEM_022 · Onirismo <!-- k:9cb78fd0c1 --> | expresión principal en DOM-01, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| MEM_023 · Paramnesia reduplicativa <!-- k:c1152efd6c --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| MEM_026 · Síndrome de Korsakoff <!-- k:bdd7cc25be --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| MEM_027 · Hipermnesia traumática <!-- k:d4655a677d --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| MEM_028 · Paramnesia del espejo <!-- k:67f8277e9f --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| MEM_029 · Pseudología fantástica <!-- k:18ae8c3e77 --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| MEM_030 · Amnesia por intoxicación <!-- k:3b4d24992f --> | expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · subtipo_de_generico |
| MOT_001 · Apraxia constructiva <!-- k:8ec614eef4 --> | expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| MOT_002 · Apraxia ideacional <!-- k:915780bd57 --> | expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| MOT_003 · Apraxia ideomotora <!-- k:501963c0aa --> | expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| MOT_004 · Catalepsia <!-- k:e201d08154 --> | expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| NEG_001 · Aislamiento/retraimiento social (social withdrawal/asociality) <!-- k:1d50411b96 --> | expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| NEG_002 · Alogia <!-- k:d56f8b094a --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| NEG_003 · Deterioro o descuido grave del autocuidado/higiene (síndrome negativo/defecto) <!-- k:50cd95f8e2 --> | expresión principal en DOM-02, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| NEU_003 · Síndrome de Charles Bonnet <!-- k:a4b79fa5fe --> | expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · subtipo_de_generico |
| NEU_004 · Alucinosis peduncular <!-- k:04cc9be2fc --> | expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · subtipo_de_generico |
| NEU_005 · Síndrome de la mano alienígena <!-- k:ad835b1a54 --> | expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| NEU_006 · Comportamiento de utilización <!-- k:fb370e6565 --> | expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| NEU_007 · Paratonía (Gegenhalten) <!-- k:0a333f0b4e --> | expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| NEU_008 · Rigidez en rueda dentada <!-- k:6124f578c4 --> | expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| NSC_003 · Anomalía del sentido de agencia <!-- k:750cbfca03 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| PER_008 · Alucinación funcional <!-- k:f5965f2b4c --> | expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| PER_009 · Alucinación refleja <!-- k:e95390bec7 --> | expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| PER_012 · Distorsión perceptiva visual <!-- k:cefd5a799e --> | expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · equivalencia_dudosa |
| PER_013 · Flashback <!-- k:9a4e601908 --> | expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| PER_015 · Imagen eidética <!-- k:04fffb037e --> | expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| PER_019 · Palinopsia <!-- k:f60f642609 --> | expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| PER_020 · Pareidolia <!-- k:634f20d942 --> | expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| PER_022 · Sentido de presencia <!-- k:fa432bae0c --> | expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| PHM_001 · Alteración del campo de conciencia (EASE) <!-- k:8af9c96868 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| PHM_002 · Rapto de atención (EASE) <!-- k:e44c8fa0ce --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| PHM_003 · Pérdida de la perspectiva (EASE) <!-- k:1013ed1df1 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| PHM_004 · Anomalías de la vivencia del tiempo <!-- k:e5b783b5f9 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| PHM_005 · Déficit metacognitivo <!-- k:d9240e6b1a --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| PHM_007 · Interocepción aberrante <!-- k:650f23475e --> | expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · constructo_sin_descriptor |
| PHM_008 · Anomalías del sentido de pertenencia <!-- k:030ff37702 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| RSK_001 · Riesgo autolítico (general) <!-- k:928a066e98 --> | expresión principal en DOM-12, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_escala |
| RSK_004 · Capacidad de colaboración para seguridad <!-- k:1494ce7b79 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| RSK_006 · Ideación suicida <!-- k:27d563b3ed --> | expresión principal en DOM-12, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| RSK_008 · Riesgo de violencia hacia otros <!-- k:3a4d28d2a6 --> | expresión principal en DOM-12, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| SELF_001 · Actos impuestos (pasividad volitiva) <!-- k:c1a8a913b6 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| SELF_002 · Anosognosia cognitiva <!-- k:f7e31eb4e3 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| SELF_004 · Autoscopia <!-- k:9593577e43 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| SELF_005 · Despersonalización <!-- k:9d854ef5a0 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| SELF_006 · Desrealización <!-- k:f930f7a928 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| SELF_007 · Disminución de la autoafección <!-- k:0d4101b976 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| SELF_008 · Hiperreflexividad <!-- k:0ad4ecfaa3 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| SELF_009 · Impulsos impuestos <!-- k:4e070d684a --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| SELF_010 · Pérdida de la evidencia natural <!-- k:80df1498b3 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| SELF_011 · Transitivismo <!-- k:1e98976854 --> | expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · constructo_fenomenologico |
| SER_001 · Síndrome serotoninérgico <!-- k:1ab50aa3fb --> | expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| SNM_001 · Síndrome neuroléptico maligno <!-- k:7eb5cb6759 --> | expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · sindrome_o_paraguas |
| SOM_001 · Dismorfofobia <!-- k:af4ab921a1 --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| SOM_002 · Hipocondría <!-- k:7f9cabf79c --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · equivalencia_dudosa |
| SPE_001 · Aprosodia <!-- k:6fe54cb8c5 --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| SPE_004 · Latencia de respuesta aumentada <!-- k:0b8fd793b2 --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| SPE_005 · Logoclonia <!-- k:597e9bb6f0 --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| SPE_007 · Mutismo <!-- k:d0ede1c1b3 --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| SPE_008 · Palilalia <!-- k:d1d11a3309 --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| SPE_009 · Pararrespuestas (Vorbeireden) <!-- k:e218f5478c --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| SPE_010 · Presión de habla <!-- k:f8388090c6 --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · equivalencia_dudosa |
| SPE_011 · Verbigeración <!-- k:093ea16643 --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| SPE_012 · Afasia <!-- k:67e6aabc94 --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · equivalencia_dudosa |
| TALD_001 · Bloqueo <!-- k:a274ddcd38 --> | expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · subtipo_de_generico |
| TALD_002 · Concretismo <!-- k:48c853f750 --> | expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| TALD_004 · Disfunción expresiva del lenguaje <!-- k:e4de4a17d0 --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| TALD_005 · Disfunción receptiva del lenguaje <!-- k:5faf2ce775 --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| TALD_006 · Disfunción de la iniciativa e intencionalidad <!-- k:523e70193d --> | expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| TALD_007 · Disociación del pensamiento <!-- k:f60b0a6816 --> | expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| TALD_009 · Habla manierista <!-- k:028d5a164d --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| TALD_011 · Interferencia del pensamiento <!-- k:40d38f29cd --> | expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| TALD_014 · Parafasia fonémica <!-- k:4886b3fe6e --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| TALD_015 · Parafasia semántica <!-- k:acb42489a1 --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| TALD_017 · Pensamiento inhibido <!-- k:0d1bb103c5 --> | expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| TALD_018 · Pensamiento restringido <!-- k:c156dd2140 --> | expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| TALD_020 · Pobreza de pensamiento <!-- k:02feaaba46 --> | expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| TALD_021 · Pobreza del habla <!-- k:0f6942bc58 --> | expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| TALD_022 · Presión/agalopamiento de ideas <!-- k:0df0f6f850 --> | expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| TALD_023 · Rumiación <!-- k:2317f62210 --> | expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `ruido_legitimo` · eje_de_dimension |
| TALD_024 · Ruptura del pensamiento <!-- k:33d7cd485e --> | expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| THO_008 · Paralogia <!-- k:b16f8b5f6f --> | expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |
| VOL_005 · Hiperbulia <!-- k:e60710d770 --> | expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio |  | `gap_aceptado` · variante_fenomenica |

## Resueltos

- 2026-12-09 · MEM_025 · Sopor: expresión principal en DOM-01, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-09 · PHM_007 · Interocepción aberrante: expresión principal en DOM-14, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-09 · MOT_007 · Estereotipia: expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-09 · MOT_005 · Discinesia: expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-09 · DEL_027 · Robo del pensamiento: expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-09 · DEL_015 · Difusión del pensamiento: expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-09 · COG_002 · Confabulación: expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · SPE_007 · Mutismo: expresión principal en DOM-05, DOM-03, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · NEG_003 · Deterioro o descuido grave del autocuidado/higiene (síndrome negativo/defecto): expresión principal en DOM-02, DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · NEG_002 · Alogia: expresión principal en DOM-05, DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · MEM_028 · Paramnesia del espejo: expresión principal en DOM-10, DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · MEM_017 · Fuga disociativa: expresión principal en DOM-10, DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · MEM_015 · Estado confusional: expresión principal en DOM-01, DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · MEM_011 · Delirium: expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · MEM_001 · Alteración de conciencia: expresión principal en DOM-01, DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · CNS_009 · Síncope: expresión principal en DOM-01, DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · CNS_007 · Letargo: expresión principal en DOM-01, DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · CNS_003 · Estado crepuscular: expresión principal en DOM-01, DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · CNS_002 · Coma: expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · ARC_008 · Hipermnesia: expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · ARC_007 · Ecmnesia: expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · RSK_007 · Intento suicida: expresión principal en DOM-12, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · RSK_005 · Conducta suicida preparatoria: expresión principal en DOM-12, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · RSK_002 · Acceso a medios letales: expresión principal en DOM-12, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · AFF_035 · Ánimo depresivo: expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · AFF_024 · Irritabilidad: expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · AFF_021 · Incongruencia afectiva: expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · AFF_016 · Euforia: expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · AFF_014 · Disforia: expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · AFF_009 · Apatía: expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · AFF_006 · Anhedonia: expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-03 · AFF_001 · Afecto constreñido: expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · PER_023 · Sonorización del pensamiento (Gedankenlautwerden): expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · PER_017 · Metamorfopsia: expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · PER_007 · Alucinación extracampina: expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · PER_006 · Alucinaciones hipnopómpicas: expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · PER_005 · Alucinaciones hipnagógicas: expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · PER_004 · Alucinaciones cenestésicas: expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · PER_003 · Alucinaciones auditivas dialogantes: expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · PER_002 · Alucinaciones auditivas comentadoras: expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · PER_001 · Acoasmas: expresión principal en DOM-08, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · DEL_019 · Idea delirante de culpa: expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · DEL_017 · Fenómenos de pasividad: expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · DEL_016 · Erotomanía (Síndrome de Clérambault): expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · DEL_014 · Delirio somático monotemático: expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · DEL_013 · Delirio referencial: expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · DEL_007 · Delirio grandioso: expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · DEL_006 · Delirio de ruina/pobreza: expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · DEL_003 · Celotipia (Síndrome de Otelo): expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · THO_010 · Tangencialidad: expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · THO_004 · Circunstancialidad: expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · THO_002 · Asociación por consonancia (clang): expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · TALD_019 · Pobreza de contenido del habla: expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · CNS_006 · Lentitud del pensamiento (bradipsiquia): expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · APP_005 · Oposicionismo: expresión principal en DOM-03, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · DOM-04 · Psicomotricidad y conación: actividad_psicomotora: "enlentecimiento_psicomotor" es sinónimo de MOT_011 (Retardo psicomotor); enlázalo solo si es el mismo concepto
- 2026-12-02 · DOM-04 · Psicomotricidad y conación: actividad_psicomotora: "agitacion_psicomotora" = MOT_012 (Agitación psicomotora); enlázalo en term_links
- 2026-12-02 · MOT_012 · Agitación psicomotora: expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · MOT_011 · Retardo psicomotor: expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-12-02 · DOM-05 · Habla y lenguaje: velocidad_y_ritmo: "taquilalia" es sinónimo de SPE_010 (Presión de habla); enlázalo solo si es el mismo concepto — decisión: NO enlazar: taquilalia != presión de habla (contraejemplo de la guía) (2026-11-27)
- 2026-12-01 · ARC_020 · Wahnstimmung: expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · SELF_003 · Anosognosia psicótica: expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · INS_002 · Ausencia de insight psiquiátrico: expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · VOL_008 · Impulsividad patológica: expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · NEG_003 · Deterioro o descuido grave del autocuidado/higiene (síndrome negativo/defecto): expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · NEG_002 · Alogia: expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · MOT_009 · Mitgehen: expresión principal en DOM-04, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · MEM_028 · Paramnesia del espejo: expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · MEM_022 · Onirismo: expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · MEM_021 · Obnubilación: expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · MEM_015 · Estado confusional: expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · MEM_014 · Déjà vu / Jamais vu: expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · MEM_006 · Amnesia psicógena: expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · MEM_001 · Alteración de conciencia: expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · CNS_009 · Síncope: expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · CNS_007 · Letargo: expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · CNS_003 · Estado crepuscular: expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · SPE_007 · Mutismo: expresión principal en DOM-03, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · TALD_013 · Para-respuesta / Crosstalk: expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · TALD_008 · Glosomanía / Clanging: expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · DOM-06 · Pensamiento: curso y forma: asociacion_de_ideas: "ensalada_de_palabras" → THO_005 no existe
- 2026-11-29 · DOM-05 · Habla y lenguaje: lenguaje_simbolico: "ensalada_de_palabras" → THO_005 no existe
- 2026-11-29 · THO_007 · Incoherencia: expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-29 · AFF_008 · Ansiedad afectiva: expresión principal en DOM-09, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-28 · DEL_021 · Ideas sobrevaloradas: expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-28 · DEL_011 · Delirio primario (autóctono): expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-28 · MEM_025 · Sopor: expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-28 · TALD_016 · Pensamiento enlentecido: expresión principal en DOM-06, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-28 · TALD_010 · Habla presionada: expresión principal en DOM-05, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-28 · MEM_017 · Fuga disociativa: expresión principal en DOM-10, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-28 · MEM_016 · Fuga: expresión principal en DOM-11, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
- 2026-11-27 · DOM-15 · Fenomenología histórica y conceptos clásicos: conceptos_arcaicos: "neurosis_histerica" es sinónimo de ARC_009 (Histeria); enlázalo solo si es el mismo concepto — decisión: Enlazado neurosis_histerica -> ARC_009 (histórico en DOM-15) (2026-11-27)
- 2026-11-27 · DOM-09 · Estado afectivo (ánimo y afecto): afecto_observable: "afecto_labil" es sinónimo de AFF_025 (Labilidad afectiva); enlázalo solo si es el mismo concepto — decisión: Enlazado afecto_labil -> AFF_025 (2026-11-27)
- 2026-11-27 · DOM-07 · Pensamiento: contenido: ideas_delirantes: "delirio_nihilista" es sinónimo de DEL_029 (Síndrome de Cotard); enlázalo solo si es el mismo concepto — decisión: Enlazado delirio_nihilista -> DEL_029 (2026-11-27)
- 2026-11-27 · THO_005 · Ensalada de palabras: aparece en las listas de DOM-05; agrega ese dominio a domain_links — decisión: Añadido DOM-05 secondary_expression (2026-11-27)
- 2026-11-27 · TALD_002 · Concretismo: aparece en las listas de DOM-05, DOM-10; agrega ese dominio a domain_links — decisión: Añadidos DOM-05 secondary_expression y DOM-10 cognitive_deficit; ya tenía DOM-06 primary_expression (2026-11-27)
- 2026-11-27 · MOT_003 · Apraxia ideomotora: aparece en las listas de DOM-10; agrega ese dominio a domain_links — decisión: Añadido DOM-10 cognitive_deficit (2026-11-27)
- 2026-11-27 · MOT_001 · Apraxia constructiva: aparece en las listas de DOM-10; agrega ese dominio a domain_links — decisión: Añadido DOM-10 cognitive_deficit (2026-11-27)
- 2026-11-27 · MEM_021 · Obnubilación: aparece en las listas de DOM-01; agrega ese dominio a domain_links — decisión: Añadido DOM-01 primary_expression (2026-11-27)
- 2026-11-27 · INS_001 · Anosognosia: aparece en las listas de DOM-10; agrega ese dominio a domain_links — decisión: Añadido DOM-10 associated_sign (2026-11-27)
- 2026-11-27 · CNS_008 · Moria: aparece en las listas de DOM-09; agrega ese dominio a domain_links — decisión: Añadido DOM-09 associated_sign (2026-11-27)
- 2026-11-27 · CNS_002 · Coma: aparece en las listas de DOM-01; agrega ese dominio a domain_links — decisión: Añadido DOM-01 primary_expression (2026-11-27)
- 2026-11-27 · DEL_029 · Síndrome de Cotard: expresión principal en DOM-07, sin entrada en sus listas. Para agregarla: npm run term:new … o term_links del dominio
