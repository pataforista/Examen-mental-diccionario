# Recalibración de `risk_weight` (escala 0–5)

> Registro auditable de Commit D (2026-11-27). Definición canónica de niveles en `taxonomy/controlled_vocabularies.json` (`risk_weight_levels`); rango y tipo en `lexicon/lexicon.schema.json`.
> Deuda UI (badges diferenciados `2` / `3–4` / `5`): **`emd-dt0`**. Revisión clínica de `AFF_023` Ira: **`emd-y9e`**. Evaluación de `risk_axis` en nivel 5: **`emd-jwg`**.

## Tabla completa de auditoría (25 términos: 15 cambiados + 10 confirmados)

| `term_id` | Término | Valor anterior | Valor nuevo | Motivo |
|---|---|---:|---:|---|
| `CAT_001` | Catatonia maligna | 3 | **5** | Emergencia vital con disautonomía/hipertermia |
| `SNM_001` | Síndrome neuroléptico maligno | 2 | **5** | Emergencia médica potencialmente letal |
| `SER_001` | Síndrome serotoninérgico | 2 | **5** | Emergencia toxicológica potencialmente letal |
| `CNS_002` | Coma | 2 | **5** | Emergencia médica vital |
| `MEM_011` | Delirium | 2 | **3** | Riesgo alto de morbimortalidad médica |
| `RSK_003` | Autolesión no suicida (NSSI) | 2 | **3** | Riesgo alto; requiere evaluación/plan de seguridad (distinto de intento = 5) |
| `SPE_007` | Mutismo | 3 | **2** | Alerta clínica; la urgencia depende de la causa (catatonia/delirium) |
| `JUD_002` | Juicio de Realidad | 3 | **1** | Concepto evaluativo general, no urgencia por sí solo |
| `ARC_003` | Bouffée délirante | 3 | **1** | Categoría histórica francesa de psicosis aguda |
| `ARC_006` | Dementia praecox | 3 | **0** | Regla `concepto_historico => 0` |
| `ARC_013` | Lypemanía | 3 | **0** | Término histórico decimonónico (Esquirol), sin riesgo agudo propio |
| `ARC_011` | Locura circular | 2 | **0** | Regla `concepto_historico => 0` |
| `HIS_003` | Dipsomanía | 1 | **0** | Regla `concepto_historico => 0` |
| `HIS_004` | Poriomanía | 1 | **0** | Regla `concepto_historico => 0` |
| `HIS_005` | Nimfomanía / Satiriasis | 1 | **0** | Regla `concepto_historico => 0` |
| `RSK_002` | Acceso a medios letales | 5 | **5** | Revisado, se mantiene (emergencia letal inmediata) |
| `RSK_007` | Intento suicida | 5 | **5** | Revisado, se mantiene (emergencia vital) |
| `RSK_008` | Riesgo de violencia hacia otros | 5 | **5** | Revisado, se mantiene (emergencia vital a terceros; eje pendiente en `emd-jwg`) |
| `MEM_025` | Sopor | 4 | **4** | Revisado, se mantiene (compromiso agudo de conciencia) |
| `RSK_004` | Capacidad de colaboración para seguridad | 4 | **4** | Revisado, se mantiene (modificador crítico de riesgo inminente) |
| `RSK_005` | Conducta suicida preparatoria | 4 | **4** | Revisado, se mantiene (riesgo suicida inminente) |
| `RSK_001` | Riesgo autolítico (general) | 3 | **3** | Revisado, se mantiene (riesgo alto / vigilancia prioritaria) |
| `RSK_006` | Ideación suicida | 3 | **3** | Revisado, se mantiene (riesgo alto / vigilancia prioritaria) |
| `CAT_002` | Estupor catatónico | 3 | **3** | Revisado, se mantiene (riesgo alto médico/nutricional/trombótico) |
| `AFF_023` | Ira | 3 | **2** | Recalibrado en Commit F (2026-11-28): coherencia con manía/pánico (nivel 2); el riesgo conductual vive en `RSK_008` |

## Notas taxonómicas post-fusión (`emd-zf5`, 2026-11-28)

- **C3 (`MEM_016` → `MEM_017`):** Fusión con colapso `síntoma` → `síndrome`; `MEM_017` mantiene `term_kind: "síndrome"`.
- **C4 (`TALD_016` → `CNS_006`):** Revisar `term_kind` de `CNS_006` (`signo`) tras absorber `DOM-06 primary_expression` (Pensamiento) en `emd-y9e`.

## Notas Commit F (previo a firma de Lote 1 `emd-y9e`, 2026-11-28)

- `AFF_023` Ira bajado de `3 → 2` (distribución final `113/110/53/5/3/7`).
- `MEM_011` Delirium: exclusiones en texto libre (`Demencia`, `Esquizofrenia`) pendientes de vinculación por `term_id` si se crean esos términos.

## Notas Commit H (previo a firma de Lote 2 `DEL_*`, 2026-11-28)

