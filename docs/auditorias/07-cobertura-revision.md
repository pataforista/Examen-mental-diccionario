# Auditoría: Cobertura de la revisión clínica

> Generado con `npm run lexicon:audit` el 2026-12-05. La tabla se regenera con los datos actuales; **lo que escribas en «Decisión» se conserva**. Al corregirse, un caso pasa a «Resueltos» con su decisión.

## Qué revisa

Qué términos tienen revisión clínica firmada y vigente (`npm run term:review`).

## Por qué importa

La ficha solo muestra «Revisado clínicamente» cuando la revisión está vigente. Sin cobertura, el diccionario no puede presentarse como contenido revisado.

## Cómo decidir

- Sigue el orden de prioridad de la guía de revisión (`docs/GUIA_REVISION_CLINICA.md`): primero riesgo alto, luego los términos con avisos.
- Una revisión **desactualizada** significa que el contenido cambió después de firmarse: vuelve a leer el término y firma de nuevo.

## Cómo corregir

`npm run term:review -- ID… --por "Nombre"`.

Después de corregir: `npm run build:lexicon`, `npm test` y vuelve a generar esta auditoría.

## Casos pendientes (63)

### Desactualizadas (volver a revisar) (63)

| Término o campo | Hallazgo | Decisión |
|---|---|---|
| AFF_001 · Afecto constreñido <!-- k:bb72967fbf --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 1/5 |  |
| AKT_001 · Acatisia <!-- k:3bfc4dd5a3 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-02) · riesgo 2/5 |  |
| APP_005 · Oposicionismo <!-- k:118b0b38f6 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-02) · riesgo 1/5 |  |
| ARC_004 · Degeneracionismo <!-- k:8bf3216663 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-04) · riesgo 0/5 |  |
| CAT_004 · Mutismo catatónico <!-- k:85eaab9bad --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-02) · riesgo 2/5 |  |
| CNS_001 · Anergia <!-- k:a6781d51d9 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-04) · riesgo 1/5 |  |
| CNS_004 · Estados oniroides / hipnagógicos patológicos <!-- k:1dc0d7b9fc --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-04) · riesgo 1/5 |  |
| CNS_008 · Moria <!-- k:c9ee905490 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-04) · riesgo 1/5 |  |
| CNS_009 · Síncope <!-- k:bd54ef6791 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-03) · riesgo 2/5 |  |
| CNS_010 · Trance <!-- k:cacc608bd4 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-04) · riesgo 0/5 |  |
| CNS_011 · Estupor orgánico <!-- k:b4fb94f6e5 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-03) · riesgo 4/5 |  |
| COG_002 · Confabulación <!-- k:f92b0d0794 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 1/5 |  |
| DEL_002 · BLIPS <!-- k:86fdac7c1a --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 0/5 |  |
| DEL_003 · Celotipia (Síndrome de Otelo) <!-- k:00a690aefe --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 2/5 |  |
| DEL_006 · Delirio de ruina/pobreza <!-- k:a050b6b6bb --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 2/5 |  |
| DEL_009 · Delirio persecutorio <!-- k:6a4265be83 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-04) · riesgo 2/5 |  |
| DEL_012 · Delirio querulante <!-- k:dac26fb2cd --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 0/5 |  |
| DEL_013 · Delirio referencial <!-- k:2be858375a --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 0/5 |  |
| DEL_014 · Delirio somático monotemático <!-- k:8131e3aa0d --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 0/5 |  |
| DEL_016 · Erotomanía (Síndrome de Clérambault) <!-- k:e2b2f6184f --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 0/5 |  |
| DEL_018 · Humor delirante (Wahnstimmung) <!-- k:c0c6d27c61 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 0/5 |  |
| DEL_020 · Ideas de referencia <!-- k:18b5e6debe --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 0/5 |  |
| DEL_023 · Intermetamorfosis <!-- k:d3a6cf59c1 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 0/5 |  |
| DEL_024 · Interpretación delirante <!-- k:924a038994 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 0/5 |  |
| DEL_025 · Perplejidad delirante <!-- k:ea165064eb --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 0/5 |  |
| DEL_026 · Revelación delirante (intuición delirante) <!-- k:13393815cc --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 0/5 |  |
| DEL_030 · Síndrome de Fregoli <!-- k:3290fb728d --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 0/5 |  |
| DEL_031 · Síntomas positivos atenuados <!-- k:3a61e21d93 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 0/5 |  |
| HIS_005 · Ninfomanía / Satiriasis <!-- k:464f67c0c2 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-04) · riesgo 0/5 |  |
| HIS_007 · Locura lúcida <!-- k:9d4031b201 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-04) · riesgo 0/5 |  |
| HIS_008 · Esquizofrenia simple (concepto histórico) <!-- k:71fbc9c989 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-04) · riesgo 0/5 |  |
| INS_011 · Negación psicológica <!-- k:8ec5f71b92 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-02) · riesgo 1/5 |  |
| MEM_001 · Alteración de conciencia <!-- k:a92a658c89 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-03) · riesgo 0/5 |  |
| MEM_010 · Criptomnesia <!-- k:05c230283e --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-04) · riesgo 0/5 |  |
| MEM_011 · Delirium <!-- k:e8d941889d --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-03) · riesgo 3/5 |  |
| MEM_013 · Déjà vu <!-- k:47e5561f29 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-04) · riesgo 0/5 |  |
| MEM_018 · Inatención <!-- k:eab7768edb --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 0/5 |  |
| MEM_025 · Sopor <!-- k:043593c1eb --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-02) · riesgo 4/5 |  |
| MEM_029 · Pseudología fantástica <!-- k:158dbe3e8d --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-02) · riesgo 1/5 |  |
| MEM_030 · Amnesia por intoxicación <!-- k:e2ce2f989f --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-02) · riesgo 1/5 |  |
| MOT_011 · Retardo psicomotor <!-- k:0110badcb7 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-03) · riesgo 1/5 |  |
| MOT_012 · Agitación psicomotora <!-- k:543ac868ed --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-03) · riesgo 3/5 |  |
| NEG_001 · Aislamiento/retraimiento social (social withdrawal/asociality) <!-- k:5fa3e0a8b4 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-04) · riesgo 1/5 |  |
| NEG_002 · Alogia <!-- k:c31be1fa18 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-03) · riesgo 2/5 |  |
| NEG_003 · Deterioro o descuido grave del autocuidado/higiene (síndrome negativo/defecto) <!-- k:4a6263cad8 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-03) · riesgo 2/5 |  |
| NEU_008 · Rigidez en rueda dentada <!-- k:9ea9e34ad0 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-03) · riesgo 1/5 |  |
| PER_007 · Alucinación extracampina <!-- k:d343ffd754 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 1/5 |  |
| PER_008 · Alucinación funcional <!-- k:bc9c869c68 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 1/5 |  |
| PER_009 · Alucinación refleja <!-- k:86926ebaf3 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 1/5 |  |
| PER_012 · Distorsión perceptiva visual <!-- k:1f118d11bf --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 1/5 |  |
| PER_015 · Imagen eidética <!-- k:6edc80590e --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 0/5 |  |
| PER_017 · Metamorfopsia <!-- k:127beb316e --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 0/5 |  |
| PER_018 · Micropsia <!-- k:9186913249 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 0/5 |  |
| PER_019 · Palinopsia <!-- k:2faf6406fe --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 0/5 |  |
| PER_022 · Sentido de presencia <!-- k:b74125dea0 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 1/5 |  |
| PER_023 · Sonorización del pensamiento (Gedankenlautwerden) <!-- k:6fbb064118 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 0/5 |  |
| SELF_001 · Actos impuestos (pasividad volitiva) <!-- k:4f30e7436f --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 2/5 |  |
| SELF_006 · Desrealización <!-- k:f93fbe8414 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 1/5 |  |
| SELF_007 · Disminución de la autoafección <!-- k:d675daa1d2 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 0/5 |  |
| SPE_009 · Pararrespuestas (Vorbeireden) <!-- k:c52af85fde --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-04) · riesgo 0/5 |  |
| TALD_014 · Parafasia fonémica <!-- k:8c66f7d7c5 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-02) · riesgo 1/5 |  |
| TALD_015 · Parafasia semántica <!-- k:74f1835a08 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-02) · riesgo 1/5 |  |
| VOL_004 · Flexibilidad cérea <!-- k:0f3078d5e3 --> | Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-12-04) · riesgo 2/5 |  |

