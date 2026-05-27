import React, { useState, useMemo, useEffect, useRef } from 'react';
import './NREMTQuestionBank.css';

// ── EMT Basic Question Bank (30 questions) ──────────────────────────────────
const emtQuestionDatabase = {
  'Airway & Breathing': [
    { id:'EB001', curriculum:'Airway & Breathing',
      scenario:'A 4-year-old boy is brought by his mother for sudden onset of stridor at rest. He is sitting upright and drooling. He became upset when you attempted to examine his mouth. Temperature is 38.9°C. He had a sore throat that started yesterday.',
      fluff:'The family ate pizza for dinner and the child has a mild peanut allergy.',
      options:[
        {letter:'A',text:'Perform a blind finger sweep to remove a possible foreign body',correct:false},
        {letter:'B',text:'Allow the child to remain in position of comfort, keep calm, transport urgently — suspected epiglottitis',correct:true},
        {letter:'C',text:'Apply a non-rebreather mask and lay the child flat to open the airway',correct:false},
        {letter:'D',text:'Administer oral glucose — the child may be hypoglycemic',correct:false}
      ],
      rationale:'Epiglottitis classic presentation: drooling, stridor, tripod position, fever, sore throat. Do NOT agitate. Transport calm in position of comfort.',
      trapAnswers:['A: Blind sweeps risk pushing swelling tissues together and completing the obstruction.'],
      keyPoints:'Epiglottitis: Do NOT examine, do NOT agitate, position of comfort, urgent transport, alert hospital.'
    },
    { id:'EB002', curriculum:'Airway & Breathing',
      scenario:'A 68-year-old female with COPD calls for shortness of breath. She is alert, SpO2 84% on 2L NC. Her lips are pursed and she is using accessory muscles. RR 28. She uses pursed-lip breathing at home and is chronically on home oxygen.',
      fluff:'She has three cats, lives on the third floor with no elevator, and smoked for 40 years before quitting.',
      options:[
        {letter:'A',text:'Withhold oxygen — COPD patients should not receive supplemental O2',correct:false},
        {letter:'B',text:'Apply a non-rebreather mask at 15 L/min immediately',correct:false},
        {letter:'C',text:'Titrate O2 via nasal cannula to achieve SpO2 88–92%, monitor closely for respiratory depression',correct:true},
        {letter:'D',text:'Perform bag-mask ventilation — SpO2 84% requires immediate positive pressure',correct:false}
      ],
      rationale:'COPD with SpO2 84% needs oxygen, but titrate carefully. Target 88–92% to avoid suppressing hypoxic drive. Start low flow and increase to target.',
      trapAnswers:['A: Never withhold O2 from a hypoxic patient — titrate, do not omit.','B: High-flow NRB can suppress drive and cause hypercarbia in severe COPD.'],
      keyPoints:'COPD hypoxia: Titrate O2 to SpO2 88–92%. Never withhold, never flood.'
    },
    { id:'EB003', curriculum:'Airway & Breathing',
      scenario:'You are ventilating an unresponsive adult with a BVM. Your partner notes that each time you squeeze the bag, the chest rises minimally and you feel significant resistance. SpO2 is dropping from 94% to 88%.',
      fluff:'The patient was found at the bottom of a staircase. It is 2:00 AM.',
      options:[
        {letter:'A',text:'Squeeze harder — the lungs need more force to open',correct:false},
        {letter:'B',text:'Reposition the airway (head-tilt/chin-lift or jaw thrust), check mask seal, reassess',correct:true},
        {letter:'C',text:'Stop ventilating and place an NPA only',correct:false},
        {letter:'D',text:'Begin chest compressions — resistance indicates cardiac arrest',correct:false}
      ],
      rationale:'Resistance + poor chest rise = mask seal failure, airway obstruction, or improper positioning. First step is always repositioning and seal check before escalating.',
      trapAnswers:['A: Forcing air causes gastric inflation and regurgitation — never squeeze harder without fixing the root cause.'],
      keyPoints:'BVM resistance: Reposition first. Check seal. Jaw thrust. Reassess. Escalate only if repositioning fails.'
    },
    { id:'EB004', curriculum:'Airway & Breathing',
      scenario:'An unresponsive 52-year-old male is found with snoring respirations. You want to insert an OPA. Which measurement correctly identifies the right size?',
      fluff:'He has tattoos on his arms, empty beer cans are nearby, and his cat is meowing.',
      options:[
        {letter:'A',text:'Measure from the center of the mouth to the angle of the jaw',correct:false},
        {letter:'B',text:'Measure from the corner of the mouth to the earlobe on the same side',correct:true},
        {letter:'C',text:'Measure from the earlobe to the center of the forehead',correct:false},
        {letter:'D',text:'Choose the largest OPA that fits between the teeth',correct:false}
      ],
      rationale:'OPA sizing: corner of mouth to earlobe on the same side. Too large pushes the epiglottis into the glottis; too small falls into the pharynx and provides no airway support.',
      trapAnswers:['D: The largest that fits is incorrect — it can push the epiglottis down and worsen the obstruction.'],
      keyPoints:'OPA size: corner of mouth to earlobe. Adults: insert upside down and rotate 180°. Children: insert directly with a tongue depressor.'
    },
    { id:'EB005', curriculum:'Airway & Breathing',
      scenario:'A 21-year-old male is found unconscious after an assault. He has bilateral periorbital bruising (raccoon eyes) and clear fluid draining from his nose. GCS is 9. He has a weak gag reflex.',
      fluff:'He was at a party. Friends say he was hit in the head. There are beer bottles nearby.',
      options:[
        {letter:'A',text:'Insert an NPA — it is safer than an OPA when a gag reflex is present',correct:false},
        {letter:'B',text:'Insert an OPA — he is unconscious enough that it will not trigger his gag reflex',correct:false},
        {letter:'C',text:'Apply jaw thrust and BVM ventilation as needed — avoid NPA with suspected basilar skull fracture',correct:true},
        {letter:'D',text:'No airway adjunct is needed — snoring respirations resolve on their own',correct:false}
      ],
      rationale:'Raccoon eyes and CSF rhinorrhea indicate basilar skull fracture. NPA insertion is contraindicated — the tube may pass through a cribriform plate fracture into the cranium. Use jaw thrust, suction, and BVM as needed.',
      trapAnswers:['A: NPA is contraindicated with suspected basilar skull fracture due to risk of intracranial insertion.'],
      keyPoints:'Basilar skull fracture (raccoon eyes, Battle\'s sign, CSF drainage) = NO NPA. Use jaw thrust + BVM. Alert receiving facility.'
    },
    { id:'EB006', curriculum:'Airway & Breathing',
      scenario:'You are ventilating an apneic 4-year-old with a pediatric BVM. What is the correct ventilation rate and tidal volume target?',
      fluff:'She was found at the bottom of the backyard pool. Her mother performed CPR before EMS arrived.',
      options:[
        {letter:'A',text:'10 breaths per minute with adult-volume compressions to ensure adequate oxygenation',correct:false},
        {letter:'B',text:'20 breaths per minute with just enough volume to produce visible chest rise',correct:true},
        {letter:'C',text:'30 breaths per minute with maximum bag compression for fast oxygenation',correct:false},
        {letter:'D',text:'6 breaths per minute to prevent CO2 buildup',correct:false}
      ],
      rationale:'Pediatric ventilation: approximately 20 breaths/min for a child. Volume: just enough for visible chest rise (~6–7 mL/kg). Over-ventilation causes gastric inflation, impedes venous return, and triggers vagal bradycardia.',
      trapAnswers:['A: Adult volumes cause barotrauma and gastric inflation in small children.','C: 30 breaths/min causes auto-PEEP and severely impedes cardiac output.'],
      keyPoints:'Pediatric BVM: rate 20/min child, 25–30/min infant. Volume = visible chest rise only. Never fully compress the bag.'
    },
  ],
  'Trauma': [
    { id:'ET001', curriculum:'Trauma',
      scenario:'A 16-year-old male fell from his bicycle at 20 mph without a helmet. He is confused (GCS 12), has a large scalp laceration with active bleeding, and reports neck pain. BP 118/76, HR 92, RR 16.',
      fluff:'He was riding to school and was wearing a backpack. His phone is cracked.',
      options:[
        {letter:'A',text:'Control bleeding only — spinal precautions are not indicated without paralysis',correct:false},
        {letter:'B',text:'Control scalp bleeding with direct pressure, apply cervical collar, spinal motion restriction, transport',correct:true},
        {letter:'C',text:'The patient is confused — begin CPR for possible cardiac arrest',correct:false},
        {letter:'D',text:'Transport immediately without cervical collar — it restricts airway',correct:false}
      ],
      rationale:'Significant MOI (20 mph, no helmet) + neck pain + altered LOC = spinal precautions indicated. Control hemorrhage with direct pressure simultaneously.',
      trapAnswers:['A: Paralysis is a LATE sign of cord injury — do not wait for it before applying precautions.'],
      keyPoints:'Spinal MOI + neck pain + AMS = cervical collar + SMR. Hemorrhage control is concurrent, not sequential.'
    },
    { id:'ET002', curriculum:'Trauma',
      scenario:'A 30-year-old female has a deep laceration to her left thigh from a table saw. Blood is spurting in pulses with each heartbeat. Direct pressure has been applied for 3 minutes without controlling the hemorrhage.',
      fluff:'She is a carpenter, the workshop is clean, and her tetanus is up to date.',
      options:[
        {letter:'A',text:'Continue direct pressure indefinitely — tourniquets cause permanent nerve damage',correct:false},
        {letter:'B',text:'Apply a tourniquet 2–3 inches above the wound, note the time, transport rapidly',correct:true},
        {letter:'C',text:'Apply a pressure dressing over the wound and elevate the extremity',correct:false},
        {letter:'D',text:'Pack the wound with gauze and apply a figure-8 bandage',correct:false}
      ],
      rationale:'Pulsatile (arterial) bleeding not controlled by direct pressure in 3 minutes = tourniquet. Tourniquet is now first-line for limb arterial hemorrhage. Note time applied.',
      trapAnswers:['A: Modern evidence strongly supports tourniquet use. Risk of limb loss from not applying far outweighs tourniquet complications.'],
      keyPoints:'Arterial limb hemorrhage not controlled in 3 min = tourniquet. 2–3 inches above wound. Note time. Rapid transport.'
    },
    { id:'ET003', curriculum:'Trauma',
      scenario:'A 50-year-old restrained male driver was in a T-bone collision at 40 mph. He has left-sided chest pain worse with breathing. Breath sounds are decreased on the left with dullness to percussion. BP 102/70, HR 118, SpO2 91%.',
      fluff:'He drinks socially and recently changed jobs. The other car\'s driver is uninjured.',
      options:[
        {letter:'A',text:'Needle decompress the left chest — this is a tension pneumothorax',correct:false},
        {letter:'B',text:'High-flow oxygen via non-rebreather mask, rapid packaging, transport to trauma center — suspected hemothorax',correct:true},
        {letter:'C',text:'Apply a pressure bandage to the chest and administer fluids',correct:false},
        {letter:'D',text:'Perform a thorough secondary survey before any treatment',correct:false}
      ],
      rationale:'Dullness to percussion = hemothorax (blood, not air). Tension pneumothorax causes hyperresonance + tracheal deviation + JVD — not dullness. EMT treatment is high-flow O2 and rapid transport; definitive care is chest tube in ED. Needle decompression is ALS/paramedic scope.',
      trapAnswers:['A: Needle decompression is NOT in EMT scope. Also, dullness on percussion indicates hemothorax, not tension pneumo.'],
      keyPoints:'Hemothorax: dull percussion, O2, rapid transport. Tension PTX: hyperresonant + JVD + tracheal deviation = ALS needle decompression (not EMT scope).'
    },
    { id:'ET004', curriculum:'Trauma',
      scenario:'You find a 24-year-old male with a stab wound to the right chest. Air is audible moving through the wound with each breath. He is alert, RR 22, SpO2 91%.',
      fluff:'He was stabbed during an argument outside a bar. He smells of alcohol. The knife is not present.',
      options:[
        {letter:'A',text:'Apply an occlusive dressing sealed on all four sides immediately',correct:false},
        {letter:'B',text:'Apply a vented occlusive dressing sealed on three sides (or use a commercial vented chest seal)',correct:true},
        {letter:'C',text:'Pack the wound with gauze to stop air movement',correct:false},
        {letter:'D',text:'Leave the wound open — sealing it can cause more harm than the open wound',correct:false}
      ],
      rationale:'Open chest wound (sucking chest wound): apply a 3-sided (vented) occlusive dressing. The unsealed side allows air to escape on exhalation, preventing tension pneumothorax buildup. A 4-sided seal traps air and can convert an open pneumothorax to a fatal tension pneumo.',
      trapAnswers:['A: A 4-sided seal traps air and can cause tension pneumothorax — potentially fatal.'],
      keyPoints:'Sucking chest wound: 3-sided vented occlusive dressing. Monitor for tension pneumo development. Transport rapidly.'
    },
    { id:'ET005', curriculum:'Trauma',
      scenario:'A 32-year-old female fell from a horse and has mid-shaft right thigh pain, swelling, and deformity. She cannot bear weight. Distal pulse, motor, and sensation are intact.',
      fluff:'She was competing in an equestrian event. The horse is uninjured. The weather is cold.',
      options:[
        {letter:'A',text:'Immobilize in position of deformity on a long spine board without traction',correct:false},
        {letter:'B',text:'Straighten the leg manually and apply a rigid splint in the straight position',correct:false},
        {letter:'C',text:'Apply a traction splint, checking pulse/motor/sensation before and after application',correct:true},
        {letter:'D',text:'Splint in position found without traction — traction worsens femur fractures',correct:false}
      ],
      rationale:'Mid-shaft femur fracture with intact neurovascular status = traction splint. Traction reduces blood loss (the thigh can hold 1–1.5 L), decreases pain, and relieves muscle spasm. Check PMS before and after. Contraindicated if: hip, knee, or ankle is also injured; open fracture at the site; or partial amputation.',
      trapAnswers:['D: Femur fractures require traction to reduce spasm, pain, and hemorrhage — splinting without traction is inadequate.'],
      keyPoints:'Mid-shaft femur fracture = traction splint. Check PMS before and after. Contraindications: hip/knee/ankle injury, open fracture at site, partial amputation.'
    },
    { id:'ET006', curriculum:'Trauma',
      scenario:'A 27-year-old male motorcyclist has a large abdominal laceration with bowel protruding from the wound. The bowel appears dry. BP 96/64, HR 128.',
      fluff:'He was not wearing a helmet. The road surface is gravel. It is 88°F outside.',
      options:[
        {letter:'A',text:'Gently replace the bowel into the abdominal cavity and apply a dry sterile dressing',correct:false},
        {letter:'B',text:'Cover the bowel with a moist sterile dressing and occlusive covering — do not replace — transport urgently',correct:true},
        {letter:'C',text:'Apply firm direct pressure over the evisceration to control any internal bleeding',correct:false},
        {letter:'D',text:'Apply a dry sterile dressing — moisture causes infection in abdominal wounds',correct:false}
      ],
      rationale:'Evisceration: NEVER replace bowel in the field. Cover with a moist sterile dressing (saline-soaked gauze) covered by an occlusive wrap to keep the bowel moist and warm. Dry dressings cause bowel desiccation. Direct pressure on exposed bowel causes strangulation. Transport urgently — surgical emergency.',
      trapAnswers:['A: Replacing eviscerated bowel risks introducing infection and causing further organ damage.','C: Pressure on exposed bowel causes strangulation and perforation.'],
      keyPoints:'Evisceration: moist sterile dressing + occlusive cover. Never replace. Never apply pressure. Urgent transport.'
    },
  ],
  'Medical Emergencies': [
    { id:'EM001', curriculum:'Medical Emergencies',
      scenario:'A 72-year-old male is found confused by his wife. He is diaphoretic, pale, and trembling. He takes insulin for type 2 diabetes. Blood glucose is 42 mg/dL. He is conscious but unable to follow commands reliably.',
      fluff:'He watched the game last night and skipped breakfast because he was not hungry.',
      options:[
        {letter:'A',text:'Administer oral glucose gel — place under his tongue',correct:false},
        {letter:'B',text:'Rub oral glucose inside his cheek mucosa if gag reflex intact, transport for ALS if unresponsive',correct:true},
        {letter:'C',text:'Give insulin — he took his insulin and his glucose is low from over-medication',correct:false},
        {letter:'D',text:'Place in recovery position and monitor — hypoglycemia resolves on its own',correct:false}
      ],
      rationale:'Confused patient with BG 42 = severe hypoglycemia. If conscious with intact gag, oral glucose via mucosa absorption is appropriate. If unresponsive, IV dextrose required.',
      trapAnswers:['A: Do NOT place oral glucose in mouth if patient cannot protect airway — aspiration risk.','C: Never give insulin to a hypoglycemic patient.'],
      keyPoints:'EMT Hypoglycemia: Alert = oral glucose by mouth. Confused/intact gag = buccal glucose gel. Unresponsive = ALS or transport — IV D50W is NOT EMT scope.'
    },
    { id:'EM002', curriculum:'Medical Emergencies',
      scenario:'A 55-year-old female calls for "the worst headache of my life." It started suddenly while she was gardening 20 minutes ago. She has no prior history of migraines. BP 188/110. She is alert, GCS 15, no focal deficits.',
      fluff:'She gardens every morning and drinks two cups of coffee daily. Her husband called 911.',
      options:[
        {letter:'A',text:'Administer aspirin — this is likely a hypertensive headache',correct:false},
        {letter:'B',text:'Rapid transport, position of comfort, do NOT lower BP in the field — treat as subarachnoid hemorrhage until proven otherwise',correct:true},
        {letter:'C',text:'Reassure her — this is tension headache from gardening exertion',correct:false},
        {letter:'D',text:'Administer nitroglycerin for the elevated blood pressure',correct:false}
      ],
      rationale:'Thunderclap headache (worst ever, sudden onset) = SAH until CT proves otherwise. Do NOT lower BP in field. Aspirin contraindicated (could worsen hemorrhage). Rapid transport.',
      trapAnswers:['A: Aspirin is contraindicated if hemorrhagic stroke is possible — can increase bleeding.'],
      keyPoints:'Thunderclap headache = SAH until proven otherwise. No aspirin, no BP lowering in field, rapid transport.'
    },
    { id:'EM003', curriculum:'Medical Emergencies',
      scenario:'A 19-year-old male has been stung by a bee. He reports hives over his chest, throat tightness, and difficulty swallowing. BP 88/56, HR 138. He has no known allergies. SpO2 94%.',
      fluff:'He was mowing the lawn, it is a hot day, and his parents are at work.',
      options:[
        {letter:'A',text:'Administer diphenhydramine IV only — antihistamines are first-line for allergic reaction',correct:false},
        {letter:'B',text:'Epinephrine auto-injector 0.3 mg IM to the anterolateral thigh, high-flow O2, transport',correct:true},
        {letter:'C',text:'Apply ice to the sting site and monitor vital signs',correct:false},
        {letter:'D',text:'Administer albuterol nebulizer for throat tightness',correct:false}
      ],
      rationale:'Anaphylaxis (multi-system involvement + shock): epinephrine IM is the ONLY first-line treatment. Diphenhydramine and steroids are adjuncts — they do not reverse anaphylactic shock.',
      trapAnswers:['A: Diphenhydramine takes 30+ min and does not reverse airway swelling or shock.'],
      keyPoints:'EMT Anaphylaxis: epinephrine auto-injector 0.3mg IM first. High-flow O2. Transport. EMTs use auto-injectors — NOT draw-up syringes. Every second without epi risks airway closure.'
    },
    { id:'EM004', curriculum:'Medical Emergencies',
      scenario:'A 65-year-old male collapses at a restaurant. He is unresponsive, apneic, and pulseless. An AED is present nearby. What is the correct immediate sequence of actions?',
      fluff:'He was celebrating his birthday with family. He had a large meal and two glasses of wine. His wife is calling his name.',
      options:[
        {letter:'A',text:'Call for help, begin CPR immediately, attach AED as soon as it arrives and follow its prompts',correct:true},
        {letter:'B',text:'Apply the AED first before starting CPR — shocking restores rhythm fastest',correct:false},
        {letter:'C',text:'Check for a DNR order before initiating CPR',correct:false},
        {letter:'D',text:'Begin CPR for 5 full cycles first, then apply the AED',correct:false}
      ],
      rationale:'Cardiac arrest: Call → CPR immediately → AED as soon as available. CPR first maintains perfusion until the AED arrives. The AED should be applied as soon as it is available, not after a fixed number of cycles. Waiting to find a DNR wastes time in a witnessed arrest.',
      trapAnswers:['B: AED without prior CPR is inferior — CPR perfuses the myocardium and makes the heart receptive to defibrillation.','D: Waiting 5 cycles to apply AED delays the most effective treatment for VF/VT.'],
      keyPoints:'Cardiac arrest: CPR immediately → AED as soon as available. Push hard (2–2.4 in), push fast (100–120/min). Minimize interruptions.'
    },
    { id:'EM005', curriculum:'Medical Emergencies',
      scenario:'A 72-year-old male presents with sudden left arm weakness and slurred speech onset 40 minutes ago. He is alert. BP 182/104, HR 82. Blood glucose is 104 mg/dL.',
      fluff:'He took his blood pressure medication this morning. He had scrambled eggs for breakfast.',
      options:[
        {letter:'A',text:'Administer aspirin 324 mg — this is likely ischemic stroke and aspirin reduces clot extension',correct:false},
        {letter:'B',text:'Note the last known well time, transport rapidly to a stroke center, do not administer aspirin',correct:true},
        {letter:'C',text:'Administer oral glucose — even a blood glucose of 104 can cause focal neurological symptoms',correct:false},
        {letter:'D',text:'Lower the BP with nitroglycerin — hypertension worsens stroke outcomes',correct:false}
      ],
      rationale:'Stroke: rapid transport, document last known well time (critical for tPA eligibility window), normal glucose rules out hypoglycemia. Do NOT give aspirin — hemorrhagic stroke cannot be ruled out without CT. Do NOT lower BP in the field — it reduces perfusion to the ischemic penumbra.',
      trapAnswers:['A: Aspirin in hemorrhagic stroke increases fatal bleeding — never give aspirin until CT rules out hemorrhage.','D: Lowering BP in stroke reduces cerebral perfusion and worsens outcomes.'],
      keyPoints:'Stroke: time is brain. Note last known well time. Rapid transport to stroke center. NO aspirin. NO BP lowering.'
    },
    { id:'EM006', curriculum:'Medical Emergencies',
      scenario:'A 17-year-old female with known epilepsy is actively seizing in her bedroom. The seizure has lasted 3 minutes. She is on the floor, her airway appears clear, and she is breathing.',
      fluff:'Her medication bottles are on the desk. She has a poster of her favorite band on the wall.',
      options:[
        {letter:'A',text:'Place a padded tongue depressor between her teeth to prevent tongue injury',correct:false},
        {letter:'B',text:'Protect her from injury, do not restrain, position in recovery position when seizing stops, transport',correct:true},
        {letter:'C',text:'Restrain her arms and legs firmly to prevent injury during the seizure',correct:false},
        {letter:'D',text:'Administer oral glucose immediately — she may be having a hypoglycemic seizure',correct:false}
      ],
      rationale:'Active seizure: protect from injury, do NOT insert anything into the mouth (broken teeth, aspiration risk), do NOT forcibly restrain (causes fractures). After seizure: recovery position, O2, check glucose, transport. Oral glucose cannot be given safely during active seizure.',
      trapAnswers:['A: Tongue depressors cause broken teeth, lacerations, and aspiration of fragments.','C: Forcible restraint during seizure causes fractures and soft tissue injury.'],
      keyPoints:'Active seizure: protect, do not restrain, nothing in mouth. Post-ictal: recovery position, O2, check glucose, transport.'
    },
    { id:'EM007', curriculum:'Medical Emergencies',
      scenario:'A 54-year-old male reports crushing substernal chest pain radiating to his left arm for 25 minutes. He is diaphoretic. BP 138/88, HR 98, SpO2 96%. No known drug allergies, no GI bleeding history.',
      fluff:'He was working in his office. He mentions high stress at work lately. He ate lunch 2 hours ago.',
      options:[
        {letter:'A',text:'Administer aspirin 324 mg chewed, O2 only if SpO2 below 94%, position of comfort, rapid transport',correct:true},
        {letter:'B',text:'Aspirin is a paramedic medication — withhold it and wait for ALS to arrive before transporting',correct:false},
        {letter:'C',text:'Administer nitroglycerin 0.4 mg sublingual immediately from your protocol stock',correct:false},
        {letter:'D',text:'Transport without treatment — prehospital medications are not helpful for chest pain',correct:false}
      ],
      rationale:'EMT ACS protocol: aspirin 324 mg CHEWED (not swallowed whole — chewing speeds absorption). Aspirin IS EMT scope. O2 only if SpO2 <94% — hyperoxia worsens myocardial injury in normoxic patients. Nitroglycerin from EMT stock is not standard EMT scope; requires ALS-level criteria.',
      trapAnswers:['B: Aspirin for ACS IS in EMT scope of practice. Withholding it delays evidence-based treatment.','C: Nitroglycerin from EMT stock is not standard EMT scope — requires specific protocol authorization.'],
      keyPoints:'EMT ACS: aspirin 324 mg CHEWED, O2 only if SpO2 <94%, position of comfort, transport. Aspirin IS EMT scope. Nitro from stock is NOT.'
    },
    { id:'EM008', curriculum:'Medical Emergencies',
      scenario:'A 28-year-old male is found unresponsive in a parking lot. RR is 4 and very shallow. Pupils are 1 mm bilaterally and non-reactive. BP 88/60. Bystanders saw him inject something.',
      fluff:'He is wearing jeans and a t-shirt. It is 58°F outside. His phone shows several missed calls.',
      options:[
        {letter:'A',text:'Begin BVM ventilation immediately; administer intranasal naloxone if in your EMT protocol',correct:true},
        {letter:'B',text:'Start chest compressions — a respiratory rate of 4 indicates cardiac arrest',correct:false},
        {letter:'C',text:'Place in recovery position and monitor his respiratory rate',correct:false},
        {letter:'D',text:'Administer oral glucose — he may be hypoglycemic with pinpoint pupils',correct:false}
      ],
      rationale:'Opioid overdose: pinpoint pupils + respiratory depression + suspected injection = classic presentation. BVM ventilation is the immediate priority. Many EMT protocols include intranasal naloxone. RR of 4 is severe respiratory failure — NOT cardiac arrest (pulse is present). Recovery position is inadequate for RR of 4.',
      trapAnswers:['B: RR of 4 with a palpable pulse is NOT cardiac arrest. Starting compressions on a patient with a pulse is harmful.','C: RR of 4 = respiratory failure — recovery position does not correct hypoventilation.'],
      keyPoints:'Opioid OD: BVM first. Naloxone IN if in protocol. Watch for re-narcotization — naloxone wears off in 30–90 min.'
    },
  ],
  'Patient Assessment': [
    { id:'EA001', curriculum:'Patient Assessment',
      scenario:'You arrive at the scene of a reported assault. Bystanders are shouting and appear agitated. A male is lying on the ground 10 feet from the entrance of a bar. Two individuals nearby are arguing loudly.',
      fluff:'It is 11:30 PM on a Friday. The bar has neon signs and there is loud music.',
      options:[
        {letter:'A',text:'Rush to the patient — every second counts in trauma',correct:false},
        {letter:'B',text:'Stage away from the scene and request law enforcement before approaching',correct:true},
        {letter:'C',text:'Approach the patient quickly while your partner watches the crowd',correct:false},
        {letter:'D',text:'Drive the ambulance closer to shield yourself and approach from behind it',correct:false}
      ],
      rationale:'Scene safety is always the first priority. An unsafe scene is never entered. Stage and request law enforcement. A dead paramedic helps no one.',
      trapAnswers:['A: Scene safety ALWAYS before patient care. A second victim (you) creates a multi-casualty incident.'],
      keyPoints:'Scene safety → request LE → stage → approach only when cleared. Your safety is non-negotiable.'
    },
    { id:'EA002', curriculum:'Patient Assessment',
      scenario:'You are assessing a 44-year-old male who called for chest pain. He rates it 8/10, onset was 20 minutes ago while watching TV, no radiation, no nausea. BP 142/88, HR 88, RR 16, SpO2 97%. No past cardiac history. 12-lead: normal sinus rhythm, no ST changes.',
      fluff:'He recently lost his job and is under stress. He ate a large meal 2 hours ago.',
      options:[
        {letter:'A',text:'This is anxiety — reassure and offer transport if he wants',correct:false},
        {letter:'B',text:'Treat as ACS: aspirin 324 mg chewed (no allergy, no contraindications), O2 if SpO2 below 94%, position of comfort, transport',correct:true},
        {letter:'C',text:'Normal ECG rules out heart attack — transport non-emergently',correct:false},
        {letter:'D',text:'Administer nitroglycerin immediately for chest pain relief',correct:false}
      ],
      rationale:'Chest pain is a cardiac emergency until proven otherwise. EMT protocol: aspirin 324 mg chewed, O2 if SpO2 below 94%, position of comfort, transport. IV access and 12-lead monitoring are ALS/AEMT scope — do not delay transport waiting for ALS.',
      trapAnswers:['C: 50% of MIs show no ST elevation initially (NSTEMI). Normal ECG never clears chest pain.','D: Nitroglycerin requires ALS criteria or the patient\'s own prescription with specific eligibility.'],
      keyPoints:'EMT chest pain: aspirin 324 mg chewed, O2 if SpO2 <94%, position of comfort, transport. IV and 12-lead = ALS scope, NOT EMT.'
    },
    { id:'EA003', curriculum:'Patient Assessment',
      scenario:'A 38-year-old female was in a low-speed rear-end collision. She is alert, oriented, and denies pain. She refuses transport and signs the AMA form. What must be thoroughly documented?',
      fluff:'She is a lawyer and is late for a court appearance. She says she feels completely fine.',
      options:[
        {letter:'A',text:'Document that the patient signed the refusal form — that is all that is required',correct:false},
        {letter:'B',text:'Document patient competence, specific risks explained, patient\'s understanding, and return precautions given',correct:true},
        {letter:'C',text:'Transport her against her will — she may have delayed injury onset and does not understand the risk',correct:false},
        {letter:'D',text:'Have her sign a liability waiver — that fully protects your agency from lawsuits',correct:false}
      ],
      rationale:'Informed refusal requires documentation of: patient competence (A&O x4), specific risks explained (delayed injury, paralysis, death), patient understands and acknowledges those risks, and return instructions given (call 911 if symptoms develop). Offer transport again before leaving.',
      trapAnswers:['C: A competent adult has the legal right to refuse treatment and transport. Transporting without consent is battery.'],
      keyPoints:'AMA documentation: confirm competence, explain specific risks, confirm understanding, give return instructions, offer transport again, get signature, document thoroughly.'
    },
    { id:'EA004', curriculum:'Patient Assessment',
      scenario:'You arrive to find an unresponsive 50-year-old male slumped in a chair. After establishing unresponsiveness and activating your partner, what is the correct primary survey sequence for a patient in cardiac arrest?',
      fluff:'His wife says he was fine an hour ago. The house is clean and tidy. No medications are visible.',
      options:[
        {letter:'A',text:'Airway → Breathing → Circulation (A-B-C): the original and still correct sequence',correct:false},
        {letter:'B',text:'Circulation → Airway → Breathing (C-A-B): begin compressions first if pulseless',correct:true},
        {letter:'C',text:'Check pupils → assess vital signs → determine LOC',correct:false},
        {letter:'D',text:'Identify cause → call medical direction → begin treatment',correct:false}
      ],
      rationale:'Current AHA/NREMT guidelines: C-A-B for cardiac arrest. Compressions first restores minimal perfusion to the myocardium and brain before airway management. The old A-B-C sequence has been replaced for cardiac arrest. For a patient with a pulse, a full primary survey (A-B-C-D-E) applies.',
      trapAnswers:['A: A-B-C is outdated for cardiac arrest. The 2010 AHA guideline change to C-A-B reflects that compressions take priority over airway in pulseless adults.'],
      keyPoints:'Unresponsive: check responsiveness → call for help → check pulse → if absent: C-A-B. If pulse present: A-B-C-D-E primary survey.'
    },
    { id:'EA005', curriculum:'Patient Assessment',
      scenario:'A 2-year-old girl is brought in by parents concerned she "is not acting right." She is quiet, avoids eye contact, and stares blankly. Her skin is mottled and cool. RR 44, HR 172. She does not cry when you touch her.',
      fluff:'She has had a fever and runny nose for 2 days. She ate a few crackers this morning.',
      options:[
        {letter:'A',text:'This is normal behavior for a shy toddler — reassure the parents and monitor',correct:false},
        {letter:'B',text:'Critical pediatric patient — mottled skin, tachycardia, tachypnea, and altered appearance indicate a shock state requiring immediate oxygen and transport',correct:true},
        {letter:'C',text:'Administer oral glucose and monitor — the fever may be causing the altered behavior',correct:false},
        {letter:'D',text:'Perform a complete head-to-toe exam before making any treatment decisions',correct:false}
      ],
      rationale:'Pediatric Assessment Triangle: Appearance (abnormal — avoids gaze, no cry to stimuli), Work of Breathing (tachypnea RR 44), Circulation (mottled, cool skin). ANY abnormality = potentially critical. This pattern is consistent with septic shock or severe dehydration. Urgent O2 and transport.',
      trapAnswers:['A: Mottling in a toddler is NEVER normal — it indicates severe circulatory compromise and is a medical emergency.'],
      keyPoints:'Pediatric Assessment Triangle: Appearance + Work of Breathing + Circulation to skin. Mottling = circulatory emergency. Any PAT abnormality = urgent.'
    },
  ],
  'Special Populations': [
    { id:'ES001', curriculum:'Special Populations',
      scenario:'You respond to a 34-year-old female, 39 weeks pregnant, reporting the urge to push. You visualize crowning at the perineum. Transport time to the hospital is 20 minutes. What do you do?',
      fluff:'This is her second pregnancy. Her husband is at home and very anxious.',
      options:[
        {letter:'A',text:'Load immediately and transport — delivery should only occur in a hospital',correct:false},
        {letter:'B',text:'Prepare for field delivery: control the infant\'s head without pulling, support the body, clear the airway, dry and stimulate the infant',correct:true},
        {letter:'C',text:'Have the mother cross her legs and hold the delivery until reaching the hospital',correct:false},
        {letter:'D',text:'Apply upward pressure on the presenting part to delay delivery during transport',correct:false}
      ],
      rationale:'Crowning = imminent delivery. Transport when delivery is imminent is dangerous — delivery will occur in the ambulance without proper support. Control the head (do not pull), allow delivery, clear the airway, dry and stimulate. Clamp and cut cord after pulsations stop.',
      trapAnswers:['A: Transporting during crowning means delivery occurs in the ambulance without proper positioning or support.','C: Crossing legs is ineffective, unsafe, and can cause cord compression.'],
      keyPoints:'Crowning = deliver in field. Control head (do not pull), support delivery, clear airway, dry + stimulate. Cord: clamp + cut after pulsations stop.'
    },
    { id:'ES002', curriculum:'Special Populations',
      scenario:'An 18-month-old male had a febrile seizure lasting 90 seconds. He is now postictal, temperature 39.6°C. His parents are very anxious.',
      fluff:'He has been pulling at his ears for 2 days. His parents give him Tylenol at home.',
      options:[
        {letter:'A',text:'Febrile seizures are benign and common — no transport is needed at this age',correct:false},
        {letter:'B',text:'Assess ABCs, recovery position, O2, check blood glucose, transport for evaluation',correct:true},
        {letter:'C',text:'Administer an antipyretic to lower the fever before deciding on transport',correct:false},
        {letter:'D',text:'Wait 15 minutes to reassess — he is post-ictal and will return to baseline',correct:false}
      ],
      rationale:'All seizures in children require transport for evaluation — you cannot rule out meningitis, CNS infection, or severe metabolic causes in the field. EMTs do not administer antipyretics. Post-ictal management: recovery position, O2, blood glucose check, transport.',
      trapAnswers:['A: Even "typical" febrile seizures require hospital evaluation — you cannot safely exclude serious causes prehospitally.','C: Antipyretics are not in EMT prehospital scope.'],
      keyPoints:'Febrile seizure: transport ALWAYS. Recovery position, O2, glucose check. Cannot rule out meningitis or serious cause in the field.'
    },
  ],
  'EMS Operations': [
    { id:'EO001', curriculum:'EMS Operations',
      scenario:'You arrive at a building collapse with 14 patients. Using the START triage system, which patient gets the HIGHEST priority (Red/Immediate) tag?',
      fluff:'It is a cloudy Thursday afternoon. Onlookers have gathered at the perimeter.',
      options:[
        {letter:'A',text:'An ambulatory male walking around holding his wrist',correct:false},
        {letter:'B',text:'An unconscious female with no respirations after repositioning her airway',correct:false},
        {letter:'C',text:'A conscious female with RR 28, capillary refill of 3 seconds, unable to follow commands',correct:true},
        {letter:'D',text:'An unresponsive male with agonal respirations and no radial pulse',correct:false}
      ],
      rationale:'START triage: Walking = Minor (Green). Unconscious + no respirations after repositioning = Expectant (Black). RR 28 + cap refill >2 sec + altered commands = Immediate (Red) — survivable with immediate intervention. Agonal + no radial pulse = Expectant (Black) in true MCI.',
      trapAnswers:['D: Agonal respirations + no radial pulse = Expectant (Black) in MCI — resources cannot be used here.','B: No respirations even after repositioning = Black, not Red. If respirations returned, it would be Red.'],
      keyPoints:'START: Walk = Green. RR >30 or <10 = Red. Cap refill >2s = Red. Cannot follow commands = Red. No breath after reposition = Black.'
    },
    { id:'EO002', curriculum:'EMS Operations',
      scenario:'You are first on scene at a warehouse chemical spill. Vapor is rising from the building. Three workers are staggering toward you, coughing and confused. What is your first action?',
      fluff:'The warehouse stores agricultural chemicals. It is a Tuesday afternoon.',
      options:[
        {letter:'A',text:'Rush in to retrieve the workers — they are nearly at your position',correct:false},
        {letter:'B',text:'Don your SCBA and enter — you have HazMat Operations training',correct:false},
        {letter:'C',text:'Stage upwind and uphill, establish ICS, call for HazMat team, do not enter the hot zone',correct:true},
        {letter:'D',text:'Park 100 feet away — that is the universal HazMat safety perimeter for all chemicals',correct:false}
      ],
      rationale:'HazMat: stage upwind, uphill, upstream. Never enter the hot zone without chemical-specific PPE and HazMat Technician training. EMT HazMat Awareness/Operations does not authorize hot zone entry with unknown chemicals. A contaminated EMT becomes a second victim. Your role is ICS and scene management.',
      trapAnswers:['A: Entering without PPE turns you into a second victim and adds to the casualty count.','B: Operations-level training does not authorize entry into a hot zone with unknown chemicals.'],
      keyPoints:'HazMat: upwind + uphill + upstream. No hot zone entry. Establish ICS. Await HazMat Technician team. Decontaminate victims before treating.'
    },
  ],
};

// ── AEMT Question Bank (30 questions) ──────────────────────────────────────
const aemtQuestionDatabase = {
  'IV & Fluid Therapy': [
    { id:'AE001', curriculum:'IV & Fluid Therapy',
      scenario:'You establish a large-bore IV in a 70-year-old male in decompensated heart failure. He is in respiratory distress with pulmonary edema, SpO2 88% on high-flow O2. Your protocol calls for furosemide IV. What is the highest priority before administering?',
      fluff:'He takes furosemide at home and lives in a third-floor apartment.',
      options:[
        {letter:'A',text:'Confirm IV patency by flushing with normal saline and checking for infiltration',correct:true},
        {letter:'B',text:'Draw blood cultures before administering any medication',correct:false},
        {letter:'C',text:'Confirm the patient has not eaten in 4 hours',correct:false},
        {letter:'D',text:'Administer furosemide IM if IV not confirmed',correct:false}
      ],
      rationale:'Before every IV medication: confirm patency, check for infiltration, ensure proper site. Furosemide infiltration causes tissue damage. IM furosemide is not standard prehospital practice.',
      trapAnswers:['B: Blood cultures are hospital-level care and irrelevant here.'],
      keyPoints:'Before every IV drug: flush, confirm patency, check for infiltration. Especially for vesicant or diuretic medications.'
    },
    { id:'AE002', curriculum:'IV & Fluid Therapy',
      scenario:'A 35-year-old male has lost significant blood from a femoral artery laceration now controlled by tourniquet. BP 78/52, HR 148. He is confused. You have one 18G IV. Your protocol allows 1L fluid bolus for hemorrhagic shock. After 500 mL, BP improves to 92/60, HR 132.',
      fluff:'He was cutting metal at a fabrication shop. His wife is driving behind the ambulance.',
      options:[
        {letter:'A',text:'Continue the full 1L bolus regardless of response — he needs more volume',correct:false},
        {letter:'B',text:'Reassess after 500 mL improvement — continue fluid cautiously, titrate to BP 80–90 systolic for hemorrhagic shock (permissive hypotension)',correct:true},
        {letter:'C',text:'Stop all fluids — he is responding, no more needed',correct:false},
        {letter:'D',text:'Administer a second liter of NS — he is still tachycardic',correct:false}
      ],
      rationale:'Permissive hypotension in penetrating/hemorrhagic trauma: target SBP 80–90 to avoid diluting clotting factors and increasing bleeding pressure. Reassess after each bolus.',
      trapAnswers:['A: Aggressive crystalloid in trauma worsens coagulopathy and outcomes — titrate.'],
      keyPoints:'Hemorrhagic shock: permissive hypotension SBP 80–90. Reassess after each 250–500 mL bolus. Stop if patient stabilizes.'
    },
    { id:'AE003', curriculum:'IV & Fluid Therapy',
      scenario:'You attempt IO access on a 6-year-old in cardiac arrest. You place the IO in the proximal tibia and confirm placement with the flush. You begin administering epinephrine. Two minutes later, the leg below the IO site appears swollen and the skin is tense.',
      fluff:'The child collapsed at a daycare, CPR was initiated within 1 minute.',
      options:[
        {letter:'A',text:'Continue medication administration — minor swelling is expected with IO',correct:false},
        {letter:'B',text:'Stop infusion, remove IO, secure a new IO in a different site immediately',correct:true},
        {letter:'C',text:'Decrease the infusion rate to reduce swelling',correct:false},
        {letter:'D',text:'The IO is working — swelling indicates high pressure flush confirmed placement',correct:false}
      ],
      rationale:'Swelling + tense skin after IO = extravasation (infiltration into soft tissue). IO has dislodged or punctured through the posterior cortex. Must remove and replace. Medications injecting into soft tissue = compartment syndrome risk.',
      trapAnswers:['A: IO extravasation can cause compartment syndrome and tissue necrosis — never continue.'],
      keyPoints:'IO complications: extravasation (swelling, tense skin) = stop, remove, replace in new site immediately.'
    },
    { id:'AE004', curriculum:'IV & Fluid Therapy',
      scenario:'An unconscious 55-year-old diabetic male has a blood glucose of 26 mg/dL. He has no gag reflex. You have IV access established. What is the correct AEMT treatment?',
      fluff:'He is a retired firefighter. His wife is crying. His insulin pen is on the nightstand.',
      options:[
        {letter:'A',text:'Administer oral glucose inside his cheek — faster absorption than IV',correct:false},
        {letter:'B',text:'Administer D50W 25 g (50 mL) IV slowly, reassess glucose in 5 minutes, transport',correct:true},
        {letter:'C',text:'Administer D5W 500 mL IV wide open — more glucose volume is better for severe hypoglycemia',correct:false},
        {letter:'D',text:'Normal saline IV wide open — fluid resuscitation stabilizes blood glucose',correct:false}
      ],
      rationale:'AEMT hypoglycemia unresponsive: D50W 25 g (50 mL of 50% dextrose) IV. Reassess glucose 5 minutes after administration. Oral glucose requires a gag reflex to prevent aspiration. D5W (5% dextrose) is not concentrated enough for severe hypoglycemia treatment.',
      trapAnswers:['A: No gag reflex = aspiration risk with any oral route.','C: D5W concentration (5%) is insufficient to rapidly correct severe hypoglycemia.'],
      keyPoints:'AEMT unresponsive hypoglycemia: D50W 25g IV (50 mL of 50%). Reassess glucose at 5 min. Oral route only with intact gag reflex.'
    },
    { id:'AE005', curriculum:'IV & Fluid Therapy',
      scenario:'A 35-year-old male has 40% TBSA burns on his arms, chest, and legs. He is conscious and in severe pain. Burned skin makes peripheral IV impossible in the arms and legs.',
      fluff:'He was trapped in a house fire. His clothing was on fire when rescued.',
      options:[
        {letter:'A',text:'Attempt IV through burned tissue on the forearm — it is the closest accessible route',correct:false},
        {letter:'B',text:'Establish IO access — bypasses burned tissue and provides reliable vascular access for fluid resuscitation and analgesia',correct:true},
        {letter:'C',text:'Wait until burn dressings are applied to attempt IV access through non-burned skin',correct:false},
        {letter:'D',text:'Administer IM medications only — IV and IO are contraindicated in burn patients',correct:false}
      ],
      rationale:'Major burns with no IV access: IO access bypasses burned tissue and provides immediate reliable vascular access. Accessing through burned tissue increases infection risk and may have unreliable absorption. IO delivers fluid, medications, and analgesia as effectively as IV. Begin fluid resuscitation (modified Parkland formula) early.',
      trapAnswers:['A: IV through burned tissue has higher infection risk and may absorb poorly.'],
      keyPoints:'Major burns + no peripheral IV: IO access is appropriate and reliable. Begin early fluid resuscitation (4 mL/kg/% TBSA over 24h, half in first 8h).'
    },
  ],
  'Advanced Pharmacology': [
    { id:'AP001', curriculum:'Advanced Pharmacology',
      scenario:'A 62-year-old female with a history of asthma has wheezing bilaterally and SpO2 89%. She has used her albuterol inhaler twice already with minimal effect. BP 136/84, HR 122. She can speak in short sentences.',
      fluff:'She recently moved to a new city and has environmental allergies.',
      options:[
        {letter:'A',text:'Administer another albuterol treatment — 2 doses may not be enough',correct:false},
        {letter:'B',text:'Administer nebulized albuterol + ipratropium combination, consider magnesium sulfate if available, transport',correct:true},
        {letter:'C',text:'Administer epinephrine IM — she is in status asthmaticus',correct:false},
        {letter:'D',text:'Place on CPAP — non-invasive ventilation is first-line for asthma',correct:false}
      ],
      rationale:'Inadequate response to 2 albuterol doses = aggressive treatment needed. Ipratropium adds anticholinergic bronchodilation. Magnesium sulfate relaxes smooth muscle. CPAP is NOT indicated for bronchospasm (may worsen air trapping).',
      trapAnswers:['C: Epinephrine IM is for anaphylaxis — not routine asthma (unless anaphylaxis is involved).'],
      keyPoints:'Refractory asthma: albuterol + ipratropium + magnesium. No CPAP — bronchospasm needs bronchodilators, not pressure.'
    },
    { id:'AP002', curriculum:'Advanced Pharmacology',
      scenario:'You administer nitroglycerin 0.4 mg SL to a 58-year-old male with chest pain. Two minutes later, his BP drops from 138/86 to 74/48. He becomes diaphoretic and pale. HR is 56.',
      fluff:'He is a real estate agent and took his medications this morning.',
      options:[
        {letter:'A',text:'Administer a second nitroglycerin — his chest pain is still present',correct:false},
        {letter:'B',text:'Place patient supine, establish IV access, 250–500 mL NS bolus, reassess — suspected right ventricular MI or PDE-5 inhibitor interaction',correct:true},
        {letter:'C',text:'Administer epinephrine 0.3 mg IM for the hypotension',correct:false},
        {letter:'D',text:'Administer atropine 0.5 mg IV for the bradycardia',correct:false}
      ],
      rationale:'Severe hypotension after nitroglycerin = RV infarct (preload-dependent) or unrecognized PDE-5 inhibitor use. Lay flat, give IV fluids, DO NOT repeat nitro. Epinephrine is for anaphylaxis/cardiac arrest — not drug-induced hypotension.',
      trapAnswers:['A: Second nitro with BP 74 = potentially fatal. Absolutely contraindicated.'],
      keyPoints:'Nitro-induced hypotension: lay flat, IV bolus 250–500 mL, no second dose, rule out RV infarct.'
    },
    { id:'AP003', curriculum:'Advanced Pharmacology',
      scenario:'A 28-year-old unconscious male was found with empty Xanax (alprazolam) and whiskey bottles. RR is 5 and shallow. SpO2 78%. Pupils are normal-sized and equal. BP 96/60.',
      fluff:'He was found by his roommate, who said he seemed normal 3 hours ago.',
      options:[
        {letter:'A',text:'Administer flumazenil 0.2 mg IV to reverse the benzodiazepine',correct:false},
        {letter:'B',text:'Open airway, BVM ventilation immediately, IV access, transport — do NOT give flumazenil',correct:true},
        {letter:'C',text:'Administer naloxone — opioids may be involved given the pinpoint pupils',correct:false},
        {letter:'D',text:'Apply supplemental oxygen via NRB at 15 L/min and monitor',correct:false}
      ],
      rationale:'Benzo + alcohol = respiratory failure. RR 5 + SpO2 78% = BVM NOW. Flumazenil is DANGEROUS in chronic benzo use — precipitates rebound seizures. Normal pupils suggest no opioids. NRB alone is inadequate for RR 5.',
      trapAnswers:['A: Flumazenil contraindicated in suspected benzo dependence — causes acute withdrawal seizures.','C: Pupils are normal, not pinpoint — opioids unlikely.'],
      keyPoints:'Benzo/alcohol combo respiratory failure: BVM first. Flumazenil contraindicated with chronic use. Airway before antidote.'
    },
    { id:'AP004', curriculum:'Advanced Pharmacology',
      scenario:'You administer 4 mg IN naloxone to an opioid-overdose patient. He awakens and is alert. Twenty minutes later, he becomes drowsy again and his respiratory rate drops to 8.',
      fluff:'He was found in an alley. His friend says he used fentanyl.',
      options:[
        {letter:'A',text:'He is fine — re-arousal after naloxone is the expected treatment endpoint',correct:false},
        {letter:'B',text:'Administer a repeat dose of naloxone — the initial dose has worn off before the opioid cleared',correct:true},
        {letter:'C',text:'He is seizing — initiate seizure protocol with airway support',correct:false},
        {letter:'D',text:'Naloxone should not be repeated — administer flumazenil if available',correct:false}
      ],
      rationale:'Re-narcotization: naloxone has a half-life of 30–90 minutes, shorter than most opioids (especially fentanyl analogues). As naloxone wears off, opioid effects return. Repeat dosing may be needed multiple times with long-acting opioids. All naloxone patients must be transported for monitoring.',
      trapAnswers:['A: Sedation returning = re-narcotization, not treatment success.','D: Flumazenil is for benzodiazepines, not opioids.'],
      keyPoints:'Naloxone half-life (30–90 min) < most opioids. Re-narcotization = repeat dose. All opioid OD patients require transport for monitoring.'
    },
    { id:'AP005', curriculum:'Advanced Pharmacology',
      scenario:'A 44-year-old female develops anaphylaxis after a bee sting. She has stridor, urticaria, and BP 72/48. As an AEMT, you prepare epinephrine from a vial. What is the correct preparation and route?',
      fluff:'She is allergic to bees and forgot her EpiPen at home. She was gardening.',
      options:[
        {letter:'A',text:'Draw 1 mL of 1:10,000 epinephrine (cardiac concentration) and give IV push immediately',correct:false},
        {letter:'B',text:'Draw 0.3 mL of 1:1,000 epinephrine and administer IM to the anterolateral thigh',correct:true},
        {letter:'C',text:'Draw 10 mL of 1:10,000 epinephrine and administer subcutaneously',correct:false},
        {letter:'D',text:'AEMTs must use only auto-injectors — drawing from a vial is outside AEMT scope',correct:false}
      ],
      rationale:'AEMT epinephrine for anaphylaxis: 0.3 mg = 0.3 mL of 1:1,000 (anaphylaxis vial) IM to the anterolateral thigh. 1:10,000 (cardiac concentration) is for cardiac arrest IV push — 10× more dilute, and dangerous if given as anaphylaxis dose IM. AEMTs CAN draw from vials, unlike EMTs who only use auto-injectors.',
      trapAnswers:['A: 1:10,000 cardiac epinephrine IV push is for cardiac arrest. Never give cardiac-dose epi IM for anaphylaxis.','D: Drawing from vials IS within AEMT scope; auto-injectors only is EMT limitation.'],
      keyPoints:'AEMT anaphylaxis epi: 0.3 mL of 1:1,000 IM (not cardiac 1:10,000). AEMTs draw from vials. EMTs use auto-injectors only.'
    },
  ],
  'Advanced Airway': [
    { id:'AD001', curriculum:'Advanced Airway',
      scenario:'You insert a King LT airway in an apneic, unresponsive male. After inflating the cuffs and ventilating, you hear air escaping from the mouth with each breath. Chest rise is absent.',
      fluff:'The patient was found unresponsive at a gas station. CPR has been ongoing for 4 minutes.',
      options:[
        {letter:'A',text:'Squeeze the bag harder — the air leak will decrease with increased pressure',correct:false},
        {letter:'B',text:'Increase cuff pressure beyond the recommended maximum until the leak stops',correct:false},
        {letter:'C',text:'Deflate the cuffs, reposition or remove the device, ventilate with BVM as backup',correct:true},
        {letter:'D',text:'Suction the airway — secretions are causing the resistance',correct:false}
      ],
      rationale:'Air escaping from the mouth with absent chest rise = supraglottic airway malposition. The device is not seated properly or cuffs are not sealing the glottis and esophagus. Reposition or remove and ventilate with BVM. Over-inflating cuffs risks pharyngeal or esophageal rupture.',
      trapAnswers:['A: Increasing bag pressure without fixing the seal blows more air out of the mouth, not into the lungs.','B: Exceeding recommended cuff pressure risks rupture.'],
      keyPoints:'Supraglottic airway failure: air leak + no chest rise = reposition or remove. BVM is always the fallback. Never force air with excessive bag pressure.'
    },
    { id:'AD002', curriculum:'Advanced Airway',
      scenario:'A 74-year-old male with known CHF is in severe respiratory distress: RR 34, SpO2 84% on non-rebreather, bilateral rales, sitting upright. He is alert and follows commands.',
      fluff:'His wife called 911. He takes furosemide and lisinopril daily.',
      options:[
        {letter:'A',text:'Apply CPAP — it reduces preload, recruits alveoli, and improves oxygenation in pulmonary edema',correct:true},
        {letter:'B',text:'Intubate immediately — SpO2 84% always requires definitive airway control',correct:false},
        {letter:'C',text:'CPAP worsens pulmonary edema by increasing intrathoracic pressure',correct:false},
        {letter:'D',text:'Place on BVM with 100% O2 — that is more effective than CPAP for CHF',correct:false}
      ],
      rationale:'CPAP is the first-line intervention for acute pulmonary edema (CHF): reduces preload, improves functional residual capacity, recruits alveoli, and reduces work of breathing without intubation. The patient is alert and can cooperate — ideal CPAP candidate. Contraindications: unconscious, vomiting, apnea, facial trauma, pneumothorax.',
      trapAnswers:['B: Intubation is a last resort in a cooperative CHF patient — CPAP is safer, faster, and equally effective.','C: CPAP REDUCES preload by increasing intrathoracic pressure — it treats, not worsens, CHF.'],
      keyPoints:'CPAP for acute CHF: reduces preload + recruits alveoli. Contraindications: unconscious, apnea, vomiting, pneumothorax, facial trauma. Alert cooperative patient = ideal candidate.'
    },
    { id:'AD003', curriculum:'Advanced Airway',
      scenario:'You are monitoring an intubated patient with waveform capnography. The EtCO2 reading suddenly drops from 38 mmHg to 6 mmHg. The waveform becomes flat. What does this most likely indicate?',
      fluff:'The patient was intubated for cardiac arrest 10 minutes ago. He is in the back of the ambulance.',
      options:[
        {letter:'A',text:'The patient is being hyperventilated — reduce the ventilation rate',correct:false},
        {letter:'B',text:'Tube displacement into the esophagus, or severe reduction in cardiac output — verify tube placement immediately',correct:true},
        {letter:'C',text:'Capnography malfunction — EtCO2 below 10 cannot occur in a living patient',correct:false},
        {letter:'D',text:'The patient has recovered and is breathing on his own — reassess',correct:false}
      ],
      rationale:'Sudden EtCO2 drop to near-zero with flat waveform = tube may have displaced into the esophagus, OR the patient is in cardiac arrest with no cardiac output (no CO2 delivery to lungs). Verify tube placement immediately (direct visualization, chest rise, breath sounds, SpO2). Normal EtCO2 is 35–45 mmHg.',
      trapAnswers:['A: Hyperventilation lowers EtCO2 but not to near-zero — it stays above 20 mmHg typically.','C: EtCO2 below 10 absolutely occurs with esophageal intubation or cardiac arrest.'],
      keyPoints:'EtCO2 sudden drop to near-zero + flat waveform = esophageal tube displacement OR cardiac arrest. Verify tube immediately. Normal EtCO2 = 35–45 mmHg.'
    },
  ],
  'Cardiac Monitoring': [
    { id:'CM001', curriculum:'Cardiac Monitoring',
      scenario:'Your 12-lead ECG shows ST elevation of 3 mm in leads II, III, and aVF in a 60-year-old male with chest pain. Which area of the heart is most at risk?',
      fluff:'He was mowing his lawn. His wife heard him call out and found him sitting on the ground.',
      options:[
        {letter:'A',text:'Anterior wall — leads V1–V4 represent the anterior distribution',correct:false},
        {letter:'B',text:'Lateral wall — leads I and aVL represent the lateral distribution',correct:false},
        {letter:'C',text:'Inferior wall — leads II, III, and aVF represent the inferior distribution',correct:true},
        {letter:'D',text:'Posterior wall — leads V5–V6 represent the posterior distribution',correct:false}
      ],
      rationale:'12-lead localization: II, III, aVF = inferior wall (right coronary artery). V1–V4 = anterior (LAD). I, aVL = lateral (circumflex). Inferior STEMI has specific considerations: right ventricular involvement risk, nitro may be contraindicated with hypotension, and inferior wall is most common STEMI location.',
      trapAnswers:['D: Posterior MI is detected by reciprocal changes in V1–V2 or posterior leads V7–V9, not V5–V6.'],
      keyPoints:'12-lead STEMI localization: II/III/aVF = Inferior. V1–V4 = Anterior. I/aVL = Lateral. Inferior STEMI = check for RV involvement with right-sided leads.'
    },
    { id:'CM002', curriculum:'Cardiac Monitoring',
      scenario:'Your 12-lead shows 3 mm ST elevation in V2, V3, and V4 in a 58-year-old female with chest pain. BP is 104/68. Aspirin has been given. What is your next priority?',
      fluff:'She was at her desk at work when the pain started 30 minutes ago.',
      options:[
        {letter:'A',text:'Administer nitroglycerin — ST elevation indicates ischemia that responds to vasodilation',correct:false},
        {letter:'B',text:'Activate STEMI alert, notify the receiving cath lab, transport immediately — time to balloon is the priority',correct:true},
        {letter:'C',text:'Repeat the 12-lead in 15 minutes to confirm the finding before calling a STEMI alert',correct:false},
        {letter:'D',text:'Administer a 500 mL fluid bolus to correct the low-normal BP before transport',correct:false}
      ],
      rationale:'Anterior STEMI (V2–V4): activate STEMI protocol, notify hospital for cath lab activation, rapid transport. Every minute of delay = myocardial loss. Nitroglycerin with BP 104 risks hypotension — especially dangerous in a patient who may have RV involvement. Do not delay transport to repeat ECGs.',
      trapAnswers:['A: Nitroglycerin with borderline BP risks dangerous hypotension in a STEMI patient.','C: Confirmed STEMI requires immediate action — repeating ECG delays definitive treatment.'],
      keyPoints:'Anterior STEMI (V2–V4): STEMI alert → hospital notification → rapid transport. Time to balloon = survival. Do not delay for repeat ECGs.'
    },
    { id:'CM003', curriculum:'Cardiac Monitoring',
      scenario:'A 68-year-old male has dizziness and near-syncope. HR is 38, BP 82/54, he is pale and diaphoretic. The monitor shows a narrow complex rhythm at 38 bpm. What is your immediate AEMT action?',
      fluff:'He was having lunch with his family. He has a history of hypertension but no pacemaker.',
      options:[
        {letter:'A',text:'Apply transcutaneous pacing immediately — definitive prehospital treatment for bradycardia',correct:false},
        {letter:'B',text:'Administer atropine 0.5 mg IV — first-line treatment for symptomatic sinus bradycardia',correct:true},
        {letter:'C',text:'Administer epinephrine 1 mg IV push — hypotension with bradycardia requires epinephrine',correct:false},
        {letter:'D',text:'Monitor and transport only — bradycardia only requires treatment in cardiac arrest',correct:false}
      ],
      rationale:'Symptomatic bradycardia (HR <60 with hypotension/hypoperfusion signs): atropine 0.5 mg IV is first-line. Repeat q3–5 min up to 3 mg total. If atropine fails, initiate transcutaneous pacing (TCP). Epinephrine 1 mg IV push is for cardiac arrest, not symptomatic bradycardia.',
      trapAnswers:['A: TCP is second-line after atropine fails — not the immediate first response.','C: Epinephrine 1 mg IV push is a cardiac arrest dose — causes severe hypertension in a perfusing patient.'],
      keyPoints:'Symptomatic bradycardia: atropine 0.5 mg IV first-line (up to 3 mg total). TCP if atropine fails. Signs of instability: hypotension, altered LOC, chest pain, pulmonary edema.'
    },
  ],
  'Advanced Assessment': [
    { id:'AA001', curriculum:'Advanced Assessment',
      scenario:'A 45-year-old female presents with a sudden, tearing pain that started in her chest and moved down to her abdomen. BP right arm: 192/108. BP left arm: 144/82. She has a history of hypertension and Marfan syndrome.',
      fluff:'She is a nurse practitioner and was at work when symptoms started. Her partner drove her to the ambulance.',
      options:[
        {letter:'A',text:'Administer aspirin 324 mg and activate STEMI protocol',correct:false},
        {letter:'B',text:'IV access, pain management, do NOT give anticoagulants or thrombolytics, rapid transport — suspected aortic dissection',correct:true},
        {letter:'C',text:'Administer nitroglycerin for the hypertension',correct:false},
        {letter:'D',text:'The BP difference is normal variation — treat as hypertensive emergency with labetalol',correct:false}
      ],
      rationale:'Tearing pain + BP differential + Marfan = aortic dissection. Aspirin and thrombolytics are CONTRAINDICATED (extend the dissection). BP differential >20 mmHg between arms is pathognomonic.',
      trapAnswers:['A: Aspirin and thrombolytics are harmful in dissection — the vessel wall is tearing, not clotting.'],
      keyPoints:'Aortic dissection: tearing pain + BP differential + Marfan = no aspirin, no thrombolytics, rapid transport.'
    },
    { id:'AA002', curriculum:'Advanced Assessment',
      scenario:'A 55-year-old male had a witnessed syncopal episode at the grocery store. He regained consciousness immediately and feels fine now. He is on no medications. 12-lead ECG shows a QTc of 520 ms. BP 128/82, HR 72.',
      fluff:'He was buying groceries with his wife and has not had breakfast yet.',
      options:[
        {letter:'A',text:'He recovered — reassure and release him with instructions to see his doctor',correct:false},
        {letter:'B',text:'Transport for evaluation — prolonged QTc + syncope indicates potentially fatal dysrhythmia risk',correct:true},
        {letter:'C',text:'Administer IV fluid bolus — vasovagal syncope from dehydration is likely',correct:false},
        {letter:'D',text:'Normal ECG except for QTc — monitor and discharge',correct:false}
      ],
      rationale:'QTc >500 ms + syncope = high risk for Torsades de Pointes and sudden cardiac death. This combination requires immediate transport and cardiac monitoring. Never discharge a syncopal patient with a prolonged QTc.',
      trapAnswers:['A: QTc 520 is dangerously prolonged — risk of fatal arrhythmia is high. Discharge = malpractice.'],
      keyPoints:'Prolonged QTc (>500ms) + syncope = high-risk, must transport. QTc >500 can degenerate into Torsades/VF.'
    },
  ],
};

const alsExamBlueprints = {
  aemt: {
    title: 'AEMT Certification Examination',
    fee: '$159',
    itemCount: 135,
    timeLimit: '3 hours',
    pilotItems: 35,
    administration: 'Fixed-length linear CBT',
    sampleUrl: 'https://AEMT-SampleItems.startpractice.com',
    domains: [
      ['Airway, Respiration & Ventilation', '9% - 13%'],
      ['Cardiology & Resuscitation', '11% - 15%'],
      ['Trauma', '7% - 11%'],
      ['Medical/Obstetrics/Gynecology', '25% - 29%'],
      ['EMS Operations', '6% - 10%'],
      ['Clinical Judgment', '31% - 35%'],
    ],
  },
  emtp: {
    title: 'Paramedic Certification Examination',
    fee: '$175',
    itemCount: '110-150',
    timeLimit: '3.5 hours',
    pilotItems: 20,
    administration: 'Computerized Adaptive Testing (CAT)',
    sampleUrl: 'https://Paramedic-SampleItems.startpractice.com',
    domains: [
      ['Airway, Respiration & Ventilation', '8% - 12%'],
      ['Cardiology & Resuscitation', '10% - 14%'],
      ['Trauma', '6% - 10%'],
      ['Medical/Obstetrics/Gynecology', '24% - 28%'],
      ['EMS Operations', '8% - 12%'],
      ['Clinical Judgment', '34% - 38%'],
    ],
  },
};

const alsScenarioPhases = ['En Route', 'Scene', 'Post Scene'];
const alsTechnologyItems = ['Multiple Choice', 'Multiple Response', 'Build List', 'Drag-and-Drop', 'Options Box', 'Graphical', 'Scenario-Based'];

const testPlanBlueprints = {
  emt: {
    domains: [
      { id: 'emt-scene-safety', name: 'Scene Size-Up and Safety', range: '15% - 19%', targetPct: 17 },
      { id: 'emt-primary', name: 'Primary Assessment', range: '39% - 43%', targetPct: 41 },
      { id: 'emt-secondary', name: 'Secondary Assessment', range: '5% - 9%', targetPct: 7 },
      { id: 'emt-treatment-transport', name: 'Patient Treatment and Transport', range: '20% - 24%', targetPct: 22 },
      { id: 'emt-operations', name: 'Operations', range: '10% - 14%', targetPct: 12 },
    ],
  },
  aemt: {
    domains: [
      { id: 'als-airway', name: 'Airway, Respiration & Ventilation', range: '9% - 13%', targetPct: 11 },
      { id: 'als-cardiology', name: 'Cardiology & Resuscitation', range: '11% - 15%', targetPct: 13 },
      { id: 'als-trauma', name: 'Trauma', range: '7% - 11%', targetPct: 9 },
      { id: 'als-medical-obgyn', name: 'Medical/Obstetrics/Gynecology', range: '25% - 29%', targetPct: 27 },
      { id: 'als-operations', name: 'EMS Operations', range: '6% - 10%', targetPct: 8 },
      { id: 'als-clinical-judgment', name: 'Clinical Judgment', range: '31% - 35%', targetPct: 33 },
    ],
  },
  emtp: {
    domains: [
      { id: 'als-airway', name: 'Airway, Respiration & Ventilation', range: '8% - 12%', targetPct: 10 },
      { id: 'als-cardiology', name: 'Cardiology & Resuscitation', range: '10% - 14%', targetPct: 12 },
      { id: 'als-trauma', name: 'Trauma', range: '6% - 10%', targetPct: 8 },
      { id: 'als-medical-obgyn', name: 'Medical/Obstetrics/Gynecology', range: '24% - 28%', targetPct: 26 },
      { id: 'als-operations', name: 'EMS Operations', range: '8% - 12%', targetPct: 10 },
      { id: 'als-clinical-judgment', name: 'Clinical Judgment', range: '34% - 38%', targetPct: 36 },
    ],
  },
};

const alsQuestionFormats = ['multiple-choice', 'multiple-response', 'build-list', 'drag-drop', 'options-box', 'graphical', 'scenario-based'];

const questionFormatMeta = {
  'multiple-choice': {
    label: 'Multiple Choice',
    prep: 'Find the single best answer. Pull out age, stability, chief complaint, contraindications, and the immediate priority before reading the options.',
  },
  'multiple-response': {
    label: 'Multiple Response',
    prep: 'Treat every option as true or false by itself. Select only actions supported by the stem and avoid adding care that was not indicated.',
  },
  'build-list': {
    label: 'Build List',
    prep: 'Put care in operational order: scene safety, primary threat, intervention, reassessment, transport or notification.',
  },
  'drag-drop': {
    label: 'Drag-and-Drop',
    prep: 'Sort findings and interventions into the correct bucket. Ask: is this indicated by the patient data, or is it a distractor?',
  },
  'options-box': {
    label: 'Options Box',
    prep: 'Complete the sentence from the clinical clues. Lock onto the diagnosis, priority action, and contraindication before choosing.',
  },
  graphical: {
    label: 'Graphical',
    prep: 'Use the visual data first. Read the vitals, ECG-style clues, or trend panel, then connect that pattern to the safest next action.',
  },
  'scenario-based': {
    label: 'Scenario-Based',
    prep: 'Follow the call timeline. Decide what matters en route, on scene, and after the first intervention without getting distracted by extra details.',
  },
};

const buildFixedLengthExam = (questions, targetCount, sessionLabel) => {
  if (!questions.length) return [];
  return Array.from({ length: targetCount }, (_, index) => {
    const source = questions[index % questions.length];
    return {
      ...source,
      originalId: source.originalId || source.id,
      id: `${source.id}-${sessionLabel}-${index + 1}`,
      itemFormat: alsQuestionFormats[index % alsQuestionFormats.length],
    };
  });
};

const allocateDomainCounts = (domains, total) => {
  const raw = domains.map(domain => ({
    ...domain,
    exact: (domain.targetPct / 100) * total,
    count: Math.floor((domain.targetPct / 100) * total),
  }));
  let remainder = total - raw.reduce((sum, domain) => sum + domain.count, 0);
  return raw
    .sort((a, b) => (b.exact - b.count) - (a.exact - a.count))
    .map(domain => {
      if (remainder > 0) {
        remainder -= 1;
        return { ...domain, count: domain.count + 1 };
      }
      return domain;
    })
    .sort((a, b) => domains.findIndex(domain => domain.id === a.id) - domains.findIndex(domain => domain.id === b.id));
};

const getBlueprintDomainId = (question, level) => {
  const text = `${question?.curriculum || ''} ${question?.scenario || ''}`.toLowerCase();
  if (level === 'emt') {
    if (text.includes('hazmat') || text.includes('scene') || text.includes('safety') || text.includes('operations') || text.includes('radio')) return 'emt-scene-safety';
    if (text.includes('airway') || text.includes('breath') || text.includes('ventilat') || text.includes('cardiac arrest') || text.includes('unresponsive')) return 'emt-primary';
    if (text.includes('assessment') || text.includes('vital') || text.includes('history') || text.includes('secondary')) return 'emt-secondary';
    if (text.includes('transport') || text.includes('trauma') || text.includes('bleeding') || text.includes('splint') || text.includes('medical') || text.includes('ob')) return 'emt-treatment-transport';
    return 'emt-operations';
  }
  if (text.includes('airway') || text.includes('breath') || text.includes('resp') || text.includes('ventilat') || text.includes('oxygen')) return 'als-airway';
  if (text.includes('card') || text.includes('ecg') || text.includes('ekg') || text.includes('arrest') || text.includes('defib') || text.includes('pacing') || text.includes('stemi') || text.includes('dysrhythm')) return 'als-cardiology';
  if (text.includes('trauma') || text.includes('bleed') || text.includes('burn') || text.includes('fracture') || text.includes('crush') || text.includes('shock')) return 'als-trauma';
  if (text.includes('operation') || text.includes('transport') || text.includes('radio') || text.includes('triage') || text.includes('hazmat')) return 'als-operations';
  return 'als-medical-obgyn';
};

const buildBlueprintSet = (questions, level, total, sessionLabel) => {
  const blueprint = testPlanBlueprints[level];
  if (!blueprint || !questions.length) return buildFixedLengthExam(questions, total, sessionLabel);
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  const allPool = shuffled.length ? shuffled : questions;
  const counts = allocateDomainCounts(blueprint.domains, total);
  const selected = [];
  counts.forEach(domain => {
    const domainPool = domain.id === 'als-clinical-judgment'
      ? allPool
      : shuffled.filter(question => getBlueprintDomainId(question, level) === domain.id);
    const pool = domainPool.length ? domainPool : allPool;
    for (let index = 0; index < domain.count; index += 1) {
      const source = pool[index % pool.length];
      selected.push({
        ...source,
        blueprintDomain: domain.name,
        blueprintRange: domain.range,
        originalId: source.originalId || source.id,
        id: `${source.id}-${sessionLabel}-${domain.id}-${index + 1}`,
      });
    }
  });
  return selected.sort(() => Math.random() - 0.5).map((question, index) => ({
    ...question,
    itemFormat: (level === 'aemt' || level === 'emtp') ? alsQuestionFormats[index % alsQuestionFormats.length] : 'multiple-choice',
  }));
};

const NREMTQuestionBank = ({ level = 'emtp', levelMeta, onProgressUpdate }) => {
  const [testMode, setTestMode] = useState('topic');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [draftAnswer, setDraftAnswer] = useState(null);
  const [studyAid, setStudyAid] = useState('');
  const [showRationale, setShowRationale] = useState(false);
  const [testProgress, setTestProgress] = useState({});
  const [examVersion, setExamVersion] = useState(0);
  // CAT state for Full Test
  const [catDifficulty, setCatDifficulty] = useState(1); // 1=easy 2=med 3=hard (simulated)
  const [catStreak, setCatStreak] = useState(0);
  const sessionAnswers = useRef({});

  // NREMT Question Database - Organized by clinical clusters
  const questionDatabase = {
    'Airway Management': [
      {
        id: 'AM001',
        curriculum: 'Airway Management',
        scenario: 'You arrive at a 3-year-old child who is drooling excessively, sitting upright, and in obvious respiratory distress. The child is alert but appears ill. Family reports the child woke up like this 2 hours ago. What is your primary concern?',
        fluff: 'The family just gave the child juice 30 minutes ago, and the child has a history of seasonal allergies.',
        options: [
          { letter: 'A', text: 'The child has croup and needs racemic epinephrine', correct: false },
          { letter: 'B', text: 'This presentation is consistent with acute epiglottitis and airway compromise is imminent', correct: true },
          { letter: 'C', text: 'The child has acute pharyngitis and can be discharged home with antibiotics', correct: false },
          { letter: 'D', text: 'The drooling indicates the child is teething and needs comfort measures', correct: false }
        ],
        rationale: 'This is epiglottitis until proven otherwise. The triad of drooling, respiratory distress, and acute onset in a child is classic. The fluff about juice and allergies is irrelevant to the immediate airway threat. Epiglottitis is a true airway emergency—you must keep this child calm, do NOT agitate them with examination or attempts at intubation in the field. Croup has a barky cough; pharyngitis does not present with this level of distress. Teething is irrelevant to the clinical picture.',
        trapAnswers: [
          'A (Croup): Students pick this because it\'s common in kids, but croup doesn\'t cause this level of distress or drooling.',
          'D (Teething): Included to distract with irrelevant history.'
        ],
        keyPoints: 'Do NOT examine throat, do NOT agitate. Transport calm, high-flow O2 if tolerated, position of comfort. Alert hospital immediately.'
      },
      {
        id: 'AM002',
        curriculum: 'Airway Management',
        scenario: 'A 45-year-old male has aspirated a piece of food while eating dinner. He is conscious, able to cough, but coughing weakly. His SpO2 is 92% on room air. He points to his throat. What is your immediate action?',
        fluff: 'The patient ate chicken from a restaurant, it was his third meal today, and he has a history of GERD.',
        options: [
          { letter: 'A', text: 'Perform immediate cricothyrotomy', correct: false },
          { letter: 'B', text: 'Encourage coughing and apply high-flow oxygen while assessing for complete obstruction', correct: true },
          { letter: 'C', text: 'Perform blind finger sweeps to remove the object', correct: false },
          { letter: 'D', text: 'Perform abdominal thrusts immediately', correct: false }
        ],
        rationale: 'The patient is PARTIALLY obstructed (coughing, conscious, SpO2 92%). In partial airway obstruction with effective cough, your job is to not agitate, support oxygenation, and let him cough it out. Cricothyrotomy is for complete airway obstruction only. Blind finger sweeps are outdated and dangerous. Abdominal thrusts are for COMPLETE obstruction—this patient is coughing. The fluff (restaurant, meal count, GERD) doesn\'t change management.',
        trapAnswers: [
          'D (Abdominal thrusts): Trap for students who don\'t distinguish partial vs. complete obstruction.',
          'C (Finger sweeps): Outdated and risks pushing object deeper.'
        ],
        keyPoints: 'Partial obstruction: Encourage cough, O2, transport. Complete obstruction: Abdominal thrusts or chest thrusts (if obese/pregnant), cricothyrotomy if failed.'
      },
      {
        id: 'AM003',
        curriculum: 'Airway Management',
        scenario: 'You intubate a trauma patient with a suspected C-spine injury. After placement, you note no chest rise on the right side, diminished breath sounds on the right, and tracheal deviation to the left. Breath sounds are present bilaterally. What is most likely?',
        fluff: 'The patient was hit by a car while jogging, and the ambient temperature is 45°F.',
        options: [
          { letter: 'A', text: 'The endotracheal tube is in the right mainstem bronchus', correct: true },
          { letter: 'B', text: 'You have caused a tension pneumothorax', correct: false },
          { letter: 'C', text: 'The patient has a flail chest', correct: false },
          { letter: 'D', text: 'The endotracheal tube cuff is over-inflated', correct: false }
        ],
        rationale: 'Right mainstem intubation (tube too deep) causes right-sided breath sounds to be prominent, left side diminished, possible tracheal deviation. The right side appears to have more chest rise because the tube is pushing air preferentially to the right. This is the MOST common complication of intubation and is corrected by pulling the tube back 1–2 cm and re-checking. Tension pneumothorax would have absent breath sounds on one side and severe distress. Flail chest is a rib fracture pattern, not a tube placement issue. Over-inflation of the cuff affects cuff pressure, not breath sounds. Fluff (jogging, temperature) is irrelevant.',
        trapAnswers: [
          'B (Tension pneumothorax): Trap for students who panic about tube-related complications; tension pneumo has very different signs (absent breath sounds, JVD, hypotension).',
          'D (Cuff over-inflation): Students may confuse cuff issues with tube depth.'
        ],
        keyPoints: 'Right mainstem: Pull tube back. Left mainstem: Rare but tube is too far left. Always re-check after intubation.'
      },
      {
        id: 'AM004',
        curriculum: 'Airway Management',
        scenario: 'You are managing a 2-year-old with suspected foreign body aspiration. The child is alert, coughing, and has unilateral decreased breath sounds on the left. You attempt a rapid sequence of abdominal thrusts. After 5 thrusts, the object is not expelled. What is your next action?',
        fluff: 'The child\'s name is Emma, she has a pet dog, and her mother is very anxious.',
        options: [
          { letter: 'A', text: 'Continue abdominal thrusts until the object comes out', correct: false },
          { letter: 'B', text: 'Perform blind finger sweeps to locate and remove the object', correct: false },
          { letter: 'C', text: 'Transport immediately with high-flow oxygen and attempt removal only if complete obstruction develops', correct: true },
          { letter: 'D', text: 'Perform a cricothyrotomy in the field', correct: false }
        ],
        rationale: 'In a CONSCIOUS, COUGHING child with partial airway obstruction, you do NOT perform repeated abdominal thrusts—the object is NOT completely blocking. Transport while supporting oxygenation. Hospital has bronchoscopy. Blind finger sweeps are contraindicated in children and may lodge the object deeper. Cricothyrotomy is for complete obstruction or airway loss. The fluff (name, pet, mother\'s anxiety) is irrelevant to clinical decision-making.',
        trapAnswers: [
          'A (Continue thrusts): Trap for students who apply adult CPR guidelines to a conscious child.',
          'B (Finger sweeps): Outdated, dangerous in children.',
          'D (Cricothyrotomy): Overkill for a coughing child.'
        ],
        keyPoints: 'Conscious, coughing child: Transport, O2, reassurance. Only intervene if obstruction becomes complete.'
      },
      {
        id: 'AM005',
        curriculum: 'Airway Management',
        scenario: 'A 67-year-old with COPD is on home oxygen at 2 L/min. He calls 911 reporting severe shortness of breath. You note he is on a nasal cannula, appears cyanotic, and is in severe respiratory distress. What is your concern with giving high-flow oxygen immediately?',
        fluff: 'The patient lives alone, has two children who live out of state, and his oxygen machine is 10 years old.',
        options: [
          { letter: 'A', text: 'High-flow oxygen will cause oxygen toxicity', correct: false },
          { letter: 'B', text: 'You should never give oxygen to a COPD patient', correct: false },
          { letter: 'C', text: 'High-flow oxygen may suppress the hypoxic drive in severe COPD, potentially causing hypercarbia and respiratory depression', correct: true },
          { letter: 'D', text: 'The nasal cannula is more effective than a non-rebreather mask', correct: false }
        ],
        rationale: 'COPD patients may rely on hypoxia as a respiratory drive (not CO2). Rapid increases in SpO2 with high-flow O2 can reduce respiratory drive and cause CO2 retention (hypercarbia), leading to respiratory depression. However, DO NOT withhold oxygen from a hypoxic patient. The balance is: start with moderate flow (4–6 L via cannula), titrate to SpO2 ~88–92%, and monitor closely. Oxygen toxicity requires prolonged exposure, not acute use. Fluff (living alone, children, equipment age) is irrelevant.',
        trapAnswers: [
          'B (Never give oxygen): Trap—you DO give oxygen; you just titrate it.',
          'A (Toxicity): Not relevant in acute settings.',
          'D (Cannula superiority): False; non-rebreather delivers more oxygen.'
        ],
        keyPoints: 'COPD + hypoxia: Give O2, but titrate to target SpO2 88–92%. Avoid aggressive high-flow that suppresses drive.'
      },
      {
        id: 'AM006',
        curriculum: 'Airway Management',
        scenario: 'During rapid sequence intubation of a 35-year-old trauma patient, you give succinylcholine and note massive muscle fasciculations. Immediately after intubation, the patient\'s potassium is noted to be elevated on the monitor. What is the most likely cause?',
        fluff: 'The patient was hit by a motorcycle, loves to workout, and has a normal renal function panel from last year.',
        options: [
          { letter: 'A', text: 'Succinylcholine-induced potassium release from muscle breakdown', correct: true },
          { letter: 'B', text: 'The patient has acute kidney injury', correct: false },
          { letter: 'C', text: 'The patient is severely dehydrated', correct: false },
          { letter: 'D', text: 'The intubation procedure itself causes hyperkalemia', correct: false }
        ],
        rationale: 'Succinylcholine causes depolarization of muscle with fasciculations, releasing intracellular potassium. This is NORMAL and expected with succinylcholine use. It\'s usually mild (0.5–1 mEq/L rise), but in trauma, crush injuries, burns, or prolonged immobilization, this can be significant. The fluff (motorcycle, workout, last year\'s labs) doesn\'t change the physiology—succinylcholine causes K+ release acutely. Kidney injury would cause chronic elevation. Dehydration doesn\'t directly cause hyperkalemia. The intubation procedure itself does not.',
        trapAnswers: [
          'B (Kidney injury): Trap—his labs were normal, and this is an acute rise.',
          'C (Dehydration): Not the mechanism.',
          'D (Intubation alone): No—it\'s the succinylcholine.'
        ],
        keyPoints: 'Succinylcholine → K+ release. High-risk patients: crush, burns, denervation, prolonged immobilization. Consider rocuronium as alternative.'
      },
      {
        id: 'AM007',
        curriculum: 'Airway Management',
        scenario: 'You are managing a 50-year-old with anaphylaxis. The patient is stridor, angioedema of the lips and tongue, and wheezing. You have epinephrine IM ready, but the airway is starting to swell. What is your priority?',
        fluff: 'The patient ate shellfish at a restaurant, has a shellfish allergy listed in his chart, and his wife is demanding you call a specialist.',
        options: [
          { letter: 'A', text: 'Give epinephrine IM immediately', correct: true },
          { letter: 'B', text: 'Establish an IV and give IV epinephrine instead', correct: false },
          { letter: 'C', text: 'Intubate the patient to secure the airway before giving epinephrine', correct: false },
          { letter: 'D', text: 'Give antihistamines and steroids first, then reassess', correct: false }
        ],
        rationale: 'In anaphylaxis with airway compromise, IM epinephrine is the FIRST line—it works faster, is more effective for angioedema, and should not be delayed. IV epinephrine is for refractory shock or cardiac arrest. Intubating may be impossible if the airway is swelling; moreover, delaying epinephrine to intubate is WRONG. Antihistamines and steroids are adjuncts, not primary. The fluff (shellfish, allergy history, wife\'s demands) doesn\'t change the protocol.',
        trapAnswers: [
          'B (IV epi): Trap—IV is for advanced situations, not initial anaphylaxis.',
          'C (Intubate first): Trap—delay in giving epi is dangerous; may not be able to intubate anyway.',
          'D (Drugs first): Trap—antihistamines do not treat anaphylaxis acutely.'
        ],
        keyPoints: 'Anaphylaxis: IM epinephrine FIRST (0.3–0.5 mg of 1:1000), repeat every 5–15 min. Then airway management and IV access.'
      },
      {
        id: 'AM008',
        curriculum: 'Airway Management',
        scenario: 'A 28-year-old with asthma presents with severe bronchospasm, peak flow <40% predicted, and quiet breath sounds. He is tripoding, using accessory muscles, and SpO2 is 86% on room air. What is your concern with aggressive BVM ventilation?',
        fluff: 'The patient just had coffee, is unemployed, and lives in a dorm room.',
        options: [
          { letter: 'A', text: 'BVM will over-inflate the lungs and cause barotrauma', correct: false },
          { letter: 'B', text: 'BVM may cause inadequate minute ventilation due to high airway resistance, leading to hypercapnia and respiratory acidosis', correct: true },
          { letter: 'C', text: 'BVM will trigger more bronchospasm', correct: false },
          { letter: 'D', text: 'The patient should never receive BVM support', correct: false }
        ],
        rationale: 'In severe asthma exacerbation, the lungs are HARD to ventilate because of high airway resistance. Aggressive BVM may not deliver adequate tidal volumes, leaving the patient hypercapnic and acidotic. The strategy is: SLOW, gentle ventilation (6–8 breaths/min), low pressure to reduce air-trapping, and avoid gastric insufflation. Barotrauma is a concern with aggressive ventilation but is not the PRIMARY concern here. BVM doesn\'t trigger more bronchospasm. The fluff (coffee, employment, dorm) is irrelevant.',
        trapAnswers: [
          'A (Barotrauma): While possible, not the PRIMARY concern in this scenario.',
          'C (Triggers bronchospasm): BVM support does not cause spasm; inadequate ventilation does.',
          'D (Never BVM): False; gentle BVM is appropriate.'
        ],
        keyPoints: 'Severe asthma: Slow, gentle ventilation. High-flow O2, bronchodilators, consider magnesium. Avoid aggressive rate/pressure.'
      },
      {
        id: 'AM009',
        curriculum: 'Airway Management',
        scenario: 'A 40-year-old male suffered a stab wound to the lower right neck. He has no immediate airway distress, but his neck is swelling rapidly. Blood pressure is 110/68, heart rate 98. What is your priority airway management approach?',
        fluff: 'The patient was stabbed while at work, has a family waiting in the ER, and the blade was approximately 3 inches long.',
        options: [
          { letter: 'A', text: 'Perform an immediate cricothyrotomy', correct: false },
          { letter: 'B', text: 'Prepare for potential difficult airway; alert hospital, keep patient upright, avoid agitation, transport for urgent surgical evaluation', correct: true },
          { letter: 'C', text: 'Pack the wound with gauze and apply a tourniquet to stop bleeding', correct: false },
          { letter: 'D', text: 'Attempt a digital intubation to visualize the injury', correct: false }
        ],
        rationale: 'Penetrating neck trauma with expanding hematoma is a SETUP for complete airway loss. He doesn\'t have airway compromise YET, so cricothyrotomy is premature. Your job is to prepare for the WORST while transporting. Do NOT agitate (increases bleeding), do NOT lay flat (blood may occlude airway), do NOT attempt manipulation (may disrupt a partially contained vessel or thyroid cartilage). Alert the hospital for OR readiness. If complete obstruction develops en route, then cricothyrotomy. The fluff (work, family, blade length) is irrelevant to your immediate management.',
        trapAnswers: [
          'A (Immediate cricothyrotomy): Premature—he still has an airway.',
          'C (Pack and tourniquet): Wounds to the neck are NOT packed; you may tamponade vital vessels.',
          'D (Digital intubation): Dangerous in penetrating trauma; may cause more damage.'
        ],
        keyPoints: 'Penetrating neck + hematoma: Expectant airway prep. Keep calm, transport upright, alert hospital. Intervene only if obstruction occurs.'
      },
      {
        id: 'AM010',
        curriculum: 'Airway Management',
        scenario: 'You are at the bedside of a 72-year-old with severe pneumonia, RR 32, working hard to breathe. SpO2 is 88% despite high-flow oxygen. Crackles throughout both lungs. Blood pressure 95/60. What is the EARLIEST sign that non-invasive ventilation (NIV) is failing and intubation is needed?',
        fluff: 'The patient lives in a nursing home, has a daughter who is a nurse, and was admitted 3 days ago.',
        options: [
          { letter: 'A', text: 'Worsening hypoxemia despite optimal NIV settings', correct: false },
          { letter: 'B', text: 'Inability to protect the airway or clear secretions, or continued deterioration of mental status', correct: true },
          { letter: 'C', text: 'SpO2 falling below 85%', correct: false },
          { letter: 'D', text: 'Heart rate exceeding 120 beats per minute', correct: false }
        ],
        rationale: 'NIV failure is NOT defined by SpO2 or RR alone. The EARLIEST and most reliable sign is loss of protective airway reflexes (can\'t handle secretions, altered mental status) or continued clinical deterioration despite optimized settings. This patient is working hard; NIV may help, but if he can\'t protect his airway (which happens with sepsis/altered mental status), intubation is needed. Hypoxemia and tachycardia are expected in pneumonia; they don\'t automatically mean NIV failure. Fluff (nursing home, daughter\'s occupation, admission timeline) is irrelevant.',
        trapAnswers: [
          'A (Hypoxemia alone): Hypoxemia can improve with NIV optimization.',
          'C (SpO2 <85%): Specific number without clinical context is misleading.',
          'D (HR >120): Tachycardia is expected; not a sign of NIV failure.'
        ],
        keyPoints: 'NIV failure: Airway protection loss, altered mental status, continued deterioration. SpO2, HR, RR are trends, not hard endpoints.'
      }
    ],
    'Cardiac Arrest': [
      {
        id: 'CA001',
        curriculum: 'Cardiac Arrest / ACLS',
        scenario: 'A 58-year-old male collapses in front of his house. Bystander CPR started immediately. You arrive 4 minutes after collapse. You find him in V-fib on the monitor. The last shock was 2 minutes ago with no return of spontaneous circulation (ROSC). Current time is 2 minutes post-arrival. What is your next action?',
        fluff: 'The patient is obese, has a history of diabetes, and his dog is barking loudly.',
        options: [
          { letter: 'A', text: 'Continue CPR for 2 more minutes, then shock again', correct: true },
          { letter: 'B', text: 'Shock immediately', correct: false },
          { letter: 'C', text: 'Give IV epinephrine now and check rhythm', correct: false },
          { letter: 'D', text: 'Declare the patient deceased; too long downtime', correct: false }
        ],
        rationale: 'In V-fib, you shock every 2 minutes (per AHA 2024 guidelines). He was shocked 2 minutes ago; now is the time for another shock. You do NOT shock more frequently than every 2 minutes. CPR continues between shocks. Epinephrine is given AFTER the first shock (if no ROSC) and then every 3–5 minutes. Four minutes of downtime is NOT too long; ROSC has been achieved at much longer intervals. The fluff (obesity, diabetes, dog) does not change protocol.',
        trapAnswers: [
          'B (Shock immediately): Trap—students may panic and shock too often.',
          'C (Epi first): Epinephrine is adjunctive; electricity is primary in V-fib.',
          'D (Deceased): 4 minutes is NOT unsurvivable.'
        ],
        keyPoints: 'V-fib: Shock every 2 minutes. Epi after first shock, then every 3–5 min. Continue CPR.'
      },
      {
        id: 'CA002',
        curriculum: 'Cardiac Arrest / ACLS',
        scenario: 'You are resuscitating a 67-year-old with asystole. After 15 minutes of ACLS including 3 rounds of epinephrine and 2 doses of amiodarone, there is still no organized activity on the monitor. The patient has no signs of life, and you are in a remote area 30 minutes from the hospital. What is your termination consideration?',
        fluff: 'The patient is a retired teacher, has grandchildren waiting, and the weather is deteriorating.',
        options: [
          { letter: 'A', text: 'Continue ACLS indefinitely until you reach the hospital', correct: false },
          { letter: 'B', text: 'Asystole has a dismal prognosis; consider termination of resuscitation in the field per local protocol and absence of reversible factors', correct: true },
          { letter: 'C', text: 'Resuscitate for at least 30 minutes before stopping', correct: false },
          { letter: 'D', text: 'Shock the asystolic rhythm once and then stop', correct: false }
        ],
        rationale: 'Asystole in a normothermic patient with no reversible cause (no hypothermia, no drug toxin, no massive trauma) has an extremely poor prognosis. If 15+ minutes of ACLS with appropriate drugs has not produced organized activity, continuing resuscitation is often futile. Most protocols allow termination in the field after 20–30 minutes of ACLS with no ROSC if reversible causes are excluded. The fluff (occupation, family, weather) does NOT override the clinical reality.',
        trapAnswers: [
          'A (Indefinitely): Trap—this is resource-draining and futile.',
          'C (30 minutes minimum): Some protocols do this, but 15 minutes of no response is significant.',
          'D (One shock): Asystole does not respond to shocks; shocks are for V-fib/V-tach.'
        ],
        keyPoints: 'Asystole + 15–20 min no ROSC + no reversible causes = consider termination. Check for hypothermia, drug toxin, causes first.'
      },
      {
        id: 'CA003',
        curriculum: 'Cardiac Arrest / ACLS',
        scenario: 'A 3-year-old is found face-down in a swimming pool. You initiate CPR immediately. After 2 minutes, the rhythm is pulseless ventricular tachycardia (V-tach). You do not have a defibrillator available. What is your next action?',
        fluff: 'The child is small for his age, the pool is public, and there are three lifeguards present.',
        options: [
          { letter: 'A', text: 'Continue high-quality CPR and send someone to get an AED as quickly as possible', correct: true },
          { letter: 'B', text: 'Perform abdominal thrusts to dislodge water from the airway', correct: false },
          { letter: 'C', text: 'Place the child in the recovery position and reassess in 2 minutes', correct: false },
          { letter: 'D', text: 'Give epinephrine immediately and reassess rhythm', correct: false }
        ],
        rationale: 'Pulseless V-tach in a child requires defibrillation ASAP. While waiting for an AED, continue HIGH-QUALITY CPR (hard and fast). Epinephrine is adjunctive, not primary. Abdominal thrusts and recovery position are inappropriate for cardiac arrest. The fluff (pool size, lifeguards) hints that an AED may be available nearby—send someone to retrieve it immediately.',
        trapAnswers: [
          'B (Abdominal thrusts): Relevant for choking, not cardiac arrest.',
          'C (Recovery position): This is for unconscious, breathing patients.',
          'D (Epi immediately): Epi is secondary to defibrillation in pulseless V-tach.'
        ],
        keyPoints: 'Pulseless V-tach: CPR + AED immediately. For children, dose defibrillation carefully (0.5–2 J/kg initial, then 2–4 J/kg).'
      },
      {
        id: 'CA004',
        curriculum: 'Cardiac Arrest / ACLS',
        scenario: 'A 55-year-old with no prior cardiac history collapses in cardiac arrest. You initiate CPR. After 1 minute, you have an AED available. The rhythm is organized, narrow-complex at 120 bpm. Pulse check reveals NO pulse. What is your next action?',
        fluff: 'The patient collapsed while jogging, has two sons, and his wallet is in his running pouch.',
        options: [
          { letter: 'A', text: 'Analyze the rhythm and shock if indicated', correct: true },
          { letter: 'B', text: 'Continue CPR for 2 minutes without shocking an organized rhythm', correct: false },
          { letter: 'C', text: 'Give IV epinephrine first, then reassess rhythm', correct: false },
          { letter: 'D', text: 'Assume the patient is stable since the rhythm is organized', correct: false }
        ],
        rationale: 'Pulseless electrical activity (PEA) is present—organized rhythm without a pulse. The AED will analyze and typically will NOT recommend shock for PEA. However, you MUST check for shock-able rhythms (V-fib, V-tach). The key is: organized rhythm + NO PULSE = PEA (or asystole if flat line). Continue CPR, IV access, epinephrine every 3–5 minutes, and search for reversible causes (tension pneumo, tamponade, thrombosis, etc.). The fluff (jogging, family, wallet) is irrelevant.',
        trapAnswers: [
          'B (CPR for 2 min): You must analyze the rhythm to see if it\'s shockable.',
          'C (Epi first): Epi is adjunctive; analyze rhythm first.',
          'D (Assume stable): NO PULSE = cardiac arrest, regardless of rhythm.'
        ],
        keyPoints: 'Organized rhythm + no pulse = PEA. CPR, epinephrine, search for reversibles (4 H\'s and 4 T\'s).'
      },
      {
        id: 'CA005',
        curriculum: 'Cardiac Arrest / ACLS',
        scenario: 'You are resuscitating a 72-year-old male found in cardiac arrest in his bedroom. After 10 minutes of ACLS with 2 doses of epinephrine, the rhythm changes to organized, narrow-complex at 65 bpm with a palpable pulse. Blood pressure is 90/55. What is your next action?',
        fluff: 'The patient has a history of hypertension, his wife found him, and he is 45 minutes from the nearest hospital.',
        options: [
          { letter: 'A', text: 'Declare ROSC achieved and transport with continuous monitoring', correct: true },
          { letter: 'B', text: 'Discontinue CPR, assume patient is dead, and declare', correct: false },
          { letter: 'C', text: 'Continue CPR because the blood pressure is too low', correct: false },
          { letter: 'D', text: 'Give vasopressors immediately to increase blood pressure', correct: false }
        ],
        rationale: 'Return of Spontaneous Circulation (ROSC) is defined as: organized rhythm + palpable pulse. This patient has BOTH. Stop CPR. Blood pressure of 90/55 is low but is ROSC. Transport immediately to a facility with cardiac catheterization capability (primary PCI for presumed MI). The fluff (hypertension history, wife present, distance) does not change the definition of ROSC.',
        trapAnswers: [
          'B (Assume dead): ROSC clearly achieved.',
          'C (Continue CPR): CPR is contraindicated with ROSC; you may cause harm.',
          'D (Vasopressors): Hypotension post-ROSC is expected; avoid vasopressors that increase afterload unnecessarily.'
        ],
        keyPoints: 'ROSC: Organized rhythm + palpable pulse. Stop CPR, transport to PCI-capable center, post-ROSC care (temp control, imaging).'
      },
      {
        id: 'CA006',
        curriculum: 'Cardiac Arrest / ACLS',
        scenario: 'A 6-year-old is pulled from a pool after 8 minutes of submersion. You initiate CPR. After 5 minutes of high-quality CPR and bag-valve-mask ventilation, you still have no organized rhythm and no pulse. What is your concern regarding termination in pediatric drowning?',
        fluff: 'The child has siblings playing nearby, the water was cold, and the parents are in extreme distress.',
        options: [
          { letter: 'A', text: 'Pediatric drowning has a better prognosis; continue aggressive resuscitation', correct: true },
          { letter: 'B', text: 'Five minutes is too long; declare the child deceased', correct: false },
          { letter: 'C', text: 'The child is clearly anoxic; stop resuscitation', correct: false },
          { letter: 'D', text: 'Continue CPR only if the water temperature was below 20°C', correct: false }
        ],
        rationale: 'Pediatric drowning victims have remarkable recovery potential, especially in cold water. Children have survived with good neurologic outcomes after 15–20+ minutes of submersion due to the "cold water mammalian reflex" and lower metabolic demands. Continue aggressive resuscitation. Cold-water drowning can offer neuroprotection. The fluff (siblings, distress) is emotionally relevant but does not change the medical approach.',
        trapAnswers: [
          'B (5 min too long): Not true in pediatric drowning; continue resuscitation.',
          'C (Anoxic/dead): Do not declare until the patient is warm and dead.',
          'D (Temperature-dependent): Some protocols do consider cold water, but aggressive resuscitation should continue regardless.'
        ],
        keyPoints: 'Pediatric drowning: NEVER give up. Continue CPR, warm slowly, transport. Good outcomes reported after >20 min submersion.'
      },
      {
        id: 'CA007',
        curriculum: 'Cardiac Arrest / ACLS',
        scenario: 'A 45-year-old male is found in cardiac arrest with a rhythm of V-fib. You shock him once (200 J biphasic); no ROSC. CPR resumes. At the 2-minute mark, you reassess the rhythm and find V-fib persists. What medication should be given now?',
        fluff: 'The patient is obese, was eating a sandwich, and his ambulance is 2 minutes away.',
        options: [
          { letter: 'A', text: 'Epinephrine 1 mg IV push', correct: true },
          { letter: 'B', text: 'Amiodarone 300 mg IV push', correct: false },
          { letter: 'C', text: 'Atropine 0.5–1 mg IV push', correct: false },
          { letter: 'D', text: 'Lidocaine 1–1.5 mg/kg IV push', correct: false }
        ],
        rationale: 'AHA 2024 ACLS guideline: After first shock with no ROSC, give epinephrine IMMEDIATELY. Repeat every 3–5 minutes. Amiodarone is for persistent V-fib/V-tach AFTER the first shock and epinephrine (or as a second-line if first dose of epi doesn\'t work). Atropine is not used in cardiac arrest. Lidocaine is rarely used now. The fluff (obesity, sandwich, ambulance) does not change the medication sequence.',
        trapAnswers: [
          'B (Amiodarone): Given AFTER epinephrine, not before.',
          'C (Atropine): Not indicated in cardiac arrest per current guidelines.',
          'D (Lidocaine): Outdated; amiodarone is preferred.'
        ],
        keyPoints: 'V-fib: Shock, CPR, epi at 2 min. Shock again, CPR. Amiodarone/lidocaine for persistent shockable rhythms.'
      },
      {
        id: 'CA008',
        curriculum: 'Cardiac Arrest / ACLS',
        scenario: 'During resuscitation of a 60-year-old in V-fib, you administer epinephrine 1 mg IV. After 3 minutes of CPR, the patient has not achieved ROSC, and the rhythm is still V-fib. The current time is 5 minutes from collapse. Should you give epinephrine again?',
        fluff: 'The patient has a pacemaker, is on dialysis, and his family is demanding updates.',
        options: [
          { letter: 'A', text: 'Yes, repeat epinephrine 1 mg IV now', correct: true },
          { letter: 'B', text: 'No, epinephrine should not be repeated', correct: false },
          { letter: 'C', text: 'Yes, double the dose to 2 mg IV', correct: false },
          { letter: 'D', text: 'No, switch to amiodarone instead', correct: false }
        ],
        rationale: 'Epinephrine is given every 3–5 minutes in cardiac arrest. First dose at 2 minutes (post-first shock), second dose at 5 minutes. The dose remains 1 mg IV (do NOT double). The fluff (pacemaker, dialysis, family) does not change the medication schedule.',
        trapAnswers: [
          'B (Never repeat): False; epi is repeated every 3–5 min.',
          'C (Double dose): Dangerous and not evidence-based.',
          'D (Switch to amio): Amio is for refractory V-fib; epi is the first catecholamine.'
        ],
        keyPoints: 'Epinephrine: 1 mg IV every 3–5 minutes in cardiac arrest. Do NOT increase dose.'
      },
      {
        id: 'CA009',
        curriculum: 'Cardiac Arrest / ACLS',
        scenario: 'A 78-year-old is found in cardiac arrest in the community. Bystander CPR is ongoing. You arrive 12 minutes after collapse. The rhythm is asystole. After 3 minutes of your resuscitation (15 minutes total), there is still asystole and no signs of life. The patient is in a cold environment. What should you consider?',
        fluff: 'The patient is homeless, has no family available, and weather is below freezing.',
        options: [
          { letter: 'A', text: 'Hypothermia may be present; consider transport to a facility with extracorporeal rewarming capability', correct: true },
          { letter: 'B', text: 'Declare the patient deceased; 15 minutes of downtime is unsurvivable', correct: false },
          { letter: 'C', text: 'Continue standard ACLS and resuscitate indefinitely', correct: false },
          { letter: 'D', text: 'Stop resuscitation; the patient is clearly cold', correct: false }
        ],
        rationale: 'The saying goes, "No one is dead until they are warm and dead." Hypothermia profoundly decreases metabolism and improves neurologic outcomes after prolonged cardiac arrest. A cold patient (especially an elderly patient in a cold environment) may have survived much longer downtime than a normothermic patient. Continue resuscitation, transport to ECMO/ECLS-capable facility if available. The fluff (homeless, no family, freezing weather) is actually a CLUE to hypothermia.',
        trapAnswers: [
          'B (15 min unsurvivable): Not in hypothermia.',
          'C (Indefinitely): Some limits apply, but hypothermia changes the calculation.',
          'D (Stop; too cold): Cold environment is a reason to resuscitate MORE aggressively.'
        ],
        keyPoints: 'Cold = prolonged resuscitation justified. Transport for ECMO/rewarming. Classic saying: "Warm and dead before you call it."'
      },
      {
        id: 'CA010',
        curriculum: 'Cardiac Arrest / ACLS',
        scenario: 'You are performing CPR on an adult male. You have delivered 8 cycles of CPR (about 4 minutes) with high-quality chest compressions. An AED arrives. You quickly analyze the rhythm and find organized atrial activity with a narrow complex at 80 bpm, but NO palpable pulse. What is this rhythm?',
        fluff: 'The patient is in the gym, has a personal trainer nearby, and the gym has a defibrillator mounted on the wall.',
        options: [
          { letter: 'A', text: 'Pulseless electrical activity (PEA)', correct: true },
          { letter: 'B', text: 'Normal sinus rhythm', correct: false },
          { letter: 'C', text: 'Sinus bradycardia', correct: false },
          { letter: 'D', text: 'Atrial flutter', correct: false }
        ],
        rationale: 'PEA is organized electrical activity without a pulse. The rate, morphology, or complexity do NOT matter; if there is NO PULSE, it is cardiac arrest. The AED will NOT recommend shock (PEA is not shockable). Continue CPR, epinephrine, and search for reversible causes (4 H\'s: hyperkalemia, hypoxia, hypothermia, hypovolemia; 4 T\'s: tension pneumo, tamponade, thrombosis pulmonary/coronary, toxins). The fluff (gym, trainer, AED location) is irrelevant to the rhythm identification.',
        trapAnswers: [
          'B (Normal sinus): Normal sinus has a pulse.',
          'C (Bradycardia): Bradycardia has a pulse.',
          'D (Atrial flutter): Has a pulse and is too fast for this scenario.'
        ],
        keyPoints: 'PEA: Organized electrical + no pulse. CPR, epi, search reversibles. Prognosis depends on underlying cause.'
      }
    ],
    'Shock': [
      {
        id: 'SH001',
        curriculum: 'Shock / Hypoperfusion',
        scenario: 'A 35-year-old male is involved in a motor vehicle crash with significant extrication required. Externally, he is intact, but vital signs are: BP 92/58, HR 128, RR 24, skin cool and pale. He is alert. What type of shock is he most likely in?',
        fluff: 'The crash occurred on a busy highway, multiple agencies are on scene, and traffic is backed up.',
        options: [
          { letter: 'A', text: 'Cardiogenic shock', correct: false },
          { letter: 'B', text: 'Hypovolemic shock secondary to occult hemorrhage', correct: true },
          { letter: 'C', text: 'Anaphylactic shock', correct: false },
          { letter: 'D', text: 'Neurogenic shock', correct: false }
        ],
        rationale: 'Trauma + hypotension + tachycardia + cool, pale skin = hypovolemic shock until proven otherwise. The mechanism is high-energy blunt trauma; occult hemorrhage into the abdomen, pelvis, or chest is presumed. Cardiogenic shock would require primary cardiac pathology. Anaphylaxis would require a known allergen exposure. Neurogenic shock occurs with spinal cord injury (and is typically bradycardic initially). The fluff (highway, agencies, traffic) is irrelevant to the shock classification.',
        trapAnswers: [
          'A (Cardiogenic): No evidence of primary cardiac injury.',
          'C (Anaphylaxis): No allergen history.',
          'D (Neurogenic): Would expect bradycardia, not tachycardia.'
        ],
        keyPoints: 'Trauma + hypotension + tachycardia + cool skin = Hemorrhagic shock. Manage: STOP bleeding, IV access, transport.'
      },
      {
        id: 'SH002',
        curriculum: 'Shock / Hypoperfusion',
        scenario: 'A 68-year-old female with a history of heart failure is brought in short of breath, with extreme anxiety, and rales throughout bilateral lung fields. BP is 150/95, HR 110, RR 26. She is sitting upright, tripoding. What is the PRIMARY mechanism of hypoperfusion?',
        fluff: 'She did not take her medications this morning, it is a hot day, and she just returned from a cruise.',
        options: [
          { letter: 'A', text: 'The heart is not pumping effectively; cardiogenic shock', correct: true },
          { letter: 'B', text: 'Fluid loss; hypovolemic shock', correct: false },
          { letter: 'C', text: 'Neurogenic shock from anxiety', correct: false },
          { letter: 'D', text: 'Septic shock from acute infection', correct: false }
        ],
        rationale: 'Heart failure exacerbation with pulmonary edema = cardiogenic shock. The heart cannot pump; blood backs up into the lungs. Elevated BP and tachycardia are compensatory. The fluff (meds, weather, cruise) are CLUES to HF exacerbation (diuretics missed, likely fluid overload from cruise diet/salt). Hypovolemia does NOT cause pulmonary edema. Anxiety alone does not cause this degree of respiratory distress. No fever, so sepsis is unlikely.',
        trapAnswers: [
          'B (Hypovolemic): Hypovolemia does NOT cause bilateral rales.',
          'C (Neurogenic from anxiety): Anxiety alone does not cause pulmonary edema.',
          'D (Septic): No fever mentioned; unlikely.'
        ],
        keyPoints: 'CHF + rales + hypoxia = cardiogenic shock. Manage: Position upright, O2, diuretics, preload reduction.'
      },
      {
        id: 'SH003',
        curriculum: 'Shock / Hypoperfusion',
        scenario: 'A 42-year-old with severe diarrhea for 3 days is brought to the ED. BP is 88/54, HR 132, RR 20, and skin turgor is poor. He is lethargic but responds to voice. What shock state is this?',
        fluff: 'He went on a hiking trip, drank from a stream, and has had abdominal cramping.',
        options: [
          { letter: 'A', text: 'Hypovolemic shock from fluid loss', correct: true },
          { letter: 'B', text: 'Septic shock from enteric infection', correct: false },
          { letter: 'C', text: 'Cardiogenic shock from dehydration', correct: false },
          { letter: 'D', text: 'Anaphylactic shock', correct: false }
        ],
        rationale: 'Severe diarrhea x3 days = massive fluid loss. Hypotension + tachycardia + altered mental status + poor skin turgor = hypovolemic shock. While he may have enteric infection (giardia from stream water), the PRIMARY shock mechanism is fluid loss, not sepsis (no fever, no systemic inflammatory response). Cardiogenic shock does not result from dehydration alone. Anaphylaxis would present differently. The fluff (hiking, stream, cramping) is contextual but doesn\'t change the classification.',
        trapAnswers: [
          'B (Septic): While infection is likely, shock is from fluid loss, not infection.',
          'C (Cardiogenic): Dehydration → hypovolemia, not primary cardiac failure.',
          'D (Anaphylaxis): No allergen history.'
        ],
        keyPoints: 'Severe gastroenteritis → hypovolemic shock. Manage: IV fluid resuscitation, electrolyte correction, infection treatment.'
      },
      {
        id: 'SH004',
        curriculum: 'Shock / Hypoperfusion',
        scenario: 'A 55-year-old male with sepsis presents with: BP 85/50 (down from 120/80 two hours ago), HR 115, RR 28, warm and flushed skin, and altered mental status. What is happening at the cellular level in early septic shock?',
        fluff: 'He had a urinary catheter placed three days ago, has a fever of 102°F, and his wife is a nurse.',
        options: [
          { letter: 'A', text: 'Peripheral vasoconstriction causing inadequate tissue perfusion', correct: false },
          { letter: 'B', text: 'Peripheral vasodilation with maldistribution of blood flow and inadequate cellular oxygen utilization', correct: true },
          { letter: 'C', text: 'Decreased cardiac contractility alone', correct: false },
          { letter: 'D', text: 'Fluid overload causing pulmonary edema', correct: false }
        ],
        rationale: 'Septic shock is characterized by distributive shock: peripheral vasodilation, relative hypovolemia, and maldistribution of blood flow. Some organs are overperfused while others are underperfused. Cellular oxygen utilization is impaired despite adequate oxygen delivery in early stages. Warm, flushed skin indicates vasodilation (NOT the vasoconstriction of hemorrhagic shock). The altered mental status indicates inadequate cerebral perfusion. The fluff (catheter, fever, wife\'s profession) are clues to infection source.',
        trapAnswers: [
          'A (Vasoconstriction): Wrong; septic shock is vasodilatory.',
          'C (Cardiac contractility alone): Decreased contractility is part of it but not the PRIMARY mechanism.',
          'D (Fluid overload): Septic shock is relative hypovolemia, not overload.'
        ],
        keyPoints: 'Septic shock: Vasodilation + maldistribution + impaired O2 utilization. Manage: Antibiotics, fluid resuscitation, vasopressors if needed.'
      },
      {
        id: 'SH005',
        curriculum: 'Shock / Hypoperfusion',
        scenario: 'A 30-year-old with asthma is stung by a bee. Within 5 minutes, he develops urticaria, wheezing, and hypotension (BP 70/40). He is anxious and confused. HR is 140. What type of shock is this?',
        fluff: 'The sting occurred at a family picnic, his mother is with him, and he has a known bee allergy.',
        options: [
          { letter: 'A', text: 'Anaphylactic shock', correct: true },
          { letter: 'B', text: 'Asthmatic exacerbation without shock', correct: false },
          { letter: 'C', text: 'Neurogenic shock from anxiety', correct: false },
          { letter: 'D', text: 'Cardiogenic shock from elevated heart rate', correct: false }
        ],
        rationale: 'Bee sting + urticaria + wheezing + hypotension + altered mental status = anaphylaxis with anaphylactic (distributive) shock. The mechanism is massive histamine release causing peripheral vasodilation and increased capillary permeability. This is a true emergency requiring immediate IM epinephrine. Asthma alone does not cause hypotension. Anxiety-induced neurogenic shock does not produce urticaria. Elevated HR from shock is compensatory, not the cause. The fluff (picnic, mother, known allergy) are contextual.',
        trapAnswers: [
          'B (Asthma alone): Asthma causes bronchospasm but not hypotensive shock.',
          'C (Neurogenic from anxiety): Anxiety does not cause urticaria or profound shock.',
          'D (Cardiogenic from tachycardia): Tachycardia is a sign, not the cause.'
        ],
        keyPoints: 'Anaphylaxis: Allergen + urticaria + respiratory/cardiovascular collapse. FIRST action: IM epi 0.3–0.5 mg IM.'
      },
      {
        id: 'SH006',
        curriculum: 'Shock / Hypoperfusion',
        scenario: 'A 40-year-old with spinal cord injury at T4 presents with: BP 70/45, HR 55 (bradycardia), warm skin, and flaccid paralysis below the injury. What is the PRIMARY mechanism of hypotension?',
        fluff: 'The injury occurred 2 hours ago in a motorcycle accident, his spinal cord is confirmed intact at imaging, and he denies pain.',
        options: [
          { letter: 'A', text: 'Loss of sympathetic tone below the injury causing vasodilation (neurogenic shock)', correct: true },
          { letter: 'B', text: 'Hemorrhagic shock from spinal cord bleeding', correct: false },
          { letter: 'C', text: 'Bradycardia alone is causing the hypotension', correct: false },
          { letter: 'D', text: 'Anaphylaxis from the trauma', correct: false }
        ],
        rationale: 'High spinal cord injury (T4 and above) disrupts sympathetic outflow, causing peripheral vasodilation and loss of vascular tone. Unopposed parasympathetic activity causes bradycardia. This is NEUROGENIC shock. The fluff says "spinal cord intact"—meaning no hemorrhage or cord transection; the shock is purely from loss of sympathetic tone. Manage with fluid resuscitation and vasopressors (phenylephrine, epinephrine) to restore vascular tone.',
        trapAnswers: [
          'B (Hemorrhagic): The cord is noted as intact; no significant bleeding.',
          'C (Bradycardia alone): Bradycardia is compensatory; the primary issue is vasodilation.',
          'D (Anaphylaxis): No allergen exposure.'
        ],
        keyPoints: 'High SCI (T4+) → neurogenic shock: vasodilation + bradycardia. Manage: fluids, pressors, spinal immobilization.'
      },
      {
        id: 'SH007',
        curriculum: 'Shock / Hypoperfusion',
        scenario: 'A patient in compensated shock has a BP of 95/60 and appears to still be perfusing major organs. What is the significance of this?',
        fluff: 'The patient is a college athlete, has low baseline BP, and is calm.',
        options: [
          { letter: 'A', text: 'The patient is not in shock; vital signs are normal for them', correct: false },
          { letter: 'B', text: 'Compensatory mechanisms (tachycardia, vasoconstriction, increased contractility) are maintaining perfusion, but the patient is still in shock and requires aggressive management', correct: true },
          { letter: 'C', text: 'The patient requires no treatment since they are compensated', correct: false },
          { letter: 'D', text: 'This indicates good prognosis with no further deterioration', correct: false }
        ],
        rationale: 'Compensated shock is STILL SHOCK. The body is using maximum compensatory effort (high HR, peripheral vasoconstriction, increased contractility) to maintain adequate BP and organ perfusion. However, these mechanisms are finite. The patient will decompensate if not treated. A low baseline BP (athlete) is different from acute hypotension with tachycardia and poor perfusion (shock). The fluff tries to confuse by suggesting the BP is normal for them.',
        trapAnswers: [
          'A (Not in shock): Acute hypotension with compensation = shock.',
          'C (No treatment needed): WRONG; treat early shock before decompensation.',
          'D (Good prognosis): Depends on underlying cause and speed of treatment.'
        ],
        keyPoints: 'Compensated shock: Maintenance of BP but at cost of high HR, cold extremities, altered mentation. Treat early.'
      },
      {
        id: 'SH008',
        curriculum: 'Shock / Hypoperfusion',
        scenario: 'A 70-year-old with an acute MI presents with signs of cardiogenic shock: hypotension, tachycardia, cool extremities, and pulmonary edema. What is the most appropriate initial prehospital intervention?',
        fluff: 'The patient has multiple comorbidities, his daughter is demanding aggressive treatment, and the hospital is 20 minutes away.',
        options: [
          { letter: 'A', text: 'Aggressive IV fluid boluses to increase preload', correct: false },
          { letter: 'B', text: 'High-flow oxygen, position of comfort, minimal fluid, rapid transport to PCI-capable facility', correct: true },
          { letter: 'C', text: 'Aggressive diuretics in the field', correct: false },
          { letter: 'D', text: 'Vasopressors in the field without IV access', correct: false }
        ],
        rationale: 'Cardiogenic shock with pulmonary edema requires PRELOAD REDUCTION, not increase. The heart is too weak to handle fluid; it backs up into the lungs. Management: Position upright, O2, minimize IV fluids (only what\'s needed for access), and transport rapidly. Diuretics are a hospital intervention. Vasopressors may be needed in hospital but require careful hemodynamic monitoring. The fluff (comorbidities, daughter, distance) should not change the evidence-based approach.',
        trapAnswers: [
          'A (Aggressive fluids): WRONG; fluids worsen pulmonary edema.',
          'C (Diuretics in field): Typically a hospital intervention.',
          'D (Pressors without IV): No prehospital vasopressors; IV access first if given.'
        ],
        keyPoints: 'Cardiogenic shock: Upright positioning, O2, MINIMAL fluids, rapid transport. Avoid aggressive fluid resuscitation.'
      },
      {
        id: 'SH009',
        curriculum: 'Shock / Hypoperfusion',
        scenario: 'A trauma patient with hemorrhagic shock is being resuscitated. What is the MOST important prehospital intervention that prevents further deterioration?',
        fluff: 'The patient is male, age 45, injured in a fall from a height, and is on anticoagulants.',
        options: [
          { letter: 'A', text: 'Massive IV fluid boluses', correct: false },
          { letter: 'B', text: 'Control of external bleeding and rapid transport to a trauma center', correct: true },
          { letter: 'C', text: 'Aggressive vasopressor use', correct: false },
          { letter: 'D', text: 'Prehospital blood product transfusion', correct: false }
        ],
        rationale: 'The PRIMARY intervention for hemorrhagic shock is HEMORRHAGE CONTROL. Direct pressure, elevation, tourniquet application (if needed) on external bleeding. Rapid transport is critical. Balanced fluid resuscitation is important but is SECONDARY to bleeding control. Vasopressors are not first-line prehospital. Blood products are hospital-initiated. The fluff (age, mechanism, anticoagulation) does not change the primary intervention.',
        trapAnswers: [
          'A (Aggressive fluids alone): Fluids without bleeding control = worsening hemorrhage.',
          'C (Vasopressors): Afterload agents may cause vasoconstriction and worsen tissue perfusion.',
          'D (Blood products prehospital): Not done in most EMS systems.'
        ],
        keyPoints: 'Hemorrhagic shock: Control bleeding FIRST, then balanced fluid resuscitation, then transport.'
      },
      {
        id: 'SH010',
        curriculum: 'Shock / Hypoperfusion',
        scenario: 'A patient in profound shock has been resuscitated with fluids and vasopressors for 30 minutes. There is still no improvement in perfusion (lactate rising, mental status declining). What does this suggest?',
        fluff: 'The patient is elderly, has been intubated, and the team is exhausted.',
        options: [
          { letter: 'A', text: 'More fluids and higher doses of vasopressors will definitely help', correct: false },
          { letter: 'B', text: 'There is likely an uncontrolled source of shock (continued hemorrhage, septic focus, cardiogenic cause) that requires surgical or procedural intervention', correct: true },
          { letter: 'C', text: 'The patient is beyond help; stop resuscitation', correct: false },
          { letter: 'D', text: 'Shock from aging is irreversible', correct: false }
        ],
        rationale: 'Refractory shock (no response to standard resuscitation) suggests an unrecognized or uncontrolled source. Search for: ongoing hemorrhage (need surgery), septic source (need source control), cardiac tamponade (need pericardiocentesis), tension pneumothorax (need decompression), massive MI (need interventional cardiology), etc. Blindly escalating fluids and pressors without addressing the underlying cause is futile. The fluff (elderly, intubated, fatigue) does NOT mean you give up; it means you think harder.',
        trapAnswers: [
          'A (More fluids/pressors): Without addressing the source, escalation is futile.',
          'C (Give up): Not appropriate until all reversible causes are addressed.',
          'D (Age irreversible): Age is not the shock cause; the underlying etiology is.'
        ],
        keyPoints: 'Refractory shock: Search for uncontrolled source. Consider hemorrhage, sepsis, cardiac cause. Surgical/interventional consultation.'
      }
    ],
    'Pharmacology': [
      {
        id: 'PH001',
        curriculum: 'Pharmacology / Medications',
        scenario: 'A 65-year-old with atrial fibrillation is on digoxin 0.25 mg daily. He presents with nausea, vomiting, and a heart rate of 38 bpm with AV blocks visible on the monitor. What is the most likely problem?',
        fluff: 'He recently had a urinary tract infection treated with antibiotics, started a new diet, and skipped doses occasionally.',
        options: [
          { letter: 'A', text: 'Acute digitalis toxicity', correct: true },
          { letter: 'B', text: 'Progression of his atrial fibrillation', correct: false },
          { letter: 'C', text: 'Acute myocardial infarction', correct: false },
          { letter: 'D', text: 'Sepsis from unresolved infection', correct: false }
        ],
        rationale: 'The triad of nausea/vomiting + bradycardia + AV blocks suggests digitalis toxicity. Digoxin has a narrow therapeutic window. The fluff is KEY: antibiotics (especially fluoroquinolones) can increase digoxin levels by competing for renal elimination. Dietary changes (lower potassium) also increase toxicity. Skipped doses don\'t directly cause toxicity, but dose accumulation does. Management: Check digoxin level, electrolytes (especially K+, Mg2+, Ca2+), hold digoxin, and treat arrhythmias.',
        trapAnswers: [
          'B (AF progression): AF progression does not typically cause AV blocks.',
          'C (MI): No chest pain or other MI signs mentioned.',
          'D (Sepsis): Resolved infection; temperature not mentioned.'
        ],
        keyPoints: 'Digitalis toxicity: Narrow therapeutic index. NSAIDs, antibiotics, renal disease increase levels. Monitor K+, Mg2+.'
      },
      {
        id: 'PH002',
        curriculum: 'Pharmacology / Medications',
        scenario: 'A 40-year-old with hypertension is started on lisinopril (an ACE inhibitor). Two weeks later, she develops a persistent dry cough. What is this cough due to?',
        fluff: 'She also started a new exercise routine, increased her fluid intake, and has seasonal allergies.',
        options: [
          { letter: 'A', text: 'ACE inhibitors block degradation of bradykinin, accumulating in the lungs and causing cough', correct: true },
          { letter: 'B', text: 'Lisinopril causes immunosuppression leading to infection', correct: false },
          { letter: 'C', text: 'The cough is from her seasonal allergies exacerbated by exercise', correct: false },
          { letter: 'D', text: 'Increased fluid intake is causing pulmonary edema', correct: false }
        ],
        rationale: 'ACE inhibitors block the conversion of angiotensin I to angiotensin II BUT also block the degradation of bradykinin. Bradykinin accumulates and causes cough in ~10–15% of patients. This is a known side effect and is benign. The fluff (exercise, fluid, allergies) tries to confuse, but the timing (2 weeks post-start of ACE-I) is classic. Management: Switch to ARB (angiotensin receptor blocker) which does not cause cough.',
        trapAnswers: [
          'B (Immunosuppression): ACE-I does not cause immunosuppression.',
          'C (Allergies/exercise): Timing correlates with medication, not these factors.',
          'D (Pulmonary edema): ACE-I treats hypertension; it doesn\'t cause overload.'
        ],
        keyPoints: 'ACE-I dry cough: Bradykinin accumulation. Common (~10%), benign, resolved by switching to ARB.'
      },
      {
        id: 'PH003',
        curriculum: 'Pharmacology / Medications',
        scenario: 'A 55-year-old male is prescribed atorvastatin for high cholesterol. After 3 months, he complains of severe muscle pain and weakness. Creatine kinase (CK) is elevated. What is the diagnosis?',
        fluff: 'He recently started a new workout program, drinks grapefruit juice daily, and is taking clarithromycin for a respiratory infection.',
        options: [
          { letter: 'A', text: 'Statin-induced myopathy/rhabdomyolysis', correct: true },
          { letter: 'B', text: 'Overuse injury from his workout program', correct: false },
          { letter: 'C', text: 'Clarithromycin-induced infection', correct: false },
          { letter: 'D', text: 'Potassium depletion from the statin', correct: false }
        ],
        rationale: 'Statins can cause myopathy by depleting muscle CoQ10. The fluff is KEY: grapefruit juice INHIBITS CYP3A4, increasing atorvastatin levels. Clarithromycin also inhibits CYP3A4, further raising levels. The combination is HIGH RISK for myopathy. Elevated CK confirms muscle breakdown. The workout program may exacerbate but is not the cause. Management: Stop statin immediately, monitor CK, rehydrate, and consider switching to pravastatin or rosuvastatin (less CYP3A4-dependent).',
        trapAnswers: [
          'B (Workout overuse): Elevation in CK and muscle weakness are severe for overuse.',
          'C (Infection): Clarithromycin does not cause myopathy.',
          'D (K+ depletion): Statins do not deplete potassium.'
        ],
        keyPoints: 'Statin myopathy: Risk increases with CYP3A4 inhibitors (grapefruit, macrolides, azoles). Monitor CK.'
      },
      {
        id: 'PH004',
        curriculum: 'Pharmacology / Medications',
        scenario: 'A 78-year-old on warfarin (INR 2.5) falls and hits her head. She is on no other medications. Imaging shows a small subdural hematoma. What is your immediate management concern?',
        fluff: 'She is alert, has no focal deficits, lives alone, and her daughter is calling for updates.',
        options: [
          { letter: 'A', text: 'Immediately reverse warfarin with high-dose vitamin K and FFP', correct: true },
          { letter: 'B', text: 'Observe at home; the hematoma is small', correct: false },
          { letter: 'C', text: 'Give aspirin to prevent thrombus', correct: false },
          { letter: 'D', text: 'Hold warfarin for one dose and recheck INR', correct: false }
        ],
        rationale: 'Head injury + warfarin = HIGH RISK for expansion of intracranial hemorrhage. Even a small SDH on a patient on warfarin requires urgent reversal. Management: Vitamin K (phytonadione) 10 mg IV PLUS Fresh Frozen Plasma (FFP) or Prothrombin Complex Concentrate (PCC) to immediately lower INR. The fluff (alert, no deficits) is FALSE REASSURANCE; small bleeds can expand quickly. Living alone increases risk of non-compliance with follow-up.',
        trapAnswers: [
          'B (Observe at home): DANGEROUS; warfarin + ICH requires intervention.',
          'C (Give aspirin): WRONG; you\'re anticoagulating a patient who\'s bleeding.',
          'D (Hold one dose): Too slow; reversal needed immediately.'
        ],
        keyPoints: 'Warfarin + intracranial bleed: Reverse with vitamin K + FFP/PCC immediately. Target INR <1.5.'
      },
      {
        id: 'PH005',
        curriculum: 'Pharmacology / Medications',
        scenario: 'A 45-year-old with epilepsy is on phenytoin and presents with gum hypertrophy, facial coarsening, hirsutism, and ataxia. What is most likely?',
        fluff: 'He has been on phenytoin for 5 years, recently missed several doses, and has poor dental hygiene.',
        options: [
          { letter: 'A', text: 'Phenytoin toxicity and/or chronic phenytoin use effects', correct: true },
          { letter: 'B', text: 'Uncontrolled seizures from missed doses', correct: false },
          { letter: 'C', text: 'Gingivitis from poor dental hygiene alone', correct: false },
          { letter: 'D', text: 'Hormonal imbalance unrelated to phenytoin', correct: false }
        ],
        rationale: 'Phenytoin has many chronic effects: gum hypertrophy, hirsutism, coarse facial features, and peripheral neuropathy. Ataxia, nystagmus, and nausea suggest ACUTE toxicity (high phenytoin level). The fluff about missed doses is a RED HERRING—missed doses would cause seizures, not these signs. Gum hypertrophy is exacerbated by poor oral hygiene but is a phenytoin effect. Management: Check phenytoin level, rehydrate, and consider switching to newer anticonvulsants (levetiracetam, valproate) with fewer side effects.',
        trapAnswers: [
          'B (Missed doses/seizures): Seizures don\'t cause gum hypertrophy or facial changes.',
          'C (Poor hygiene alone): Phenytoin causes the hypertrophy; hygiene exacerbates it.',
          'D (Hormonal): Phenytoin is the culprit.'
        ],
        keyPoints: 'Phenytoin chronic effects: Gum hypertrophy, hirsutism, facial coarsening. Acute toxicity: Ataxia, nystagmus, nausea.'
      },
      {
        id: 'PH006',
        curriculum: 'Pharmacology / Medications',
        scenario: 'A 60-year-old with COPD is on theophylline (a bronchodilator). He presents with tremor, tachycardia, nausea, and insomnia. What is the concern?',
        fluff: 'He recently started erythromycin for a respiratory infection and increased his caffeine intake.',
        options: [
          { letter: 'A', text: 'Theophylline toxicity (narrow therapeutic index)', correct: true },
          { letter: 'B', text: 'Acute COPD exacerbation', correct: false },
          { letter: 'C', text: 'Cardiac arrhythmia from COPD', correct: false },
          { letter: 'D', text: 'Caffeine withdrawal', correct: false }
        ],
        rationale: 'Theophylline has a NARROW THERAPEUTIC INDEX (10–20 mcg/mL). Toxicity presents with tremor, tachycardia, nausea, insomnia, and potentially arrhythmias. The fluff is KEY: erythromycin (macrolide) inhibits CYP3A4, raising theophylline levels. Increased caffeine is ADDITIVE (both are xanthines). Management: Check theophylline level, reduce dose or discontinue, and avoid macrolides. Switch to azithromycin (different metabolism).',
        trapAnswers: [
          'B (COPD exacerbation): Does not cause tremor or insomnia.',
          'C (Primary arrhythmia): Arrhythmia is FROM toxicity, not primary cardiac disease.',
          'D (Caffeine withdrawal): Withdrawal causes fatigue, not tachycardia or tremor.'
        ],
        keyPoints: 'Theophylline: Narrow TI. Macrolides, CYP3A4 inhibitors increase level. Monitor levels.'
      },
      {
        id: 'PH007',
        curriculum: 'Pharmacology / Medications',
        scenario: 'A 35-year-old female on oral contraceptives starts taking phenytoin for seizures. She calls 2 months later reporting breakthrough bleeding and asks if the pills are defective. What is happening?',
        fluff: 'She has been taking the pills regularly, recently changed pill brands, and her seizures are controlled.',
        options: [
          { letter: 'A', text: 'Phenytoin induces hepatic metabolism of estrogen, reducing contraceptive efficacy', correct: true },
          { letter: 'B', text: 'The pill brand change is causing the breakthrough bleeding', correct: false },
          { letter: 'C', text: 'The pills are defective and should be replaced', correct: false },
          { letter: 'D', text: 'Breakthrough bleeding is normal and requires no intervention', correct: false }
        ],
        rationale: 'Phenytoin is an ENZYME INDUCER (CYP3A4). It speeds up metabolism of estrogen in oral contraceptives, reducing their levels and efficacy. Breakthrough bleeding is a sign of insufficient estrogen. She is at risk of contraceptive failure. Management: Switch to a higher-dose estrogen pill or use an alternate contraceptive method (IUD, barrier). Fluff about pill brand is a distraction.',
        trapAnswers: [
          'B (Brand change): Timing correlates with phenytoin, not brand.',
          'C (Defective pills): Pills are fine; the drug interaction is the issue.',
          'D (Normal, no action): Breakthrough bleeding + seizure meds = drug interaction.'
        ],
        keyPoints: 'Phenytoin enzyme induction: Reduces efficacy of oral contraceptives. Counsel patients; consider higher-dose pill or alternative.'
      },
      {
        id: 'PH008',
        curriculum: 'Pharmacology / Medications',
        scenario: 'A 50-year-old male with depression is on sertraline (an SSRI). He is prescribed tramadol for pain. Within 24 hours, he develops confusion, agitation, muscle rigidity, and hyperthermia. What is this?',
        fluff: 'He has been on sertraline for 2 years at a stable dose, tramadol was just prescribed, and he has no other recent medication changes.',
        options: [
          { letter: 'A', text: 'Serotonin syndrome from SSRI + tramadol interaction', correct: true },
          { letter: 'B', text: 'Neuroleptic malignant syndrome (NMS)', correct: false },
          { letter: 'C', text: 'Acute myocardial infarction', correct: false },
          { letter: 'D', text: 'Sertraline toxicity from overdose', correct: false }
        ],
        rationale: 'Tramadol is a weak opioid that ALSO increases serotonin release. Combined with an SSRI, it risks SEROTONIN SYNDROME: confusion, agitation, muscle rigidity, hyperthermia, hyperreflexia, GI distress. This is a medical emergency. Management: Discontinue tramadol and sertraline, supportive care, benzodiazepines for agitation, cooling measures, and ICU monitoring if severe. NMS is from antipsychotics, not SSRIs. The fluff (stable sertraline dose, just-started tramadol) is the KEY timing clue.',
        trapAnswers: [
          'B (NMS): NMS is from antipsychotics, not SSRIs.',
          'C (MI): No cardiac risk factors or chest pain mentioned.',
          'D (Overdose): 2-year stable dose; just started tramadol.'
        ],
        keyPoints: 'Serotonin syndrome: SSRIs + serotonergic drugs (tramadol, St. John\'s Wort, MAOI). Stop drug, support, cool.'
      },
      {
        id: 'PH009',
        curriculum: 'Pharmacology / Medications',
        scenario: 'A 70-year-old with chronic kidney disease (creatinine 2.5, GFR 25) is prescribed gentamicin IV for infection. After 3 days of therapy, his creatinine rises to 3.8. What is the concern?',
        fluff: 'He has been on metformin for diabetes, his blood pressure is controlled, and he drinks plenty of water.',
        options: [
          { letter: 'A', text: 'Gentamicin-induced acute kidney injury (aminoglycoside nephrotoxicity)', correct: true },
          { letter: 'B', text: 'Metformin toxicity', correct: false },
          { letter: 'C', text: 'Dehydration despite water intake', correct: false },
          { letter: 'D', text: 'Progression of underlying chronic kidney disease', correct: false }
        ],
        rationale: 'Aminoglycosides (gentamicin) are NEPHROTOXIC, especially in patients with existing renal impairment. Gentamicin concentrates in renal tubules, causing acute tubular necrosis. GFR 25 is STAGE 4 CKD; dosing MUST be adjusted. Standard dosing in renal failure = overdose. Management: Calculate renally-adjusted dose or use once-daily dosing with level monitoring. The fluff (metformin) is a CLUE: metformin is contraindicated in renal failure anyway (risk of lactic acidosis).',
        trapAnswers: [
          'B (Metformin toxicity): Metformin is itself contraindicated in renal failure.',
          'C (Dehydration): He drinks plenty; the issue is the drug, not volume.',
          'D (CKD progression): Rise from 2.5 to 3.8 over 3 days is acute, not progression.'
        ],
        keyPoints: 'Aminoglycosides: Renally-adjusted dosing required. Avoid or use cautiously in CKD. Monitor creatinine and drug levels.'
      },
      {
        id: 'PH010',
        curriculum: 'Pharmacology / Medications',
        scenario: 'A 40-year-old is prescribed allopurinol for gout. One week later, he develops a widespread rash, fever, and hepatosplenomegaly. What is this?',
        fluff: 'He has a history of HLA-B*5801 allele, recently started the medication, and has mild URI symptoms.',
        options: [
          { letter: 'A', text: 'Allopurinol hypersensitivity syndrome (AHS)', correct: true },
          { letter: 'B', text: 'Viral infection with rash', correct: false },
          { letter: 'C', text: 'Gout flare', correct: false },
          { letter: 'D', text: 'Drug allergy to xanthine oxidase inhibition', correct: false }
        ],
        rationale: 'Allopurinol hypersensitivity syndrome (AHS) is a RARE but SERIOUS reaction: rash + fever + hepatomegaly + lymphadenopathy + renal dysfunction, typically 1–8 weeks post-start. STRONGLY associated with HLA-B*5801 allele (common in Asian, African, and Caucasian populations). Management: Discontinue allopurinol immediately, supportive care, corticosteroids if severe. The fluff about HLA-B*5801 is a KEY HINT (not random).',
        trapAnswers: [
          'B (Viral infection): Viral does not typically cause hepatosplenomegaly acutely.',
          'C (Gout flare): Gout flares are localized, not systemic.',
          'D (Xanthine oxidase allergy): AHS is immunologic, not a simple drug allergy.'
        ],
        keyPoints: 'Allopurinol hypersensitivity syndrome: Rare but severe. HLA-B*5801+ high risk. Discontinue immediately.'
      }
    ],
    'Trauma': [
      {
        id: 'TR001',
        curriculum: 'Trauma',
        scenario: 'A 25-year-old unrestrained driver is ejected from a vehicle at highway speed. He is unresponsive, GCS 6, with a BP of 88/50, HR 130, RR 28. His abdomen is rigid and distended. What is your priority?',
        fluff: 'The vehicle was a sports car, bystanders are filming with phones, and the weather is sunny.',
        options: [
          { letter: 'A', text: 'Perform a detailed physical exam before transport', correct: false },
          { letter: 'B', text: 'Spinal immobilization, rapid transport to a trauma center, establish IV access en route', correct: true },
          { letter: 'C', text: 'Insert a nasogastric tube to decompress the abdomen', correct: false },
          { letter: 'D', text: 'Administer 2L of normal saline before moving the patient', correct: false }
        ],
        rationale: 'Ejection + GCS 6 + hypotension + rigid abdomen = multi-system trauma with likely intra-abdominal hemorrhage. The priority is LOAD AND GO — rapid packaging and transport to a trauma center. IV access and fluid resuscitation happen EN ROUTE, not on scene. A detailed exam wastes critical time. NG tube is a hospital intervention. Aggressive fluid resuscitation before hemorrhage control is not ideal; permissive hypotension (target MAP 50–65) is preferred in hemorrhagic trauma.',
        trapAnswers: [
          'A (Detailed exam first): Classic trap — scene time should be under 10 minutes in trauma.',
          'D (2L saline first): Aggressive pre-hospital fluids without hemorrhage control worsens outcome.'
        ],
        keyPoints: 'Major trauma: Scene time <10 min. Load and go. IV access en route. Permissive hypotension in hemorrhagic shock.'
      },
      {
        id: 'TR002',
        curriculum: 'Trauma',
        scenario: 'A 30-year-old male has a gunshot wound to the right chest. He is in respiratory distress, trachea is deviated to the left, absent breath sounds on the right, and BP is 70/40. JVD is present. What is the immediate intervention?',
        fluff: 'The shooting occurred at a convenience store, police are on scene, and the patient has a history of asthma.',
        options: [
          { letter: 'A', text: 'Needle decompression of the right chest at the 2nd intercostal space, midclavicular line', correct: true },
          { letter: 'B', text: 'Apply a non-occlusive chest seal and monitor', correct: false },
          { letter: 'C', text: 'Perform immediate endotracheal intubation', correct: false },
          { letter: 'D', text: 'Start aggressive IV fluid resuscitation', correct: false }
        ],
        rationale: 'Tension pneumothorax: tracheal deviation AWAY from the affected side, absent breath sounds, hypotension, JVD. Needle decompression at 2nd ICS, MCL on the affected side (right) is the field treatment. An occlusive chest seal could worsen a tension pneumo. Intubation addresses the airway but not the tension. Fluids cannot fix a tension pneumo. The asthma history is irrelevant fluff.',
        trapAnswers: [
          'B (Non-occlusive seal): For open pneumothorax, not tension — you would worsen a tension pneumo.',
          'C (Intubation): Does not address the tension; decompression is priority.'
        ],
        keyPoints: 'Tension pneumo: Tracheal deviation away, absent BS, JVD, hypotension. Needle decomp 2nd ICS MCL. Then reassess.'
      },
      {
        id: 'TR003',
        curriculum: 'Trauma',
        scenario: 'A 45-year-old construction worker fell 20 feet from scaffolding. He is conscious, GCS 14, complaining of neck pain and bilateral leg weakness. BP 100/60, HR 58, SpO2 95%. He is moving both arms but cannot move his legs. What type of injury is most likely?',
        fluff: 'He was wearing a hard hat, has a wife who is panicking on scene, and the fall was witnessed by three coworkers.',
        options: [
          { letter: 'A', text: 'Lumbar spine fracture with cauda equina syndrome', correct: false },
          { letter: 'B', text: 'Cervical spinal cord injury with neurogenic shock', correct: true },
          { letter: 'C', text: 'Traumatic brain injury causing motor deficits', correct: false },
          { letter: 'D', text: 'Bilateral femur fractures causing hypotension', correct: false }
        ],
        rationale: 'Neck pain + bilateral leg weakness + bradycardia + hypotension after high-mechanism fall = cervical SCI with neurogenic shock. The injury disrupts sympathetic outflow causing vasodilation (hypotension) and unopposed parasympathetic tone (bradycardia). Arm movement preserved but legs lost suggests mid-cervical cord injury. Lumbar injury would not cause bradycardia. TBI alone does not explain bilateral leg weakness. The fluff (hard hat, wife, witnesses) is irrelevant.',
        trapAnswers: [
          'A (Lumbar/cauda equina): Cauda equina does not cause bradycardia or hemodynamic instability.',
          'C (TBI): TBI rarely causes isolated bilateral motor deficits with bradycardia.'
        ],
        keyPoints: 'Cervical SCI: Bradycardia + hypotension = neurogenic shock. Maintain inline stabilization, manage airway carefully, transport to SCI center.'
      },
      {
        id: 'TR004',
        curriculum: 'Trauma',
        scenario: 'A 22-year-old female has a stab wound to the left anterior chest at the 4th intercostal space, midclavicular line. She is hypotensive (BP 72/50), tachycardic (HR 128), with muffled heart sounds and JVD. Breath sounds are equal bilaterally. What is the most likely diagnosis?',
        fluff: 'The knife was described as 4 inches long. She is 8 weeks pregnant and smokes cigarettes.',
        options: [
          { letter: 'A', text: 'Tension pneumothorax', correct: false },
          { letter: 'B', text: 'Cardiac tamponade', correct: true },
          { letter: 'C', text: 'Massive hemothorax', correct: false },
          { letter: 'D', text: 'Aortic dissection', correct: false }
        ],
        rationale: 'Beck\'s Triad: Hypotension + JVD + muffled heart sounds = cardiac tamponade. Stab wound to the precordium with equal breath sounds (no pneumothorax) points directly at pericardial involvement. Unlike tension pneumo, there is no tracheal deviation and breath sounds are equal. Massive hemothorax would NOT cause JVD. The fluff (knife length, pregnancy, smoking) does not change the clinical diagnosis.',
        trapAnswers: [
          'A (Tension pneumo): Absent breath sounds and tracheal deviation are NOT present here.',
          'C (Hemothorax): Hemothorax decreases venous return, causing low JVD, not elevated JVD.'
        ],
        keyPoints: 'Beck\'s Triad: Hypotension + JVD + muffled heart sounds = tamponade. Prehospital: rapid transport. Hospital: pericardiocentesis or thoracotomy.'
      },
      {
        id: 'TR005',
        curriculum: 'Trauma',
        scenario: 'A 55-year-old male in a high-speed MVC has paradoxical chest wall movement on the left side with 4 consecutive ribs fractured in two places each. SpO2 is 88%, RR 32. He is in respiratory distress. What is the primary cause of his hypoxia?',
        fluff: 'He was wearing a seatbelt, his airbag deployed, and he has a history of smoking.',
        options: [
          { letter: 'A', text: 'Pneumothorax from rib fractures', correct: false },
          { letter: 'B', text: 'Underlying pulmonary contusion, not just the paradoxical chest wall movement', correct: true },
          { letter: 'C', text: 'Tension pneumothorax requiring needle decompression', correct: false },
          { letter: 'D', text: 'Traumatic aortic rupture', correct: false }
        ],
        rationale: 'Flail chest = 3+ consecutive ribs fractured in 2+ places = paradoxical movement. The PRIMARY cause of hypoxia is the underlying PULMONARY CONTUSION, not the mechanical chest wall problem alone. Oxygen exchange is impaired at the alveolar level. Management: High-flow O2, positive pressure ventilation if needed, analgesia. Tension pneumo has absent breath sounds and tracheal deviation. Aortic rupture presents with BP differential between arms. The fluff (seatbelt, airbag, smoking) is contextual.',
        trapAnswers: [
          'A (Pneumothorax alone): Flail chest is the diagnosis; pulmonary contusion is the primary hypoxia mechanism.',
          'C (Tension pneumo): No absent breath sounds or tracheal deviation described.'
        ],
        keyPoints: 'Flail chest: Paradoxical movement + pulmonary contusion = hypoxia. O2, PPV, analgesia. Do NOT splint — it worsens ventilation.'
      },
      {
        id: 'TR006',
        curriculum: 'Trauma',
        scenario: 'A 19-year-old sustains blunt trauma to the abdomen in a fight. Initially stable (BP 118/72, HR 88), but 20 minutes later BP drops to 82/50 and HR rises to 130. He complains of left shoulder pain. What is the most likely cause?',
        fluff: 'The fight was at a party, he had 3 beers, and bystanders say he was punched twice in the left side.',
        options: [
          { letter: 'A', text: 'Cardiac contusion from the abdominal punch', correct: false },
          { letter: 'B', text: 'Splenic laceration with delayed hemorrhage', correct: true },
          { letter: 'C', text: 'Alcohol intoxication causing vasodilation', correct: false },
          { letter: 'D', text: 'Rib fracture with pneumothorax', correct: false }
        ],
        rationale: 'Left-sided blunt abdominal trauma + delayed hypotension + Kehr\'s sign (left shoulder pain from diaphragmatic irritation by blood) = splenic laceration with delayed hemorrhage. The spleen is the most commonly injured abdominal organ in blunt trauma. Initial vital signs can be deceptively stable as the body compensates. When compensation fails, rapid decompensation occurs. Alcohol can mask pain but does not cause hemorrhagic shock. Left shoulder pain is the KEY CLUE, not fluff.',
        trapAnswers: [
          'A (Cardiac contusion): Abdominal punch does not cause cardiac injury.',
          'C (Alcohol): Alcohol does not cause hemorrhagic shock.'
        ],
        keyPoints: 'Splenic injury: Left blunt trauma + Kehr\'s sign + delayed instability. Most common blunt abdominal organ injury. Rapid transport, IV access en route.'
      },
      {
        id: 'TR007',
        curriculum: 'Trauma',
        scenario: 'A 40-year-old has burns over his anterior trunk, entire right arm, and head/face (full thickness). Using the Rule of Nines, what is the estimated total body surface area (TBSA) burned?',
        fluff: 'The fire occurred in a kitchen, a smoke detector was present, and the patient has no prior medical history.',
        options: [
          { letter: 'A', text: '27%', correct: false },
          { letter: 'B', text: '36%', correct: true },
          { letter: 'C', text: '45%', correct: false },
          { letter: 'D', text: '18%', correct: false }
        ],
        rationale: 'Rule of Nines: Head/neck = 9%, each arm = 9%, anterior trunk = 18%, posterior trunk = 18%, each leg = 18%, perineum = 1%. Calculation: Head/face (9%) + Right arm (9%) + Anterior trunk (18%) = 36% TBSA. The fluff (kitchen, smoke detector, history) is irrelevant to the calculation. Burns >20% TBSA require IV fluid resuscitation (Parkland formula).',
        trapAnswers: [
          'A (27%): Common error — forgetting the anterior trunk is 18%, not 9%.',
          'C (45%): Overcount — incorrectly including posterior trunk or bilateral arms.'
        ],
        keyPoints: 'Rule of Nines: Head 9%, each arm 9%, anterior trunk 18%, posterior trunk 18%, each leg 18%. Burns >20% TBSA = IV resuscitation, transport to burn center.'
      },
      {
        id: 'TR008',
        curriculum: 'Trauma',
        scenario: 'A 28-year-old motorcyclist has an open femur fracture with active bleeding. Estimated blood loss is 800–1200 mL. BP is 96/60, HR 118. What is your management priority?',
        fluff: 'He was wearing a helmet, the road is wet, and there are multiple emergency units on scene.',
        options: [
          { letter: 'A', text: 'Splint the femur and then control bleeding', correct: false },
          { letter: 'B', text: 'Control bleeding with direct pressure or tourniquet, splint, IV access en route', correct: true },
          { letter: 'C', text: 'Apply a pelvic binder first', correct: false },
          { letter: 'D', text: 'Give 2L of normal saline on scene before moving', correct: false }
        ],
        rationale: 'Hemorrhage control is ALWAYS the first priority in extremity trauma. An open femur fracture can lose 1–2L of blood; hemorrhagic shock is developing. Tourniquet or direct pressure FIRST, then splint (immobilization reduces further bleeding and pain). IV access happens en route. Pelvic binder is for pelvic fractures, not femur. Aggressive saline on scene wastes time and dilutes clotting factors.',
        trapAnswers: [
          'A (Splint first): Bleeding control always precedes splinting.',
          'D (2L saline on scene): Scene time should be minimized; fluids en route.'
        ],
        keyPoints: 'Femur fracture: Bleed control first (tourniquet/direct pressure), then splint. IV en route. Can lose 1–2L into the thigh.'
      },
      {
        id: 'TR009',
        curriculum: 'Trauma',
        scenario: 'A 35-year-old male has a penetrating abdominal wound with evisceration of bowel. He is hemodynamically stable. What is the correct field management of the eviscerated bowel?',
        fluff: 'The stabbing occurred outdoors, it is 95°F outside, and the patient is frightened.',
        options: [
          { letter: 'A', text: 'Push the bowel back into the abdominal cavity to prevent contamination', correct: false },
          { letter: 'B', text: 'Cover with a moist, sterile dressing and transport without replacing the bowel', correct: true },
          { letter: 'C', text: 'Apply dry, sterile gauze tightly over the wound', correct: false },
          { letter: 'D', text: 'Irrigate the bowel with normal saline and replace it gently', correct: false }
        ],
        rationale: 'Evisceration management: Cover with a MOIST sterile dressing (saline-soaked gauze) to prevent drying and further injury. Do NOT push the bowel back in — risk of further contamination and organ injury. Do NOT apply dry dressing — bowel will desiccate. Do NOT irrigate — unnecessary manipulation increases contamination risk. The 95°F heat makes moisture more important but does not change the protocol.',
        trapAnswers: [
          'A (Push back in): NEVER replace eviscerated bowel in the field.',
          'C (Dry dressing): Bowel will desiccate without moisture.'
        ],
        keyPoints: 'Evisceration: Moist sterile dressing, do not replace, do not irrigate. Transport promptly.'
      },
      {
        id: 'TR010',
        curriculum: 'Trauma',
        scenario: 'A 17-year-old struck by a car has GCS 9 (E2V3M4), fixed dilated pupils bilaterally, BP 160/90, HR 52, and RR 8 with an irregular pattern. What does this vital sign pattern indicate?',
        fluff: 'He was not wearing a helmet, the car was going 35 mph, and his parents are en route.',
        options: [
          { letter: 'A', text: 'Hypovolemic shock from internal bleeding', correct: false },
          { letter: 'B', text: 'Cushing\'s triad indicating critically elevated intracranial pressure', correct: true },
          { letter: 'C', text: 'Spinal cord injury with neurogenic shock', correct: false },
          { letter: 'D', text: 'Diabetic emergency mimicking head trauma', correct: false }
        ],
        rationale: 'Cushing\'s Triad: Hypertension + Bradycardia + Irregular respirations = critically elevated ICP and impending brain herniation. This is a LATE and ominous sign. Fixed, dilated pupils confirm uncal herniation. Management: Controlled hyperventilation to reduce CO2 and transiently decrease ICP (target PCO2 35–40), elevate head 30°, rapid transport to trauma/neuro center. Hypovolemic shock causes tachycardia and hypotension — the opposite. The fluff (helmet, speed, parents) is irrelevant.',
        trapAnswers: [
          'A (Hypovolemic shock): Hypovolemic shock causes tachycardia and hypotension, not the pattern seen here.',
          'C (Neurogenic shock): Neurogenic shock causes bradycardia AND hypotension, not hypertension.'
        ],
        keyPoints: 'Cushing\'s Triad: HTN + bradycardia + irregular RR = herniation. Hyperventilate (PCO2 35–40), head up 30°, rapid neuro transport. Do NOT over-hyperventilate.'
      }
    ],
    'Medical Emergencies': [
      {
        id: 'ME001',
        curriculum: 'Medical Emergencies',
        scenario: 'A 68-year-old male suddenly develops slurred speech, right-sided facial droop, and right arm weakness. Symptoms began 45 minutes ago. BP is 195/110. He is alert and oriented. What is the most time-critical intervention?',
        fluff: 'He had eggs for breakfast, takes blood pressure medication, and his wife called 911 immediately.',
        options: [
          { letter: 'A', text: 'Administer aspirin 324 mg immediately', correct: false },
          { letter: 'B', text: 'Rapid transport to a stroke center with advance notification', correct: true },
          { letter: 'C', text: 'Lower blood pressure aggressively in the field', correct: false },
          { letter: 'D', text: 'Administer oxygen at 15 L/min via non-rebreather mask', correct: false }
        ],
        rationale: 'Acute ischemic stroke: Time is brain. The window for tPA is 3–4.5 hours from symptom onset. At 45 minutes, he is well within the window. The MOST critical prehospital action is RAPID TRANSPORT to a stroke center with advance notification. Do NOT give aspirin — hemorrhagic stroke must be excluded first by CT. Do NOT lower BP — hypertension maintains penumbra perfusion. Supplemental O2 is only for hypoxic patients (SpO2 <94%). Fluff (breakfast, meds, wife) is irrelevant.',
        trapAnswers: [
          'A (Aspirin): Never give aspirin until hemorrhagic stroke is excluded by CT.',
          'C (Lower BP): Lowering BP prehospital reduces penumbra perfusion and is contraindicated.'
        ],
        keyPoints: 'Stroke: Time = brain. Transport to stroke center, pre-notify, document last known well time. No aspirin, no BP lowering prehospital. O2 only if SpO2 <94%.'
      },
      {
        id: 'ME002',
        curriculum: 'Medical Emergencies',
        scenario: 'A 44-year-old type 1 diabetic is found unresponsive by his roommate. His blood glucose reads 28 mg/dL. No IV access is available. What is your treatment?',
        fluff: 'He went to the gym earlier, skipped dinner, and his roommate is a nursing student.',
        options: [
          { letter: 'A', text: 'Oral glucose gel placed under the tongue', correct: false },
          { letter: 'B', text: 'Glucagon 1 mg IM', correct: true },
          { letter: 'C', text: 'D50 50 mL IV', correct: false },
          { letter: 'D', text: 'Thiamine 100 mg IM then glucose', correct: false }
        ],
        rationale: 'Hypoglycemia + unconscious + NO IV access = IM glucagon. Glucagon stimulates the liver to release stored glycogen. Oral glucose is CONTRAINDICATED in unconscious patients (aspiration risk). D50 IV requires IV access which is not available. Thiamine before glucose is for suspected Wernicke\'s in chronic alcoholism, not isolated hypoglycemia in a type 1 diabetic. The gym and skipped dinner are contextual clues, not fluff.',
        trapAnswers: [
          'A (Oral glucose): Unconscious patient = aspiration risk. Never give oral glucose to unresponsive patients.',
          'D (Thiamine first): Thiamine is for Wernicke\'s prevention in alcoholics, not type 1 diabetics.'
        ],
        keyPoints: 'Hypoglycemia + unconscious + no IV: IM glucagon 1 mg. Oral glucose: conscious only. D50: IV access required. Reassess glucose in 10–15 min.'
      },
      {
        id: 'ME003',
        curriculum: 'Medical Emergencies',
        scenario: 'A 30-year-old female has a seizure lasting 5 minutes that has now stopped. She is postictal — responsive to pain, breathing adequately, SpO2 95%. This is her first seizure. She has no prior history. What is your management?',
        fluff: 'She was at work, her boss called 911, and she recently started a new diet.',
        options: [
          { letter: 'A', text: 'Administer diazepam IV to prevent further seizures', correct: false },
          { letter: 'B', text: 'Supportive care, protect from injury, check glucose, and transport for evaluation', correct: true },
          { letter: 'C', text: 'Restrain the patient to prevent injury during the postictal phase', correct: false },
          { letter: 'D', text: 'Administer glucose because hypoglycemia causes most seizures', correct: false }
        ],
        rationale: 'A self-limited seizure (<5 min) that has resolved does NOT require benzodiazepines. The postictal state is normal after a seizure. Management: Protect from injury, recovery position, monitor vitals, check blood glucose (hypoglycemia CAN cause seizures), and transport (first seizure requires workup — brain tumor, AVM, electrolyte disorder). Restraining a postictal patient causes injury. Benzodiazepines are for ACTIVE or prolonged seizures (>5 min) or status epilepticus. The fluff (work, boss, diet) is irrelevant.',
        trapAnswers: [
          'A (Benzos for resolved seizure): Benzodiazepines are for active or status seizures, not postictal states.',
          'C (Restraint): Restraining postictal patients causes injury and worsening agitation.'
        ],
        keyPoints: 'Resolved seizure: Supportive care, recovery position, check glucose, transport for workup. Benzos only for >5 min active seizure or status epilepticus.'
      },
      {
        id: 'ME004',
        curriculum: 'Medical Emergencies',
        scenario: 'A 72-year-old with chest pain shows ST elevation in leads II, III, and aVF. He reports epigastric pain and nausea. BP 90/60, HR 55. What is the infarct location and what additional assessment is critical?',
        fluff: 'He ate spicy food last night, is on aspirin daily, and his cardiologist is on vacation.',
        options: [
          { letter: 'A', text: 'Anterior MI; check bilateral arm blood pressures', correct: false },
          { letter: 'B', text: 'Inferior MI; obtain right-sided leads to evaluate for right ventricular infarction', correct: true },
          { letter: 'C', text: 'Lateral MI; administer nitroglycerin immediately', correct: false },
          { letter: 'D', text: 'Posterior MI; administer a fluid bolus', correct: false }
        ],
        rationale: 'ST elevation in II, III, aVF = INFERIOR MI (right coronary artery). Inferior MI frequently involves the RIGHT VENTRICLE. RV infarction is critical because nitroglycerin will cause catastrophic hypotension by dropping RV preload. Right-sided leads (V4R) — if ST elevation present, RV involvement confirmed. Give IV FLUIDS for RV infarction; avoid nitroglycerin. The epigastric pain and nausea are classic for inferior MI. The spicy food fluff tries to suggest GI cause.',
        trapAnswers: [
          'A (Anterior MI): Anterior MI = V1–V4 leads, not II, III, aVF.',
          'C (Give nitroglycerin): DANGEROUS in RV infarction — causes severe hypotension.'
        ],
        keyPoints: 'Inferior MI (II, III, aVF): Always check right-sided leads. RV infarction: give fluids, NO nitroglycerin. Bradycardia is common.'
      },
      {
        id: 'ME005',
        curriculum: 'Medical Emergencies',
        scenario: 'A 58-year-old with ESRD who missed two dialysis sessions presents with weakness, peaked T-waves on ECG, and a serum potassium of 7.2 mEq/L. BP 148/90, HR 68. What is the most immediate concern?',
        fluff: 'He drives himself to dialysis, has a port-a-cath, and recently changed his diet.',
        options: [
          { letter: 'A', text: 'Hypertension causing cardiac arrhythmia', correct: false },
          { letter: 'B', text: 'Severe hyperkalemia with risk of fatal ventricular arrhythmia', correct: true },
          { letter: 'C', text: 'Fluid overload from missed dialysis', correct: false },
          { letter: 'D', text: 'Metabolic alkalosis from missed dialysis', correct: false }
        ],
        rationale: 'Potassium 7.2 + peaked T-waves = severe hyperkalemia with imminent risk of ventricular fibrillation or asystole. Peaked T-waves progress to widened QRS, sine wave pattern, then V-fib. Prehospital: continuous cardiac monitoring, IV access, urgent transport. Hospital: calcium gluconate (membrane stabilization), insulin + glucose (drives K+ into cells), sodium bicarbonate, emergent dialysis. Fluid overload and acidosis are also issues but are not the IMMEDIATE life threat.',
        trapAnswers: [
          'A (Hypertension): BP is elevated but not the primary concern here.',
          'C (Fluid overload): Also a concern, but not as immediately life-threatening as the arrhythmia risk.'
        ],
        keyPoints: 'Hyperkalemia: Peaked T-waves → wide QRS → sine wave → V-fib. Treatment: Calcium (stabilize membrane), insulin + glucose (shift K+), dialysis.'
      },
      {
        id: 'ME006',
        curriculum: 'Medical Emergencies',
        scenario: 'A 25-year-old male has a sudden onset "thunderclap" headache — the worst of his life — that began instantaneously 1 hour ago. He has mild neck stiffness. No focal neurological deficits. BP 168/100. What is the most likely diagnosis?',
        fluff: 'He was at the gym when it started, drank an energy drink beforehand, and his father has migraines.',
        options: [
          { letter: 'A', text: 'Severe migraine with aura', correct: false },
          { letter: 'B', text: 'Subarachnoid hemorrhage until proven otherwise', correct: true },
          { letter: 'C', text: 'Hypertensive emergency causing headache', correct: false },
          { letter: 'D', text: 'Tension headache from exercise', correct: false }
        ],
        rationale: '"Thunderclap" headache (instantaneous, worst ever) + neck stiffness = subarachnoid hemorrhage until proven otherwise — rupture of a cerebral aneurysm. Management: Rapid transport, minimize stimulation, IV access, pre-notify for urgent CT/LP. Migraines build gradually, NOT explosively. The gym and energy drink are DISTRACTORS. Family migraine history does not explain a thunderclap onset. Mortality without treatment is high.',
        trapAnswers: [
          'A (Migraine): Migraines have a gradual onset, not sudden thunderclap. This is the classic trap.',
          'D (Tension headache): Exercise headache does not cause neck stiffness or this severity.'
        ],
        keyPoints: 'Thunderclap headache + neck stiffness = SAH until proven otherwise. Rapid CT; LP if CT negative. Transport urgently, minimize stimulation.'
      },
      {
        id: 'ME007',
        curriculum: 'Medical Emergencies',
        scenario: 'A 50-year-old with known cirrhosis presents with massive hematemesis. He appears jaundiced, has ascites, and is in moderate distress. BP is 88/54, HR 130. What is the likely bleeding source?',
        fluff: 'He has a history of heavy alcohol use, missed his last clinic appointment, and has three children.',
        options: [
          { letter: 'A', text: 'Peptic ulcer disease', correct: false },
          { letter: 'B', text: 'Esophageal varices from portal hypertension', correct: true },
          { letter: 'C', text: 'Mallory-Weiss tear from repeated vomiting', correct: false },
          { letter: 'D', text: 'Aortoenteric fistula', correct: false }
        ],
        rationale: 'Cirrhosis + portal hypertension → esophageal varices → massive upper GI bleed. Varices are dilated, fragile vessels that bleed profusely. Hemodynamic instability in a cirrhotic patient with hematemesis = VARICEAL BLEED until proven otherwise. Management: Airway protection (aspiration risk is high), IV access x2, O2, transport. Hospital: octreotide, endoscopy, banding. The alcohol history is a CLUE to cirrhosis etiology. Mallory-Weiss usually follows prolonged vomiting and is less catastrophic.',
        trapAnswers: [
          'A (Peptic ulcer): Less likely in this context; cirrhosis and portal hypertension point to varices.',
          'C (Mallory-Weiss): Less massive and follows prolonged retching, not the primary concern here.'
        ],
        keyPoints: 'Cirrhosis + hematemesis = variceal bleed. Airway first (high aspiration risk), large-bore IV x2, rapid transport.'
      },
      {
        id: 'ME008',
        curriculum: 'Medical Emergencies',
        scenario: 'A 38-year-old female presents with fever (103°F), severe headache, photophobia, nuchal rigidity, and a petechial rash on her trunk and extremities. She is confused. BP is 88/56. What is the most urgent diagnosis?',
        fluff: 'She lives in a college dormitory, recently returned from a camping trip, and is allergic to penicillin.',
        options: [
          { letter: 'A', text: 'Viral meningitis requiring comfort care', correct: false },
          { letter: 'B', text: 'Bacterial meningitis with meningococcal septicemia', correct: true },
          { letter: 'C', text: 'Lyme disease from the camping trip', correct: false },
          { letter: 'D', text: 'Rocky Mountain spotted fever', correct: false }
        ],
        rationale: 'Fever + nuchal rigidity + photophobia + petechial/purpuric rash + hypotension + altered mental status = meningococcal meningitis with septicemia. Mortality >50% untreated. The non-blanching petechial rash is from meningococcemia (DIC). Management: Airway, IV access, IMMEDIATE TRANSPORT. Hospital: antibiotics within 30 minutes, dexamethasone. The penicillin allergy is relevant at the hospital (use cephalosporins). Dormitory exposure is a risk factor. Viral meningitis does NOT cause petechial rash or septic shock.',
        trapAnswers: [
          'A (Viral meningitis): Viral does not cause petechial rash or hemodynamic instability.',
          'C (Lyme disease): Lyme causes erythema migrans (bullseye), not petechial rash.'
        ],
        keyPoints: 'Bacterial meningitis: Fever + nuchal rigidity + photophobia + petechial rash = meningococcemia. Emergent antibiotics, airway, rapid transport.'
      },
      {
        id: 'ME009',
        curriculum: 'Medical Emergencies',
        scenario: 'A 65-year-old diabetic presents with altered mental status, Kussmaul respirations, blood glucose of 420 mg/dL, bicarbonate of 12, and a fruity breath odor. What is the diagnosis and what differentiates it from HHS?',
        fluff: 'His dialysis was last Tuesday, he ate a large meal yesterday, and his daughter accompanies him.',
        options: [
          { letter: 'A', text: 'Hyperosmolar hyperglycemic state (HHS)', correct: false },
          { letter: 'B', text: 'Diabetic ketoacidosis (DKA)', correct: true },
          { letter: 'C', text: 'Uremic encephalopathy from missed dialysis', correct: false },
          { letter: 'D', text: 'Lactic acidosis', correct: false }
        ],
        rationale: 'DKA: Hyperglycemia + Kussmaul respirations (compensatory hyperventilation for metabolic acidosis) + fruity breath (ketones) + low bicarbonate. HHS has MUCH higher glucose (>600), NO Kussmaul respirations, NO fruity breath (no significant ketosis), and occurs in type 2 diabetics with severe dehydration. Uremic encephalopathy does not cause Kussmaul or fruity breath. The dialysis history increases risk of electrolyte complications but the presentation is clearly DKA.',
        trapAnswers: [
          'A (HHS): HHS has higher glucose, no Kussmaul, no ketosis, no fruity breath.',
          'C (Uremic encephalopathy): Does not cause fruity breath or Kussmaul respirations.'
        ],
        keyPoints: 'DKA: Glucose 250–500 + ketones + metabolic acidosis + Kussmaul + fruity breath. IV fluids, insulin drip, K+ monitoring. Do NOT give insulin without knowing K+ level.'
      },
      {
        id: 'ME010',
        curriculum: 'Medical Emergencies',
        scenario: 'A 48-year-old female presents with palpitations, anxiety, heat intolerance, weight loss despite increased appetite, and exophthalmos. HR is 140, BP 155/80, temp 101.8°F. She is trembling. What is the diagnosis?',
        fluff: 'She recently started a new job, drinks two cups of coffee daily, and her sister has hypothyroidism.',
        options: [
          { letter: 'A', text: 'Panic attack with somatic symptoms', correct: false },
          { letter: 'B', text: 'Thyroid storm (thyrotoxic crisis)', correct: true },
          { letter: 'C', text: 'Pheochromocytoma', correct: false },
          { letter: 'D', text: 'Cocaine intoxication', correct: false }
        ],
        rationale: 'Thyroid storm: Tachycardia + hypertension + hyperthermia + agitation + weight loss + exophthalmos (Graves\' disease) = thyrotoxic crisis. Exophthalmos is PATHOGNOMONIC for Graves\' disease (autoimmune hyperthyroidism). This can precipitate AF and heart failure. Management: IV access, cardiac monitoring, cooling measures, beta-blockers (rate control), transport urgently. Pheochromocytoma can mimic but does NOT cause exophthalmos. Panic attacks do not cause weight loss or exophthalmos. The job stress and coffee are distractors.',
        trapAnswers: [
          'A (Panic attack): Panic does not cause exophthalmos, weight loss, or fever.',
          'C (Pheo): Pheochromocytoma mimics stimulation but no exophthalmos and has episodic, not chronic, symptoms.'
        ],
        keyPoints: 'Thyroid storm: Tachycardia + HTN + hyperthermia + exophthalmos. Beta-blockers for rate. Active cooling. Urgent transport. Risk of AF and cardiac failure.'
      }
    ],
    'Toxicology': [
      {
        id: 'TX001',
        curriculum: 'Toxicology',
        scenario: 'A 22-year-old is found unresponsive at a party. Bystanders report he was using heroin. He has pinpoint pupils, RR 4, SpO2 78%, and is unresponsive to sternal rub. What is the immediate treatment?',
        fluff: 'There are beer cans nearby, the party was in an apartment, and his friend is crying outside.',
        options: [
          { letter: 'A', text: 'IV dextrose and thiamine for presumed hypoglycemia', correct: false },
          { letter: 'B', text: 'Naloxone (Narcan) IM or IN, with BVM ventilation', correct: true },
          { letter: 'C', text: 'Activated charcoal to absorb the heroin', correct: false },
          { letter: 'D', text: 'Intubate immediately before giving naloxone', correct: false }
        ],
        rationale: 'Opioid toxidrome: Pinpoint pupils + respiratory depression + unconsciousness = opioid overdose. Treatment: NALOXONE (opioid antagonist) IM or intranasal PLUS airway support (BVM for RR of 4). Naloxone dosing: 0.4–2 mg, repeat every 2–3 min if needed (fentanyl may require higher doses). Activated charcoal is for ingested poisons, NOT injected heroin. Dextrose and thiamine are for hypoglycemia/Wernicke\'s. Intubation before naloxone is unnecessary — naloxone works rapidly.',
        trapAnswers: [
          'A (Dextrose/thiamine): Check glucose, but this is a clear opioid toxidrome.',
          'C (Activated charcoal): Only for ingested toxins, not injected drugs.'
        ],
        keyPoints: 'Opioid OD: Pinpoint pupils + respiratory depression. Naloxone IM/IN + BVM. Repeat q2–3 min. Watch for re-sedation (naloxone half-life shorter than most opioids).'
      },
      {
        id: 'TX002',
        curriculum: 'Toxicology',
        scenario: 'A farmer collapses in a recently sprayed field. He has SLUDGE symptoms: salivation, lacrimation, urination, defecation, GI distress, and emesis. Pupils are pinpoint. HR 42, BP 80/50. What is the antidote?',
        fluff: 'The field grows corn, the temperature was 90°F, and the farmer has been working since 6 AM.',
        options: [
          { letter: 'A', text: 'Naloxone to reverse respiratory depression', correct: false },
          { letter: 'B', text: 'Atropine IV to reverse cholinergic excess', correct: true },
          { letter: 'C', text: 'Activated charcoal and gastric lavage', correct: false },
          { letter: 'D', text: 'Epinephrine to treat bradycardia and hypotension', correct: false }
        ],
        rationale: 'Organophosphate (pesticide) poisoning = cholinergic toxidrome (SLUDGE/DUMBELS). Mechanism: inhibits acetylcholinesterase, causing ACh accumulation. ANTIDOTE: ATROPINE (anticholinergic) to block muscarinic receptors. Doses can be massive (2–4 mg boluses, repeated until secretions dry). Pralidoxime (2-PAM) can reactivate cholinesterase if given early. Naloxone is for opioids. Epinephrine is not the specific antidote. Weather and work schedule are irrelevant.',
        trapAnswers: [
          'A (Naloxone): Pinpoint pupils here are from cholinergic excess, not opioids.',
          'D (Epinephrine): Not the antidote; atropine specifically reverses muscarinic effects.'
        ],
        keyPoints: 'Organophosphate: SLUDGE + pinpoint pupils. Antidote: Atropine + Pralidoxime. Decontaminate before treating — provider safety risk.'
      },
      {
        id: 'TX003',
        curriculum: 'Toxicology',
        scenario: 'A 16-year-old ingested an unknown amount of acetaminophen (Tylenol) 4 hours ago in a suicide attempt. He is currently asymptomatic and appears well. What is the most important concern?',
        fluff: 'He is a straight-A student, the ingestion was at home, and his parents are devastated.',
        options: [
          { letter: 'A', text: 'He is asymptomatic; observe and discharge with follow-up', correct: false },
          { letter: 'B', text: 'Delayed hepatotoxicity; acetylcysteine (NAC) must be started promptly', correct: true },
          { letter: 'C', text: 'Activated charcoal only if given within 1 hour of ingestion', correct: false },
          { letter: 'D', text: 'Induce vomiting to clear remaining acetaminophen', correct: false }
        ],
        rationale: 'Acetaminophen overdose is DECEPTIVELY BENIGN early. The toxic metabolite (NAPQI) causes fulminant hepatic necrosis 24–72 hours post-ingestion. ANTIDOTE: N-acetylcysteine (NAC) repletes glutathione and prevents liver damage — must start within 8–10 hours for maximum benefit. The Rumack-Matthew nomogram guides treatment decisions. Asymptomatic at 4 hours is completely typical — do NOT discharge. Never induce vomiting in an altered or unconscious patient.',
        trapAnswers: [
          'A (Discharge): DANGEROUS. Acetaminophen OD peaks in toxicity 24–72 hours later.',
          'D (Induce vomiting): Contraindicated — aspiration risk; does not clear systemic absorption.'
        ],
        keyPoints: 'Acetaminophen OD: Asymptomatic early but liver failure in 24–72h. NAC antidote within 8–10h of ingestion. Transport all suspected overdoses.'
      },
      {
        id: 'TX004',
        curriculum: 'Toxicology',
        scenario: 'A 35-year-old is found in a garage with a running car. He has cherry-red skin, headache, confusion, and SpO2 reading 99% on the monitor. He is lethargic. What is the problem and why is the SpO2 misleading?',
        fluff: 'He was working on his car, the garage door was partially open, and he has a history of depression.',
        options: [
          { letter: 'A', text: 'Opioid overdose; SpO2 is falsely normal', correct: false },
          { letter: 'B', text: 'Carbon monoxide poisoning; pulse oximetry cannot distinguish COHb from OxyHb', correct: true },
          { letter: 'C', text: 'The patient is fine; SpO2 of 99% is reassuring', correct: false },
          { letter: 'D', text: 'Methemoglobinemia; treat with methylene blue', correct: false }
        ],
        rationale: 'CO poisoning: Cherry-red skin (COHb), symptoms in a closed space. CRITICAL PITFALL: Standard pulse oximetry reads COHb as OxyHb, giving a FALSELY NORMAL SpO2. Only co-oximetry can measure actual COHb levels. Treatment: HIGH-FLOW O2 via non-rebreather mask (100% O2 accelerates CO elimination), consider hyperbaric oxygen for severe cases. Depression history hints at possible intentional exposure. The 99% SpO2 is a deliberate trap.',
        trapAnswers: [
          'C (SpO2 reassuring): Classic trap — pulse ox is UNRELIABLE in CO poisoning.',
          'D (Methemoglobinemia): Different toxin; methemoglobinemia causes brown/gray skin, not cherry-red.'
        ],
        keyPoints: 'CO poisoning: Cherry-red + enclosed space + normal SpO2. Pulse ox unreliable. Give 100% O2 via NRB. Co-oximetry for true COHb level.'
      },
      {
        id: 'TX005',
        curriculum: 'Toxicology',
        scenario: 'A 28-year-old presents agitated, with dilated pupils, diaphoresis, hypertension (BP 188/110), tachycardia (HR 140), and hyperthermia (103°F). Friends say he "took something" at a rave. What toxidrome is this?',
        fluff: 'The rave had loud music, he drank water before arrival, and his friends are worried.',
        options: [
          { letter: 'A', text: 'Opioid toxidrome', correct: false },
          { letter: 'B', text: 'Stimulant toxidrome (cocaine, amphetamines, MDMA)', correct: true },
          { letter: 'C', text: 'Cholinergic toxidrome', correct: false },
          { letter: 'D', text: 'Anticholinergic toxidrome', correct: false }
        ],
        rationale: 'Stimulant toxidrome: Agitation + dilated pupils + diaphoresis + hypertension + tachycardia + hyperthermia. Treatment: Benzodiazepines (first line for agitation, HTN, seizures), active cooling, hydration. Do NOT use beta-blockers (can worsen HTN via unopposed alpha effects). Opioid: pinpoint pupils, sedation, slow RR. Cholinergic: SLUDGE, bradycardia, pinpoint pupils. Anticholinergic: "Dry as a bone, red as a beet, mad as a hatter" — DRY skin, not diaphoresis.',
        trapAnswers: [
          'C (Cholinergic): Cholinergic has bradycardia, pinpoint pupils, excessive secretions — opposite pattern.',
          'D (Anticholinergic): Anticholinergic has DRY skin, not diaphoresis.'
        ],
        keyPoints: 'Stimulant toxidrome: Agitation + dilated pupils + diaphoresis + HTN + tachycardia + hyperthermia. Benzos first-line. NO beta-blockers. Cool the patient.'
      },
      {
        id: 'TX006',
        curriculum: 'Toxicology',
        scenario: 'A 70-year-old took 60 aspirin tablets (325 mg each) 3 hours ago. He is tachypneic (RR 28), confused, and has tinnitus. ABG shows early respiratory alkalosis progressing to metabolic acidosis. What is this classic mixed picture?',
        fluff: 'He lives with his daughter, has a cat, and recently lost his wife.',
        options: [
          { letter: 'A', text: 'COPD exacerbation with hyperventilation', correct: false },
          { letter: 'B', text: 'Salicylate toxicity with mixed respiratory alkalosis and metabolic acidosis', correct: true },
          { letter: 'C', text: 'Panic attack with metabolic consequence', correct: false },
          { letter: 'D', text: 'Sepsis causing a mixed acid-base disorder', correct: false }
        ],
        rationale: 'Salicylate (aspirin) toxicity: Tinnitus + tachypnea + CNS changes + MIXED acid-base. Initial respiratory alkalosis (aspirin stimulates the respiratory center → hyperventilation → CO2 blown off) followed by metabolic acidosis (salicylate metabolism + uncoupled oxidative phosphorylation → lactate + ketones). Treatment: IV fluids, sodium bicarbonate (alkalinizes urine → traps salicylate → renal elimination), activated charcoal if early, hemodialysis for severe cases. The recent wife loss suggests intentional OD.',
        trapAnswers: [
          'A (COPD exacerbation): No prior COPD history; the aspirin ingestion is the key.',
          'C (Panic attack): Does not cause tinnitus or metabolic acidosis.'
        ],
        keyPoints: 'Salicylate OD: Tinnitus + tachypnea + mixed resp alkalosis + metabolic acidosis. NaHCO3 drip. Hemodialysis for severe toxicity.'
      },
      {
        id: 'TX007',
        curriculum: 'Toxicology',
        scenario: 'A 45-year-old ingested antifreeze (ethylene glycol) at a party. He is moderately intoxicated and his urinalysis shows oxalate crystals. What is the specific antidote?',
        fluff: 'The antifreeze was in a soda bottle, the party was at a cabin, and he is otherwise healthy.',
        options: [
          { letter: 'A', text: 'Naloxone to reverse intoxication', correct: false },
          { letter: 'B', text: 'Fomepizole (4-MP) to inhibit alcohol dehydrogenase', correct: true },
          { letter: 'C', text: 'Activated charcoal to prevent absorption', correct: false },
          { letter: 'D', text: 'Dialysis as the primary immediate treatment', correct: false }
        ],
        rationale: 'Ethylene glycol is metabolized by alcohol dehydrogenase (ADH) to toxic metabolites (glycolic acid, oxalic acid). Oxalate crystals in urine is a KEY diagnostic clue. ANTIDOTE: FOMEPIZOLE (Antizol) — a specific ADH inhibitor — prevents toxic metabolite formation. Ethanol can also be used (competes for ADH) but is less preferred. Dialysis can remove ethylene glycol but is not the PRIMARY antidote. Activated charcoal is not effective for alcohol absorption.',
        trapAnswers: [
          'A (Naloxone): Naloxone reverses opioids, not ethylene glycol.',
          'C (Activated charcoal): Not effective for alcohols; absorption is too rapid.'
        ],
        keyPoints: 'Ethylene glycol: Oxalate crystals in urine. Antidote: Fomepizole (ADH inhibitor). Also: sodium bicarbonate, hemodialysis for severe cases.'
      },
      {
        id: 'TX008',
        curriculum: 'Toxicology',
        scenario: 'A 3-year-old is found with an open bottle of grandmother\'s iron supplements. She has vomiting, abdominal pain, and bloody diarrhea. What is the specific treatment for iron toxicity?',
        fluff: 'The supplements are chewable, the house has a dog, and the grandmother visits on weekends.',
        options: [
          { letter: 'A', text: 'Activated charcoal to bind iron', correct: false },
          { letter: 'B', text: 'Deferoxamine (chelating agent) to bind iron and promote renal excretion', correct: true },
          { letter: 'C', text: 'Gastric lavage with sodium bicarbonate', correct: false },
          { letter: 'D', text: 'IV calcium gluconate to counteract iron toxicity', correct: false }
        ],
        rationale: 'Iron toxicity phases: GI phase (vomiting, GI bleeding), latent phase, systemic phase (metabolic acidosis, multi-organ failure), late phase (GI scarring). ANTIDOTE: DEFEROXAMINE chelates iron, forming ferrioxamine excreted renally — turns urine a "vin rosé" color. Activated charcoal does NOT bind iron — this is a classic exam trap. Sodium bicarb lavage is not recommended. Calcium gluconate treats hyperkalemia/calcium channel blocker OD, not iron.',
        trapAnswers: [
          'A (Activated charcoal): INEFFECTIVE for iron. Classic NREMT trap answer.',
          'D (Calcium gluconate): Treats hyperkalemia and calcium channel blocker OD, not iron.'
        ],
        keyPoints: 'Iron OD: GI bleeding → latent → systemic toxicity. Deferoxamine chelation. Activated charcoal NOT effective. Urine turns vin-rosé color with treatment.'
      },
      {
        id: 'TX009',
        curriculum: 'Toxicology',
        scenario: 'A 55-year-old intentionally ingested tricyclic antidepressants (amitriptyline). ECG shows widened QRS (>120ms) and prolonged QTc. BP is 78/42. What is the treatment for cardiac toxicity?',
        fluff: 'He left a note, his wife called 911, and the bottle contained 30 pills.',
        options: [
          { letter: 'A', text: 'Amiodarone for wide complex rhythm', correct: false },
          { letter: 'B', text: 'Sodium bicarbonate IV to narrow QRS and stabilize the cardiac membrane', correct: true },
          { letter: 'C', text: 'Calcium gluconate IV for membrane stabilization', correct: false },
          { letter: 'D', text: 'Lidocaine IV for ventricular arrhythmia', correct: false }
        ],
        rationale: 'TCA toxicity: Anticholinergic effects + sodium channel blockade (wide QRS) + hypotension. TREATMENT: SODIUM BICARBONATE is the cornerstone — it alkalinizes serum AND provides sodium to overcome the channel blockade, narrowing the QRS. Amiodarone WORSENS TCA toxicity (also blocks sodium channels). Lidocaine (class 1B) can also worsen sodium channel blockade. Calcium gluconate is for hyperkalemia or calcium channel blocker OD. Benzos are used for seizures.',
        trapAnswers: [
          'A (Amiodarone): Dangerous in TCA OD — blocks sodium channels and worsens QRS widening.',
          'D (Lidocaine): Class 1B antiarrhythmic worsens TCA sodium channel blockade.'
        ],
        keyPoints: 'TCA OD: Wide QRS + hypotension. Sodium bicarbonate IV is the treatment. Avoid amiodarone and lidocaine. Seizures: benzos. QRS >100ms = treat.'
      },
      {
        id: 'TX010',
        curriculum: 'Toxicology',
        scenario: 'A 24-year-old is brought in after snorting an unknown powder. He is combative, hyperthermic (104°F), diaphoretic, and has muscle rigidity. HR 158, BP 200/120. He suddenly seizes. What is your treatment priority?',
        fluff: 'He was at a music festival, his friends left him, and he has no known medical history.',
        options: [
          { letter: 'A', text: 'Haloperidol for agitation and psychosis', correct: false },
          { letter: 'B', text: 'Benzodiazepines for seizure and agitation, active cooling for hyperthermia', correct: true },
          { letter: 'C', text: 'Physical restraint and await spontaneous resolution', correct: false },
          { letter: 'D', text: 'Beta-blockers to control heart rate and blood pressure', correct: false }
        ],
        rationale: 'Stimulant OD (cocaine, meth, MDMA, or synthetic cathinones) with hyperthermia + seizure + hypertension = life-threatening emergency. TREATMENT: Benzodiazepines (control seizures, agitation, and sympathomimetic drive) + ACTIVE COOLING (hyperthermia is the primary killer). Haloperidol lowers seizure threshold and does not treat hyperthermia — dangerous. Physical restraint causes hyperthermia to worsen via rhabdomyolysis. Beta-blockers cause unopposed alpha stimulation and severe vasoconstriction.',
        trapAnswers: [
          'A (Haloperidol): Lowers seizure threshold, does not treat hyperthermia, worsens outcome.',
          'D (Beta-blockers): Contraindicated in stimulant OD — causes severe unopposed alpha vasoconstriction.'
        ],
        keyPoints: 'Stimulant OD + seizure + hyperthermia: Benzos + active cooling. No haloperidol. No beta-blockers. Hyperthermia is the #1 killer in stimulant toxicity.'
      }
    ],
    'OB/GYN Emergencies': [
      {
        id: 'OB001',
        curriculum: 'OB/GYN Emergencies',
        scenario: 'A 28-year-old at 36 weeks gestation presents with sudden severe abdominal pain, a rigid uterus, and dark vaginal bleeding. Fetal heart tones are absent. BP is 80/50, HR 128. What is the most likely diagnosis?',
        fluff: 'She was in a minor car accident 2 hours ago, has a 2-year-old at home, and her husband is calling.',
        options: [
          { letter: 'A', text: 'Placenta previa with painless bleeding', correct: false },
          { letter: 'B', text: 'Abruptio placentae with fetal demise and maternal hemorrhagic shock', correct: true },
          { letter: 'C', text: 'Preterm labor with normal delivery', correct: false },
          { letter: 'D', text: 'Round ligament pain from the car accident', correct: false }
        ],
        rationale: 'Abruptio placentae: Premature separation of the placenta. Classic signs: PAINFUL dark vaginal bleeding + rigid, board-like uterus + fetal distress or demise. The MVA is a likely cause (trauma). Management: Large-bore IVs x2, O2, rapid transport (left lateral decubitus). Placenta previa causes PAINLESS bright-red bleeding with no rigid uterus. Preterm labor has contractions, not a rigid uterus. Round ligament pain is benign and does not cause hemorrhagic shock.',
        trapAnswers: [
          'A (Placenta previa): Previa = painless bleeding. Abruption = painful + rigid uterus.',
          'D (Round ligament pain): Never attribute hemorrhagic shock to benign round ligament pain.'
        ],
        keyPoints: 'Abruption: Painful + rigid uterus + dark bleeding + trauma history. Previa: Painless + bright red bleeding. Abruption = maternal/fetal emergency. Left lateral transport.'
      },
      {
        id: 'OB002',
        curriculum: 'OB/GYN Emergencies',
        scenario: 'A 32-year-old at 34 weeks gestation has severe headache, visual disturbances, epigastric pain, and 3+ pitting edema. BP is 168/112. Urine dipstick shows 3+ protein. What is the diagnosis and priority treatment?',
        fluff: 'She has been having headaches all week, skipped her last OB appointment, and her mother had "high blood pressure in pregnancy."',
        options: [
          { letter: 'A', text: 'Migraine with aura; give sumatriptan', correct: false },
          { letter: 'B', text: 'Severe preeclampsia; magnesium sulfate for seizure prophylaxis and urgent delivery', correct: true },
          { letter: 'C', text: 'Gestational hypertension; oral labetalol and follow-up', correct: false },
          { letter: 'D', text: 'Pre-existing hypertension; continue home medications', correct: false }
        ],
        rationale: 'Severe preeclampsia: BP ≥160/110 + proteinuria (3+) + severe features (headache, visual changes, epigastric pain). Eclampsia (seizure) is imminent. Treatment: Magnesium sulfate (seizure prophylaxis), blood pressure control (hydralazine, labetalol), and DELIVERY is the definitive cure. The week of headaches + skipped OB is a CLUE that this has been building. Gestational hypertension has no proteinuria.',
        trapAnswers: [
          'A (Migraine): Migraine does not cause proteinuria, edema, or 168/112 BP.',
          'C (Gestational HTN): Gestational HTN has no proteinuria; this meets severe preeclampsia criteria.'
        ],
        keyPoints: 'Severe preeclampsia: BP ≥160/110 + proteinuria + severe features. Magnesium sulfate + antihypertensives. Delivery is definitive treatment.'
      },
      {
        id: 'OB003',
        curriculum: 'OB/GYN Emergencies',
        scenario: 'A 26-year-old in active labor at 39 weeks is crowning. The baby\'s head delivers but the shoulders do not deliver after 60 seconds of gentle traction. What is this complication and what is the first maneuver?',
        fluff: 'Her previous delivery was uncomplicated, her husband is driving, and the OB practice is 20 minutes away.',
        options: [
          { letter: 'A', text: 'Breech presentation requiring cesarean section', correct: false },
          { letter: 'B', text: 'Shoulder dystocia; apply McRoberts maneuver and suprapubic pressure', correct: true },
          { letter: 'C', text: 'Normal delivery; continue gentle traction', correct: false },
          { letter: 'D', text: 'Cord prolapse; cover the cord and transport', correct: false }
        ],
        rationale: 'Shoulder dystocia: Head delivered but anterior shoulder impacted behind the pubic symphysis. Management mnemonic: HELPERR — Help, Evaluate for Episiotomy, Legs (McRoberts — hyperflex thighs onto abdomen), Pressure (suprapubic, NOT fundal), Enter (internal maneuvers), Remove posterior arm, Roll (Gaskin — all-fours). NEVER apply fundal pressure (worsens impaction). Cord prolapse presents differently (cord visible before head delivery).',
        trapAnswers: [
          'A (Breech): Head is already delivered — this is shoulder dystocia.',
          'C (Normal delivery): 60 seconds without shoulder delivery meets the definition of shoulder dystocia.'
        ],
        keyPoints: 'Shoulder dystocia: HELPERR mnemonic. McRoberts + suprapubic pressure first. No fundal pressure ever. Time-critical — fetal hypoxia develops rapidly.'
      },
      {
        id: 'OB004',
        curriculum: 'OB/GYN Emergencies',
        scenario: 'A 24-year-old with a 6-week missed period presents with sharp left lower quadrant pain, vaginal spotting, and syncope. BP is 82/50, HR 135. Pregnancy test is positive. What is the most likely diagnosis?',
        fluff: 'She has had a prior pelvic infection, uses an IUD, and her boyfriend brought her in.',
        options: [
          { letter: 'A', text: 'Ovarian cyst rupture', correct: false },
          { letter: 'B', text: 'Ectopic pregnancy with rupture and hemoperitoneum', correct: true },
          { letter: 'C', text: 'Threatened abortion', correct: false },
          { letter: 'D', text: 'Appendicitis', correct: false }
        ],
        rationale: 'Positive pregnancy test + unilateral pelvic pain + vaginal bleeding + hemodynamic instability = ruptured ectopic pregnancy. This is a SURGICAL EMERGENCY. Risk factors here are MEANINGFUL FLUFF: prior PID and IUD use are both risk factors for ectopic pregnancy. Management: Large-bore IVs x2, O2, rapid transport. Threatened abortion does not cause hemodynamic collapse. Appendicitis would be right-sided. Ovarian cyst rupture is less severe and no pregnancy.',
        trapAnswers: [
          'C (Threatened abortion): Threatened abortion does not cause hemodynamic collapse.',
          'D (Appendicitis): Right-sided; a positive pregnancy test changes management significantly.'
        ],
        keyPoints: 'Ectopic: + pregnancy test + unilateral pain + shock = ruptured ectopic. Surgical emergency. IVs en route. Risk factors: prior PID, IUD, prior tubal surgery.'
      },
      {
        id: 'OB005',
        curriculum: 'OB/GYN Emergencies',
        scenario: 'During a field delivery, the umbilical cord is prolapsed and pulsating outside the vaginal opening before the baby has delivered. What is your immediate action?',
        fluff: 'The mother is a G3P2, the pregnancy was uncomplicated, and delivery is happening in a barn.',
        options: [
          { letter: 'A', text: 'Apply gentle tension on the cord to speed delivery', correct: false },
          { letter: 'B', text: 'Elevate the presenting part off the cord with your hand and transport in knee-chest position', correct: true },
          { letter: 'C', text: 'Cut the cord and deliver the baby quickly', correct: false },
          { letter: 'D', text: 'Place the mother supine and attempt to push the cord back in', correct: false }
        ],
        rationale: 'Cord prolapse: Cord descends before the presenting part, compressing blood flow to the fetus. Life-threatening fetal emergency. Management: Manually elevate the presenting part OFF the cord (relieve compression), cover cord with a moist warm dressing (prevent vasospasm), transport in knee-chest or Trendelenburg. NEVER apply tension (causes vasospasm). NEVER cut the cord — the baby has not yet delivered. Pushing cord back in does not work and is dangerous.',
        trapAnswers: [
          'A (Pull on cord): NEVER apply traction to a prolapsed cord — causes vasospasm and fetal death.',
          'C (Cut cord): The baby has not delivered yet — cutting the cord equals fetal death.'
        ],
        keyPoints: 'Cord prolapse: Elevate presenting part, moist dressing on cord, knee-chest position, immediate transport. Hospital: emergent C-section.'
      },
      {
        id: 'OB006',
        curriculum: 'OB/GYN Emergencies',
        scenario: 'A 29-year-old delivers a viable infant in the field. 20 minutes later the mother is hemorrhaging severely. The placenta has not delivered. She has a soft, boggy uterus. BP drops to 78/40, HR 140. What is the most likely cause?',
        fluff: 'The delivery was rapid (under 1 hour), she has three other children, and it is her first field delivery.',
        options: [
          { letter: 'A', text: 'Retained placenta only', correct: false },
          { letter: 'B', text: 'Uterine atony — failure of the uterus to contract after delivery', correct: true },
          { letter: 'C', text: 'Cervical laceration', correct: false },
          { letter: 'D', text: 'Placenta previa', correct: false }
        ],
        rationale: 'Uterine atony accounts for 80% of postpartum hemorrhage cases. Uterus fails to contract, unable to compress the open spiral arteries. Classic sign: soft, boggy uterus. Management: Uterine massage (bimanual compression), oxytocin if available. Risk factors in the fluff are MEANINGFUL: rapid delivery + grand multiparity (4 children) = high atony risk. Cervical laceration presents with a firm uterus and continuous bright red bleeding. Placenta previa is a prenatal diagnosis.',
        trapAnswers: [
          'A (Retained placenta only): Retained placenta contributes but the boggy uterus points to atony as the primary mechanism.',
          'C (Cervical laceration): Would have a firm uterus with continuous bright red bleeding.'
        ],
        keyPoints: 'PPH + boggy uterus = uterine atony (#1 cause of PPH). Fundal massage, oxytocin, bimanual compression. Risk: grand multiparity, rapid delivery.'
      },
      {
        id: 'OB007',
        curriculum: 'OB/GYN Emergencies',
        scenario: 'A 31-year-old at 32 weeks gestation has a grand mal seizure in the waiting room. She had a BP of 175/115 at triage. She has no history of epilepsy. She is now postictal. What is the diagnosis?',
        fluff: 'She arrived alone, drove herself to the clinic, and reports a headache all day.',
        options: [
          { letter: 'A', text: 'New-onset epilepsy in pregnancy', correct: false },
          { letter: 'B', text: 'Eclampsia; administer magnesium sulfate and control blood pressure', correct: true },
          { letter: 'C', text: 'Cocaine use causing hypertension and seizure', correct: false },
          { letter: 'D', text: 'Hypertensive emergency unrelated to pregnancy', correct: false }
        ],
        rationale: 'Eclampsia = preeclampsia + seizure. Seizure + hypertension (175/115) + pregnancy = eclampsia until proven otherwise, especially with a prodromal all-day headache. Treatment: Magnesium sulfate 4–6g IV loading dose (treats and prevents further seizures via cerebral vasodilation), blood pressure control, fetal monitoring, delivery planning. Magnesium is a membrane stabilizer, not a sedative. The headache all day is a CLUE, not fluff.',
        trapAnswers: [
          'A (New epilepsy): Never assume new-onset seizure in a hypertensive pregnant patient is epilepsy.',
          'C (Cocaine): No drug history; BP + pregnancy + seizure = eclampsia until proven otherwise.'
        ],
        keyPoints: 'Eclampsia: Seizure + hypertension + pregnancy. Mag sulfate 4–6g IV load. BP control. Delivery is the definitive cure.'
      },
      {
        id: 'OB008',
        curriculum: 'OB/GYN Emergencies',
        scenario: 'A 17-year-old sexually active female presents with lower abdominal pain, vaginal discharge, and cervical motion tenderness. Temp 100.9°F. Pregnancy test is negative. What is the diagnosis?',
        fluff: 'She is a sophomore in high school, her mother is concerned, and she has no prior medical history.',
        options: [
          { letter: 'A', text: 'Ectopic pregnancy', correct: false },
          { letter: 'B', text: 'Pelvic inflammatory disease (PID)', correct: true },
          { letter: 'C', text: 'Appendicitis', correct: false },
          { letter: 'D', text: 'Ovarian torsion', correct: false }
        ],
        rationale: 'PID (Pelvic Inflammatory Disease): Cervical motion tenderness (Chandelier sign) + vaginal discharge + fever + sexually active female + NEGATIVE pregnancy test. Caused by ascending infection (chlamydia, gonorrhea, anaerobes). Treatment: Broad-spectrum antibiotics. Complications: tubo-ovarian abscess, future ectopic pregnancy risk. Ectopic is EXCLUDED by negative pregnancy test. Appendicitis: right-sided, no vaginal discharge. Ovarian torsion: sudden severe unilateral pain, no fever typically.',
        trapAnswers: [
          'A (Ectopic): Negative pregnancy test EXCLUDES ectopic pregnancy.',
          'C (Appendicitis): Appendicitis does not cause vaginal discharge or cervical motion tenderness.'
        ],
        keyPoints: 'PID: Cervical motion tenderness + vaginal discharge + fever + negative pregnancy test. Broad-spectrum antibiotics. Risk of future ectopic pregnancy.'
      },
      {
        id: 'OB009',
        curriculum: 'OB/GYN Emergencies',
        scenario: 'You are transporting a 38-week patient who says she needs to push NOW. The baby is crowning. After delivery, what is the immediate priority for the neonate?',
        fluff: 'The ambulance is 8 minutes from the hospital, traffic is heavy, and the father is following in his car.',
        options: [
          { letter: 'A', text: 'Immediate cord clamping to prevent polycythemia', correct: false },
          { letter: 'B', text: 'Dry and warm, clear the airway, stimulate, assess at 1 and 5 minutes (APGAR)', correct: true },
          { letter: 'C', text: 'Begin chest compressions immediately after delivery', correct: false },
          { letter: 'D', text: 'Administer oxytocin to the neonate', correct: false }
        ],
        rationale: 'Normal neonatal care: Deliver → Dry and warm → Clear airway (bulb suction mouth first, then nose) → Stimulate (rub back, flick feet) → Assess breathing, HR, color. APGAR at 1 and 5 minutes. Delayed cord clamping (30–60 seconds) is now recommended for healthy term neonates. Chest compressions only if HR <60 after 30 seconds of positive pressure ventilation. Oxytocin is given to the MOTHER to prevent PPH, not the neonate. The traffic and distance are irrelevant fluff.',
        trapAnswers: [
          'A (Immediate cord clamp): Current guidelines recommend delayed cord clamping for healthy term neonates.',
          'C (Immediate compressions): CPR only if HR <60 after adequate ventilation attempts.'
        ],
        keyPoints: 'Neonatal care: Dry, warm, clear airway (mouth then nose), stimulate, APGAR. Delayed cord clamp 30–60s for healthy term neonates. PPV if not breathing or HR <100.'
      },
      {
        id: 'OB010',
        curriculum: 'OB/GYN Emergencies',
        scenario: 'A 35-year-old presents with sudden severe unilateral pelvic pain, nausea, an enlarged right adnexa, and absent blood flow on Doppler ultrasound. Pregnancy test is negative. She recently started fertility treatments. What is the diagnosis?',
        fluff: 'She exercises regularly and her last menstrual period was 2 weeks ago.',
        options: [
          { letter: 'A', text: 'Ectopic pregnancy', correct: false },
          { letter: 'B', text: 'Ovarian torsion', correct: true },
          { letter: 'C', text: 'Appendicitis', correct: false },
          { letter: 'D', text: 'Ruptured ovarian cyst', correct: false }
        ],
        rationale: 'Ovarian torsion: Sudden severe unilateral pelvic pain + nausea + enlarged adnexa + absent ovarian blood flow on Doppler. Fertility treatments (ovarian hyperstimulation) is a MAJOR risk factor — the fertility treatment history is MEANINGFUL, not fluff. Torsion is a surgical emergency; the ovary can die within 6 hours. Ectopic is excluded by negative pregnancy test. Appendicitis is right-sided lower quadrant without adnexal findings. Ruptured cyst has sudden pain that resolves and no absent blood flow.',
        trapAnswers: [
          'A (Ectopic): Negative pregnancy test excludes ectopic.',
          'C (Appendicitis): Does not cause adnexal enlargement or absent ovarian blood flow on Doppler.'
        ],
        keyPoints: 'Ovarian torsion: Sudden severe unilateral pain + nausea + enlarged adnexa + absent Doppler flow. Surgical emergency — detorsion within hours to save the ovary.'
      }
    ],
    'Pediatric Emergencies': [
      {
        id: 'PE001',
        curriculum: 'Pediatric Emergencies',
        scenario: 'A 2-year-old is brought in with a barky, seal-like cough that awakened him from sleep. He has stridor, is afebrile, and his symptoms improve after sitting near a cool, open window. What is the most likely diagnosis?',
        fluff: 'He attends daycare, his father had the same thing as a child, and the family has a humidifier.',
        options: [
          { letter: 'A', text: 'Epiglottitis requiring emergency airway management', correct: false },
          { letter: 'B', text: 'Croup (laryngotracheobronchitis)', correct: true },
          { letter: 'C', text: 'Bacterial tracheitis requiring intubation', correct: false },
          { letter: 'D', text: 'Foreign body aspiration', correct: false }
        ],
        rationale: 'Croup: Barky, seal-like cough + stridor + typically afebrile or low-grade fever + IMPROVES with cool air. Caused by parainfluenza virus. Age group: 6 months to 3 years. Epiglottitis: toxic appearance, drooling, high fever, NO barky cough. Bacterial tracheitis: high fever + toxic appearance, NOT improved by cool mist. Foreign body: sudden onset in a previously well child, unilateral wheeze.',
        trapAnswers: [
          'A (Epiglottitis): No high fever, not toxic-appearing, and the barky cough is not present in epiglottitis.',
          'C (Bacterial tracheitis): More toxic presentation; not improved by cool mist.'
        ],
        keyPoints: 'Croup: Barky cough + stridor + improves with cool mist. Treatment: Cool mist, racemic epinephrine (nebulized), dexamethasone. Mild: cool mist at home. Severe: racemic epi.'
      },
      {
        id: 'PE002',
        curriculum: 'Pediatric Emergencies',
        scenario: 'A 4-month-old with a 3-week premature birth history has intermittent apneic episodes lasting 15 seconds with mild color change. He appears well between episodes. No fever. What is your concern?',
        fluff: 'He was breastfed, the parents are first-time parents, and the family has a dog.',
        options: [
          { letter: 'A', text: 'Periodic breathing is normal in infants; reassure parents', correct: false },
          { letter: 'B', text: 'Apnea of prematurity or BRUE; transport for evaluation', correct: true },
          { letter: 'C', text: 'Seizure disorder causing apnea', correct: false },
          { letter: 'D', text: 'RSV bronchiolitis causing apnea', correct: false }
        ],
        rationale: 'Apnea in a former premature infant (born 3 weeks early is MEANINGFUL) is a serious concern. Brief Resolved Unexplained Events (BRUE, formerly ALTE) require evaluation even if the infant appears well now. Apnea >15–20 seconds or accompanied by color change requires workup. Periodic breathing (cyclical, self-resolving, no color change) is normal — apneic spells with cyanosis are not. Prematurity is a significant risk factor for apnea.',
        trapAnswers: [
          'A (Normal periodic breathing): Apnea of 15 seconds WITH color change in a former preemie requires evaluation.',
          'C (Seizure): Possible but the BRUE evaluation comes first; workup will clarify.'
        ],
        keyPoints: 'Infant apnea + prematurity history = BRUE/apnea of prematurity. Transport for full evaluation. Periodic breathing without color change is normal; documented apneic spells are not.'
      },
      {
        id: 'PE003',
        curriculum: 'Pediatric Emergencies',
        scenario: 'A 2-year-old presents with fever for 5 days, trunk rash, strawberry tongue, cracked lips, conjunctivitis, and swollen hands and feet. Cervical lymphadenopathy is present. What is the diagnosis?',
        fluff: 'He attends daycare, his sibling had a cold last week, and his parents just returned from Japan.',
        options: [
          { letter: 'A', text: 'Scarlet fever from Group A streptococcus', correct: false },
          { letter: 'B', text: 'Kawasaki disease', correct: true },
          { letter: 'C', text: 'Stevens-Johnson syndrome', correct: false },
          { letter: 'D', text: 'Measles (rubeola)', correct: false }
        ],
        rationale: 'Kawasaki disease criteria: Fever ≥5 days PLUS 4 of 5 — bilateral conjunctivitis, polymorphous rash, strawberry tongue/cracked lips, swollen hands/feet, cervical lymphadenopathy ≥1.5cm. This patient has ALL FIVE. Japan history is MEANINGFUL — Kawasaki is more common in Japanese children. Treatment: IVIG + high-dose aspirin (one of the few times aspirin is used in children). Untreated risk: coronary artery aneurysms in 25% of cases. Scarlet fever has sandpaper rash, no eye or extremity findings.',
        trapAnswers: [
          'A (Scarlet fever): Sandpaper rash, no conjunctivitis, no hand/foot swelling.',
          'D (Measles): Koplik\'s spots, different rash pattern, no hand/foot swelling.'
        ],
        keyPoints: 'Kawasaki: Fever ≥5 days + 4/5 criteria. IVIG + aspirin. Complication: coronary artery aneurysms. Japanese heritage is a risk factor.'
      },
      {
        id: 'PE004',
        curriculum: 'Pediatric Emergencies',
        scenario: 'A 2-year-old has intermittent severe colicky abdominal pain lasting about 15 minutes followed by periods of being completely quiet. He has vomited twice and passed a "currant jelly" stool. A sausage-shaped mass is palpable in the right upper quadrant. What is this?',
        fluff: 'He ate blueberries yesterday, had a mild URI last week, and is a picky eater.',
        options: [
          { letter: 'A', text: 'Appendicitis', correct: false },
          { letter: 'B', text: 'Intussusception', correct: true },
          { letter: 'C', text: 'Viral gastroenteritis', correct: false },
          { letter: 'D', text: 'Malrotation with volvulus', correct: false }
        ],
        rationale: 'Intussusception: Telescoping of bowel (typically ileocecal). Classic triad: Intermittent colicky pain + currant jelly stool (bloody mucus from ischemic bowel) + palpable abdominal mass. Age: 3 months to 3 years. The prior URI is MEANINGFUL — lymphoid hyperplasia (Peyer\'s patches) from infection is the most common lead point. Treatment: Air enema (diagnostic and therapeutic). Surgery if enema fails.',
        trapAnswers: [
          'A (Appendicitis): Appendicitis has constant RLQ pain, not episodic colicky pain with quiet intervals.',
          'C (Gastroenteritis): Does not cause a palpable mass or currant jelly stool.'
        ],
        keyPoints: 'Intussusception: Colicky pain + currant jelly stool + RUQ sausage mass. Age 3mo–3yr. Post-viral. Treatment: Air enema. Surgical if failed.'
      },
      {
        id: 'PE005',
        curriculum: 'Pediatric Emergencies',
        scenario: 'A 25 kg pediatric patient is in V-fib. What is the correct initial defibrillation energy dose?',
        fluff: 'The arrest occurred at school, an AED was applied within 2 minutes, and the school nurse was present.',
        options: [
          { letter: 'A', text: '360 joules (adult monophasic dose)', correct: false },
          { letter: 'B', text: '2 joules/kg — 50 joules for this patient', correct: true },
          { letter: 'C', text: '1 joule/kg — 25 joules', correct: false },
          { letter: 'D', text: '200 joules biphasic (adult dose)', correct: false }
        ],
        rationale: 'Pediatric defibrillation per AHA PALS guidelines: Initial dose 2 J/kg. For 25 kg: 2 J/kg × 25 kg = 50 joules. Subsequent doses: 4 J/kg (maximum 10 J/kg or adult dose). Adult doses (200–360J) would be excessive and cause myocardial injury. The school setting and rapid AED access are contextual but the clinical question is purely about weight-based dosing.',
        trapAnswers: [
          'A (360J): Adult monophasic dose — far too high for a 25 kg child.',
          'D (200J): Adult biphasic dose — still too high for a child this size.'
        ],
        keyPoints: 'Pediatric defibrillation: Initial 2 J/kg, subsequent 4 J/kg, max 10 J/kg or adult dose. Use pediatric pads/attenuator for small children when available.'
      },
      {
        id: 'PE006',
        curriculum: 'Pediatric Emergencies',
        scenario: 'A 6-week-old male has had projectile, non-bilious vomiting after every feeding for 2 weeks. He feeds eagerly after vomiting. He is slightly lethargic with sunken fontanelle and poor skin turgor. Electrolytes show hypochloremic, hypokalemic metabolic alkalosis. What is the diagnosis?',
        fluff: 'He is the firstborn, his father had the same condition as an infant, and his parents are first-time parents.',
        options: [
          { letter: 'A', text: 'Gastroesophageal reflux disease (GERD)', correct: false },
          { letter: 'B', text: 'Pyloric stenosis', correct: true },
          { letter: 'C', text: 'Milk protein allergy', correct: false },
          { letter: 'D', text: 'Intussusception', correct: false }
        ],
        rationale: 'Pyloric stenosis: Projectile, non-bilious vomiting (stomach content only) + hungry infant + age 2–8 weeks + firstborn male. HYPOCHLOREMIC METABOLIC ALKALOSIS is classic (loss of HCl in vomit). A palpable "olive" mass in the epigastrium is confirmatory. The father having the same condition is MEANINGFUL (genetic predisposition). Treatment: IV fluid resuscitation first (correct electrolytes), then pyloromyotomy. GERD is not projectile and not this severe. Intussusception is age 3–36 months.',
        trapAnswers: [
          'A (GERD): GERD is not projectile, not this severe, and does not cause metabolic alkalosis.',
          'D (Intussusception): Wrong age group; intussusception has currant jelly stools and colicky pain.'
        ],
        keyPoints: 'Pyloric stenosis: 2–8 weeks, firstborn male, projectile non-bilious vomiting, hypochloremic metabolic alkalosis. Correct electrolytes first, then pyloromyotomy.'
      },
      {
        id: 'PE007',
        curriculum: 'Pediatric Emergencies',
        scenario: 'A 3-year-old with sickle cell disease presents with fever of 103°F, tachycardia, suddenly enlarging spleen, and signs of anemia (pallor, fatigue). He is on prophylactic penicillin. What is the most urgent concern?',
        fluff: 'He is on prophylactic penicillin, his mother knows his baseline, and he was last hospitalized 6 months ago.',
        options: [
          { letter: 'A', text: 'Vaso-occlusive pain crisis only', correct: false },
          { letter: 'B', text: 'Acute splenic sequestration crisis with hemodynamic instability', correct: true },
          { letter: 'C', text: 'Pneumococcal sepsis from asplenia', correct: false },
          { letter: 'D', text: 'Aplastic crisis from parvovirus B19', correct: false }
        ],
        rationale: 'Acute splenic sequestration: Blood pools in the spleen → sudden splenomegaly + acute anemia + tachycardia = LIFE-THREATENING. Usually in children <5 years with SCD. The sudden splenomegaly + anemia distinguishes this from simple pain crisis. Management: Transfusion, O2, IV access, rapid transport. Prophylactic penicillin (fluff) does not prevent sequestration. Aplastic crisis (parvovirus B19) causes severe anemia WITHOUT splenomegaly.',
        trapAnswers: [
          'A (Pain crisis only): Sudden splenomegaly + anemia + shock = sequestration, not isolated pain crisis.',
          'D (Aplastic crisis): Aplastic crisis does not cause splenomegaly.'
        ],
        keyPoints: 'Splenic sequestration: SCD + sudden splenomegaly + acute anemia + shock. Transfusion + O2. Most dangerous crisis in young children with SCD.'
      },
      {
        id: 'PE008',
        curriculum: 'Pediatric Emergencies',
        scenario: 'A 2-year-old has fever, refusal to eat, shallow oral ulcers on the tongue and anterior mouth, and vesicular lesions on her palms and soles. She is irritable but playful. What is the most likely diagnosis?',
        fluff: 'She attends daycare, her brother had a cold last week, and she refuses all food except cold beverages.',
        options: [
          { letter: 'A', text: 'Herpetic gingivostomatitis (HSV-1)', correct: false },
          { letter: 'B', text: 'Hand, Foot, and Mouth Disease (Coxsackievirus)', correct: true },
          { letter: 'C', text: 'Kawasaki disease', correct: false },
          { letter: 'D', text: 'Aphthous stomatitis (canker sores)', correct: false }
        ],
        rationale: 'HFMD: Fever + anterior mouth ulcers + vesicles on PALMS and SOLES = Hand, Foot, and Mouth Disease (Coxsackievirus A16). Very common in daycare children ages 1–5. Self-limited viral illness. Management: Supportive — hydration (key, as oral pain limits eating), antipyretics, cool fluids. Highly contagious. HSV gingivostomatitis involves posterior mouth and gingiva, no palm/sole lesions. Kawasaki has no ulcers. Aphthous: no fever or skin lesions.',
        trapAnswers: [
          'A (HSV gingivostomatitis): Involves posterior mouth and gingiva; no palm/sole lesions.',
          'C (Kawasaki): No palm/sole vesicles; Kawasaki has desquamation, not vesicles.'
        ],
        keyPoints: 'HFMD: Anterior mouth ulcers + palm/sole vesicles + fever. Coxsackievirus. Highly contagious. Supportive care and hydration.'
      },
      {
        id: 'PE009',
        curriculum: 'Pediatric Emergencies',
        scenario: 'A 14-year-old competitive dancer weighs 85 lbs (BMI 15.2), has lanugo hair on her arms, reports feeling "fat," and has been restricting food for 8 months. K+ is 2.8, HR is 46. What is the most urgent medical concern?',
        fluff: 'Her parents are worried, she has straight As in school, and her coach praises her discipline.',
        options: [
          { letter: 'A', text: 'Depression requiring psychiatric admission only', correct: false },
          { letter: 'B', text: 'Anorexia nervosa with cardiac arrhythmia risk from hypokalemia and bradycardia', correct: true },
          { letter: 'C', text: 'Eating disorder counseling; not a medical emergency', correct: false },
          { letter: 'D', text: 'Hyperthyroidism causing weight loss', correct: false }
        ],
        rationale: 'Anorexia nervosa: Low BMI + lanugo + body dysmorphia + restrictive eating. The MEDICAL EMERGENCY is the CARDIAC RISK from hypokalemia (K+ 2.8) and bradycardia (HR 46). Hypokalemia causes prolonged QT and ventricular arrhythmias. Management: ECG immediately, IV potassium replacement, caloric restoration, cardiac monitoring. Psychiatric management is essential but is NOT the most urgent concern. The competitive dance + praise for discipline are MEANINGFUL CONTEXT (performance pressure as a risk factor).',
        trapAnswers: [
          'A (Psychiatric only): K+ 2.8 and HR 46 represent immediate cardiac risk requiring medical management.',
          'C (Counseling only): HR 46 + K+ 2.8 is a medical emergency, not an outpatient counseling referral.'
        ],
        keyPoints: 'Anorexia nervosa: Lanugo, bradycardia, hypokalemia = arrhythmia risk. ECG, K+ replacement, cardiac monitoring. Refeeding syndrome is also a risk during recovery.'
      },
      {
        id: 'PE010',
        curriculum: 'Pediatric Emergencies',
        scenario: 'A 9-month-old presents with multiple bruises in various healing stages on the trunk and buttocks, a spiral humerus fracture on X-ray, and retinal hemorrhages on fundoscopic exam. The parents report "he fell off the couch." What is the diagnosis?',
        fluff: 'The mother appears nervous, the father arrived late, and the child is well-nourished.',
        options: [
          { letter: 'A', text: 'Osteogenesis imperfecta (brittle bone disease)', correct: false },
          { letter: 'B', text: 'Non-accidental trauma (child abuse)', correct: true },
          { letter: 'C', text: 'Normal childhood bruising from learning to walk', correct: false },
          { letter: 'D', text: 'Accidental fall as described by the parents', correct: false }
        ],
        rationale: 'Non-accidental trauma red flags: Spiral humeral fracture (from rotational force, NOT a fall) + retinal hemorrhages (from shaking) + bruises in various healing stages (multiple events over time) + history inconsistent with mechanism (9-month-old cannot climb or fall off a couch independently). OI causes fractures but NOT retinal hemorrhages. Protected-area bruising (trunk, buttocks) indicates inflicted injury. The nervous parent behavior is a meaningful clinical observation.',
        trapAnswers: [
          'A (OI): Osteogenesis imperfecta causes fractures but does NOT explain retinal hemorrhages or patterned bruising.',
          'D (Accidental fall): The mechanism, injuries, and developmental age are all inconsistent with an accidental fall.'
        ],
        keyPoints: 'Child abuse red flags: Spiral fractures in non-ambulatory children, retinal hemorrhages, bruises on protected areas, inconsistent history. Mandatory reporting is required.'
      }
    ],
    'EMS Operations': [
      {
        id: 'EO001',
        curriculum: 'EMS Operations',
        scenario: 'You arrive first at a highway MVC with approximately 20 patients. What is your immediate priority?',
        fluff: 'The highway is busy, it is raining, and you are 15 minutes from the nearest hospital.',
        options: [
          { letter: 'A', text: 'Begin treating the most critically injured patient immediately', correct: false },
          { letter: 'B', text: 'Establish Incident Command, size-up the scene, and call for appropriate resources', correct: true },
          { letter: 'C', text: 'Begin START triage immediately with your partner', correct: false },
          { letter: 'D', text: 'Direct traffic to prevent further accidents', correct: false }
        ],
        rationale: 'MCI management: The FIRST arriving unit establishes INCIDENT COMMAND and performs a scene size-up — number of patients, needed resources, mechanism of injury, hazards. Then call for resources. Triage (START) comes AFTER command is established and additional help is requested. Treating one patient before others have been triaged is a critical error in MCI management. Traffic control is law enforcement, not EMS.',
        trapAnswers: [
          'A (Treat critically injured first): In MCI, individual treatment before command and triage = poor outcomes for the many.',
          'C (START triage first): Triage follows command establishment; otherwise incoming resources have no coordination.'
        ],
        keyPoints: 'MCI first arrival: 1) Scene size-up + safety, 2) Establish Incident Command, 3) Call for resources, 4) START triage, 5) Treatment/transport.'
      },
      {
        id: 'EO002',
        curriculum: 'EMS Operations',
        scenario: 'Using START triage at an MCI, you encounter a patient breathing at 28 breaths/min, with a radial pulse, who is confused and NOT following commands. What is this patient\'s START category?',
        fluff: 'The patient is a 45-year-old male, appears well-dressed, and has a wedding ring.',
        options: [
          { letter: 'A', text: 'Immediate (Red)', correct: true },
          { letter: 'B', text: 'Delayed (Yellow)', correct: false },
          { letter: 'C', text: 'Minor (Green)', correct: false },
          { letter: 'D', text: 'Expectant (Black)', correct: false }
        ],
        rationale: 'START Triage: Breathing → Respiratory rate → Perfusion → Mental status. This patient: Breathing ✓, RR 28 ✓ (under 30), radial pulse ✓, but CANNOT FOLLOW COMMANDS = IMMEDIATE (Red). Failure to follow simple commands is the key determinant — it indicates altered mental status and classifies as Red regardless of the stable breathing and perfusion. Patient demographics (fluff) are completely irrelevant to START.',
        trapAnswers: [
          'B (Delayed/Yellow): RR 28 and radial pulse pass, but failure to follow commands = Immediate, not Delayed.',
          'C (Minor/Green): Green is for walking wounded who can follow commands.'
        ],
        keyPoints: 'START: Respirations → Perfusion → Mental status. Cannot follow commands = Immediate (Red). Walking wounded = Minor (Green). No breathing after repositioning = Expectant (Black).'
      },
      {
        id: 'EO003',
        curriculum: 'EMS Operations',
        scenario: 'You are dispatched to a structure fire. Firefighters have not yet entered. A patient is visible through a window, waving and calling for help. You do not have PPE for fire entry. What do you do?',
        fluff: 'The building is a single-family home, neighbors are watching, and you can hear the patient clearly.',
        options: [
          { letter: 'A', text: 'Enter the building to rescue the patient; every second counts', correct: false },
          { letter: 'B', text: 'Stage at a safe distance, await fire department entry, prepare to receive the patient', correct: true },
          { letter: 'C', text: 'Break the window to let the patient escape on their own', correct: false },
          { letter: 'D', text: 'Throw water on the building to slow the fire', correct: false }
        ],
        rationale: 'EMS personnel do NOT enter a burning structure without fire PPE. Fire rescue is the fire department\'s role. Entering without PPE turns EMS providers into additional patients. Stage in the safe zone, prepare the treatment area, await patient delivery from fire personnel. The emotional pull of a visible, calling patient is a DELIBERATE TRAP in this type of question — recognize it. Breaking a window can spread fire or cause structural collapse.',
        trapAnswers: [
          'A (Enter): Classic trap — EMS does NOT enter burning structures. You become a second victim.',
          'C (Break window): Can spread fire, cause collapse, and is the fire department\'s decision.'
        ],
        keyPoints: 'EMS scene safety: Never enter a burning structure without fire PPE. Stage, prepare treatment area, wait for fire department clearance. Your safety first — always.'
      },
      {
        id: 'EO004',
        curriculum: 'EMS Operations',
        scenario: 'Medical command gives you an order you believe is inappropriate and potentially harmful for your patient\'s specific condition. What is the correct course of action?',
        fluff: 'The physician on medical command sounds tired, you are 10 minutes from the hospital, and your partner agrees with you.',
        options: [
          { letter: 'A', text: 'Follow the order without question; physicians always know best', correct: false },
          { letter: 'B', text: 'Voice your concern and provide updated patient data, then clarify the order before compliance', correct: true },
          { letter: 'C', text: 'Ignore the order and do what you think is best', correct: false },
          { letter: 'D', text: 'Pull over and call your supervisor before acting', correct: false }
        ],
        rationale: 'If a medical command order seems inappropriate, you have an OBLIGATION to: (1) Provide specific patient data the physician may be missing, (2) Clearly express your clinical concern, (3) Request clarification or reconsideration. If the physician confirms after receiving updated information, follow the order (unless clearly illegal). Blind obedience without communicating clinical concerns is unsafe. Unilaterally ignoring orders exposes you to liability. Pulling over delays care unnecessarily.',
        trapAnswers: [
          'A (Blind obedience): If you have clinical data that changes the picture, you must communicate it.',
          'C (Ignore the order): Insubordination and potential patient harm — not the correct approach.'
        ],
        keyPoints: 'Disagreeing with medical command: Communicate clinical concerns + patient data, request clarification. If confirmed with full information, follow lawful orders. Document everything.'
      },
      {
        id: 'EO005',
        curriculum: 'EMS Operations',
        scenario: 'A patient with a valid DNR (signed, dated within 12 months, physician-signed) arrests in your presence. The family is distraught and begging you to start CPR. What do you do?',
        fluff: 'The patient is 88 years old with terminal cancer. Three adult children are present.',
        options: [
          { letter: 'A', text: 'Begin CPR because the family is requesting it', correct: false },
          { letter: 'B', text: 'Honor the valid DNR; provide comfort measures and support the family', correct: true },
          { letter: 'C', text: 'Begin CPR; DNRs are not valid in the prehospital setting', correct: false },
          { letter: 'D', text: 'Transport to the hospital and let the ER physician decide', correct: false }
        ],
        rationale: 'A valid DNR is a legal medical order that must be honored prehospital. Family members cannot override a valid patient-directed DNR — the patient\'s autonomous decision pre-empts family requests. Provide COMFORT CARE: position of comfort, pain management, emotional support for the family. DNRs ARE valid prehospital in all states. Transporting with a valid DNR to let the ER decide delays death with dignity inappropriately. The terminal cancer context confirms this DNR is clinically appropriate.',
        trapAnswers: [
          'A (CPR because family asks): Family cannot override a valid patient-directed DNR.',
          'C (DNRs not prehospital valid): FALSE — DNRs are legally binding prehospital in all US states.'
        ],
        keyPoints: 'Valid DNR: Legally binding prehospital. Family cannot override. Provide comfort care. Document the DNR existence, validity, and circumstances thoroughly.'
      },
      {
        id: 'EO006',
        curriculum: 'EMS Operations',
        scenario: 'You arrive to find a 28-year-old overdose patient who is unconscious but breathing. Law enforcement informs you he is a homicide suspect and asks you to "not treat him too aggressively." What do you do?',
        fluff: 'The suspected crime was a robbery, the officer is frustrated, and the patient has prior arrests.',
        options: [
          { letter: 'A', text: 'Comply with the officer; law enforcement has scene authority', correct: false },
          { letter: 'B', text: 'Provide full standard of care — legal status does not alter medical treatment obligations', correct: true },
          { letter: 'C', text: 'Treat minimally and transport quickly to leave the scene', correct: false },
          { letter: 'D', text: 'Contact medical command for permission to modify treatment', correct: false }
        ],
        rationale: 'EMS provides the SAME standard of care to ALL patients regardless of legal status, criminal history, or public opinion. Withholding or modifying care based on suspected crimes is unethical, potentially illegal (patient abandonment), and violates EMS ethics. Law enforcement authority on scene does NOT extend to directing medical treatment. The prior arrests and officer frustration are irrelevant — recognizing this is specifically what the NREMT tests. Treat fully, document thoroughly.',
        trapAnswers: [
          'A (Comply with officer): Law enforcement authority does not include directing or limiting medical treatment.',
          'C (Minimal treatment): Providing less than standard of care is abandonment.'
        ],
        keyPoints: 'EMS provides equal care to all patients regardless of legal status. Law enforcement cannot modify medical treatment. Document thoroughly and treat to standard.'
      },
      {
        id: 'EO007',
        curriculum: 'EMS Operations',
        scenario: 'Your partner administered morphine without checking the allergy list and the patient developed urticaria and hypotension. The patient recovered with treatment. Your partner asks you not to document the medication error. What do you do?',
        fluff: 'Your partner is your close friend of 3 years, and the patient is now stable.',
        options: [
          { letter: 'A', text: 'Agree not to document — the patient recovered and no long-term harm was done', correct: false },
          { letter: 'B', text: 'Document the event accurately and report through the QA/QI process', correct: true },
          { letter: 'C', text: 'Document only the allergic reaction without noting the cause', correct: false },
          { letter: 'D', text: 'Let the receiving hospital document it; that is their responsibility', correct: false }
        ],
        rationale: 'Accurate documentation is a legal and ethical obligation. Falsifying, omitting, or altering medical records is fraud and criminal liability. The medication error must be documented accurately including the cause. QA/QI processes exist specifically for these events — they protect the public and improve practice system-wide. The friendship is an emotional trap. Recovery does not erase the obligation to document. The hospital cannot document what happened in your ambulance.',
        trapAnswers: [
          'A (No documentation): Medical record falsification is fraud and illegal.',
          'C (Partial documentation): Incomplete documentation of a medication error is still falsification.'
        ],
        keyPoints: 'Accurate documentation is a legal obligation. Medication errors must be documented and reported through QA/QI. Never alter or omit documentation under peer pressure.'
      },
      {
        id: 'EO008',
        curriculum: 'EMS Operations',
        scenario: 'You are dispatched to an active shooter scene. Law enforcement has not cleared the scene. You can see a conscious victim with a leg wound calling for help about 50 feet away. What is your action?',
        fluff: 'The shooter is believed to be inside the building, and your partner wants to go in together.',
        options: [
          { letter: 'A', text: 'Enter immediately — the patient is conscious and visible', correct: false },
          { letter: 'B', text: 'Stage in the cold zone; do not enter until law enforcement declares the scene secure', correct: true },
          { letter: 'C', text: 'Provide verbal first-aid instructions to the patient from a safe distance', correct: false },
          { letter: 'D', text: 'Enter with your partner for safety in numbers', correct: false }
        ],
        rationale: 'Active shooter / THREAT protocol: EMS does NOT enter a hot zone (active threat). Stage in the cold zone until law enforcement secures the scene. This applies even when patients are visible and calling for help. Entering an unsecured active shooter scene creates additional casualties. Verbal instructions from a safe position are appropriate but do not authorize zone entry. Two providers in the hot zone = two more potential victims, not added safety. The visible conscious victim is the deliberate emotional trap.',
        trapAnswers: [
          'A (Enter because he\'s conscious): Hot zone entry is NEVER appropriate for EMS without law enforcement clearance.',
          'D (Two providers): Two providers in a hot zone creates two additional casualties, not safety.'
        ],
        keyPoints: 'Active shooter: Hot zone = law enforcement only. Warm zone = tactical EMS may enter with law enforcement. Cold zone = standard EMS staging. Never enter hot zone without clearance.'
      },
      {
        id: 'EO009',
        curriculum: 'EMS Operations',
        scenario: 'A 55-year-old alert, oriented patient refuses transport after you assess him. He understands the potential consequences, including death. He shows no signs of impairment or altered mental status. What is the appropriate action?',
        fluff: 'He is a former paramedic himself and is uninsured.',
        options: [
          { letter: 'A', text: 'Transport the patient against his will for his own safety', correct: false },
          { letter: 'B', text: 'Respect the refusal, ensure it is truly informed, document thoroughly, and advise to call back if symptoms change', correct: true },
          { letter: 'C', text: 'Call law enforcement to force the patient to go', correct: false },
          { letter: 'D', text: 'Have the patient sign a refusal form and leave immediately', correct: false }
        ],
        rationale: 'A competent adult (alert, oriented, no impairment, understands consequences) has the RIGHT to refuse medical care. Requirements for valid refusal: Decision-making capacity + informed (risks explained) + voluntary (not coerced). Your obligations: Ensure understanding of risks, provide all care up to the point of refusal, document thoroughly (patient statements, your competence assessment, risks explained), advise to call back, have them sign the refusal. The former paramedic background is MEANINGFUL (understands risks). Being uninsured should NEVER influence care decisions.',
        trapAnswers: [
          'A (Transport against will): This is assault and battery on a competent adult.',
          'D (Sign and leave immediately): You must explain risks and verify the refusal is truly informed before leaving.'
        ],
        keyPoints: 'Competent adult refusal: Legal and must be respected. Requirements: capacity + informed + voluntary. Document thoroughly. Advise to call back. Uninsured status is irrelevant to care decisions.'
      },
      {
        id: 'EO010',
        curriculum: 'EMS Operations',
        scenario: 'After a successful resuscitation, a bystander who performed CPR asks you: "Did I do it right? Did I hurt him?" How do you respond?',
        fluff: 'The bystander is visibly shaken, is the patient\'s coworker, and asks several times.',
        options: [
          { letter: 'A', text: 'Tell the bystander exactly what injuries occurred from CPR', correct: false },
          { letter: 'B', text: 'Thank the bystander, acknowledge their action saved a life, and offer stress support resources', correct: true },
          { letter: 'C', text: 'Tell the bystander their technique was incorrect and explain what they did wrong', correct: false },
          { letter: 'D', text: 'Ignore the bystander; focus entirely on the patient', correct: false }
        ],
        rationale: 'Bystander support: Thank them (they saved a life), acknowledge that CPR can cause physical effects (rib fractures are common and expected with effective CPR) but that acting was correct, and offer Critical Incident Stress Management (CISM) resources for psychological support. Providing detailed injury reports is inappropriate (patient privacy, legal implications). Criticizing technique without having witnessed it is demoralizing and discourages future bystander response. Ignoring them entirely is inhumane and missed opportunity to support the chain of survival.',
        trapAnswers: [
          'A (Explain injuries): Inappropriate disclosure of patient findings and legally sensitive.',
          'C (Criticize technique): Without witnessing CPR, criticism is inappropriate and actively discourages future bystander action.'
        ],
        keyPoints: 'Bystander CPR support: Thank, validate, offer CISM resources. Effective CPR commonly causes rib fractures — expected and acceptable. Encourage and reinforce bystander action.'
      }
    ]
  };

  const studyQuestionBank = [
    {
      id: 'STQ001', curriculum: 'Respiratory',
      scenario: 'You respond to a 58-year-old male with sudden onset shortness of breath. His wife says he just got home from a long flight from Tokyo. He has no chest pain. He takes lisinopril for hypertension and recently had knee surgery 2 weeks ago. BP 138/86, HR 118, RR 28, SpO2 88% on room air. Lung sounds are clear bilaterally. He appears anxious and is using accessory muscles.',
      fluff: 'He flew business class, enjoyed the in-flight meal, and the flight was 14 hours.',
      keyClues: ['SpO2 88% + RR 28 = significant hypoxia without audible cause', 'HR 118 = tachycardia (compensatory)', 'Recent surgery + long flight = classic PE risk factors (Virchow\'s triad: stasis, hypercoagulability, endothelial injury)', 'Clear lung sounds rules out pneumonia/pulmonary edema as primary cause'],
      options: [
        { letter: 'A', text: 'Acute asthma exacerbation — administer bronchodilators', correct: false },
        { letter: 'B', text: 'Pulmonary embolism — high-flow O2, IV access, rapid transport', correct: true },
        { letter: 'C', text: 'Anxiety attack — reassure and monitor', correct: false },
        { letter: 'D', text: 'Pulmonary edema — sit upright and administer nitroglycerin', correct: false }
      ],
      rationale: 'Recent surgery + prolonged immobility (long flight) = Virchow\'s triad completed. Clear lungs eliminate pulmonary edema. Normal BP rules against cardiogenic shock. SpO2 88% with tachycardia and tachypnea in this context = PE until proven otherwise. Treat with high-flow O2, large-bore IV, rapid transport. No field treatment reverses PE — this is a hospital diagnosis.'
    },
    {
      id: 'STQ002', curriculum: 'Respiratory',
      scenario: 'A 22-year-old male is found unconscious after a house fire. Bystanders say he was inside for approximately 8 minutes. He has soot around his mouth and nose. SpO2 reads 99% on the pulse oximeter. RR is 6 and shallow. He has singed nasal hairs. GCS is 6. BP 102/68, HR 96.',
      fluff: 'He is a college student, the fire started in the kitchen, and neighbors called 911.',
      keyClues: ['SpO2 99% is FALSELY NORMAL — CO binds hemoglobin same as O2, pulse ox cannot distinguish', 'Singed nasal hairs + soot = inhalation injury, upper airway edema developing', 'RR 6 = inadequate ventilation — respiratory depression from CO', 'GCS 6 = severe altered mental status'],
      options: [
        { letter: 'A', text: 'SpO2 is 99% — monitor and transport on room air', correct: false },
        { letter: 'B', text: 'Apply high-flow O2 via NRB, prepare to assist ventilations, consider early intubation', correct: true },
        { letter: 'C', text: 'Start CPR — the patient is unconscious', correct: false },
        { letter: 'D', text: 'Apply nasal cannula at 2 L/min and monitor', correct: false }
      ],
      rationale: 'CO poisoning causes carboxyhemoglobin — pulse ox reads it as oxyhemoglobin, giving falsely normal SpO2. The patient has CO poisoning with respiratory depression (RR 6) and inhalation injury (singed hairs, soot). Needs 100% O2 via NRB to displace CO, and with RR 6, BVM assistance. He has a pulse so CPR is inappropriate. Nasal cannula delivers inadequate O2 for CO poisoning.'
    },
    {
      id: 'STQ003', curriculum: 'Respiratory',
      scenario: 'A 34-year-old female calls 911 for breathing difficulty. She is sitting upright, speaking in 2-3 word sentences. She has a known history of asthma. She has already used her albuterol inhaler 4 times in the last hour with no relief. Breath sounds reveal diffuse expiratory wheezing bilaterally. SpO2 is 91%, RR 32, HR 122.',
      fluff: 'She owns two cats, moved into a new apartment last month, and her inhaler prescription expired 6 months ago.',
      keyClues: ['4 albuterol doses without improvement = status asthmaticus (refractory bronchospasm)', 'SpO2 91% + RR 32 = severe respiratory compromise', '2-3 word sentences = significant air movement limitation', 'Expiratory wheezing = lower airway obstruction (bronchospasm)'],
      options: [
        { letter: 'A', text: 'Administer one more albuterol treatment and reassess', correct: false },
        { letter: 'B', text: 'Administer nebulized albuterol + ipratropium, consider magnesium sulfate, prepare for possible RSI', correct: true },
        { letter: 'C', text: 'Apply CPAP and transport', correct: false },
        { letter: 'D', text: 'Administer epinephrine IM and transport', correct: false }
      ],
      rationale: 'Four doses of albuterol with no relief = status asthmaticus. This requires aggressive treatment: continuous albuterol + ipratropium (dual bronchodilation), IV/IM magnesium sulfate (smooth muscle relaxant), and preparation for RSI if she fatigues. CPAP alone doesn\'t address bronchospasm. Epinephrine is reserved for anaphylaxis or cardiac arrest, not routine asthma. The cats and apartment are fluff — the clinical picture is the trigger.'
    },
    {
      id: 'STQ004', curriculum: 'Respiratory',
      scenario: 'You respond to a 67-year-old male with severe shortness of breath. He is sitting upright in the tripod position. He has pitting edema to his knees bilaterally. He has a history of CHF and missed his furosemide yesterday. Lung sounds reveal bilateral crackles to the mid-lung fields. BP 178/96, HR 102, RR 30, SpO2 86%.',
      fluff: 'He watched television most of the day, had a large salty dinner, and his wife went to her sister\'s house.',
      keyClues: ['Bilateral crackles = fluid in alveoli (pulmonary edema)', 'Pitting edema bilaterally = systemic fluid overload (right heart failure component)', 'Missed diuretic + salty diet = triggered acute decompensation', 'BP 178/96 = hypertension contributing to afterload/cardiac strain', 'SpO2 86% = critical hypoxia'],
      options: [
        { letter: 'A', text: 'Lay the patient flat and apply high-flow oxygen via NRB', correct: false },
        { letter: 'B', text: 'Sit the patient upright, CPAP, nitroglycerin (if BP allows), and rapid transport', correct: true },
        { letter: 'C', text: 'Administer albuterol nebulization for the wheezing', correct: false },
        { letter: 'D', text: 'Administer IV furosemide and wait for response before transporting', correct: false }
      ],
      rationale: 'Acute pulmonary edema from CHF decompensation. Key treatment: CPAP (improves oxygenation, reduces preload), nitroglycerin (vasodilation reduces preload and afterload — BP 178 allows it), and sitting upright (gravity keeps fluid from lungs). Do NOT lay flat — worsens flooding. Albuterol doesn\'t treat cardiogenic pulmonary edema. Don\'t wait for furosemide to work in the field — transport now.'
    },
    {
      id: 'STQ005', curriculum: 'Respiratory',
      scenario: 'A 45-year-old construction worker is brought in by coworkers after being found unconscious in an enclosed space. He was using a propane torch. He opens his eyes to voice, is confused, and has a headache. He vomited once. SpO2 99%. BP 136/84, HR 88, RR 14. No trauma found.',
      fluff: 'He has been working at the site for 3 years, eats lunch regularly, and had coffee this morning.',
      keyClues: ['Enclosed space + combustion source = CO poisoning until proven otherwise', 'SpO2 99% = unreliable (falsely normal with CO — see STQ002)', 'Headache + confusion + nausea = classic CO symptom triad', 'No trauma = rules out TBI as primary cause'],
      options: [
        { letter: 'A', text: 'SpO2 is normal — this is likely dehydration, give IV fluids', correct: false },
        { letter: 'B', text: 'Remove from environment, apply 100% O2 via NRB, transport to hyperbaric facility if available', correct: true },
        { letter: 'C', text: 'Administer dextrose for possible hypoglycemia', correct: false },
        { letter: 'D', text: 'Suspect TBI and immobilize the spine', correct: false }
      ],
      rationale: 'Classic CO poisoning: enclosed space, combustion source, headache/confusion/nausea, falsely normal SpO2. Treatment is 100% O2 to displace CO from hemoglobin (half-life of COHb drops from 5 hours to 60-90 min on 100% O2). Hyperbaric oxygen if available for severe cases. No trauma mechanism = no spine indication. SpO2 is unreliable here — never trust it in CO exposure.'
    },
    {
      id: 'STQ006', curriculum: 'Respiratory',
      scenario: 'A 19-year-old male is stabbed in the left chest with a knife. He is conscious and anxious. Breath sounds are absent on the left. Trachea is deviated to the right. JVD is present. BP 72/40, HR 138, RR 28. The wound is approximately 2 cm long and makes a sucking sound.',
      fluff: 'The stabbing occurred outside a nightclub, police are on scene, and witnesses say there was an argument.',
      keyClues: ['Absent breath sounds + tracheal deviation away from injury = air under pressure shifting mediastinum', 'JVD = obstructed venous return (tension physiology)', 'BP 72/40 = obstructive shock', 'Sucking chest wound = open pneumothorax — but tracheal deviation suggests tension developing'],
      options: [
        { letter: 'A', text: 'Apply an occlusive dressing to all four sides and transport', correct: false },
        { letter: 'B', text: 'Apply a 3-sided occlusive dressing, perform needle decompression on the left, rapid transport', correct: true },
        { letter: 'C', text: 'Seal the wound completely and give IV fluids for hypotension', correct: false },
        { letter: 'D', text: 'Insert a chest tube in the field', correct: false }
      ],
      rationale: 'Open pneumothorax with developing tension physiology. The sucking wound needs a 3-sided dressing (acts as flutter valve — prevents air entry, allows escape). Tracheal deviation + JVD + absent breath sounds + shock = tension pneumothorax requiring immediate needle decompression (2nd ICS, MCL). Completely occluding = converts to tension. Field chest tube is not standard paramedic scope. Fluids won\'t fix obstructive shock — decompress the tension.'
    },
    {
      id: 'STQ007', curriculum: 'Respiratory',
      scenario: 'A 72-year-old female with a history of lung cancer is in moderate respiratory distress. Her home nurse reports she has been declining over the past week. SpO2 is 84% on 4L NC. RR 24. She is DNR/DNI — her paperwork is present and signed by her physician. Her family is present and distressed. She is alert and states she does not want intubation.',
      fluff: 'She was diagnosed with lung cancer 18 months ago, has three grandchildren, and previously worked as a teacher.',
      keyClues: ['Valid DNR/DNI paperwork present = do not intubate, do not resuscitate', 'Patient is alert and reaffirming her wishes = autonomous decision-maker', 'SpO2 84% is distressing but within the patient\'s known disease trajectory', 'Family distress does not override patient directives'],
      options: [
        { letter: 'A', text: 'Intubate immediately — SpO2 84% is a life threat', correct: false },
        { letter: 'B', text: 'Honor the DNR/DNI, provide comfort-focused care (O2, positioning, pain management), support the family', correct: true },
        { letter: 'C', text: 'Family is upset — override the DNR to avoid conflict', correct: false },
        { letter: 'D', text: 'Withhold all oxygen since she is a DNR', correct: false }
      ],
      rationale: 'A DNR/DNI directs you not to intubate or perform CPR — it does NOT mean withhold all comfort care. Provide supplemental oxygen, positioning, analgesia, and emotional support. The patient is alert, competent, and reaffirming her wishes. Family distress does not override a valid, physician-signed DNR. Overriding a valid DNR to avoid family conflict is ethically and legally wrong.'
    },
    {
      id: 'STQ008', curriculum: 'Respiratory',
      scenario: 'A 55-year-old female presents with worsening shortness of breath over 3 days, productive cough with yellow-green sputum, fever of 39.2°C, and right-sided pleuritic chest pain (worse with deep breath). She is a non-smoker. SpO2 is 93% on room air. Breath sounds: decreased right base with dullness to percussion.',
      fluff: 'She recently attended a wedding, takes daily vitamins, and her husband had a mild cold last week.',
      keyClues: ['Fever + productive sputum + pleuritic pain = infectious process', 'Decreased breath sounds + dullness to percussion right base = consolidation (pneumonia) or effusion', 'SpO2 93% = moderate hypoxia from V/Q mismatch', 'Right-sided, 3-day onset = community-acquired pneumonia pattern'],
      options: [
        { letter: 'A', text: 'Pulmonary embolism — anticoagulate and transport', correct: false },
        { letter: 'B', text: 'Pneumonia — high-flow O2, IV access, transport for antibiotics and imaging', correct: true },
        { letter: 'C', text: 'Spontaneous pneumothorax — needle decompress the right side', correct: false },
        { letter: 'D', text: 'Asthma exacerbation — nebulized albuterol', correct: false }
      ],
      rationale: 'Fever, productive sputum, focal decreased sounds with dullness = pneumonia. PE presents without fever and with clear lungs. Spontaneous pneumothorax has hyperresonance, not dullness, and no fever. Asthma has bilateral diffuse wheezing. The wedding and vitamins are fluff. Field management is supportive: O2, IV, transport for chest X-ray and antibiotics.'
    },
    {
      id: 'STQ009', curriculum: 'Respiratory',
      scenario: 'You respond to a 40-year-old male found in a hotel room by staff. He is minimally responsive. Empty bottles of diazepam (benzodiazepine) and alcohol are on the nightstand. RR is 4, shallow. SpO2 is 78%. He makes snoring respirations. BP 88/54, HR 54.',
      fluff: 'He checked in yesterday, ordered room service, and left a "do not disturb" sign on his door.',
      keyClues: ['RR 4 = profound respiratory depression — CNS depressant overdose', 'SpO2 78% = severe hypoxia requiring immediate airway intervention', 'Benzo + alcohol = synergistic CNS depression (multiplicative, not additive, effect)', 'Snoring = partial upper airway obstruction — needs positioning and BVM'],
      options: [
        { letter: 'A', text: 'Administer flumazenil IV to reverse benzodiazepine effect', correct: false },
        { letter: 'B', text: 'Open the airway, BVM ventilations, IV access, consider naloxone if opioids suspected, RSI if needed', correct: true },
        { letter: 'C', text: 'Apply a non-rebreather mask and monitor', correct: false },
        { letter: 'D', text: 'Administer activated charcoal orally to absorb the benzodiazepines', correct: false }
      ],
      rationale: 'Benzo + alcohol = severe CNS/respiratory depression. RR 4 with SpO2 78% = ventilatory failure requiring immediate BVM. Flumazenil is dangerous in poly-substance overdose — can precipitate seizures in benzo-dependent patients and has a short half-life. NRB alone won\'t work with RR 4 — he needs ASSISTED ventilation. Activated charcoal in a minimally responsive patient = aspiration risk. Naloxone only reverses opioids, not benzos.'
    },
    {
      id: 'STQ010', curriculum: 'Respiratory',
      scenario: 'A 28-year-old male presents with sudden onset left-sided chest pain and shortness of breath. He is tall, thin, and appears in mild distress. He denies trauma. Breath sounds are decreased on the left. SpO2 is 95%. BP 122/78, HR 102. No JVD. Trachea is midline.',
      fluff: 'He is a graduate student, plays basketball occasionally, and had sushi for lunch.',
      keyClues: ['Tall, thin male + sudden chest pain = classic spontaneous pneumothorax demographics', 'Decreased left breath sounds + no trauma = air in pleural space', 'No JVD + midline trachea = simple pneumothorax (not tension)', 'SpO2 95% = mild compromise — not immediately life-threatening'],
      options: [
        { letter: 'A', text: 'Perform immediate needle decompression on the left', correct: false },
        { letter: 'B', text: 'High-flow O2, IV access, transport — no needle decompression for simple pneumothorax', correct: true },
        { letter: 'C', text: 'This is musculoskeletal pain — reassure and discharge', correct: false },
        { letter: 'D', text: 'Apply CPAP and transport', correct: false }
      ],
      rationale: 'Simple (spontaneous) pneumothorax in the classic tall, thin male. No tension signs (no JVD, trachea midline, BP stable). Needle decompression is for TENSION pneumothorax only — doing it here could convert a stable simple pneumo into a more complex problem. High-flow O2 accelerates air reabsorption. CPAP increases intrathoracic pressure and could worsen a pneumo. Transport for formal chest tube in the ED.'
    },
    {
      id: 'STQ011', curriculum: 'Cardiac',
      scenario: 'A 62-year-old male reports crushing substernal chest pain radiating to his left jaw, diaphoresis, and nausea for 30 minutes. He takes atorvastatin and metoprolol. 12-lead ECG shows 3 mm ST elevation in leads II, III, and aVF. BP 88/60, HR 52, RR 16. Lung sounds are clear.',
      fluff: 'He had a large steak dinner last night, smokes half a pack per day, and his son drove him to the door.',
      keyClues: ['ST elevation II, III, aVF = inferior STEMI (right coronary artery territory)', 'BP 88/60 + HR 52 = hypotension + bradycardia — classic inferior MI pattern (vagal response or RV involvement)', 'Clear lungs = not cardiogenic pulmonary edema yet', 'Inferior STEMI: nitroglycerin CONTRAINDICATED if RV infarct suspected — causes severe hypotension'],
      options: [
        { letter: 'A', text: 'Administer nitroglycerin for chest pain, aspirin, and transport', correct: false },
        { letter: 'B', text: 'Aspirin 324 mg, avoid nitroglycerin (inferior STEMI with hypotension), IV fluid bolus cautiously, rapid transport with cath lab activation', correct: true },
        { letter: 'C', text: 'Give atropine for bradycardia and apply pacer pads', correct: false },
        { letter: 'D', text: 'Administer metoprolol IV for rate control', correct: false }
      ],
      rationale: 'Inferior STEMI (II, III, aVF) with hypotension and bradycardia suggests right ventricular infarction (RCA territory). In RV infarct, the RV is preload-dependent — nitroglycerin causes venodilation, drops preload, and can crash the BP. Give aspirin, cautious IV fluids (250 mL bolus if BP allows), avoid nitrates, and activate the cath lab. Atropine for symptomatic bradycardia only if rate-related hypotension. Metoprolol (beta blocker) worsens bradycardia and hypotension here.'
    },
    {
      id: 'STQ012', curriculum: 'Cardiac',
      scenario: 'A 70-year-old female calls EMS for palpitations and lightheadedness. ECG shows a narrow complex tachycardia at 178 bpm with no visible P waves. BP 102/68. She is alert and oriented. No chest pain or signs of pulmonary edema.',
      fluff: 'She drinks two cups of coffee per day, attended a yoga class this morning, and her neighbor called 911.',
      keyClues: ['Narrow complex + no P waves + rate ~150-200 = SVT (supraventricular tachycardia)', 'BP 102/68 = borderline but patient is conscious and perfusing — hemodynamically STABLE', 'No chest pain or pulmonary edema = not decompensating', 'Stable SVT = vagal maneuvers first, then adenosine'],
      options: [
        { letter: 'A', text: 'Immediate synchronized cardioversion at 100J', correct: false },
        { letter: 'B', text: 'Attempt vagal maneuvers; if unsuccessful, adenosine 6 mg rapid IV push', correct: true },
        { letter: 'C', text: 'Administer amiodarone 300 mg IV', correct: false },
        { letter: 'D', text: 'Administer metoprolol IV to slow the rate', correct: false }
      ],
      rationale: 'Stable SVT management: vagal maneuvers first (Valsalva, carotid massage if appropriate), then adenosine 6 mg rapid IV push with flush (half-life is 10 seconds — must push fast at antecubital or above). If adenosine fails, repeat at 12 mg. Cardioversion is for UNSTABLE SVT (hypotension, altered mental status, pulmonary edema). Amiodarone is for ventricular arrhythmias. Metoprolol can be used for stable SVT but adenosine is first-line per ACLS.'
    },
    {
      id: 'STQ013', curriculum: 'Cardiac',
      scenario: 'An 81-year-old male is found unresponsive by his daughter. CPR is in progress by bystanders. You attach the monitor and see a wide complex tachycardia at 220 bpm with no discernible P waves. There is no pulse. The rhythm is irregular.',
      fluff: 'He takes warfarin for atrial fibrillation, has lived alone since his wife passed, and was eating breakfast.',
      keyClues: ['No pulse + wide complex tachycardia = pulseless VT or VF — shockable rhythm', 'Wide complex = ventricular origin (below bundle of His)', 'No pulse = cardiac arrest — CPR and defibrillation protocol', 'Irregular wide complex = consider coarse VF or polymorphic VT (Torsades)'],
      options: [
        { letter: 'A', text: 'Administer adenosine — wide complex tachycardia may be SVT with aberrancy', correct: false },
        { letter: 'B', text: 'Continue CPR, charge defibrillator, deliver unsynchronized shock at maximum energy, resume CPR immediately', correct: true },
        { letter: 'C', text: 'Synchronized cardioversion at 200J', correct: false },
        { letter: 'D', text: 'Administer atropine 1 mg IV — he may have a bradycardia underlying the arrest', correct: false }
      ],
      rationale: 'Pulseless wide complex tachycardia = shockable cardiac arrest. Defibrillate immediately (UNSYNCHRONIZED — no pulse so no R wave to sync to). CPR before and after shock. Adenosine is for stable narrow-complex SVT, never for pulseless patients. Synchronized cardioversion requires a pulse. Atropine is not indicated for shockable rhythms (VF/pVT). Push CPR, shock, epinephrine, amiodarone or lidocaine.'
    },
    {
      id: 'STQ014', curriculum: 'Cardiac',
      scenario: 'A 68-year-old male with a history of hypertension and diabetes complains of syncope and near-syncope on exertion. He denies chest pain. ECG shows a P wave followed by a QRS, but the PR interval progressively lengthens until a P wave is not conducted (dropped QRS), then the cycle resets. HR is 52. BP 118/72. He is asymptomatic at rest.',
      fluff: 'He coaches little league, recently retired, and had a physical 6 months ago that was "normal."',
      keyClues: ['Progressively lengthening PR + dropped QRS then reset = Mobitz Type I (Wenckebach) 2nd degree AV block', 'HR 52 + syncope on exertion but asymptomatic at rest = symptomatic bradycardia (activity-dependent)', 'Wenckebach is generally benign but needs monitoring', 'Syncope on exertion = needs cardiac workup to rule out more serious block'],
      options: [
        { letter: 'A', text: 'Administer atropine 1 mg IV immediately — dangerous heart block', correct: false },
        { letter: 'B', text: 'Monitor, IV access, transport for further evaluation — symptomatic with exertion but stable at rest', correct: true },
        { letter: 'C', text: 'Apply transcutaneous pacing immediately', correct: false },
        { letter: 'D', text: 'This is normal for his age — reassure and discharge', correct: false }
      ],
      rationale: 'Mobitz Type I (Wenckebach) = progressive PR lengthening until dropped beat. This is generally a nodal-level block (AV node), often benign and reversible (vagal, inferior MI, medications). He is hemodynamically stable at rest. Atropine and pacing are for symptomatic bradycardia causing hemodynamic instability (hypotension, altered LOC, signs of poor perfusion). His syncope on exertion warrants evaluation — transport with monitoring.'
    },
    {
      id: 'STQ015', curriculum: 'Cardiac',
      scenario: 'A 55-year-old male is in cardiac arrest. CPR is ongoing. IV access established. After the first dose of epinephrine, the rhythm converts to a sinus rhythm at 90 bpm with a normal QRS. However, the patient has no palpable pulse and no ETCO2 rise.',
      fluff: 'He collapsed at a gym, was a marathon runner, and colleagues started CPR within 2 minutes.',
      keyClues: ['Organized rhythm + no pulse = PEA (pulseless electrical activity)', 'No ETCO2 rise = no cardiac output — electrical activity without mechanical function', 'PEA causes = 6 H\'s and 6 T\'s (must search for reversible cause)', 'Good bystander CPR history = better prognosis if cause identified quickly'],
      options: [
        { letter: 'A', text: 'Stop CPR — there is a rhythm on the monitor', correct: false },
        { letter: 'B', text: 'Continue CPR, epinephrine every 3-5 min, search for and treat reversible causes (H\'s and T\'s)', correct: true },
        { letter: 'C', text: 'Defibrillate — organized rhythm may be fine VF', correct: false },
        { letter: 'D', text: 'Administer amiodarone for the rhythm', correct: false }
      ],
      rationale: 'PEA = organized electrical activity without effective mechanical contraction. The rhythm looks normal but there is no pulse. Continue CPR and search for reversible causes (6 H\'s: Hypovolemia, Hypoxia, H+/acidosis, Hypo/hyperkalemia, Hypothermia, Hypoglycemia; 6 T\'s: Tension pneumo, Tamponade, Toxins, Thrombosis-PE, Thrombosis-MI, Trauma). A gym collapse in a marathon runner: think PE or hypovolemia. Never stop CPR for a monitor rhythm alone — check for a pulse.'
    },
    {
      id: 'STQ016', curriculum: 'Cardiac',
      scenario: 'You respond to a 44-year-old male with progressive dyspnea and chest heaviness after a motor vehicle collision 3 days ago. He has JVD. Heart tones are muffled on auscultation. BP is 78/60. HR 128. Lung sounds are clear. No tracheal deviation. SpO2 94%.',
      fluff: 'The collision was a rear-end at moderate speed, he did not go to the hospital initially, and he was wearing a seatbelt.',
      keyClues: ['Muffled heart sounds + JVD + hypotension = Beck\'s Triad = cardiac tamponade', 'Trauma history (even 3 days prior) = can be delayed pericardial hemorrhage', 'Clear lungs = not heart failure (another cause of muffled sounds/JVD)', 'No tracheal deviation = not tension pneumothorax'],
      options: [
        { letter: 'A', text: 'Needle decompress the right chest — tension pneumothorax', correct: false },
        { letter: 'B', text: 'Rapid transport for pericardiocentesis, cautious IV fluid bolus, high-flow O2', correct: true },
        { letter: 'C', text: 'Administer furosemide IV — CHF with JVD and dyspnea', correct: false },
        { letter: 'D', text: 'Synchronized cardioversion for tachycardia', correct: false }
      ],
      rationale: 'Beck\'s Triad: muffled heart sounds + JVD + hypotension = cardiac tamponade. Trauma is the cause here (hemopericardium from blunt chest trauma, delayed presentation). The definitive treatment is pericardiocentesis — not available in the field. Give a fluid bolus (increases preload to maintain output against compressed heart), high-flow O2, and transport immediately. Furosemide would reduce the preload they depend on. Tension pneumo has tracheal deviation and absent breath sounds.'
    },
    {
      id: 'STQ017', curriculum: 'Cardiac',
      scenario: 'A 77-year-old female is found unresponsive with agonal breathing. Her daughter says she has had no pulse for at least 10 minutes before EMS arrived. CPR is started. The patient has a valid out-of-hospital DNR signed 2 months ago. No next-of-kin is overriding it. The document appears valid.',
      fluff: 'She had a fall last year, enjoys gardening, and her daughter just arrived from across town.',
      keyClues: ['Valid DNR present = withhold resuscitation per patient\'s advance directive', '10+ min downtime + agonal breathing = likely non-survivable arrest', 'Daughter NOT overriding = family is aligned or not authorized to override', 'Your role: confirm validity, pronounce, support family'],
      options: [
        { letter: 'A', text: 'Continue CPR — 10 minutes is not long enough to stop', correct: false },
        { letter: 'B', text: 'Stop CPR, honor the DNR, provide family support and scene comfort', correct: true },
        { letter: 'C', text: 'Family is upset — continue resuscitation to appease them', correct: false },
        { letter: 'D', text: 'Ignore the DNR — all patients deserve a chance', correct: false }
      ],
      rationale: 'A valid DNR/POLST directs EMS to withhold resuscitation. Verify the document (correct patient, signed by physician, not expired). Once confirmed valid, stop or do not start CPR. Family distress does not override a valid DNR unless the patient (not family) had capacity and is withdrawing consent. Provide compassionate family support. Document thoroughly — this is both a legal and ethical obligation.'
    },
    {
      id: 'STQ018', curriculum: 'Cardiac',
      scenario: 'A 49-year-old male has palpitations and mild dizziness. ECG shows irregularly irregular rhythm with no identifiable P waves and a ventricular rate of 112. BP 138/84. He is alert. He takes no cardiac medications. SpO2 98%. He has been having these episodes for 6 hours.',
      fluff: 'He had two energy drinks this afternoon, his wife made pasta for dinner, and he runs 3 miles per day.',
      keyClues: ['Irregularly irregular + no P waves = atrial fibrillation', 'Ventricular rate 112 = rapid ventricular response (RVR)', 'BP 138/84 + alert = hemodynamically stable', 'Duration 6 hours: cardioversion risk if >48 hours (clot risk) — but at 6 hours, lower risk'],
      options: [
        { letter: 'A', text: 'Immediate synchronized cardioversion at 200J', correct: false },
        { letter: 'B', text: 'Rate control with diltiazem or metoprolol IV, transport for evaluation', correct: true },
        { letter: 'C', text: 'Administer adenosine to terminate the rhythm', correct: false },
        { letter: 'D', text: 'This is sinus tachycardia — the energy drinks caused it', correct: false }
      ],
      rationale: 'Stable rapid AFib: goal is rate control, not immediate cardioversion (cardioversion risks dislodging atrial thrombus if duration unknown or >48 hours). With 6-hour onset, cardioversion is actually lower risk than unknown onset, but in the field, rate control with diltiazem or metoprolol is appropriate. Adenosine doesn\'t work on AFib — it temporarily blocks the AV node but AFib immediately returns. Energy drinks are fluff — the irregularly irregular ECG is the finding.'
    },
    {
      id: 'STQ019', curriculum: 'Cardiac',
      scenario: 'A 38-year-old female presents with sudden onset tearing chest pain radiating to her back. BP is 188/112 in the right arm and 144/88 in the left arm. She has a history of Marfan syndrome. HR 104. She is diaphoretic and anxious. Lung sounds are clear. ECG is normal sinus rhythm.',
      fluff: 'She is a librarian, had a physical 3 months ago, and her mother has a heart condition.',
      keyClues: ['Tearing pain radiating to the BACK = classic aortic dissection descriptor', 'BP differential between arms (>20 mmHg) = involvement of subclavian artery origin — pathognomonic for dissection', 'Marfan syndrome = connective tissue disorder, high aortic dissection risk', 'Normal ECG = not an MI (though dissection can occlude coronary ostia)'],
      options: [
        { letter: 'A', text: 'Administer nitroglycerin for hypertension and chest pain', correct: false },
        { letter: 'B', text: 'Rapid transport, IV access, pain control — NO thrombolytics or anticoagulants', correct: true },
        { letter: 'C', text: 'Treat as STEMI — give aspirin and activate cath lab', correct: false },
        { letter: 'D', text: 'Administer a fluid bolus for tachycardia', correct: false }
      ],
      rationale: 'Aortic dissection: tearing back pain + BP differential between arms + Marfan syndrome = high suspicion. This is NOT a STEMI — aspirin and anticoagulants are CONTRAINDICATED (they can extend the dissection and cause exsanguination into the pericardium). Nitroglycerin causes vasodilation which worsens hypotension risk. IV access, pain management, and rapid transport to a vascular surgical center. BP management is done in-hospital with IV beta blockers and vasodilators under monitoring.'
    },
    {
      id: 'STQ020', curriculum: 'Cardiac',
      scenario: 'A 60-year-old diabetic male presents with fatigue, mild nausea, and jaw pain for 2 hours. He denies typical chest pain. Diaphoresis is present. 12-lead ECG shows T-wave inversions in V1-V4 and no ST elevation. Troponin will be drawn in the ED. BP 136/88, HR 78.',
      fluff: 'He manages type 2 diabetes with metformin, enjoys fishing, and his wife drove him to the appointment.',
      keyClues: ['Diabetic patient: atypical MI presentation (fatigue, jaw pain, nausea WITHOUT chest pain) = classic', 'Diaphoresis in a diabetic with jaw pain = ACS until proven otherwise', 'T-wave inversions V1-V4 = anterior ischemia (NSTEMI pattern)', 'No ST elevation = NSTEMI — still requires cath lab but not emergent cardioversion'],
      options: [
        { letter: 'A', text: 'This is likely indigestion — no chest pain reported', correct: false },
        { letter: 'B', text: 'Treat as ACS: aspirin 324 mg, nitroglycerin if BP allows, O2 if SpO2 <94%, IV access, rapid transport', correct: true },
        { letter: 'C', text: 'Give insulin — diabetic with nausea may be in DKA', correct: false },
        { letter: 'D', text: 'Administer adenosine for T-wave changes', correct: false }
      ],
      rationale: 'Diabetic patients have autonomic neuropathy and often present with ACS atypically — jaw pain, fatigue, nausea, diaphoresis without classic chest pain. This must be treated as ACS. T-wave inversions in V1-V4 = anterior NSTEMI. Give aspirin, nitro if BP allows, O2 if SpO2 <94%, IV access, and activate ACS protocol. DKA presents with fruity breath, polyuria, and Kussmaul respirations — not the clinical picture here. Adenosine does not treat ischemia.'
    },
    {
      id: 'STQ021', curriculum: 'Trauma',
      scenario: 'You respond to a 24-year-old male stabbed once in the right upper quadrant. He is pale, cool, and diaphoretic. BP 90/70, HR 128, RR 24. He is anxious and confused. Abdomen is rigid and tender on palpation. GCS 13.',
      fluff: 'The fight occurred at a party, alcohol was involved, and he walked three blocks before collapsing.',
      keyClues: ['BP 90/70 + HR 128 = Class III hemorrhagic shock (30-40% blood volume lost)', 'Diaphoresis + confusion = sympathetic compensation failing', 'Rigid abdomen after penetrating RUQ = intraperitoneal hemorrhage (liver, hepatic vessels)', 'GCS 13 = altered cognition from hypoperfusion'],
      options: [
        { letter: 'A', text: 'Large-bore IV, 2L NS bolus, slow transport to assess hemodynamic response', correct: false },
        { letter: 'B', text: 'Rapid transport, large-bore IV en route, permissive hypotension targeting MAP 50-65 mmHg, limit crystalloid', correct: true },
        { letter: 'C', text: 'Apply pressure dressing to the wound, monitor, and transport non-emergently', correct: false },
        { letter: 'D', text: 'Administer epinephrine for hypotension', correct: false }
      ],
      rationale: 'Penetrating abdominal trauma with Class III hemorrhagic shock. Definitive treatment is surgical hemorrhage control — not achievable in the field. Permissive hypotension (MAP 50-65 or SBP ~80-90) is preferred over aggressive crystalloid resuscitation in penetrating trauma — diluting clotting factors and increasing pressure can worsen hemorrhage. Rapid transport to a trauma center is the priority. Epinephrine does not replace volume and can cause dangerous vasoconstriction without addressing the cause.'
    },
    {
      id: 'STQ022', curriculum: 'Trauma',
      scenario: 'A 32-year-old helmeted motorcyclist is found unresponsive after a high-speed crash. GCS is 6 (eyes 1, verbal 2, motor 3). Left pupil is 7 mm and non-reactive; right is 3 mm and reactive. BP 164/92, HR 52, RR 8. There is blood from the left ear.',
      fluff: 'He was riding home from work, witnesses say he was going 60 mph, and his helmet was intact.',
      keyClues: ['Unequal pupils (anisocoria) — dilated non-reactive pupil = CN III compression from uncal herniation', 'Cushing\'s Triad: hypertension (164/92) + bradycardia (52) + irregular/slow respirations (8) = rising ICP', 'Blood from ear (Battle\'s sign precursor) = basilar skull fracture', 'GCS 6 = severe TBI — airway at immediate risk'],
      options: [
        { letter: 'A', text: 'Hyperventilate aggressively to reduce ICP', correct: false },
        { letter: 'B', text: 'RSI for airway control, gentle ventilation targeting ETCO2 35-40, rapid transport to trauma center', correct: true },
        { letter: 'C', text: 'Apply backboard, transport without intubation — airway is adequate at RR 8', correct: false },
        { letter: 'D', text: 'Administer mannitol IV in the field', correct: false }
      ],
      rationale: 'Cushing\'s Triad (HTN, bradycardia, abnormal respirations) = herniation in progress. Unequal pupils confirm uncal herniation compressing CN III. GCS 6 + RR 8 = loss of airway protection — RSI is needed. Target ETCO2 35-40 mmHg (normal ventilation). Hyperventilation (ETCO2 <35) causes cerebral vasoconstriction — only use BRIEFLY for herniation signs as rescue therapy. Mannitol is not standard prehospital for TBI in most protocols. Backboard only delays definitive care.'
    },
    {
      id: 'STQ023', curriculum: 'Trauma',
      scenario: 'A 28-year-old male was involved in a head-on MVC. He is conscious, BP 78/50, HR 54. He has priapism. Sensation and motor function are absent below the nipple line bilaterally. His skin is warm and flushed, not cool and clammy. SpO2 94% on 15L NRB.',
      fluff: 'He was driving a pickup truck, had his seatbelt on, and the airbag deployed.',
      keyClues: ['Hypotension + bradycardia (not tachycardia) = neurogenic shock (loss of sympathetic tone, not hemorrhagic)', 'Warm, flushed skin = vasodilation from sympathetic loss (hemorrhagic shock = cold, clammy)', 'Priapism = pathognomonic for spinal cord injury', 'Sensory/motor loss at nipple line = T4 level cord injury'],
      options: [
        { letter: 'A', text: 'Aggressive fluid resuscitation for hemorrhagic shock', correct: false },
        { letter: 'B', text: 'Spinal motion restriction, IV fluid to maintain MAP >85, consider vasopressors (norepinephrine), transport', correct: true },
        { letter: 'C', text: 'Elevate legs for shock and give 2L NS bolus', correct: false },
        { letter: 'D', text: 'Administer epinephrine IM for anaphylaxis', correct: false }
      ],
      rationale: 'Neurogenic shock: spinal cord injury disrupts sympathetic outflow → vasodilation (warm, flushed) + bradycardia. Unlike hemorrhagic shock (cold, pale, tachycardia). Priapism + dermatomal sensory loss confirms spinal cord injury. Treat with spinal motion restriction and vasopressors (norepinephrine preferred) to restore vascular tone. Fluid cautiously — goal MAP >85 for cord perfusion. Elevating legs is appropriate for neurogenic shock but not as sole treatment. Not anaphylaxis — no allergen exposure, no urticaria.'
    },
    {
      id: 'STQ024', curriculum: 'Trauma',
      scenario: 'A 6-year-old male presents with multiple bruises in various stages of healing on his back, buttocks, and upper arms. He is quiet and avoids eye contact. His mother says he "fell down the stairs." The injuries are inconsistent with the mechanism described. He has a 3 cm circular burn on his forearm. He becomes visibly tense when the father enters the room.',
      fluff: 'The family lives in a two-story home, the child attends kindergarten, and both parents are present.',
      keyClues: ['Bruises in various healing stages = injuries over time (not a single fall)', 'Patterned burn (circular, 3 cm) = inflicted injury (cigarette burn pattern)', 'Mechanism inconsistent with injuries = red flag for non-accidental trauma', 'Behavioral cues: avoids eye contact, tenses with father present'],
      options: [
        { letter: 'A', text: 'Accept the mother\'s explanation — children fall frequently', correct: false },
        { letter: 'B', text: 'Provide medical care, document objectively, transport to ED, report to child protective services per mandatory reporter obligations', correct: true },
        { letter: 'C', text: 'Confront the parents about suspected abuse before transporting', correct: false },
        { letter: 'D', text: 'Only report if the child tells you he was abused', correct: false }
      ],
      rationale: 'This presentation is highly suspicious for non-accidental trauma (child abuse). EMS providers are mandatory reporters in all U.S. states. Your obligation is: (1) provide medical care, (2) document objectively and completely, (3) transport to ED, (4) report suspicion to CPS. Do NOT confront the family — this may endanger the child and is not your role. You do not need a confession to report. The report is based on reasonable suspicion, not confirmed abuse.'
    },
    {
      id: 'STQ025', curriculum: 'Trauma',
      scenario: 'A 44-year-old male was involved in a high-speed MVC. He has an open femur fracture with active bleeding. BP 84/50, HR 142, RR 28. He is pale, cold, and confused (GCS 12). You apply a tourniquet to the thigh. Ten minutes later, BP is 82/48, HR 148.',
      fluff: 'He was driving a commercial vehicle, the airbag deployed, and he was not wearing a seatbelt.',
      keyClues: ['Open femur fracture can lose 1-2L blood = Class III-IV shock', 'BP unchanged after tourniquet = additional hemorrhage source (internal bleeding — pelvis, abdomen, thorax)', 'Continued deterioration = multi-compartment hemorrhage — tourniquet is not enough', 'GCS 12 + confusion = cerebral hypoperfusion'],
      options: [
        { letter: 'A', text: 'Apply a second tourniquet higher on the thigh', correct: false },
        { letter: 'B', text: 'Rapid transport, FAST exam assessment for internal bleeding, limit on-scene time, IV access en route', correct: true },
        { letter: 'C', text: 'Give 2L NS bolus and reassess', correct: false },
        { letter: 'D', text: 'Remove the tourniquet — it may cause ischemia', correct: false }
      ],
      rationale: 'Tourniquet is correct for the femur hemorrhage, but the ongoing hypotension despite tourniquet = other hemorrhage sources. In trauma, the major occult hemorrhage zones are: chest, abdomen, pelvis, retroperitoneum, and long bones. With a femur fracture controlled by tourniquet and no improvement, suspect internal bleeding. Rapid transport is the priority — surgery stops internal bleeding. Aggressive crystalloids worsen outcomes in penetrating/internal trauma (dilute clotting factors). Never remove a tourniquet in the field once applied.'
    },
    {
      id: 'STQ026', curriculum: 'Trauma',
      scenario: 'You are caring for a 55-year-old male restrained driver in a rollover MVC. He has paradoxical chest wall movement on the right — the affected segment moves IN during inspiration and OUT during expiration. SpO2 88%, RR 34. BP 102/68, HR 118. Lung sounds are decreased on the right.',
      fluff: 'The vehicle rolled three times, he was the only occupant, and witnesses called 911 immediately.',
      keyClues: ['Paradoxical chest wall movement = flail chest (>2 rib fractures in >2 places)', 'SpO2 88% + RR 34 = respiratory failure from pain splinting and underlying pulmonary contusion', 'Decreased right lung sounds = associated pulmonary contusion or hemopneumothorax', 'Flail chest: the lung contusion beneath is often the bigger killer than the paradoxical movement'],
      options: [
        { letter: 'A', text: 'Apply a circumferential pressure dressing to stabilize the chest wall', correct: false },
        { letter: 'B', text: 'Positive pressure ventilation (BVM or intubation), high-flow O2, IV access, rapid transport', correct: true },
        { letter: 'C', text: 'Position the patient on the unaffected side to splint the segment', correct: false },
        { letter: 'D', text: 'Needle decompress the right side for pneumothorax', correct: false }
      ],
      rationale: 'Flail chest treatment: positive pressure ventilation is the definitive prehospital treatment — it provides internal splinting and supports oxygenation. The underlying pulmonary contusion causes the hypoxia, not just the paradoxical motion. Circumferential dressing restricts all chest wall movement and worsens ventilation. Positioning on the flail side can help as temporizing but is not definitive. Needle decompression is for tension pneumo (tracheal deviation, JVD) — not present here without those signs.'
    },
    {
      id: 'STQ027', curriculum: 'Trauma',
      scenario: 'A 29-year-old female pedestrian was struck by a vehicle and has an angulated right lower leg fracture. She reports severe, deep pain in the right calf that is OUT OF PROPORTION to what you would expect. Passive dorsiflexion of the foot worsens the pain significantly. The foot is pale and cool. Distal pulse is weak. Capillary refill is 4 seconds.',
      fluff: 'The collision happened in a crosswalk, bystanders called 911, and police are directing traffic.',
      keyClues: ['Pain out of proportion to injury = hallmark of compartment syndrome', 'Pain with passive stretch of affected muscle = classic compartment syndrome sign', 'Pale, cool foot + weak distal pulse = vascular compromise — advanced compartment syndrome', 'CRT 4 sec = poor perfusion — 6 P\'s of compartment syndrome developing'],
      options: [
        { letter: 'A', text: 'Apply a traction splint for the femur fracture', correct: false },
        { letter: 'B', text: 'Splint in position found, elevate only to heart level, rapid transport — do NOT elevate above heart level', correct: true },
        { letter: 'C', text: 'Elevate the leg high above the heart to reduce swelling', correct: false },
        { letter: 'D', text: 'Apply ice packs directly to the fracture site', correct: false }
      ],
      rationale: 'Compartment syndrome = increasing pressure within a fascial compartment compromising perfusion. 6 P\'s: Pain, Pressure, Paralysis, Paresthesias, Pallor, Pulselessness. The definitive treatment is emergency fasciotomy — only in hospital. In the field: immobilize in position found, do NOT elevate above heart level (reduces perfusion to the compartment), rapid transport. High elevation decreases arterial inflow and worsens ischemia. Ice causes vasoconstriction — also harmful.'
    },
    {
      id: 'STQ028', curriculum: 'Trauma',
      scenario: 'A 35-year-old male fell 20 feet from scaffolding onto his left side. He is confused (GCS 11). BP 82/50 increasing transiently with fluid. HR 128. Left thorax is tender. Breath sounds are decreased on the left but not absent. No tracheal deviation.',
      fluff: 'He was working a construction job, fell onto a wooden platform below, and coworkers witnessed the fall.',
      keyClues: ['20-foot fall + left thorax tenderness = hemothorax likely (blunt chest trauma)', 'Decreased but not absent breath sounds = hemothorax (blood muffles sounds but lung not fully collapsed)', 'BP responds transiently to fluids = Class II-III hemorrhage, ongoing bleeding', 'No tracheal deviation = not tension pneumothorax (trachea shifts AWAY from tension)'],
      options: [
        { letter: 'A', text: 'Needle decompress the left chest immediately', correct: false },
        { letter: 'B', text: 'IV access, fluid resuscitation to maintain systolic >80-90, O2, rapid transport to trauma center', correct: true },
        { letter: 'C', text: 'Administer aggressive 2L NS bolus to stabilize BP before transport', correct: false },
        { letter: 'D', text: 'Apply MAST/PASG trousers for hypotension', correct: false }
      ],
      rationale: 'Hemothorax from blunt left thoracic trauma. Decreased (not absent) breath sounds + no tracheal deviation = hemothorax, not tension pneumo. Blood loss into pleural space is the primary problem. Needle decompression is for tension pneumo — would not help hemothorax. Aggressive fluids cause dilutional coagulopathy and increase bleeding pressure — permissive hypotension (SBP 80-90) preferred. MAST/PASG trousers are no longer recommended for hemorrhagic shock. Rapid surgical consultation is needed for the hemothorax.'
    },
    {
      id: 'STQ029', curriculum: 'Trauma',
      scenario: 'A 19-year-old male was assaulted and has a single stab wound to the right upper chest. He is anxious, RR 30. Trachea is midline. Breath sounds are equal bilaterally. Wound is approximately 2.5 cm and NOT making sucking sounds. BP 124/82, HR 108.',
      fluff: 'The assault happened in an alley, police are on scene, and the suspect fled.',
      keyClues: ['Penetrating chest wound = risk of pneumothorax/hemothorax even WITHOUT sucking sounds', 'Equal breath sounds + midline trachea = no pneumothorax YET', 'BP 124 + HR 108 = mild tachycardia, still compensating', 'Small wounds can seal and then develop tension — monitor closely'],
      options: [
        { letter: 'A', text: 'Apply a 3-sided occlusive dressing to all penetrating chest wounds', correct: false },
        { letter: 'B', text: 'Monitor closely, IV access, high-flow O2, rapid transport — apply occlusive dressing if wound is actively sucking', correct: true },
        { letter: 'C', text: 'This is a minor wound — clean and bandage with gauze', correct: false },
        { letter: 'D', text: 'Perform needle decompression prophylactically', correct: false }
      ],
      rationale: 'A non-sucking penetrating chest wound in a stable patient does not automatically require a 3-sided dressing — that is specifically for open (sucking) chest wounds. The 3-sided dressing is indicated when air movement is occurring through the wound. Monitor for development of pneumothorax (decreasing breath sounds, increasing RR, developing hypotension). IV access, O2, rapid transport. Never prophylactically needle decompress — do it when tension signs appear.'
    },
    {
      id: 'STQ030', curriculum: 'Trauma',
      scenario: 'A 45-year-old construction worker was trapped under a collapsed wall for approximately 4 hours. He has no apparent external injuries. BP 118/76, HR 88. He feels well and denies pain. His urine appears dark brown (tea-colored). Potassium is 6.2 on the portable monitor.',
      fluff: 'He has been working at the site for 5 years, it was a warm day, and his coworkers freed him with equipment.',
      keyClues: ['Prolonged crush/compression = rhabdomyolysis (myoglobin release from damaged muscle)', 'Tea-colored urine = myoglobinuria — can precipitate in renal tubules causing acute kidney injury', 'Hyperkalemia (K+ 6.2) = intracellular potassium released from crushed muscle cells', 'Currently "well" = reperfusion syndrome may develop AFTER extrication (crush syndrome)'],
      options: [
        { letter: 'A', text: 'No treatment needed — he looks fine', correct: false },
        { letter: 'B', text: 'Aggressive IV fluids before and during extrication, cardiac monitoring for hyperkalemia, rapid transport', correct: true },
        { letter: 'C', text: 'Give potassium supplementation for the lab value', correct: false },
        { letter: 'D', text: 'Restrict fluids to prevent worsening kidney injury', correct: false }
      ],
      rationale: 'Crush syndrome (rhabdomyolysis): prolonged compression → muscle breakdown → myoglobin + potassium + lactic acid flood the bloodstream upon reperfusion. Myoglobinuria (tea-colored urine) is the clinical sign — risks AKI. Hyperkalemia (6.2) risks fatal dysrhythmias. Treatment: aggressive IV isotonic fluids (to flush myoglobin from kidneys), cardiac monitoring, and DO NOT give supplemental potassium (it\'s already critically high). Patients can crash after extrication — anticipate reperfusion syndrome.'
    },
    {
      id: 'STQ031', curriculum: 'Medical',
      scenario: 'A 71-year-old male presents with sudden onset right-sided facial droop, right arm weakness, and slurred speech. He was last known normal 45 minutes ago. Blood glucose is 98 mg/dL. BP 198/110. No headache reported. He is awake and alert. GCS 15.',
      fluff: 'He was eating breakfast, his wife noticed the symptoms, and he has a history of hypertension.',
      keyClues: ['Facial droop + arm weakness + speech = classic stroke triad (FAST: Face, Arm, Speech, Time)', 'Last known normal 45 min ago = within 3-4.5 hour tPA window', 'Blood glucose 98 = not hypoglycemia (rules out glucose as stroke mimic)', 'BP 198/110 = do NOT lower in field — permissive hypertension maintains penumbra perfusion'],
      options: [
        { letter: 'A', text: 'Administer glucose — hypoglycemia mimics stroke', correct: false },
        { letter: 'B', text: 'Rapid transport to stroke center, stroke alert activation, IV access, do not lower BP in field', correct: true },
        { letter: 'C', text: 'Administer aspirin 324 mg — this is likely an ischemic stroke', correct: false },
        { letter: 'D', text: 'Lower BP with labetalol to prevent hemorrhagic conversion', correct: false }
      ],
      rationale: 'Ischemic stroke: FAST positive, confirmed not hypoglycemia (glucose 98), last known normal 45 min (in tPA window). Rapid transport with stroke alert is the priority. Do NOT give aspirin in the field — cannot differentiate ischemic from hemorrhagic stroke without CT. Do NOT lower BP in the field — hypertension is compensatory (maintains perfusion to ischemic penumbra). Lowering BP reduces perfusion and extends infarct. Glucose is for confirmed hypoglycemia only.'
    },
    {
      id: 'STQ032', curriculum: 'Medical',
      scenario: 'A 55-year-old female type 1 diabetic is found unresponsive. Bystanders say she was shaky and confused an hour ago before becoming unresponsive. She took her insulin this morning but did not eat. Blood glucose reads 32 mg/dL. BP 122/80, HR 92. Pupils equal and reactive.',
      fluff: 'She manages a restaurant, lives alone, and her neighbor checked on her when she missed work.',
      keyClues: ['Blood glucose 32 = severe hypoglycemia (symptomatic <60, <50 = obtundation common)', 'Insulin without food = predictable hypoglycemic mechanism', 'Unresponsive + glucose 32 = cannot give oral glucose — needs IV dextrose or IM glucagon', 'Equal/reactive pupils = no herniation, likely metabolic cause'],
      options: [
        { letter: 'A', text: 'Administer oral glucose gel under her tongue', correct: false },
        { letter: 'B', text: 'Administer 25g dextrose IV (D50W) or glucagon 1 mg IM if no IV access', correct: true },
        { letter: 'C', text: 'Administer insulin — she may be in DKA', correct: false },
        { letter: 'D', text: 'Transport only — glucose can be given in the ED', correct: false }
      ],
      rationale: 'Severe symptomatic hypoglycemia with unresponsive patient: oral glucose is contraindicated (aspiration risk). Give D50W 25g IV (or D10W for pediatrics/elderly to prevent hyperglycemia rebound). If no IV, glucagon 1 mg IM stimulates hepatic glycogenolysis. DKA presents with fruity breath, Kussmaul breathing, elevated glucose — not 32 mg/dL. Do not delay — prolonged hypoglycemia causes irreversible neuronal death. Document glucose before and after treatment.'
    },
    {
      id: 'STQ033', curriculum: 'Medical',
      scenario: 'A 19-year-old male college student presents with severe headache he describes as "the worst headache of my life," fever 39.8°C, neck stiffness, and a petechial/purpuric rash on his trunk and legs. He is confused (GCS 12). BP 88/50, HR 128.',
      fluff: 'He lives in a college dormitory, had a party two nights ago, and his roommate is also sick.',
      keyClues: ['Worst headache of life + fever + neck stiffness = classic meningitis triad (Kernig\'s/Brudzinski\'s signs)', 'Petechial/purpuric rash = Neisseria meningitidis (meningococcal meningitis) — septic emboli', 'BP 88/50 + HR 128 = septic shock (meningococcemia)', 'College dormitory = high-risk setting for meningococcal transmission'],
      options: [
        { letter: 'A', text: 'Reassure the patient — this is a hangover with tension headache', correct: false },
        { letter: 'B', text: 'Immediate transport, IV fluid resuscitation, PPE/isolation precautions, early antibiotic notification to ED', correct: true },
        { letter: 'C', text: 'Administer sumatriptan for migraine', correct: false },
        { letter: 'D', text: 'Perform a lumbar puncture to confirm meningitis', correct: false }
      ],
      rationale: 'Bacterial meningitis (likely meningococcal given rash): medical emergency. Petechial rash = meningococcemia — septic emboli occluding small vessels. This carries 10-15% mortality even with treatment. IV access and fluid resuscitation for septic shock. PPE required (droplet precautions). Alert ED to prepare antibiotics — early antibiotic administration is critical. Lumbar puncture is an ED procedure, not prehospital. Sumatriptan is for migraine — this presentation is septic meningitis.'
    },
    {
      id: 'STQ034', curriculum: 'Medical',
      scenario: 'A 32-year-old known seizure patient is found by family in the post-ictal state. He is not following commands, is breathing at 14/min, and making purposeless movements. Family confirms the seizure was generalized tonic-clonic and lasted approximately 3 minutes. Blood glucose is 104. BP 142/88, HR 96. He is gradually becoming more responsive.',
      fluff: 'He has had epilepsy since age 16, takes levetiracetam, and forgot to take his medication yesterday.',
      keyClues: ['Post-ictal state = decreased responsiveness AFTER the seizure ends — normal, expected, temporary', 'Purposeless movements = normal post-ictal activity (not another seizure)', 'Blood glucose 104 = not hypoglycemic (rules out metabolic cause)', 'Gradually improving = reassuring, uncomplicated post-ictal'],
      options: [
        { letter: 'A', text: 'Administer benzodiazepines — he is still seizing', correct: false },
        { letter: 'B', text: 'Position in recovery position, protect from injury, supportive monitoring — allow post-ictal recovery', correct: true },
        { letter: 'C', text: 'Administer dextrose for possible hypoglycemia', correct: false },
        { letter: 'D', text: 'Perform RSI — GCS is too low to protect airway', correct: false }
      ],
      rationale: 'Post-ictal state: after a self-terminating seizure, the brain is "stunned" — decreased responsiveness, confusion, purposeless movement. This is normal and will resolve in minutes to hours. Interventions: recovery position, protect from injury, O2, IV access, monitor. Do NOT give benzos for post-ictal activity (no active seizure). Do NOT tube without signs of airway compromise (he\'s breathing 14/min with improving GCS). Glucose is 104 — not indicated. Transport for evaluation (first seizure, breakthrough seizure, or unknown cause).'
    },
    {
      id: 'STQ035', curriculum: 'Medical',
      scenario: 'A 48-year-old male with known alcohol dependence is found in an alley by police. GCS is 8 (eyes 2, verbal 3, motor 3). Glucose is 48 mg/dL. He appears malnourished. Police state he smells of alcohol. HR 108. BP 96/60. He has horizontal nystagmus and bilateral leg weakness.',
      fluff: 'He has been homeless for 6 months, was seen in the area yesterday, and the weather is cold.',
      keyClues: ['Glucose 48 = hypoglycemia — needs dextrose', 'But: malnourished alcoholic + nystagmus + ataxia = thiamine (B1) deficiency with Wernicke\'s encephalopathy risk', 'Give thiamine BEFORE dextrose in malnourished alcoholics — glucose without thiamine precipitates Wernicke\'s', 'Wernicke\'s triad: confusion + ophthalmoplegia (nystagmus) + ataxia'],
      options: [
        { letter: 'A', text: 'Administer D50W 25g IV immediately for hypoglycemia', correct: false },
        { letter: 'B', text: 'Administer thiamine 100 mg IV first, then D50W 25g IV for hypoglycemia', correct: true },
        { letter: 'C', text: 'Do not treat — he is likely just intoxicated', correct: false },
        { letter: 'D', text: 'Administer naloxone for suspected opioid involvement', correct: false }
      ],
      rationale: 'Classic Wernicke\'s encephalopathy setup: malnourished alcoholic with low glucose + confusion + nystagmus + ataxia. In thiamine-depleted patients, administering glucose without thiamine first can precipitate Wernicke\'s encephalopathy (and Korsakoff syndrome — irreversible). Give thiamine 100 mg IV FIRST, then dextrose. This is a critical order of operations question. Naloxone doesn\'t help this presentation. His AMS is not purely alcohol — the glucose, thiamine deficiency, and withdrawal all contribute.'
    },
    {
      id: 'STQ036', curriculum: 'Medical',
      scenario: 'An 82-year-old nursing home resident is brought to you for altered mental status over the last 6 hours. Staff report he has been increasingly confused. Temperature is 38.9°C. BP 88/50, HR 118, RR 26. His skin is flushed and warm. He has a Foley catheter that has cloudy, foul-smelling urine. He is on antibiotics for a previous infection.',
      fluff: 'He has lived at the facility for 3 years, has two daughters who visit weekly, and enjoys card games.',
      keyClues: ['Temp 38.9 + HR 118 + RR 26 + BP 88/50 = SIRS criteria met → sepsis', 'Altered mental status in elderly + infection source = sepsis until proven otherwise', 'Foul cloudy urine + Foley = urinary source of sepsis', 'Warm, flushed skin = early/warm septic shock (not cardiogenic)'],
      options: [
        { letter: 'A', text: 'This is normal for an elderly patient — monitor', correct: false },
        { letter: 'B', text: 'IV access (2 large bore), 30 mL/kg crystalloid bolus, high-flow O2, rapid transport', correct: true },
        { letter: 'C', text: 'Administer furosemide for fever and fluid retention', correct: false },
        { letter: 'D', text: 'Give antipyretics and discharge back to the facility', correct: false }
      ],
      rationale: 'Septic shock: infection source (UTI/urosepsis) + SIRS (temp, HR, RR) + hypotension + AMS. Sepsis-3 defines sepsis as life-threatening organ dysfunction from infection. Treatment: 30 mL/kg crystalloid bolus, O2, blood cultures and antibiotics as soon as possible (hospital), vasopressors if unresponsive to fluids. Furosemide dehydrates a hypotensive septic patient — harmful. AMS in the elderly is a red flag for serious infection even with mild vital sign changes.'
    },
    {
      id: 'STQ037', curriculum: 'Medical',
      scenario: 'A 16-year-old type 1 diabetic female presents with 3 days of polyuria, polydipsia, and vomiting. She appears dehydrated. Respirations are deep and rapid (Kussmaul). Her breath has a fruity odor. Blood glucose reads "HI" (>600 mg/dL). BP 96/60, HR 122. GCS 14.',
      fluff: 'She is a high school junior, recently started a new insulin pump, and had a stomach bug last week.',
      keyClues: ['Kussmaul respirations (deep, rapid) = respiratory compensation for metabolic acidosis', 'Fruity breath = acetone production from ketone metabolism', 'Glucose >600 = severe hyperglycemia (DKA)', 'Polyuria/polydipsia/vomiting = classic DKA triad + dehydration from osmotic diuresis'],
      options: [
        { letter: 'A', text: 'Administer rapid insulin injection in the field', correct: false },
        { letter: 'B', text: 'IV fluid resuscitation (NS 20 mL/kg), O2, monitor, transport to ED for insulin and electrolyte management', correct: true },
        { letter: 'C', text: 'Administer D50W — she is unconscious from diabetes', correct: false },
        { letter: 'D', text: 'Intubate and hyperventilate to correct acidosis', correct: false }
      ],
      rationale: 'DKA: hyperglycemia + ketosis + metabolic acidosis. Primary field treatment is fluid resuscitation (not insulin) — fluid deficit in DKA is 3-6 liters. Insulin is given in the ED under careful potassium monitoring (insulin drives K+ intracellularly — can cause fatal hypokalemia if K+ is low). Do NOT give dextrose — she is already severely hyperglycemic. Kussmaul breathing is compensatory — intubating removes this compensation and worsens acidosis. Transport rapidly for insulin drip and electrolyte management.'
    },
    {
      id: 'STQ038', curriculum: 'Medical',
      scenario: 'A 38-year-old female with a history of migraine presents with the "worst headache of her life," sudden onset, maximal at onset. She denies fever. Neck is not stiff. She is alert and oriented. BP 162/94. No focal neurological deficits. She took sumatriptan with no relief.',
      fluff: 'She has had migraines since age 20, is a nurse, and had a similar but milder headache last week.',
      keyClues: ['Worst headache of life + sudden onset + maximal at onset = subarachnoid hemorrhage (SAH) until proven otherwise', 'No fever/neck stiffness yet = early SAH (meningismus develops hours later from blood in CSF)', 'No relief with sumatriptan = not migraine (triptans should work on migraine)', 'A "sentinel headache" last week = warning bleed (aneurysmal leak) — now possibly rebleeding'],
      options: [
        { letter: 'A', text: 'This is a severe migraine — administer antiemetic and transport non-emergently', correct: false },
        { letter: 'B', text: 'Treat as potential SAH: rapid transport, IV access, monitor, do not lower BP aggressively, CT/LP at ED', correct: true },
        { letter: 'C', text: 'Administer nitroglycerin for hypertension', correct: false },
        { letter: 'D', text: 'Administer more sumatriptan at a higher dose', correct: false }
      ],
      rationale: '"Thunderclap headache" — sudden onset, worst ever, maximal immediately = subarachnoid hemorrhage until CT proves otherwise. Even classic migraineurs can have SAH. The sentinel headache last week may represent the warning bleed. No fever/neck stiffness is expected early (blood irritates meninges over hours, not immediately). Do NOT aggressively lower BP (maintains perfusion around aneurysm). Transport rapidly — 30% of SAH patients die before reaching a hospital, and rebleeding from the aneurysm is the primary risk.'
    },
    {
      id: 'STQ039', curriculum: 'Medical',
      scenario: 'A 62-year-old male was found on the ground outside during a community event on a hot day (ambient temperature 39°C). He is confused (GCS 11), not sweating despite the heat, and his skin is hot and dry. Temperature is 41.3°C rectal. BP 100/70, HR 124.',
      fluff: 'He volunteered at the event, had two beers, and was last seen 30 minutes ago by staff.',
      keyClues: ['Temperature 41.3°C + hot, DRY skin = heat stroke (NOT heat exhaustion)', 'Lack of sweating = thermoregulatory failure (heat stroke hallmark)', 'GCS 11 = CNS dysfunction from hyperthermia (distinguishes stroke from exhaustion)', 'Heat exhaustion: cool, clammy, normal mentation — heat stroke: hot, dry, AMS'],
      options: [
        { letter: 'A', text: 'Apply warm blankets and transport — he may be in shock', correct: false },
        { letter: 'B', text: 'Immediate active cooling (ice packs to neck/axilla/groin, remove clothing, cool mist/fan), rapid transport', correct: true },
        { letter: 'C', text: 'Give cold IV fluids only and monitor', correct: false },
        { letter: 'D', text: 'Administer acetaminophen for fever', correct: false }
      ],
      rationale: 'Heat stroke = temperature ≥40°C + CNS dysfunction + absent sweating. Medical emergency. Active cooling is the priority — every minute at high temperature causes more organ damage (rhabdomyolysis, DIC, MODS). Ice packs to high-perfusion areas (neck, axilla, groin), wet skin with cool water and fan, cold IV fluids. Do NOT use antipyretics (fever from exogenous heat, not pyrogens — acetaminophen and NSAIDs do nothing). Heat exhaustion has NORMAL mentation and cool, clammy skin — completely different management.'
    },
    {
      id: 'STQ040', curriculum: 'Medical',
      scenario: 'A 25-year-old male with no known medical history presents with altered mental status, hyperthermia 40.1°C, agitation, tremors, and myoclonus (spontaneous muscle jerks). His friend says he recently started an SSRI and also took MDMA ("ecstasy") at a party. HR 142, RR 22, BP 148/96.',
      fluff: 'The party was downtown, his friend is also there, and security called EMS.',
      keyClues: ['SSRI + MDMA = serotonin syndrome (dual serotonergic agents)', 'Triad: altered mental status + autonomic instability (hyperthermia, tachycardia, HTN) + neuromuscular abnormalities (tremors, myoclonus)', 'Myoclonus + clonus = pathognomonic for serotonin syndrome (not NMS, not simple hyperthermia)', 'Severe SS: temp 40.1 = life-threatening — needs benzodiazepines + cyproheptadine'],
      options: [
        { letter: 'A', text: 'Administer haloperidol for agitation', correct: false },
        { letter: 'B', text: 'Benzodiazepines for agitation/hyperthermia, active cooling, IV access, rapid transport', correct: true },
        { letter: 'C', text: 'Administer more SSRI to balance the serotonin levels', correct: false },
        { letter: 'D', text: 'Administer naloxone — MDMA is an opioid', correct: false }
      ],
      rationale: 'Serotonin syndrome: SSRI + serotonergic drug (MDMA releases massive serotonin). Triad: AMS + autonomic instability + neuromuscular findings. Treatment: benzodiazepines (reduce neuromuscular activity and agitation), active cooling, IV fluids. Haloperidol (antipsychotic) can worsen hyperthermia and has no antiserotonergic mechanism — avoid. Cyproheptadine (serotonin antagonist) is the antidote given in the ED. MDMA is NOT an opioid — naloxone is ineffective. Do NOT confuse with neuroleptic malignant syndrome (NMS from antipsychotics, lead-pipe rigidity).'
    },
    {
      id: 'STQ041', curriculum: 'Pharmacology',
      scenario: 'A 31-year-old female with a known peanut allergy ate a restaurant dish with hidden peanut oil. She has urticaria over her trunk, angioedema of the lip, stridor, and is wheezing. BP 76/50, HR 136. She is anxious and diaphoretic. She has her own EpiPen but has not used it.',
      fluff: 'She is visiting from out of town, the restaurant is on the 3rd floor, and her husband is with her.',
      keyClues: ['Stridor + angioedema = upper airway compromise developing', 'Urticaria + wheezing + hypotension = anaphylaxis (multi-system involvement)', 'BP 76/50 = anaphylactic shock — distributive shock from massive histamine release', 'Epinephrine IM is first-line — not antihistamines, not steroids, not bronchodilators alone'],
      options: [
        { letter: 'A', text: 'Administer diphenhydramine (Benadryl) IV as first-line treatment', correct: false },
        { letter: 'B', text: 'Epinephrine 0.3 mg IM (anterolateral thigh), high-flow O2, IV access with fluid bolus, prepare for airway management', correct: true },
        { letter: 'C', text: 'Administer albuterol only for the wheezing component', correct: false },
        { letter: 'D', text: 'Administer methylprednisolone IV for allergic reaction', correct: false }
      ],
      rationale: 'Anaphylaxis with airway involvement and shock: epinephrine IM is the ONLY first-line treatment. It reverses all components: vasoconstriction (raises BP), bronchodilation (relieves wheezing), reduces mucosal edema (treats angioedema/stridor). Dose: 0.3 mg (1:1,000) IM to anterolateral thigh. Diphenhydramine takes 30+ minutes and does nothing for shock or airway swelling. Albuterol alone does not treat systemic anaphylaxis. Steroids take hours to work and are adjuncts, not first-line. The stridor means the airway is closing — epinephrine NOW.'
    },
    {
      id: 'STQ042', curriculum: 'Pharmacology',
      scenario: 'You give adenosine 6 mg IV push to a stable 52-year-old female with SVT at 188 bpm. After the bolus, the rhythm briefly goes to asystole for 4 seconds, then resumes as a sinus rhythm at 88 bpm. The patient feels a sudden flush and chest pressure, then it resolves. BP is now 118/76.',
      fluff: 'She works in finance, had a stressful meeting before the palpitations, and takes a daily aspirin.',
      keyClues: ['Adenosine mechanism: blocks AV node conduction → brief asystole → resets rhythm', '4-second asystole is EXPECTED and NORMAL with adenosine — not a complication', 'Flush + chest pressure = adenosine\'s known side effects (very short-lived due to 10-sec half-life)', 'SVT terminated to sinus rhythm = treatment successful'],
      options: [
        { letter: 'A', text: 'Begin CPR — the patient had a 4-second asystole', correct: false },
        { letter: 'B', text: 'This is the expected response — monitor for recurrence, reassess, continue transport', correct: true },
        { letter: 'C', text: 'Administer atropine to prevent further pauses', correct: false },
        { letter: 'D', text: 'Document an adverse drug reaction to adenosine', correct: false }
      ],
      rationale: 'Adenosine works by transiently blocking the AV node — this creates a brief pause (asystole up to 5-6 seconds is expected and normal) before the sinus node takes over. This is the MECHANISM, not a complication. The flush and chest pressure are well-known, very common side effects due to adenosine\'s vasodilatory properties — they resolve within seconds due to the 10-second half-life. CPR for a 4-second pause is inappropriate. Atropine is not needed. This was a successful conversion.'
    },
    {
      id: 'STQ043', curriculum: 'Pharmacology',
      scenario: 'A 280-pound (127 kg) male in cardiac arrest receives CPR. He is in ventricular fibrillation after the second defibrillation. You establish IO access. The protocol calls for amiodarone after the second shock. What is the correct dose and route?',
      fluff: 'He collapsed at a gym, is 55 years old, and was on a treadmill when he arrested.',
      keyClues: ['VF refractory to 2 shocks = antiarrhythmic indicated (amiodarone or lidocaine per ACLS)', 'Amiodarone dose in VF/pulseless VT: 300 mg IV/IO first dose, 150 mg second dose', 'IO is a valid route for ACLS medications — equivalent to IV', 'Weight does not change ACLS drug dosing for adults (amiodarone is fixed dose)'],
      options: [
        { letter: 'A', text: 'Amiodarone 150 mg IV/IO — half the standard dose since this is the first dose', correct: false },
        { letter: 'B', text: 'Amiodarone 300 mg IV/IO first dose, can repeat 150 mg if VF persists', correct: true },
        { letter: 'C', text: 'Amiodarone 450 mg IV/IO — increase dose for larger patient', correct: false },
        { letter: 'D', text: 'Lidocaine 1.5 mg/kg — amiodarone is not indicated in VF', correct: false }
      ],
      rationale: 'Amiodarone in cardiac arrest (VF/pulseless VT): 300 mg IV/IO first dose, 150 mg for subsequent dose. Adult dosing is FIXED — not weight-based in cardiac arrest. IO access is equivalent to IV for medication delivery. Lidocaine (1-1.5 mg/kg) is an acceptable alternative to amiodarone per current ACLS guidelines (2023 update), but amiodarone is the protocol here. Amiodarone works by blocking sodium, potassium, and calcium channels — a class III antiarrhythmic.'
    },
    {
      id: 'STQ044', curriculum: 'Pharmacology',
      scenario: 'A 68-year-old male on warfarin for atrial fibrillation had a STEMI confirmed by 12-lead. You are preparing medications. He reports that he is allergic to aspirin — he gets mild nausea with it. His last INR was 3.2 (therapeutic 2-3, supratherapeutic).',
      fluff: 'He takes warfarin, lisinopril, and metformin. His cardiologist\'s office is across the street from the hospital.',
      keyClues: ['Nausea with aspirin = intolerance, NOT true allergy (allergy = urticaria, angioedema, anaphylaxis)', 'STEMI + aspirin = reduces platelet aggregation, improves outcomes regardless of warfarin status', 'INR 3.2 = supratherapeutic anticoagulation — already anticoagulated but aspirin adds antiplatelet effect', 'True aspirin allergy is rare — confirm before withholding in STEMI'],
      options: [
        { letter: 'A', text: 'Withhold aspirin — documented allergy to aspirin', correct: false },
        { letter: 'B', text: 'Administer aspirin 324 mg — nausea is an intolerance, not a contraindication in STEMI', correct: true },
        { letter: 'C', text: 'Withhold aspirin — his warfarin provides sufficient anticoagulation', correct: false },
        { letter: 'D', text: 'Administer double-dose aspirin to compensate for warfarin interaction', correct: false }
      ],
      rationale: 'Aspirin allergy vs. intolerance: true allergy = anaphylaxis, urticaria, angioedema — rare, genuine contraindication. Intolerance (nausea, GI upset) is NOT a contraindication in STEMI. In STEMI, aspirin is one of the highest-benefit interventions — benefits outweigh the risk of mild GI discomfort. Warfarin anticoagulates (anti-clotting cascade) while aspirin antiplatelet (prevents platelet aggregation) — they have different mechanisms and are both indicated. Standard dose 324 mg, never double-dose.'
    },
    {
      id: 'STQ045', curriculum: 'Pharmacology',
      scenario: 'A 77-year-old female is found unresponsive with a GCS of 5. Her family says she takes oxycodone for back pain and was found with an empty prescription bottle. RR is 5, SpO2 74%. Pupils are 1mm bilaterally (pinpoint). She is bradycardic at 48 bpm.',
      fluff: 'She lives with her daughter, was last seen 2 hours ago, and recently had lumbar surgery.',
      keyClues: ['GCS 5 + RR 5 + SpO2 74% = respiratory failure — airway immediately', 'Pinpoint pupils (miosis) = opioid toxidrome hallmark', 'Opioid toxidrome triad: CNS depression + respiratory depression + miosis', 'Empty oxycodone bottle = confirms mechanism'],
      options: [
        { letter: 'A', text: 'Administer naloxone 2 mg IM and wait for response before airway management', correct: false },
        { letter: 'B', text: 'Open airway, BVM ventilations, then naloxone 0.4-2 mg IV/IM/IN titrated to adequate respirations', correct: true },
        { letter: 'C', text: 'Administer naloxone 10 mg IV — severe overdose requires high doses', correct: false },
        { letter: 'D', text: 'Intubate without naloxone — opioids are reversed by intubation', correct: false }
      ],
      rationale: 'Opioid overdose with respiratory failure: AIRWAY FIRST — BVM ventilations to address SpO2 74% and RR 5 immediately. Then naloxone to reverse the opioid. Titrate naloxone to respiratory rate (goal: RR >12, SpO2 >94%), NOT to wakefulness — precipitating full reversal causes acute withdrawal, vomiting (aspiration risk), and agitation. Start 0.4 mg, repeat PRN. Half-life of naloxone (60-90 min) is shorter than many opioids — re-sedation is possible. Massive doses (10 mg) not needed and worsen outcomes.'
    },
    {
      id: 'STQ046', curriculum: 'Pharmacology',
      scenario: 'You respond to a 52-year-old male with chest pain. 12-lead shows an inferior STEMI (ST elevation II, III, aVF). BP is 96/64. HR is 44 (sinus bradycardia). You want to give nitroglycerin for chest pain. He denies taking any erectile dysfunction medications.',
      fluff: 'He had a large dinner, is a former smoker, and his wife is calling his cardiologist.',
      keyClues: ['Nitroglycerin contraindications: hypotension (SBP <90), recent PDE-5 inhibitors, inferior STEMI with suspected RV involvement', 'BP 96/64 = hypotension — absolute contraindication to nitroglycerin', 'HR 44 in inferior STEMI = vagal response or RV infarct (RCA occlusion affects SA node)', 'Inferior STEMI + bradycardia + hypotension = right ventricular MI pattern'],
      options: [
        { letter: 'A', text: 'Give nitroglycerin — he denied PDE-5 inhibitor use', correct: false },
        { letter: 'B', text: 'Withhold nitroglycerin — BP 96/64 is a contraindication; give cautious IV fluids for RV infarct', correct: true },
        { letter: 'C', text: 'Give nitroglycerin sublingually and monitor BP', correct: false },
        { letter: 'D', text: 'Give nitroglycerin to reduce cardiac workload in the infarct', correct: false }
      ],
      rationale: 'Nitroglycerin contraindications: SBP <90 mmHg, recent PDE-5 inhibitors (sildenafil/tadalafil — within 24-48h), right ventricular infarction. This patient has ALL THREE potential contraindications: hypotension (96/64), inferior STEMI (RV infarct suspected), and bradycardia consistent with RCA occlusion. Nitroglycerin in RV infarct causes severe preload reduction and cardiovascular collapse. The RV depends on preload — give cautious IV fluids (250 mL bolus), aspirin, and activate cath lab.'
    },
    {
      id: 'STQ047', curriculum: 'Pharmacology',
      scenario: 'During a rapid sequence intubation of a 40-year-old trauma patient, you administer succinylcholine 1.5 mg/kg. After the injection, the patient develops masseter muscle rigidity — the jaw is so tight you cannot open the mouth. The patient begins to desat rapidly (SpO2 dropping from 98% to 82% over 2 minutes).',
      fluff: 'The trauma was a high-speed MVC, the patient is 85 kg, and your partner is on the IV.',
      keyClues: ['Masseter rigidity after succinylcholine = malignant hyperthermia (MH) trigger — succinylcholine + volatile anesthetics are the two main triggers', 'Jaw rigidity after sux = early warning sign of MH (cannot open for intubation)', 'Succinylcholine causes MH in genetically susceptible patients via uncontrolled calcium release', 'Patient is desaturating — cannot intubate orally, cannot ventilate = cannot intubate/cannot oxygenate scenario'],
      options: [
        { letter: 'A', text: 'Give more succinylcholine to achieve deeper paralysis', correct: false },
        { letter: 'B', text: 'Attempt BVM ventilation, prepare surgical airway (cricothyrotomy), declare failed airway — cannot intubate/cannot oxygenate', correct: true },
        { letter: 'C', text: 'Wait for succinylcholine to wear off (4-6 min) and reattempt intubation', correct: false },
        { letter: 'D', text: 'Administer rocuronium to reverse the succinylcholine effect', correct: false }
      ],
      rationale: 'Malignant hyperthermia triggered by succinylcholine: uncontrolled calcium release from skeletal muscle causing rigidity, hyperthermia, and acidosis. Masseter spasm after sux = early MH sign and indicates cannot intubate orally. With desaturation, this is cannot intubate/cannot oxygenate — proceed to surgical airway (cricothyrotomy) immediately. More succinylcholine worsens rigidity. Waiting 4-6 min while desaturating is unacceptable. Rocuronium reversal with sugammadex exists but doesn\'t help with succinylcholine or MH.'
    },
    {
      id: 'STQ048', curriculum: 'Pharmacology',
      scenario: 'A 65-year-old male with a history of depression calls for help after intentionally ingesting approximately 30 tablets of amitriptyline (tricyclic antidepressant) 2 hours ago. He is lethargic, GCS 11. ECG shows QRS duration of 140 ms (normal <100 ms) and a terminal R wave in aVR. BP 84/50.',
      fluff: 'He retired recently, lives with his wife, and took the tablets from the medicine cabinet.',
      keyClues: ['TCA overdose: widened QRS (>100 ms) = sodium channel blockade — risk of VF, PEA', 'Terminal R wave in aVR = TCA toxicity pattern (sodium channel block signature)', 'Hypotension = TCA causes alpha-1 blockade (vasodilation) + negative inotropy', 'Treatment: sodium bicarbonate — reverses sodium channel blockade by increasing sodium gradient'],
      options: [
        { letter: 'A', text: 'Administer flumazenil to reverse CNS depression', correct: false },
        { letter: 'B', text: 'Sodium bicarbonate 1-2 mEq/kg IV, IV access, airway monitoring, cardiac monitoring, rapid transport', correct: true },
        { letter: 'C', text: 'Administer physostigmine — TCA is an anticholinergic', correct: false },
        { letter: 'D', text: 'Administer activated charcoal only and monitor', correct: false }
      ],
      rationale: 'TCA overdose with QRS >120 ms = sodium bicarbonate to narrow the QRS (reverses sodium channel blockade by increasing extracellular Na+ and alkalinizing the blood). Widened QRS in TCA toxicity is the major predictor of VF — treat aggressively. Flumazenil doesn\'t work on TCAs. Physostigmine was historically used but is now contraindicated in TCA overdose (can cause asystole and seizures). Activated charcoal alone is insufficient for life-threatening poisoning. Anticipate seizures (lower seizure threshold) and dysrhythmias.'
    },
    {
      id: 'STQ049', curriculum: 'Pharmacology',
      scenario: 'You respond to a farm worker found collapsed in an orchard. He is bradycardic (HR 38), salivating profusely, has lacrimation, defecating, and vomiting. Pupils are pinpoint. Bronchospasm is audible. He is confused. His coworkers mention pesticide spraying was occurring in the area.',
      fluff: 'It is harvest season, the orchard uses contracted sprayers, and his supervisor called 911.',
      keyClues: ['SLUDGE/DUMBELS toxidrome: Salivation, Lacrimation, Urination, Defecation, GI distress, Emesis', 'Bradycardia + bronchospasm + miosis + excessive secretions = muscarinic overstimulation', 'Pesticide exposure = organophosphate or carbamate poisoning (acetylcholinesterase inhibitors)', 'Antidote: atropine (high doses) + pralidoxime (2-PAM) — atropine dries secretions, 2-PAM reactivates AChE'],
      options: [
        { letter: 'A', text: 'Administer naloxone — pinpoint pupils suggest opioid overdose', correct: false },
        { letter: 'B', text: 'Decontaminate (remove clothing, flush skin), atropine 2-4 mg IV titrated to dry secretions, pralidoxime 1-2 g IV, airway management', correct: true },
        { letter: 'C', text: 'Administer epinephrine for bronchospasm', correct: false },
        { letter: 'D', text: 'Administer physostigmine as the antidote', correct: false }
      ],
      rationale: 'Organophosphate/carbamate poisoning: AChE inhibition → ACh accumulates → muscarinic (SLUDGE) + nicotinic (muscle weakness, fasciculations) + CNS effects. DECONTAMINATE FIRST — paramedics are at risk from dermal/ocular exposure. Atropine blocks muscarinic receptors — titrate until secretions dry (not heart rate — can need 10-20+ mg in severe cases). Pralidoxime (2-PAM) reactivates AChE if given early. Physostigmine INHIBITS AChE — the exact opposite of what\'s needed. Naloxone doesn\'t work here despite miosis.'
    },
    {
      id: 'STQ050', curriculum: 'Pharmacology',
      scenario: 'A 78-year-old male with CHF and atrial fibrillation has been taking digoxin for years. He presents with nausea, vomiting, visual disturbances (yellow-green halos around lights), and confusion. HR is 38 with a junctional rhythm. K+ is 5.8 mEq/L. His digoxin level is 4.2 ng/mL (therapeutic 0.5-2.0).',
      fluff: 'He has been managing his CHF for 10 years, has two cats, and his daughter checks on him daily.',
      keyClues: ['Yellow-green visual disturbances = classic digoxin toxicity sign (Van Gogh effect)', 'Nausea/vomiting = common early GI symptom of digoxin toxicity', 'Junctional rhythm + bradycardia = AV node blockade from excessive vagal/digoxin effect', 'Hyperkalemia (K+ 5.8) + digoxin toxicity = dangerous combination — potentiates cardiac effects'],
      options: [
        { letter: 'A', text: 'Administer calcium gluconate for hyperkalemia', correct: false },
        { letter: 'B', text: 'IV access, cardiac monitoring, transport for digoxin-specific antibody fragments (Digibind/DigiFab)', correct: true },
        { letter: 'C', text: 'Give potassium supplementation — low potassium causes digoxin toxicity', correct: false },
        { letter: 'D', text: 'Administer atropine 1 mg IV for bradycardia', correct: false }
      ],
      rationale: 'Digoxin toxicity: yellow-green halos + GI symptoms + bradydysrhythmia + hyperkalemia. The antidote is Digibind/DigiFab (digoxin-specific antibody fragments) — given in the ED. Do NOT give calcium (calcium + digoxin = "stone heart" — irreversible systolic arrest). Potassium is already elevated — giving more is dangerous. Atropine can be tried for bradycardia but is often ineffective in digoxin toxicity and is not the definitive treatment. Pacing may also be needed. Withhold further digoxin.'
    }
  ];

  // Pick active question database based on level prop
  const activeDB = level === 'emt' ? emtQuestionDatabase : level === 'aemt' ? aemtQuestionDatabase : questionDatabase;
  const topics = Object.keys(activeDB);
  const defaultTopic = selectedTopic && topics.includes(selectedTopic) ? selectedTopic : topics[0];

  const getQuestionsForMode = () => {
    if (testMode === 'topic') {
      return activeDB[defaultTopic] || [];
    } else if (testMode === 'random') {
      const all = Object.values(activeDB).flat();
      return buildBlueprintSet(all, level, 50, 'random');
    } else if (testMode === 'fulltest') {
      const all = Object.values(activeDB).flat();
      if (level === 'aemt') {
        return buildBlueprintSet(all, level, 135, 'aemt-linear');
      }
      if (level === 'emtp') {
        return buildBlueprintSet(all, level, 150, 'emtp-cat');
      }
      return buildBlueprintSet(all, level, 80, 'emt-full');
    } else if (testMode === 'study') {
      return buildBlueprintSet(studyQuestionBank, level, Math.min(50, studyQuestionBank.length), 'study');
    } else if (testMode === 'testmode') {
      return buildBlueprintSet(studyQuestionBank, level, Math.min(50, studyQuestionBank.length), 'testmode');
    }
    return [];
  };

  const currentQuestions = useMemo(() => getQuestionsForMode(), [testMode, defaultTopic, level, examVersion]);
  const currentQuestion = currentQuestions?.[currentQuestionIndex];
  const itemFormat = currentQuestion?.itemFormat || 'multiple-choice';
  const formatMeta = questionFormatMeta[itemFormat] || questionFormatMeta['multiple-choice'];

  // CAT difficulty label for Full Test mode
  const catLabel = catDifficulty === 1 ? 'Foundational' : catDifficulty === 2 ? 'Intermediate' : 'Advanced';
  const catColor = catDifficulty === 1 ? '#16a34a' : catDifficulty === 2 ? '#d97706' : '#dc2626';

  const getCorrectLetters = question => question?.options?.filter(option => option.correct).map(option => option.letter) || [];

  const normalizeAnswer = value => {
    if (Array.isArray(value)) return [...value].sort().join('|');
    if (value && typeof value === 'object') {
      return Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([key, val]) => `${key}:${val}`).join('|');
    }
    return value || '';
  };

  const isAnswerCorrectForFormat = (question, answer, format) => {
    const correctLetters = getCorrectLetters(question);
    const bestLetter = correctLetters[0];
    if (!answer) return false;
    if (format === 'multiple-response') return normalizeAnswer(answer) === normalizeAnswer(correctLetters);
    if (format === 'build-list') return Array.isArray(answer) && answer[0] === bestLetter;
    if (format === 'drag-drop') {
      return question.options.every(option => answer[option.letter] === (option.correct ? 'indicated' : 'not-indicated'));
    }
    return answer === bestLetter;
  };

  const handleAnswer = (letterSelected) => {
    if (selectedAnswer) return; // prevent double answer
    setSelectedAnswer(letterSelected);
    const qId = currentQuestion?.id;
    if (!qId || sessionAnswers.current[qId]) return;
    const correct = isAnswerCorrectForFormat(currentQuestion, letterSelected, itemFormat);
    sessionAnswers.current[qId] = true;
    // Report progress to parent
    if (onProgressUpdate) onProgressUpdate(level, currentQuestion.curriculum, correct);
    // Update adaptive drill difficulty for non-AEMT full tests.
    if (testMode === 'fulltest' && level !== 'aemt') {
      if (correct) {
        const newStreak = catStreak + 1;
        setCatStreak(newStreak);
        if (newStreak >= 3 && catDifficulty < 3) { setCatDifficulty(d => Math.min(3, d + 1)); setCatStreak(0); }
      } else {
        setCatStreak(0);
        if (catDifficulty > 1) setCatDifficulty(d => Math.max(1, d - 1));
      }
    }
  };

  const submitDraftAnswer = () => {
    if (itemFormat === 'build-list') {
      handleAnswer(getOrderedDraft());
      return;
    }
    if (draftAnswer === null || draftAnswer === undefined) return;
    handleAnswer(draftAnswer);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setDraftAnswer(null);
      setStudyAid('');
      setShowRationale(false);
    }
  };

  const handlePreviousQuestion = () => {
    if (testMode === 'fulltest' && level === 'aemt') return;
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(null);
      setDraftAnswer(null);
      setStudyAid('');
      setShowRationale(false);
    }
  };

  const handleResetTest = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setDraftAnswer(null);
    setStudyAid('');
    setShowRationale(false);
    setTestProgress({});
    setExamVersion(version => version + 1);
    sessionAnswers.current = {};
  };

  const isCorrect = selectedAnswer && isAnswerCorrectForFormat(currentQuestion, selectedAnswer, itemFormat);

  const resetModeState = (newMode) => {
    setTestMode(newMode);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setDraftAnswer(null);
    setStudyAid('');
    setShowRationale(false);
    setCatDifficulty(1);
    setCatStreak(0);
    setExamVersion(version => version + 1);
    sessionAnswers.current = {};
  };

  const levelLabel = levelMeta ? levelMeta.label : 'EMT-P';
  const levelColor = levelMeta ? levelMeta.color : '#dc2626';
  const alsBlueprint = alsExamBlueprints[level];
  const isAlsLevel = Boolean(alsBlueprint);
  const fullTestLabel = level === 'aemt'
    ? 'AEMT Practice Exam - 135 Item Linear CBT'
    : level === 'emtp' ? 'Paramedic Practice Exam - CAT 110-150 Items'
    : isAlsLevel ? 'Certification Exam Drill - ALS Blueprint' : 'Full Test - CAT (80 Q)';
  const isAemtLinearExam = level === 'aemt' && testMode === 'fulltest';
  const isParamedicCatExam = level === 'emtp' && testMode === 'fulltest';
  const shouldRevealAnswer = selectedAnswer && !isAemtLinearExam;

  const toggleMultiSelect = letter => {
    if (selectedAnswer) return;
    const current = Array.isArray(draftAnswer) ? draftAnswer : [];
    setDraftAnswer(current.includes(letter) ? current.filter(item => item !== letter) : [...current, letter]);
  };

  const getOrderedDraft = () => Array.isArray(draftAnswer)
    ? draftAnswer
    : (currentQuestion?.options || []).map(option => option.letter);

  const moveOrderedLetter = (letter, direction) => {
    if (selectedAnswer) return;
    const order = getOrderedDraft();
    const index = order.indexOf(letter);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= order.length) return;
    const next = [...order];
    [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
    setDraftAnswer(next);
  };

  const setDragBucket = (letter, bucket) => {
    if (selectedAnswer) return;
    setDraftAnswer({ ...(draftAnswer || {}), [letter]: bucket });
  };

  const hasDraftAnswer = () => {
    if (itemFormat === 'multiple-choice' || itemFormat === 'options-box' || itemFormat === 'graphical' || itemFormat === 'scenario-based') return Boolean(selectedAnswer);
    if (itemFormat === 'multiple-response') return Array.isArray(draftAnswer) && draftAnswer.length > 0;
    if (itemFormat === 'build-list') return currentQuestion.options.length > 0;
    if (itemFormat === 'drag-drop') return currentQuestion.options.every(option => draftAnswer?.[option.letter]);
    return Boolean(selectedAnswer);
  };

  const renderStudyAid = () => {
    if (testMode !== 'study' || !studyAid) return null;
    if (studyAid === 'format') {
      return (
        <div className="format-prep-card study-aid-panel">
          <span>{formatMeta.label}</span>
          <p>{formatMeta.prep}</p>
        </div>
      );
    }
    if (studyAid === 'clues') {
      return (
        <div className="key-clues-box study-aid-panel">
          <strong>Key Clinical Indicators:</strong>
          {currentQuestion.keyClues?.length ? (
            <ul>
              {currentQuestion.keyClues.map((clue, idx) => (
                <li key={idx}>{clue}</li>
              ))}
            </ul>
          ) : (
            <p>Focus on age, chief complaint, stability, abnormal vital signs, contraindications, and the safest next action.</p>
          )}
        </div>
      );
    }
    if (studyAid === 'fluff') {
      return (
        <div className="fluff-alert study-aid-panel">
          <strong>Fluff / Distractors:</strong> {currentQuestion.fluff || 'No explicit distractor note is written for this question. Look for details that do not change the immediate clinical priority.'}
        </div>
      );
    }
    if (studyAid === 'rationale') {
      return (
        <div className="rationale-box study-aid-panel">
          <h3>Rationale</h3>
          <p>{currentQuestion.rationale}</p>

          {currentQuestion.trapAnswers && currentQuestion.trapAnswers.length > 0 && (
            <>
              <h4>Trap Answers:</h4>
              <ul>
                {currentQuestion.trapAnswers.map((trap, idx) => (
                  <li key={idx}>{trap}</li>
                ))}
              </ul>
            </>
          )}

          {currentQuestion.keyPoints && (
            <>
              <h4>Key Points:</h4>
              <p>{currentQuestion.keyPoints}</p>
            </>
          )}
        </div>
      );
    }
    return null;
  };

  const renderOptionButtons = () => (
    <div className="options">
      {currentQuestion.options.map(option => (
        <button
          key={option.letter}
          className={`option-btn ${selectedAnswer === option.letter ? 'selected' : ''} ${shouldRevealAnswer && selectedAnswer === option.letter && isCorrect ? 'correct' : ''} ${shouldRevealAnswer && selectedAnswer === option.letter && !isCorrect ? 'incorrect' : ''} ${shouldRevealAnswer && !isCorrect && option.correct ? 'correct-reveal' : ''}`}
          onClick={() => handleAnswer(option.letter)}
          disabled={Boolean(selectedAnswer)}
        >
          <span className="letter">{option.letter}</span>
          <span className="text">{option.text}</span>
        </button>
      ))}
    </div>
  );

  const renderFormattedQuestion = () => {
    if (itemFormat === 'multiple-choice') return renderOptionButtons();

    if (itemFormat === 'multiple-response') {
      const selected = Array.isArray(draftAnswer) ? draftAnswer : [];
      return (
        <div className="format-panel">
          <p className="format-instruction">Select all options that are supported by the scenario.</p>
          {currentQuestion.options.map(option => (
            <label key={option.letter} className={`format-check ${selected.includes(option.letter) ? 'selected' : ''}`}>
              <input
                type="checkbox"
                checked={selected.includes(option.letter)}
                onChange={() => toggleMultiSelect(option.letter)}
                disabled={Boolean(selectedAnswer)}
              />
              <span>{option.letter}</span>
              {option.text}
            </label>
          ))}
          <button type="button" className="format-submit-btn" onClick={submitDraftAnswer} disabled={Boolean(selectedAnswer) || !hasDraftAnswer()}>Submit Answer</button>
        </div>
      );
    }

    if (itemFormat === 'build-list') {
      const order = getOrderedDraft();
      return (
        <div className="format-panel">
          <p className="format-instruction">Build the list by placing the best next action at the top.</p>
          {order.map((letter, index) => {
            const option = currentQuestion.options.find(item => item.letter === letter);
            return (
              <div className="build-list-row" key={letter}>
                <strong>{index + 1}</strong>
                <span>{option?.letter}. {option?.text}</span>
                <button type="button" onClick={() => moveOrderedLetter(letter, -1)} disabled={Boolean(selectedAnswer) || index === 0}>Up</button>
                <button type="button" onClick={() => moveOrderedLetter(letter, 1)} disabled={Boolean(selectedAnswer) || index === order.length - 1}>Down</button>
              </div>
            );
          })}
          <button type="button" className="format-submit-btn" onClick={submitDraftAnswer} disabled={Boolean(selectedAnswer) || !hasDraftAnswer()}>Submit List</button>
        </div>
      );
    }

    if (itemFormat === 'drag-drop') {
      return (
        <div className="format-panel">
          <p className="format-instruction">Sort each option into the correct bucket.</p>
          {currentQuestion.options.map(option => (
            <div className="drag-row" key={option.letter}>
              <span>{option.letter}. {option.text}</span>
              <div>
                <button type="button" className={draftAnswer?.[option.letter] === 'indicated' ? 'active' : ''} onClick={() => setDragBucket(option.letter, 'indicated')} disabled={Boolean(selectedAnswer)}>Indicated</button>
                <button type="button" className={draftAnswer?.[option.letter] === 'not-indicated' ? 'active' : ''} onClick={() => setDragBucket(option.letter, 'not-indicated')} disabled={Boolean(selectedAnswer)}>Not Indicated</button>
              </div>
            </div>
          ))}
          <button type="button" className="format-submit-btn" onClick={submitDraftAnswer} disabled={Boolean(selectedAnswer) || !hasDraftAnswer()}>Submit Sort</button>
        </div>
      );
    }

    if (itemFormat === 'options-box') {
      return (
        <div className="format-panel">
          <p className="format-instruction">Complete the clinical decision using the best option.</p>
          <div className="options-box-line">
            The safest next action is
            <select value={selectedAnswer || ''} onChange={event => handleAnswer(event.target.value)} disabled={Boolean(selectedAnswer)}>
              <option value="">Select an option</option>
              {currentQuestion.options.map(option => (
                <option key={option.letter} value={option.letter}>{option.letter}. {option.text}</option>
              ))}
            </select>
          </div>
        </div>
      );
    }

    if (itemFormat === 'graphical') {
      return (
        <div className="format-panel">
          <div className="graphical-stimulus">
            <span>Patient Data Display</span>
            <strong>{currentQuestion.curriculum}</strong>
            <p>Use the scenario findings, vital signs, and pattern recognition clues as your visual data set.</p>
          </div>
          {renderOptionButtons()}
        </div>
      );
    }

    if (itemFormat === 'scenario-based') {
      return (
        <div className="format-panel">
          <div className="scenario-timeline">
            {alsScenarioPhases.map(phase => <span key={phase}>{phase}</span>)}
          </div>
          {renderOptionButtons()}
        </div>
      );
    }

    return renderOptionButtons();
  };

  return (
    <div className="nremt-question-bank">
      <header className="header">
        <h1>C.R.I.S.S.Y.</h1>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginTop: '6px' }}>
          <span style={{ backgroundColor: levelColor, color: '#fff', padding: '3px 14px', borderRadius: '99px', fontSize: '0.82em', fontWeight: 700, letterSpacing: '0.06em' }}>{levelLabel}</span>
          {testMode === 'fulltest' && (
            <span style={{ backgroundColor: isAemtLinearExam ? '#d97706' : catColor, color: '#fff', padding: '3px 14px', borderRadius: '99px', fontSize: '0.82em', fontWeight: 700 }}>
              {isAemtLinearExam ? 'Linear CBT - 3 Hours' : isParamedicCatExam ? `Paramedic CAT - ${catLabel}` : `${isAlsLevel ? 'ALS Drill' : 'CAT'} - ${catLabel}`}
            </span>
          )}
        </div>
        <p>Clinical Reference Integrated Study System for You — NREMT {levelLabel} Question Bank</p>
      </header>

      {alsBlueprint && (
        <section className="als-exam-brief" aria-label={`${alsBlueprint.title} alignment`}>
          <div className="als-brief-head">
            <div>
              <p className="als-eyebrow">NREMT ALS exam alignment</p>
              <h2>{alsBlueprint.title}</h2>
            </div>
            <a href={alsBlueprint.sampleUrl} target="_blank" rel="noreferrer" className="als-sample-link">
              Sample Items
            </a>
          </div>

          <div className="als-chip-row">
            <span className="als-chip">New exam required July 1, 2024</span>
            <span className="als-chip">One certification exam</span>
            <span className="als-chip">No separate psychomotor exam</span>
            {alsBlueprint.administration && <span className="als-chip">{alsBlueprint.administration}</span>}
            {alsBlueprint.itemCount && <span className="als-chip">{alsBlueprint.itemCount} items{level === 'emtp' ? ' adaptive range' : ''}</span>}
            {alsBlueprint.timeLimit && <span className="als-chip">{alsBlueprint.timeLimit}</span>}
            {alsBlueprint.pilotItems && <span className="als-chip">{alsBlueprint.pilotItems} unscored pilot items</span>}
            <span className="als-chip">Pearson VUE testing</span>
            <span className="als-chip">Fee: {alsBlueprint.fee}</span>
          </div>

          <div className="als-exam-grid">
            <div className="als-domain-list">
              <h3>Test Plan Domains</h3>
              {alsBlueprint.domains.map(([domain, range]) => (
                <div className="als-domain-row" key={domain}>
                  <span>{domain}</span>
                  <strong>{range}</strong>
                </div>
              ))}
              <p className="als-note">Pediatric patient care is integrated throughout the clinical domains.</p>
            </div>

            <div className="als-prep-list">
              <h3>Practice Must Prepare For</h3>
              <div>
                <span>Clinical judgment scenarios</span>
                <p>Questions should move through en route, scene, and post-scene decisions.</p>
              </div>
              <div>
                <span>Technology enhanced items</span>
                <p>{alsTechnologyItems.join(', ')}</p>
              </div>
              <div>
                <span>Scenario phases</span>
                <p>{alsScenarioPhases.join(' / ')}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="mode-selector">
        <button className={`mode-btn ${testMode === 'topic' ? 'active' : ''}`} onClick={() => resetModeState('topic')}>Topic Mode</button>
        <button className={`mode-btn ${testMode === 'random' ? 'active' : ''}`} onClick={() => resetModeState('random')}>Random (50 Q)</button>
        <button className={`mode-btn ${testMode === 'fulltest' ? 'active' : ''}`} onClick={() => resetModeState('fulltest')}>
          {fullTestLabel}
        </button>
        <button className={`mode-btn study-mode-btn ${testMode === 'study' ? 'active' : ''}`} onClick={() => resetModeState('study')}>Study Mode (50 Q)</button>
        <button className={`mode-btn test-mode-btn ${testMode === 'testmode' ? 'active' : ''}`} onClick={() => resetModeState('testmode')}>Test Mode (50 Q)</button>
      </div>

      {testMode === 'topic' && (
        <div className="topic-selector">
          <label>Select Topic:</label>
          <select value={defaultTopic} onChange={(e) => { setSelectedTopic(e.target.value); setCurrentQuestionIndex(0); setSelectedAnswer(null); }}>
            {topics.map(topic => (
              <option key={topic} value={topic}>{topic}</option>
            ))}
          </select>
        </div>
      )}

      {currentQuestion && (
        <div className="question-container">
          <div className="progress-bar">
            <div className="progress" style={{ width: `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%` }}></div>
          </div>
          <div className="question-header">
            <span className="question-num">
              Question {currentQuestionIndex + 1} of {currentQuestions.length}
            </span>
            <span className="curriculum">{currentQuestion.curriculum}</span>
            {currentQuestion.blueprintDomain && (
              <span className="curriculum blueprint-domain">{currentQuestion.blueprintDomain} · {currentQuestion.blueprintRange}</span>
            )}
            <span className="question-id">{currentQuestion.id}</span>
          </div>

          <div className="scenario">
            <h2>Clinical Scenario</h2>
            <p>{currentQuestion.scenario}</p>
          </div>

          {(testMode !== 'study' && testMode !== 'testmode') && currentQuestion.fluff && (
            <div className="fluff-alert">
              <strong>Fluff (Irrelevant Info):</strong> {currentQuestion.fluff}
            </div>
          )}

          {(level === 'aemt' || level === 'emtp') && testMode !== 'topic' && testMode !== 'study' && (
            <div className="format-prep-card">
              <span>{formatMeta.label}</span>
              <p>{formatMeta.prep}</p>
            </div>
          )}

          {renderFormattedQuestion()}

          {testMode === 'study' && (
            <div className="study-aid-control">
              <label htmlFor="study-aid-select">Study help</label>
              <select id="study-aid-select" value={studyAid} onChange={event => setStudyAid(event.target.value)}>
                <option value="">Choose what to review</option>
                <option value="format">Question format strategy</option>
                <option value="clues">Key clinical indicators</option>
                <option value="fluff">Fluff / distractors</option>
                <option value="rationale">Rationale and traps</option>
              </select>
            </div>
          )}

          {renderStudyAid()}

          {isAemtLinearExam && (
            <div className="linear-exam-note">
              AEMT practice exam mode follows the NREMT linear CBT flow: answer each item before moving forward, and do not return to previous items.
            </div>
          )}

          {isParamedicCatExam && (
            <div className="linear-exam-note">
              Paramedic practice exam mode follows the NREMT CAT structure: 110 to 150 items, 3.5 hours, adaptive difficulty, and 20 unscored pilot items.
            </div>
          )}

          {selectedAnswer && !isAemtLinearExam && (
            <div className="answer-feedback">
              <p className={isCorrect ? 'correct-msg' : 'incorrect-msg'}>
                {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
              </p>
              <button className="rationale-btn" onClick={() => setShowRationale(!showRationale)}>
                {showRationale ? 'Hide Rationale' : 'Show Rationale'}
              </button>

              {showRationale && (
                <div className="rationale-box">
                  <h3>Rationale</h3>
                  <p>{currentQuestion.rationale}</p>

                  {currentQuestion.trapAnswers && currentQuestion.trapAnswers.length > 0 && (
                    <>
                      <h4>Trap Answers:</h4>
                      <ul>
                        {currentQuestion.trapAnswers.map((trap, idx) => (
                          <li key={idx}>{trap}</li>
                        ))}
                      </ul>
                    </>
                  )}

                  {currentQuestion.keyPoints && (
                    <>
                      <h4>Key Points:</h4>
                      <p>{currentQuestion.keyPoints}</p>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="navigation">
            <button onClick={handlePreviousQuestion} disabled={currentQuestionIndex === 0 || isAemtLinearExam}>
              ← Previous
            </button>
            <button onClick={handleNextQuestion} disabled={currentQuestionIndex === currentQuestions.length - 1 || (isAemtLinearExam && !selectedAnswer)}>
              Next →
            </button>
            <button onClick={handleResetTest} className="reset-btn">
              Reset Test
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NREMTQuestionBank;