- Fusiones: `DEL_011 → DEL_010` (paráfrasis duplicada) y `DEL_021 → CNT_001` (ideas sobrevaloradas no son delirios).
- Recalibración `0 → 2` con alertas específicas: `DEL_003` Celotipia, `DEL_006` Ruina/pobreza, `DEL_008` Místico-religioso de mandato, `DEL_028` Capgras, `DEL_029` Cotard.
- **`DEL_029` Cotard:** queda en `2` con alerta fuerte; **revisar 2 vs 3 en próxima pasada clínica**.
- `DEL_030` Fregoli corregido `síntoma → síndrome`.
- Distribución final: `106/110/58/5/3/7` (289 términos).
- Pendientes para próxima pasada taxonómica: `term_kind` de `DEL_018` y `DEL_031`, y exclusiones de los 16 `DEL_*` restantes.

## Notas Commit J (previo a firma de Lote 3 `PER_*`, 2026-11-29)

- **Patrón schneideriano (`risk_weight` 0 vs 1):** revisar en bloque en próxima pasada clínica si los síntomas de primer rango (`DEL_015`, `DEL_022`, `DEL_027`, `PER_002`, `PER_003`, `PER_023`) pasan de `0 → 1` (relevancia diagnóstica/diferencial). Por consistencia se mantienen en `0` en Commit J.
- **`PER_001` Acoasmas:** revisar en próxima pasada de redacción el matiz diferencial frente a tinnitus (cualidad alucinatoria externa).

## Notas Commit L (previo a firma de Lote 4A `AFF_001`–`AFF_018`, 2026-11-29)

- Fusión `AFF_008` (*Ansiedad afectiva*) → `AFF_007` (*Ansiedad*, MB24.3); distribución final `106/109/58/5/3/7` (288 términos).
- Correcciones CIE-11 verificadas: `AFF_006` → `MB24.2`, `AFF_010` → `MB24.62`, `AFF_012` → `MB24.B`, `AFF_015` → `MB24.61`.
- `AFF_012`: exclusión en texto libre `Culpa adaptativa` sin `term_id` pendiente de vinculación o limpieza en próxima pasada.

## Lote 4B (`AFF_019`–`AFF_036`, Commit N + Commit O)

- **Distribución `risk_weight` 0..5 sin cambios:** `106 / 109 / 58 / 5 / 3 / 7` (288 términos). `AFF_027` Manía se mantiene en `w=2` (coherente con `AFF_013` Depresión y `AFF_023` Ira; no se reabre `AFF_023`).
- **Verificación `AFF_026` Llaneza afectiva vs `AFF_010` Aplanamiento afectivo:** verificados lado a lado — constructos distintos (`AFF_026` = variante expresiva cultural/temperamental normal, `w=0`, respuesta apropiada ante alta carga emocional; `AFF_010` = signo negativo patológico nuclear de esquizofrenia, `w=1`, `MB24.62`). `AFF_026` se conserva y firma.
- **Alertas bloqueantes añadidas en `w=2`:** `AFF_027` (psicosis, agitación, conductas de riesgo, causa médica/tóxica), `AFF_031` (diferencial médico obligatorio: SCA/arritmias, TEP, hipertiroidismo, hipoglucemia, feocromocitoma, sustancias), `AFF_034` (pasividad afectiva / primer rango de Schneider).
- **CIE-11 (11 ajustes):** `AFF_021 → MB24.64`, `AFF_024 → MB24.C`, `AFF_025 → MB24.63`, `AFF_028 → MB24.A`, `AFF_031 → MB23.H`, `AFF_035 → MB24.5`, `AFF_036 → MB24.8`; vaciados `AFF_019` (`6A61` Bipolar II), `AFF_027` (`6A60` Bipolar I), `AFF_020` (estado subumbral sin código `MB24` específico; `MB24.5` reservado a `AFF_035`) y `AFF_022` (`MB24.4` era *Apathy*; en CIE-11 cae bajo `MB24.63` asignado a `AFF_025`).
- **Pendientes anotados para próxima pasada de taxonomía / CIE-11:**
  - `AFF_027` Manía (al igual que `AFF_013` Depresión): tensión entre `term_kind: "síntoma"` y un `core` que describe el cuadro sindrómico completo; decidir en próxima pasada si reclasificar a `síndrome` o reformular `core` como estado afectivo.
  - `AFF_031` (`MB23.H`): verificar directamente contra CIE-11 MMS en próxima pasada CIE-11.
  - `AFF_030` Perplejidad (`MB24.Y`), `AFF_032` Raptus (`MB24.Z`) y `AFF_033` Rigidez afectiva (`MB24.Z`): códigos residuales/dudosos a revisar en próxima pasada CIE-11 (perplejidad posiblemente cognitiva/experiencial, raptus conductual, rigidez afectiva `MB24.6x`).
  - `AFF_007` Ansiedad (firmado en 4A): recíproca pendiente con `AFF_031` Pánico (`AFF_007 → AFF_031`), no aplicada en Commit N para preservar la trazabilidad de firma de 4A sin re-firmar en Commit O.

## Lote 5A (`THO_*`, Commit P + Commit Q)