## Resueltos

- 2026-12-01 · HIS_010 · Neurosis de angustia: Sin revisar · riesgo 0/5
- 2026-12-01 · HIS_009 · Psicosis tóxica: Sin revisar · riesgo 0/5
- 2026-12-01 · HIS_008 · Esquizofrenia simple (concepto histórico): Sin revisar · riesgo 0/5
- 2026-12-01 · HIS_007 · Locura lúcida: Sin revisar · riesgo 0/5
- 2026-12-01 · HIS_006 · Furor uterino: Sin revisar · riesgo 0/5
- 2026-12-01 · HIS_005 · Ninfomanía / Satiriasis: Sin revisar · riesgo 0/5
- 2026-12-01 · HIS_004 · Poriomanía: Sin revisar · riesgo 0/5
- 2026-12-01 · HIS_003 · Dipsomanía: Sin revisar · riesgo 0/5
- 2026-12-01 · HIS_002 · Moral insanity: Sin revisar · riesgo 0/5
- 2026-12-01 · HIS_001 · Folie à deux: Sin revisar · riesgo 2/5
- 2026-12-01 · ARC_021 · Psicosis maníaco-depresiva: Sin revisar · riesgo 0/5
- 2026-12-01 · ARC_019 · Psicastenia: Sin revisar · riesgo 0/5
- 2026-12-01 · ARC_018 · Paranoia querulans: Sin revisar · riesgo 1/5
- 2026-12-01 · ARC_017 · Parafrenia: Sin revisar · riesgo 0/5
- 2026-12-01 · ARC_016 · Neurastenia: Sin revisar · riesgo 0/5
- 2026-12-01 · ARC_015 · Monomanía: Sin revisar · riesgo 0/5
- 2026-12-01 · ARC_013 · Lypemanía: Sin revisar · riesgo 0/5
- 2026-12-01 · ARC_012 · Locura de la duda: Sin revisar · riesgo 1/5
- 2026-12-01 · ARC_011 · Locura circular: Sin revisar · riesgo 0/5
- 2026-12-01 · ARC_009 · Histeria: Sin revisar · riesgo 0/5
- 2026-12-01 · ARC_008 · Hipermnesia: Sin revisar · riesgo 0/5
- 2026-12-01 · ARC_007 · Ecmnesia: Sin revisar · riesgo 1/5
- 2026-12-01 · ARC_006 · Dementia praecox: Sin revisar · riesgo 0/5
- 2026-12-01 · ARC_004 · Degeneracionismo: Sin revisar · riesgo 0/5
- 2026-12-01 · ARC_003 · Bouffée délirante: Sin revisar · riesgo 1/5
- 2026-12-01 · ARC_002 · Amentia: Sin revisar · riesgo 0/5
- 2026-12-01 · ARC_001 · Ambitendencia: Sin revisar · riesgo 0/5
- 2026-12-01 · ARC_020 · Wahnstimmung: Sin revisar · riesgo 2/5
- 2026-12-01 · ARC_014 · Manía sin delirio: Sin revisar · riesgo 2/5
- 2026-11-29 · SOM_002 · Hipocondría: Sin revisar · riesgo 1/5
- 2026-11-29 · SOM_001 · Dismorfofobia: Sin revisar · riesgo 2/5
- 2026-11-29 · PHM_008 · Anomalías del sentido de pertenencia: Sin revisar · riesgo 1/5
- 2026-11-29 · PHM_007 · Interocepción aberrante: Sin revisar · riesgo 1/5
- 2026-11-29 · PHM_006 · Alteración de la teoría de la mente: Sin revisar · riesgo 1/5
- 2026-11-29 · PHM_005 · Déficit metacognitivo: Sin revisar · riesgo 1/5
- 2026-11-29 · PHM_004 · Anomalías de la vivencia del tiempo: Sin revisar · riesgo 1/5
- 2026-11-29 · PHM_003 · Pérdida de la perspectiva (EASE): Sin revisar · riesgo 1/5
- 2026-11-29 · PHM_002 · Rapto de atención (EASE): Sin revisar · riesgo 1/5
- 2026-11-29 · PHM_001 · Alteración del campo de conciencia (EASE): Sin revisar · riesgo 1/5
- 2026-11-29 · NSC_003 · Anomalía del sentido de agencia: Sin revisar · riesgo 1/5
- 2026-11-29 · NSC_002 · Metacognición: Sin revisar · riesgo 0/5
- 2026-11-29 · NSC_001 · Saliencia aberrante: Sin revisar · riesgo 0/5
- 2026-11-29 · NEU_007 · Paratonía (Gegenhalten): Sin revisar · riesgo 1/5
- 2026-11-29 · NEU_006 · Comportamiento de utilización: Sin revisar · riesgo 1/5
- 2026-11-29 · NEU_005 · Síndrome de la mano alienígena: Sin revisar · riesgo 1/5
- 2026-11-29 · NEU_004 · Alucinosis peduncular: Sin revisar · riesgo 1/5
- 2026-11-29 · NEU_003 · Síndrome de Charles Bonnet: Sin revisar · riesgo 1/5
- 2026-11-29 · NEU_002 · Prosopagnosia: Sin revisar · riesgo 1/5
- 2026-11-29 · NEU_001 · Agnosia visual: Sin revisar · riesgo 1/5
- 2026-11-29 · APP_004 · Facies y mímica: Sin revisar · riesgo 0/5
- 2026-11-29 · APP_003 · Contacto visual: Sin revisar · riesgo 0/5
- 2026-11-29 · APP_002 · Aliño e higiene: Sin revisar · riesgo 0/5
- 2026-11-29 · APP_001 · Actitud hacia el entrevistador: Sin revisar · riesgo 0/5
- 2026-11-29 · SELF_011 · Transitivismo: Sin revisar · riesgo 1/5
- 2026-11-29 · SELF_010 · Pérdida de la evidencia natural: Sin revisar · riesgo 0/5
- 2026-11-29 · SELF_009 · Impulsos impuestos: Sin revisar · riesgo 1/5
- 2026-11-29 · SELF_008 · Hiperreflexividad: Sin revisar · riesgo 0/5
- 2026-11-29 · SELF_007 · Disminución de la autoafección: Sin revisar · riesgo 0/5
- 2026-11-29 · SELF_006 · Desrealización: Sin revisar · riesgo 1/5
- 2026-11-29 · SELF_005 · Despersonalización: Sin revisar · riesgo 1/5
- 2026-11-29 · SELF_004 · Autoscopia: Sin revisar · riesgo 0/5
- 2026-11-29 · SELF_002 · Anosognosia cognitiva: Sin revisar · riesgo 1/5
- 2026-11-29 · SELF_001 · Actos impuestos (pasividad volitiva): Sin revisar · riesgo 2/5
- 2026-11-29 · JUD_002 · Juicio de realidad: Sin revisar · riesgo 1/5
- 2026-11-29 · JUD_001 · Juicio: Sin revisar · riesgo 1/5
- 2026-11-29 · INS_010 · Noesis de recuperación: Sin revisar · riesgo 2/5
- 2026-11-29 · INS_009 · Insight parcial: Sin revisar · riesgo 1/5
- 2026-11-29 · INS_008 · Insight nulo: Sin revisar · riesgo 2/5
- 2026-11-29 · INS_007 · Insight intelectual: Sin revisar · riesgo 1/5
- 2026-11-29 · INS_006 · Insight emocional: Sin revisar · riesgo 0/5
- 2026-11-29 · INS_005 · Insight completo: Sin revisar · riesgo 0/5
- 2026-11-29 · INS_004 · Egodistonía: Sin revisar · riesgo 0/5
- 2026-11-29 · INS_003 · Egosintonía: Sin revisar · riesgo 0/5
- 2026-11-29 · INS_001 · Anosognosia: Sin revisar · riesgo 2/5
- 2026-11-29 · CNT_002 · Obsesión: Sin revisar · riesgo 0/5
- 2026-11-29 · CNT_001 · Idea sobrevalorada: Sin revisar · riesgo 0/5
- 2026-11-29 · SELF_003 · Anosognosia psicótica: Sin revisar · riesgo 2/5
- 2026-11-29 · INS_002 · Ausencia de insight psiquiátrico: Sin revisar · riesgo 2/5
- 2026-11-29 · VOL_009 · Negativismo: Sin revisar · riesgo 2/5
- 2026-11-29 · VOL_007 · Impulsividad: Sin revisar · riesgo 2/5
- 2026-11-29 · VOL_006 · Hipobulia: Sin revisar · riesgo 1/5
- 2026-11-29 · VOL_005 · Hiperbulia: Sin revisar · riesgo 1/5
- 2026-11-29 · VOL_004 · Flexibilidad cérea: Sin revisar · riesgo 2/5
- 2026-11-29 · VOL_003 · Ecopraxia: Sin revisar · riesgo 1/5
- 2026-11-29 · VOL_002 · Ambivalencia volitiva: Sin revisar · riesgo 1/5
- 2026-11-29 · VOL_001 · Abulia: Sin revisar · riesgo 2/5
- 2026-11-29 · NEG_003 · Deterioro o descuido grave del autocuidado/higiene (síndrome negativo/defecto): Sin revisar · riesgo 2/5
- 2026-11-29 · NEG_002 · Alogia: Sin revisar · riesgo 2/5
- 2026-11-29 · NEG_001 · Aislamiento/retraimiento social (social withdrawal/asociality): Sin revisar · riesgo 1/5
- 2026-11-29 · MOT_010 · Tics: Sin revisar · riesgo 0/5
- 2026-11-29 · MOT_008 · Manierismos: Sin revisar · riesgo 0/5
- 2026-11-29 · MOT_007 · Estereotipia: Sin revisar · riesgo 0/5
- 2026-11-29 · MOT_006 · Distonía aguda: Sin revisar · riesgo 1/5
- 2026-11-29 · MOT_005 · Discinesia: Sin revisar · riesgo 1/5
- 2026-11-29 · MOT_004 · Catalepsia: Sin revisar · riesgo 1/5
- 2026-11-29 · MOT_003 · Apraxia ideomotora: Sin revisar · riesgo 0/5
- 2026-11-29 · MOT_002 · Apraxia ideacional: Sin revisar · riesgo 0/5
- 2026-11-29 · MOT_001 · Apraxia constructiva: Sin revisar · riesgo 0/5
- 2026-11-29 · CAT_005 · Obediencia automática: Sin revisar · riesgo 2/5
- 2026-11-29 · CAT_004 · Mutismo catatónico: Sin revisar · riesgo 2/5
- 2026-11-29 · CAT_003 · Mitmachen y Mitgehen: Sin revisar · riesgo 2/5
- 2026-11-29 · AKT_001 · Acatisia: Sin revisar · riesgo 2/5
- 2026-11-29 · CAT_002 · Estupor catatónico: Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-28) · riesgo 3/5
- 2026-11-29 · VOL_008 · Impulsividad patológica: Sin revisar · riesgo 2/5
- 2026-11-29 · MOT_009 · Mitgehen: Sin revisar · riesgo 0/5
- 2026-11-29 · MEM_028 · Paramnesia del espejo: Sin revisar · riesgo 1/5
- 2026-11-29 · MEM_027 · Hipermnesia traumática: Sin revisar · riesgo 2/5
- 2026-11-29 · MEM_026 · Síndrome de Korsakoff: Sin revisar · riesgo 2/5
- 2026-11-29 · MEM_024 · Presque vu patológico: Sin revisar · riesgo 0/5
- 2026-11-29 · MEM_023 · Paramnesia reduplicativa: Sin revisar · riesgo 1/5
- 2026-11-29 · MEM_022 · Onirismo: Sin revisar · riesgo 2/5
- 2026-11-29 · MEM_021 · Obnubilación: Sin revisar · riesgo 1/5
- 2026-11-29 · MEM_020 · Memoria dependiente del estado: Sin revisar · riesgo 0/5
- 2026-11-29 · MEM_019 · Jamais vu: Sin revisar · riesgo 0/5
- 2026-11-29 · MEM_018 · Inatención: Sin revisar · riesgo 0/5
- 2026-11-29 · MEM_017 · Fuga disociativa: Sin revisar · riesgo 2/5
- 2026-11-29 · MEM_015 · Estado confusional: Sin revisar · riesgo 1/5
- 2026-11-29 · MEM_013 · Déjà vu: Sin revisar · riesgo 0/5
- 2026-11-29 · MEM_012 · Déjà senti: Sin revisar · riesgo 0/5
- 2026-11-29 · MEM_010 · Criptomnesia: Sin revisar · riesgo 0/5
- 2026-11-29 · MEM_009 · Confabulación provocada: Sin revisar · riesgo 0/5
- 2026-11-29 · MEM_008 · Confabulación espontánea: Sin revisar · riesgo 1/5
- 2026-11-29 · MEM_007 · Amnesia retrógrada: Sin revisar · riesgo 1/5
- 2026-11-29 · MEM_005 · Amnesia global transitoria: Sin revisar · riesgo 1/5
- 2026-11-29 · MEM_004 · Amnesia disociativa: Sin revisar · riesgo 1/5
- 2026-11-29 · MEM_003 · Amnesia anterógrada disociativa: Sin revisar · riesgo 1/5
- 2026-11-29 · MEM_002 · Amnesia anterógrada: Sin revisar · riesgo 1/5
- 2026-11-29 · MEM_001 · Alteración de conciencia: Sin revisar · riesgo 0/5
- 2026-11-29 · MEM_014 · Déjà vu / Jamais vu: Sin revisar · riesgo 0/5
- 2026-11-29 · MEM_006 · Amnesia psicógena: Sin revisar · riesgo 1/5
- 2026-11-29 · COG_006 · Déficit intelectual: Sin revisar · riesgo 1/5
- 2026-11-29 · COG_005 · Pensamiento abstracto/concreto: Sin revisar · riesgo 1/5
- 2026-11-29 · COG_004 · Orientación: Sin revisar · riesgo 1/5
- 2026-11-29 · COG_003 · Memoria de trabajo: Sin revisar · riesgo 1/5
- 2026-11-29 · COG_002 · Confabulación: Sin revisar · riesgo 1/5
- 2026-11-29 · COG_001 · Atención y concentración: Sin revisar · riesgo 1/5
- 2026-11-29 · CNS_010 · Trance: Sin revisar · riesgo 0/5
- 2026-11-29 · CNS_009 · Síncope: Sin revisar · riesgo 2/5
- 2026-11-29 · CNS_008 · Moria: Sin revisar · riesgo 1/5
- 2026-11-29 · CNS_007 · Letargo: Sin revisar · riesgo 1/5
- 2026-11-29 · CNS_006 · Lentitud del Pensamiento (Bradipsiquia): Sin revisar · riesgo 1/5
- 2026-11-29 · CNS_005 · Estupor psiquiátrico: Sin revisar · riesgo 2/5
- 2026-11-29 · CNS_004 · Estados oniroides o de trastorno hipnagógico patológico: Sin revisar · riesgo 1/5
- 2026-11-29 · CNS_003 · Estado crepuscular: Sin revisar · riesgo 2/5
- 2026-11-29 · CNS_001 · Anergia: Sin revisar · riesgo 1/5
- 2026-11-29 · SPE_012 · Afasia: Sin revisar · riesgo 1/5
- 2026-11-29 · SPE_011 · Verbigeración: Sin revisar · riesgo 0/5
- 2026-11-29 · SPE_010 · Presión de habla: Sin revisar · riesgo 0/5
- 2026-11-29 · SPE_009 · Pararrespuestas (Vorbeireden): Sin revisar · riesgo 0/5
- 2026-11-29 · SPE_008 · Palilalia: Sin revisar · riesgo 0/5
- 2026-11-29 · SPE_007 · Mutismo: Sin revisar · riesgo 2/5
- 2026-11-29 · SPE_006 · Logorrea: Sin revisar · riesgo 0/5
- 2026-11-29 · SPE_005 · Logoclonia: Sin revisar · riesgo 0/5
- 2026-11-29 · SPE_004 · Latencia de respuesta aumentada: Sin revisar · riesgo 0/5
- 2026-11-29 · SPE_003 · Ecolalia: Sin revisar · riesgo 0/5
- 2026-11-29 · SPE_002 · Disartria: Sin revisar · riesgo 1/5
- 2026-11-29 · SPE_001 · Aprosodia: Sin revisar · riesgo 0/5
- 2026-11-29 · TALD_024 · Ruptura del pensamiento: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_023 · Rumiación: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_022 · Presión/agalopamiento de ideas: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_021 · Pobreza del habla: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_020 · Pobreza de pensamiento: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_019 · Pobreza de contenido del habla: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_018 · Pensamiento restringido: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_017 · Pensamiento inhibido: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_015 · Parafasia semántica: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_014 · Parafasia fonémica: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_012 · Neologismos: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_011 · Interferencia del pensamiento: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_009 · Habla manierista: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_007 · Disociación del pensamiento: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_006 · Disfunción de la iniciativa e intencionalidad: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_005 · Disfunción receptiva del lenguaje: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_004 · Disfunción expresiva del lenguaje: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_003 · Descarrilamiento: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_002 · Concretismo: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_001 · Bloqueo: Sin revisar · riesgo 1/5
- 2026-11-29 · THO_002 · Asociación por consonancia (clang): Cambió después de revisarse (última firma: Dr. Cesar Celada, 2026-11-29) · riesgo 0/5
- 2026-11-29 · TALD_013 · Para-respuesta / Crosstalk: Sin revisar · riesgo 1/5
- 2026-11-29 · TALD_008 · Glosomanía / Clanging: Sin revisar · riesgo 1/5
- 2026-11-29 · THO_010 · Tangencialidad: Sin revisar · riesgo 0/5
- 2026-11-29 · THO_009 · Perseveración: Sin revisar · riesgo 0/5
- 2026-11-29 · THO_008 · Paralogia: Sin revisar · riesgo 1/5
- 2026-11-29 · THO_007 · Incoherencia: Sin revisar · riesgo 2/5
- 2026-11-29 · THO_006 · Fuga de ideas: Sin revisar · riesgo 0/5
- 2026-11-29 · THO_004 · Circunstancialidad: Sin revisar · riesgo 0/5
- 2026-11-29 · THO_003 · Bloqueo del pensamiento: Sin revisar · riesgo 0/5
- 2026-11-29 · THO_002 · Asociación por consonancia (clang): Sin revisar · riesgo 0/5
- 2026-11-29 · THO_001 · Asociaciones laxas: Sin revisar · riesgo 0/5
- 2026-11-29 · THO_005 · Ensalada de palabras: Sin revisar · riesgo 0/5
- 2026-11-29 · AFF_036 · Ánimo elevado: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_035 · Ánimo depresivo: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_034 · Sentimientos impuestos: Sin revisar · riesgo 2/5
- 2026-11-29 · AFF_033 · Rigidez afectiva: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_032 · Raptus: Sin revisar · riesgo 2/5
- 2026-11-29 · AFF_031 · Pánico: Sin revisar · riesgo 2/5
- 2026-11-29 · AFF_030 · Perplejidad: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_028 · Miedo: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_027 · Manía: Sin revisar · riesgo 2/5
- 2026-11-29 · AFF_026 · Llaneza afectiva: Sin revisar · riesgo 0/5
- 2026-11-29 · AFF_025 · Labilidad afectiva: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_024 · Irritabilidad: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_022 · Incontinencia afectiva: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_021 · Incongruencia afectiva: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_020 · Hipotimia: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_019 · Hipomanía: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_018 · Fatiga emocional: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_017 · Eutimia: Sin revisar · riesgo 0/5
- 2026-11-29 · AFF_016 · Euforia: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_015 · Embotamiento afectivo: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_014 · Disforia: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_013 · Depresión: Sin revisar · riesgo 2/5
- 2026-11-29 · AFF_012 · Culpa patológica: Sin revisar · riesgo 2/5
- 2026-11-29 · AFF_011 · Atimia: Sin revisar · riesgo 2/5
- 2026-11-29 · AFF_010 · Aplanamiento afectivo: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_009 · Apatía: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_007 · Ansiedad: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_006 · Anhedonia: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_005 · Angustia: Sin revisar · riesgo 2/5
- 2026-11-29 · AFF_003 · Ambivalencia: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_002 · Alexitimia: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_001 · Afecto constreñido: Sin revisar · riesgo 1/5
- 2026-11-29 · AFF_008 · Ansiedad afectiva: Sin revisar · riesgo 1/5
- 2026-11-29 · PER_023 · Sonorización del pensamiento (Gedankenlautwerden): Sin revisar · riesgo 0/5
- 2026-11-29 · PER_022 · Sentido de presencia: Sin revisar · riesgo 1/5
- 2026-11-29 · PER_021 · Pseudoalucinación: Sin revisar · riesgo 1/5
- 2026-11-29 · PER_020 · Pareidolia: Sin revisar · riesgo 0/5
- 2026-11-29 · PER_019 · Palinopsia: Sin revisar · riesgo 0/5
- 2026-11-29 · PER_018 · Micropsia: Sin revisar · riesgo 0/5
- 2026-11-29 · PER_017 · Metamorfopsia: Sin revisar · riesgo 0/5
- 2026-11-29 · PER_016 · Macropsia: Sin revisar · riesgo 0/5
- 2026-11-29 · PER_015 · Imagen eidética: Sin revisar · riesgo 0/5
- 2026-11-29 · PER_014 · Ilusión: Sin revisar · riesgo 0/5
- 2026-11-29 · PER_013 · Flashback: Sin revisar · riesgo 2/5
- 2026-11-29 · PER_012 · Distorsión perceptiva visual: Sin revisar · riesgo 1/5
- 2026-11-29 · PER_011 · Alucinosis: Sin revisar · riesgo 1/5
- 2026-11-29 · PER_010 · Alucinación verdadera: Sin revisar · riesgo 2/5
- 2026-11-29 · PER_009 · Alucinación refleja: Sin revisar · riesgo 1/5
- 2026-11-29 · PER_008 · Alucinación funcional: Sin revisar · riesgo 1/5
- 2026-11-29 · PER_007 · Alucinación extracampina: Sin revisar · riesgo 1/5
- 2026-11-29 · PER_006 · Alucinaciones hipnopómpicas: Sin revisar · riesgo 0/5
- 2026-11-29 · PER_005 · Alucinaciones hipnagógicas: Sin revisar · riesgo 0/5
- 2026-11-29 · PER_004 · Alucinaciones cenestésicas: Sin revisar · riesgo 0/5
- 2026-11-29 · PER_003 · Alucinaciones auditivas dialogantes: Sin revisar · riesgo 0/5
- 2026-11-29 · PER_002 · Alucinaciones auditivas comentadoras: Sin revisar · riesgo 0/5
- 2026-11-29 · PER_001 · Acoasmas: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_031 · Síntomas positivos atenuados: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_030 · Síndrome de Fregoli: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_029 · Síndrome de Cotard: Sin revisar · riesgo 2/5
- 2026-11-28 · DEL_028 · Síndrome de Capgras: Sin revisar · riesgo 2/5
- 2026-11-28 · DEL_027 · Robo del pensamiento: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_026 · Revelación delirante (intuición delirante): Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_025 · Perplejidad delirante: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_024 · Interpretación delirante: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_023 · Intermetamorfosis: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_022 · Inserción del pensamiento: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_020 · Ideas de referencia: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_019 · Idea delirante de culpa: Sin revisar · riesgo 2/5
- 2026-11-28 · DEL_018 · Humor delirante (Wahnstimmung): Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_017 · Fenómenos de pasividad: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_016 · Erotomanía (Síndrome de Clérambault): Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_015 · Difusión del pensamiento: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_014 · Delirio somático monotemático: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_013 · Delirio referencial: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_012 · Delirio querulante: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_010 · Delirio primario (Jaspers): Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_009 · Delirio persecutorio: Sin revisar · riesgo 2/5
- 2026-11-28 · DEL_008 · Delirio místico-religioso de mandato: Sin revisar · riesgo 2/5
- 2026-11-28 · DEL_007 · Delirio grandioso: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_006 · Delirio de ruina/pobreza: Sin revisar · riesgo 2/5
- 2026-11-28 · DEL_005 · Delirio de infestación (Ekbom): Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_004 · Cristalización delirante: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_003 · Celotipia (Síndrome de Otelo): Sin revisar · riesgo 2/5
- 2026-11-28 · DEL_002 · BLIPS: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_001 · Apofanía: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_021 · Ideas sobrevaloradas: Sin revisar · riesgo 0/5
- 2026-11-28 · DEL_011 · Delirio primario (autóctono): Sin revisar · riesgo 0/5
- 2026-11-28 · AFF_023 · Ira: Sin revisar · riesgo 2/5
- 2026-11-28 · SNM_001 · Síndrome neuroléptico maligno: Sin revisar · riesgo 5/5
- 2026-11-28 · SER_001 · Síndrome serotoninérgico: Sin revisar · riesgo 5/5
- 2026-11-28 · RSK_008 · Riesgo de violencia hacia otros: Sin revisar · riesgo 5/5
- 2026-11-28 · RSK_007 · Intento suicida: Sin revisar · riesgo 5/5
- 2026-11-28 · RSK_006 · Ideación suicida: Sin revisar · riesgo 3/5
- 2026-11-28 · RSK_005 · Conducta suicida preparatoria: Sin revisar · riesgo 4/5
- 2026-11-28 · RSK_004 · Capacidad de colaboración para seguridad: Sin revisar · riesgo 4/5
- 2026-11-28 · RSK_003 · Autolesión no suicida (NSSI): Sin revisar · riesgo 3/5
- 2026-11-28 · RSK_002 · Acceso a medios letales: Sin revisar · riesgo 5/5
- 2026-11-28 · RSK_001 · Riesgo autolítico (general): Sin revisar · riesgo 3/5
- 2026-11-28 · MEM_025 · Sopor: Sin revisar · riesgo 4/5
- 2026-11-28 · MEM_011 · Delirium: Sin revisar · riesgo 3/5
- 2026-11-28 · CNS_002 · Coma: Sin revisar · riesgo 5/5
- 2026-11-28 · CAT_002 · Estupor catatónico: Sin revisar · riesgo 3/5
- 2026-11-28 · CAT_001 · Catatonia maligna: Sin revisar · riesgo 5/5
- 2026-11-28 · TALD_016 · Pensamiento enlentecido: Sin revisar · riesgo 1/5
- 2026-11-28 · TALD_010 · Habla presionada: Sin revisar · riesgo 1/5
- 2026-11-28 · MEM_016 · Fuga: Sin revisar · riesgo 2/5