- **Fusión `THO_005 → THO_007`:** `THO_005` (*Ensalada de palabras*, `w=0`) retirado a `_deprecated/`; `THO_007` (*Incoherencia*, `w=2`) absorbió el sinónimo `"ensalada de palabras"`, `DOM-05`, `MB25.03` (*Incoherence*) y amplió su `core` para cubrir explícitamente desde discurso ininteligible hasta ensalada de palabras.
- **Distribución `risk_weight` 0..5 actualizada:** **`105 / 109 / 58 / 5 / 3 / 7`** (**287 términos**), validada en `scripts/test_lexicon_tools.mjs`.
- **CIE-11 (7 errores `MB20.Z` corregidos):** `THO_001 → MB25.02` (*Disorganised thinking*, código hoja que indexa *loosening of associations*), `THO_003 → MB25.3` (*Thought blocking*), `THO_004 → MB25.00` (*Circumstantiality*), `THO_007 → MB25.03` (*Incoherence*), `THO_010 → MB25.01` (*Tangentiality*); vaciados `THO_002` (clang sin código específico en `MB25`) y `THO_008` (paralogia sin código específico en `MB25`). `THO_009` mantiene `MB21.9` (*Perseveration*, verificado).
- **Pendiente de `term_kind` (anotado sin tocar):** 7 términos observables del discurso figuran como `síntoma` (`THO_001`, `THO_002`, `THO_004`, `THO_006`, `THO_007`, `THO_008`, `THO_010`); solo `THO_009` figura como `signo`. Evaluar reclasificación a `signo` en próxima pasada de taxonomía.

## Lote 5B (`TALD_*`, Commit R + Commit S)

- **Recalibración `w=2 → w=1` (9 ítems subjetivos TALD):** `TALD_001`, `TALD_004`, `TALD_005`, `TALD_006`, `TALD_011`, `TALD_017`, `TALD_020`, `TALD_022`, `TALD_023` bajados de `w=2` a `w=1` (el `w=2` era un artefacto de importación de escala con alerta genérica no clínica). Nota sobre `TALD_023` (*Rumiación*): borderline; puede subir a `w=2` en el futuro si se le asigna alerta específica de evaluación depresiva y riesgo suicida.
- **2 fusiones:**
  - `TALD_008` (*Glosomanía / Clanging*) → `THO_002` (*Asociación por consonancia (clang)*): absorbidos `"glosomanía"`, `"clanging"`, `DOM-05` y `scale_id: TALD_015`. `THO_002` re-firmado en Commit S (la firma previa de 5A cubría el estado sin estos sinónimos ni el metadato TALD).
  - `TALD_013` (*Para-respuesta / Crosstalk*) → `SPE_009` (*Pararrespuestas (Vorbeireden)*): verificado que `SPE_009` es *Vorbeireden*; absorbidos `"para-respuesta"`, `"crosstalk"`, `DOM-06` y `scale_id: TALD_005`.
- **Distribución `risk_weight` 0..5 actualizada:** **`105 / 116 / 49 / 5 / 3 / 7`** (**285 términos**), validada en `scripts/test_lexicon_tools.mjs`.
- **CIE-11:** `TALD_012` (*Neologismos*) → `MB25.2` (*Neologisms*, verificado).
- **Normalización editorial:** 7 `canonical_name` pasados de Title Case a oración (`TALD_007`, `TALD_011`, `TALD_019`, `TALD_020`, `TALD_021`, `TALD_022`, `TALD_024`).
- **Pendiente de `term_kind` (anotado sin tocar):** los 11 ítems observables restantes de TALD (`TALD_002`, `003`, `007`, `009`, `012`, `014`, `015`, `018`, `019`, `021`, `024`) figuran como `síntoma` siendo signos observables por el evaluador; revisar en próxima pasada de taxonomía.

## Lote 6 (`SPE_*`, Commit T + Commit U)

- **Distribución `risk_weight` 0..5 sin cambios:** `105 / 116 / 49 / 5 / 3 / 7` (285 términos). Único `w=2`: `SPE_007` (*Mutismo*, con alerta `safety_critical` específica).
- **CIE-11 (11 errores de bloque `MB24.*` corregidos):**
  - Asignados verificados contra CIE-11 MMS: `SPE_002 → MA80.2` (*Dysarthria*), `SPE_003 → MB23.9` (*Echolalia*), `SPE_007 → MB23.D` (*Mutism*), `SPE_010 → MB23.L` (*Pressured speech*); `SPE_012` mantiene `MA80.0` (*Aphasia*).
  - Vaciados por no tener código hoja propio en `MA80`/`MB23`/`MB25`: `SPE_001` (*Aprosodia*), `SPE_004` (*Latencia de respuesta aumentada*), `SPE_005` (*Logoclonia*), `SPE_006` (*Logorrea*; `MB23.L` reservado a `SPE_010` para evitar duplicación), `SPE_008` (*Palilalia*), `SPE_009` (*Pararrespuestas*), `SPE_011` (*Verbigeración*).
- **Dominio añadido:** `SPE_007` (*Mutismo*) añade `DOM-05` (`primary_expression`).
- **Trazabilidad de firma `SPE_009`:** `SPE_009` absorbió `TALD_013` (*Para-respuesta / Crosstalk*) en Commit R (`5e39ce9`) estando aún sin firmar, y recibió la exclusión `THO_010` en Commit T; se firma por primera y única vez en Commit U (sin re-firmas acumuladas).
- **Pendiente de `term_kind` (anotado sin tocar):** 9 términos observables del habla figuran como `síntoma` (`SPE_001`–`SPE_008`, `SPE_010`); solo `SPE_009` y `SPE_011` figuran como `signo` y `SPE_012` como `síndrome`. Revisar en próxima pasada de taxonomía.

## Lote 7A (`CNS_*` + `COG_*`, Commit V + Commit W)

- **Distribución `risk_weight` 0..5 sin cambios:** `105 / 116 / 49 / 5 / 3 / 7` (285 términos).
- **Bloqueantes resueltos:**
  - `COG_003` (*Memoria de trabajo*): eliminada autorreferencia (`COG_003`) y reemplazada por `COG_001` (*Atención y concentración*) y `MEM_002` (*Amnesia anterógrada*).
  - Alertas `safety_critical` añadidas en los 3 términos `w=2` vacíos: `CNS_003` (*Estado crepuscular*), `CNS_005` (*Estupor psiquiátrico*) y `CNS_009` (*Síncope*).
  - `CNS_005 → CAT_002` (*Estupor catatónico*) añadida de forma asimétrica (sin tocar `CAT_002` firmado en Lote 1).
- **Dominio `DOM-01` (Conciencia y orientación) añadido** como `primary_expression` en los 6 estados de conciencia (`CNS_003`, `CNS_004`, `CNS_005`, `CNS_007`, `CNS_009`, `CNS_010`).
- **CIE-11 (9 ajustes):** `COG_002 → MB21.3` (*Confabulation*, verificado); vaciados `CNS_001` (`MB24.Y`), `CNS_004` (`7A4Y`), `CNS_005` (`MB24.Y`), `CNS_006` (`MB24.Y`), `CNS_007` (`MB20.0` era *Stupor*; sin código hoja en `MB20`, `MG42` es cap. 21 NEC), `CNS_008` (`MB24.Y`), `CNS_010` (`6B62.0` código de trastorno) y `COG_005` (`MB20.Z` conciencia).
- **Pendiente editorial anotado sin tocar:** `CNS_006` (*"Lentitud del Pensamiento (Bradipsiquia)"*) mantiene Title Case para no invalidar firmas recientes de `TALD_017` y `SPE_004`; normalizar en pasada editorial posterior.

## Lote 7B (`MEM_*`, Commit X + Commit Y)

- **Fusión `MEM_006 → MEM_004` (Escenario A):** `MEM_006` (*Amnesia psicógena*, `w=1`) retirado a `_deprecated/`; `MEM_004` (*Amnesia disociativa*, `term_kind: estado`) sube de **`w=0 → w=1`** para no degradar el constructo, absorbiendo `"amnesia psicógena"` y `"amnesia postraumática funcional"`.
- **Retiro `MEM_014` (*Déjà vu / Jamais vu*, `w=0`):** retirado a `_deprecated/`; su alerta `diagnostic_clue` de epilepsia del lóbulo temporal fue absorbida explícitamente en `MEM_013` (*Déjà vu*) y `MEM_019` (*Jamais vu*).
- **Distribución `risk_weight` 0..5 actualizada:** **`103 / 116 / 49 / 5 / 3 / 7`** (**283 términos**: nivel 0 −1 por `MEM_014` y −1 por `MEM_004` `0→1`; nivel 1 −1 por `MEM_006` y +1 por `MEM_004` `0→1`), validada en `scripts/test_lexicon_tools.mjs`.
- **Alertas bloqueantes añadidas en `w=2`:** `MEM_017` (*Fuga disociativa*) y `MEM_026` (*Síndrome de Korsakoff*, tiamina parenteral antes de glucosa si sospecha de Wernicke activa).
- **CIE-11 (12 correcciones verificadas):** `MEM_002 → MB21.10`, `MEM_007 → MB21.11`, `MEM_005 → MB21.12` (reemplaza `8A62`, que era *Epileptic encephalopathies*), `MEM_017 → 6B61.0`, `MEM_021 → MB20.2` (reemplaza `MB21.0` con label erróneo *Stupor*), `MEM_026 → 5B5A.11` (*Korsakoff syndrome*, verificado); vaciados `MEM_003` (subtipo de `6B61`, sin duplicar `MEM_004`), `MEM_008`/`MEM_009` (`MB21.3` en `COG_002`), `MEM_013`/`MEM_019` (`MB21.1` era Amnesia), `MEM_022` (`6D70` en `MEM_011`).
- **Dominios corregidos:** `DOM-01` añadido en `MEM_001`, `MEM_015`, `MEM_022` (quitando `DOM-11`); `DOM-11` (`primary_expression` erróneo con `context: conciencia_y_alerta`) quitado en `MEM_021`; `DOM-10` añadido en `MEM_028`.
- **Pendiente de placeholders en texto libre anotado sin tocar:** `MEM_003`, `MEM_008`, `MEM_010`, `MEM_013`, `MEM_020`, `MEM_023`, `MEM_024`, `MEM_026` conservan exclusiones en texto libre para limpieza en pasada posterior.

## Lote 8 (`AKT` + `CAT` + `MOT` + `NEG` + `VOL`, Commit Z + Commit AA)

- **2 fusiones:**
  - `MOT_009` (*Mitgehen*, `w=0`, autorreferencia) → `CAT_003` (*Mitmachen y Mitgehen*, `w=2`); referencia en `NEU_006` actualizada a `CAT_003`.
  - `VOL_008` (*Impulsividad patológica*, `w=2`, definición idéntica verificada) → `VOL_007` (*Impulsividad*, `w=2`).
- **Distribución `risk_weight` 0..5 actualizada:** **`102 / 116 / 48 / 5 / 3 / 7`** (**281 términos**, partiendo de `103/116/49/5/3/7` real tras 7B con `MEM_004` en `w=1`), validada en `scripts/test_lexicon_tools.mjs`.
- **Bloqueantes resueltos:**
  - `AKT_001` (*Acatisia*): autorreferencia reemplazada por `AFF_007` (*Ansiedad*), `MOT_005` (*Discinesia*) y `RSK_001` (*Riesgo autolítico*).
  - 6 alertas específicas añadidas en `w=2`: `CAT_003`, `NEG_002`, `NEG_003`, `VOL_001`, `VOL_004` (+ `excl: CAT_002`), `VOL_009`.
- **CIE-11 (18 ajustes, incluye `CAT_002`):** `AKT_001 → 8A07.1` (*Akathisia*), `VOL_001 → MB22.0` (*Avolition*); vaciados `CAT_002` (`6A21.0` era esquizoafectivo; re-firmado en Commit AA), `CAT_003`/`004`/`005` (`6A21.Z`), `MOT_004` (`MB40.0` era *Asomatognosia*), `NEG_001`/`002` (`6A20` Esquizofrenia), `NEG_003` y `VOL_002`–`007`/`009` (`MB24.*`). `MOT_005` (*Discinesia*) queda vacío sin código hoja único.
- **Dominios y errata:** `CAT_004` (`DOM-11 → DOM-05`), `NEG_002` (`+DOM-05, DOM-06`), `NEG_003` (`+DOM-02`); `MOT_010` `"and with"` → `"y con"`.
- **Pendientes anotados sin tocar:** evaluar en próxima pasada si `MOT_004` excluye `CAT_002`/`CAT_004`, y limpiar placeholder `?:Fobia Social / TEPT` en `NEG_001`.

## Lote 9 (`CNT` + `INS` + `JUD` + `SELF`, Commit AB + Commit AC)

- **Fusión `INS_002` + `SELF_003` → `INS_008` (*Insight nulo*):** `INS_002` (*Ausencia de insight psiquiátrico*, `w=2`) y `SELF_003` (*Anosognosia psicótica*, `w=2`, `core` idéntico verificado) retirados a `_deprecated/`; `INS_008` sube de **`w=1 → w=2`** con alerta `safety_critical`, absorbe ambos sinónimos y el modelo tridimensional de David (1990), preservando la trilogía `INS_005` / `INS_008` / `INS_009`.
- **Recalibración `INS_010` (*Noesis de recuperación*):** sube de **`w=1 → w=2`** con alerta `suicide_risk` específica (riesgo de depresión post-psicótica y suicidio tras recuperación brusca del insight).
- **Distribución `risk_weight` 0..5 actualizada:** **`102 / 114 / 48 / 5 / 3 / 7`** (**279 términos**), validada en `scripts/test_lexicon_tools.mjs`.
- **CIE-11 (11 ajustes):** `CNT_001 → MB26.6`, `CNT_002 → MB26.5`, `INS_001 → MB21.2` (*Anosognosia* general verificada en CIE-11 MMS), `SELF_005 → MB27.0`, `SELF_006 → MB27.1`; vaciados `INS_010` (`F20.4` era CIE-10), `JUD_002` (`MB20.Z` conciencia) y `INS_003`/`004`/`007`/`009` (`MB24.Y` afecto).
- **Erratas y exclusiones:** `INS_003` `"Egocintonía"` → `"Egosintonía"` (sincronizado en `INS_004`), `JUD_001` `"and"` → `"y"`, `JUD_002` `"Juicio de Realidad"` → `"Juicio de realidad"`; `SELF_005 → SELF_001` omitida. Nota de rationale: `INS_001 → SELF_002, INS_008` se mantiene como guía de navegación de categoría general a subtipo clínico específico; `SELF_011` (*Transitivismo*) queda con exclusión asimétrica a `DEL_015` (*Difusión del pensamiento*, evaluar posible fusión futura en próxima pasada).

## Lote 10 (`APP` + `NEU` + `NSC` + `PHM` + `SOM`, Commit AD + Commit AE)

- **Recalibración `NSC_001` (*Saliencia aberrante*):** bajado de **`w=2 → w=0`** (constructo teórico no directamente observable, coherente con `NSC_002` Metacognición).
- **Distribución `risk_weight` 0..5 actualizada:** **`103 / 114 / 47 / 5 / 3 / 7`** (**279 términos**), validada en `scripts/test_lexicon_tools.mjs`.
- **CIE-11 (5 ajustes verificados):** `NEU_001 → MB4B.1` (*Agnosia*), `NEU_003 → 9D56` (*Visual release hallucinations*, Charles Bonnet); vaciados `NEU_002` (`MB21.2` era *Anosognosia*; posible `9D92` como bloque general, sin código hoja específico), `SOM_001` (`6B21`) y `SOM_002` (`6B23`, códigos de trastorno de Cap. 6 en términos de síntoma).
- **Notas para próxima pasada de taxonomía:**
  - Constructos teóricos (`NSC_001`, `NSC_002`, `PHM_005`, `PHM_006`, `PHM_007`): valorar si `alerts` debe admitir un tipo `conceptual_note` explícito o si deben llevar `risk_weight: 0` sin excepción.
  - `SOM_001` y `SOM_002`: si se necesita preservar el enlace con los trastornos `6B21`/`6B23`, crear campo `related_disorders` en lugar de usar `mappings.cie11`.
  - Rationale exclusión asimétrica `NSC_001 → DEL_018`: orienta desde el constructo neurocognitivo hacia el fenómeno clínico observable (*Wahnstimmung*) sin exigir que `DEL_018` excluya un constructo teórico.

## Lote 11 (`ARC` + `HIS`, Commit AF + Commit AG — Cierre 100 % `emd-y9e`)

- **2 retiros/fusiones:**
  - `ARC_020` (*Wahnstimmung*, `w=2`, `MB20.1`) retirado a `_deprecated/` por duplicado exacto de `DEL_018` (*Humor delirante (Wahnstimmung)*). Confirmado que `DEL_030` es *Síndrome de Fregoli* (`DEL_030_sindrome_de_fregoli.json`), por lo que `HIS_001` (*Folie à deux*) es único.
  - `ARC_014` (*Manía sin delirio*, `w=2`, Pinel) fusionado en `HIS_007` (*Locura lúcida*, Pinel `manie sans délire`), que permanece en **`w=0`** (`concepto_historico`; la manía clínica actual está en `AFF_027`, `w=2`). `domains/DOM-15_fenomenologia_historica.json` actualizado a `HIS_007`.
- **Recalibración y `term_kind` en 5 términos históricos:** `ARC_002` (*Amentia*), `ARC_009` (*Histeria*), `ARC_015` (*Monomanía*), `ARC_017` (*Parafrenia*) y `ARC_019` (*Psicastenia*) pasan a **`w=0`** y **`term_kind: "concepto_historico"`**.
- **`ARC_003` (*Bouffée délirante*):** mantenido en **`w=1`** (protegido por assert de Commit D; término vigente en la tradición clínica francesa equivalente a `6A23`). Pendiente de revisión de `term_kind` junto con `ARC_007`, `ARC_012` y `ARC_018` en próxima pasada de taxonomía.
- **`HIS_001` (*Folie à deux*, `síndrome`, `w=2`, `6A25.0`):** sustituida nota histórica por alerta `safety_critical` específica.
- **CIE-11 (15 vaciados):** vaciados 4 errores claros (`ARC_001`, `ARC_004`, `ARC_008`, `ARC_016`) y 11 equivalentes modernos (`ARC_002`, `006`, `007`, `009`, `011`, `012`, `013`, `015`, `017`, `018`, `019`); se mantienen `ARC_003` (`6A23`) y `HIS_001` (`6A25.0`). Propuesta arquitectónica anotada: crear campo `modern_equivalent` / `related_disorders` en futura revisión del schema si se desea preservar vínculos histórico→moderno sin duplicar códigos en `mappings.cie11`.
- **Distribución final `risk_weight` 0..5:** **`108 / 111 / 43 / 5 / 3 / 7`** (**277 términos activos**, 100 % revisados y firmados en Commit AG).

## Gobernanza `emd-as2` (`teaching_notes` y `reviewHash`)

- **Opción A aceptada (`emd-as2`):** las `teaching_notes` forman parte de `reviewHash` en `scripts/lexicon_checks.js` y, por tanto, de la firma clínica. Cada adición de notas docentes requiere re-firma del término con nota estandarizada (*"Re-firmado por adición de teaching_notes (emd-as2). Contenido clínico nuclear sin cambios."*). Si en el futuro se desea separar firma clínica de editorial, abrir un issue propio de migración de `reviewHash` (Opción B).
- **Bloque D1 (`AFF_*`, 23 términos):** añadidas 2 notas docentes clínicas por término y re-firmados los 23 manteniendo **277/277 (100 %)**.
- **Bloque D2 (`CNS_*` + `MEM_*`, 27 términos):** añadidas 2 notas docentes clínicas por término y re-firmados los 27 manteniendo **277/277 (100 %)**. Pendiente editorial anotado: normalizar `canonical_name` de `CNS_004` (p. ej. *"Estados oniroides / hipnagógicos patológicos"*) en pasada posterior.
- **Bloque D3 (20 términos finales — cierre `emd-as2`):** añadidas 2 notas docentes clínicas por término (`CAT_004`, `DEL_029`, `INS_*`, `MOT_007`, `NEG_*`, `VOL_*`) y re-firmados los 20 manteniendo **277/277 (100 %)** y dejando **`sin-docencia = 0`** en todo el léxico.

## Pasada de taxonomía y normalización (`emd-o5d`)

- **28 observables del discurso/habla reclasificados `síntoma → signo`:** `THO_*` (8, incluido `THO_003`), `TALD_*` objetivos (11) y `SPE_*` (9).
- **3 cuadros afectivos sindrómicos reclasificados `síntoma → síndrome`:** `AFF_013` (*Depresión*), `AFF_019` (*Hipomanía*) y `AFF_027` (*Manía*).
- **`ARC_*`:** `ARC_003` (*Bouffée délirante*, `6A23`) pasa a `concepto_historico` y `w=0` (corregido en `emd-o5d-fix` / `emd-ccd` por coherencia con `ARC_002/006/009/012/015/017/018/019` y su modelado como precursor histórico sin alerta clínica); `ARC_012` (*Locura de la duda*) y `ARC_018` (*Paranoia querulans*) pasan a `concepto_historico` y `w=0` (por regla `concepto_historico => risk_weight: 0`). Pendiente anotado para pasada posterior: revisar `ARC_004` y `ARC_013` (actualmente `estado`, `w=0`).
- **Normalización de nombres:** `CNS_004` → `"Estados oniroides / hipnagógicos patológicos"` (sincronizado en `MEM_022`) y `CNS_006` → `"Lentitud del pensamiento (bradipsiquia)"` (sincronizado en `NEG_002`, `PHM_004`, `SPE_004`, `TALD_017`).
- **Excepción `taquilalia` (`emd-uff`):** `taquilalia` no enlaza a `SPE_010` (*Presión de habla*): conceptos distintos (aceleración del habla vs presión). Excepción explícita en `DOM-05.velocidad_y_ritmo.no_link` y soporte en `scripts/lexicon_checks.js`.
- **Distribución final `risk_weight` 0..5:** **`111 / 108 / 43 / 5 / 3 / 7`** (**277 términos activos**, **277/277 vigentes**).

## Creación de los 8 diferenciales B (`emd-nad`)

- **8 términos creados (`pending_term_creation` → 0):**
  - `CNS_011` (*Estupor orgánico*, `estado`, `DOM-01`, **`w=4`**, `safety_critical`; exclusión mutua con `CNS_005`, `MEM_025`, `CNS_002`, `CAT_002`).
  - `INS_011` (*Negación psicológica*, `síntoma`, `DOM-11`, **`w=1`**; recíproca con `INS_001`).
  - `MEM_029` (*Pseudología fantástica*, `signo`, `DOM-10`, **`w=1`**; recíproca con `MEM_008`).
  - `MEM_030` (*Amnesia por intoxicación*, `síntoma`, `DOM-10`, **`w=1`**; recíproca con `MEM_020` y `MEM_005`).
  - `MOT_011` (*Retardo psicomotor*, `signo`, `DOM-04`, **`w=1`**; recíproca con `VOL_001`).
  - `NEU_008` (*Rigidez en rueda dentada*, `signo`, `DOM-04`, **`w=1`**, `iatrogenic_risk`; recíproca con `VOL_004`).
  - `MOT_012` (*Agitación psicomotora*, `signo`, `DOM-04`, **`w=3`**, `safety_critical`; recíproca con `VOL_005`, `AKT_001`, `VOL_007`, `MEM_011`).
  - `APP_005` (*Oposicionismo*, `signo`, `DOM-03`, **`w=1`**; recíproca con `VOL_009`, sin exclusión con `CAT_005` por ser opuestos).
- **CIE-11:** verificados en `emd-u0e` contra CIE-11 MMS (`icd.who.int`): asignados `CNS_011 → MB20.0` (*Stupor*), `MOT_011 → MB23.N` (*Psychomotor retardation*), `MOT_012 → MB23.M` (*Psychomotor agitation*) y `NEU_008 → MB47.8` (*Muscular hypertonia*, incluye rigidez en rueda dentada). Permanecen vacíos sin código hoja propio en MMS: `INS_011` (mecanismo defensivo, distinto de `MB21.2`), `MEM_029` (sin código en MMS), `MEM_030` (`MB21.10` corresponde a `MEM_002`; la intoxicación se codifica por sustancia) y `APP_005` (`MB23.8` y `6C90` son más amplios o nosológicos).
- **Distribución final `risk_weight` 0..5:** **`111 / 114 / 43 / 6 / 4 / 7`** (**285 términos activos**, **285/285 vigentes**).

## Decisión sobre `SPE_013` *Mutismo selectivo* (`emd-daa` — no aplica)

- **Decisión:** no crear `SPE_013`. El *Mutismo selectivo* (DSM-5 `313.23`, CIE-11 `6B06`) es un trastorno nosológico de ansiedad infantil, no un signo atómico independiente del examen mental.
- **Cobertura actual verificada en `SPE_007` (*Mutismo*):** ya incluye `"situacional"` en `operationalization.time_relation`, contempla el mutismo selectivo/parcial en `subjective_marker`, `exclusions` (`CAT_004`) y `teaching_notes`, y no contiene ningún placeholder formal pendiente en `exclusions`. El clínico que evalúe mutismo situacional navega a `SPE_007` y consulta el trastorno en CIE-11.

## Decisiones de selectividad en `03-dominios` (`emd-l40`)

- **`DOM-07.ideas_delirantes` — `"delirio_mistico_religioso"`:** no se enlaza a `DEL_008`: `"delirio_mistico_religioso"` es un tema, no un constructo unitario, mientras que `DEL_008` (*Delirio místico-religioso de mandato*) exige instrucciones divinas que dirigen la conducta. Los constructos específicos ya quedan cubiertos por `DEL_007` (grandioso), `DEL_008` (de mandato) y `DEL_026` (revelación). Si en el futuro se requiere un constructo genérico de delirio religioso, crear término propio.
- **`DOM-09.animo_subjetivo` — `"expansivo"` y compuestos:** no se enlaza `"expansivo"` a `AFF_036` (*Ánimo elevado*) por ser faceta parcial (`"euforico"` ya enlaza a `AFF_016`), ni se enlazan compuestos 2 en 1 (`"ansioso_o_angustiado"`, `"hipomimia_o_embotamiento"`).
- **`DOM-12` — Excepción puntual justificada + selectividad 1:1:** añadidos 3 `accepted_terms` nucleares de evaluación de riesgo suicida (C-SSRS) y sus `term_links` (`"acceso_a_medios_letales" → RSK_002`, `"conducta_suicida_preparatoria" → RSK_005`, `"intento_suicida_previo" → RSK_007`) para cerrar la desconexión estructural del dominio de riesgo con sus términos críticos `w=4–5`. Los demás subcomponentes de `DOM-12` contienen gradaciones o subtipos parciales y se mantienen sin `term_links` artificiales (Opción A estricta).
- **`DOM-02` (`Apariencia general`):** 0 enlaces 1:1 añadidos; los 3 términos que declaran `DOM-02` (`APP_002`, `APP_004`, `NEG_003`) son dimensiones paraguas o síndrome deficitario específico, no descriptores de gradación equivalentes.
- **Fase 2 (`17 domain_links` corregidos + 17 re-firmas):**
  - Dominios equivocados corregidos: `ARC_007` y `ARC_008` (`DOM-11 → DOM-10`), `ARC_002` (`DOM-11 → DOM-01`), `ARC_011` y `ARC_013` (`DOM-03 → DOM-09`).
  - Dominio primario real añadido: `MEM_011` (*Delirium* → `DOM-01:primary_expression` + `DOM-10:secondary_expression`).
  - Dobles `primary_expression` resueltos (11): `CNS_002`, `CNS_003`, `CNS_007`, `CNS_009`, `MEM_001` y `MEM_015` degradan `DOM-10` a `secondary_expression`; `MEM_017` reemplaza `DOM-11` bogus por `DOM-01:secondary_expression`; `MEM_028` elimina `DOM-11` bogus; `NEG_002` y `NEG_003` eliminan `DOM-09` residual; `SPE_007` degrada `DOM-03` a `secondary_expression`.
- **Fase 3 (cierre documentado de `emd-l40`):** los `fuera-de-listas` informativos restantes corresponden a ruido legítimo aceptado (síndromes, dimensiones/paraguas desglosadas en grados o subtipos, variantes específicas y conceptos teóricos), documentado permanentemente en `scripts/lexicon_audit.js` y `03-dominios.md`. *(Nota técnica: `domain_links[].context` quedó poblado al 100 % en `emd-43o`).*

## Cierre de deuda técnica menor (`emd-43o`)

- **`ARC_004` (*Degeneracionismo*) y `ARC_013` (*Lypemanía*):** reclasificados de `estado → concepto_historico` (conservan `w=0` y `time_relation: ["historico"]`; distribución `111/114/43/6/4/7` sin cambios).
- **`domain_links[].context` (58 términos heredados):** poblados con contexto semántico de su dominio (`estado_afectivo_y_animo`, `funciones_cognitivas`, `insight_y_conciencia_de_enfermedad`, `volicion_y_psicomotricidad`) y re-firmados los 60 términos modificados (**285/285 vigentes**).
- **Cobertura docente completa (`emd-d4n`):** añadida la segunda nota en `teaching_notes` a los 63 términos que tenían 1 sola (corrigiendo erratas menores en `APP_004`, `MOT_008` y `SPE_008`), alcanzando **≥ 2 `teaching_notes` en el 100 % del léxico (285/285)** y re-firmando los 63 términos.














