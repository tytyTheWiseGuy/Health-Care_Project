/* Hard-coded strings for the survey definitions
 */

const { SurveyQuestion, SurveyDef } = require('./survey');

const baseSurvey = new SurveyDef([  // NOTE: short name swahili strings here are from Google Translate
    new SurveyQuestion( 'q_lang',
        {'en': 'language', 'sw': 'lugha'},
        {'en': 'Please select your language of preference.\n1. Kiswahili\n2. English',
         'sw': 'Chagua lugha utakayoitumia.\n1. Kiswahili\n2. English'}
    ),
    new SurveyQuestion( 'q_confirmation',
        {'en': 'confirmation of confidentiality', 'sw': 'uthibitisho wa usiri'},
        {'en': 'Your feedback is very important and confidential. This service is free.\n1. I confirm I have understood this is a confidential feedback form\n2. Do not continue',
         'sw': 'Maoni yako ni muhimu sana na siri kabisa. Huduma hii ni bure.\n1. Ninathibitisha kuwa nimeelewa kuwa hii ni fomu ya maoni ya siri\n2. Sitisha'}
    ),
    new SurveyQuestion( 'q_codeknowledge',
        {'en': 'knowledge of 8-digit facility code', 'sw': 'nambari ya kituo?'},
        {'en': 'Do you know the 8-digit facility code of the facility you are visiting? It is written on the Afya Maoni poster.\n1. Yes\n2. No',
         'sw': 'Je, unaijua namba ya utambulisho wa kituo (msimbo) yenye tarakimu 8 ya kituo unachotembelea? Imeandikwa kwenye bango la Afya Maoni\n1. Ndio\n2. Hapana'}
    ),
    new SurveyQuestion( 'q_faccode',
        {'en': '8-digit facility code', 'sw': 'nambari ya kituo'},
        {'en': 'Please enter the 8 digit code of the facility',
         'sw': 'Tafadhali weka namba ya utambulisho wa kituo (msimbo) ya kituo yenye tarakimu 8'}
    ),
    new SurveyQuestion( 'q_age',
        {'en': 'age', 'sw': 'umri'},
        {'en': 'How old are you? Please write in numbers only',
         'sw': 'Je, una umri gani? Andika tarakimu/namba tu'}
    ),
    new SurveyQuestion( 'q_sex',
        {'en': 'sex', 'sw': 'jinsia'},
        {'en': 'Are you female or male? \n1. Female\n2. Male',
         'sw': 'Je wewe ni mwanamke au mwanaume?\n1. Mwanamke\n2. Mwanaume'}
    ),
    new SurveyQuestion( 'q_pregnant',
        {'en': 'pregnant?', 'sw': 'mjamzito'},
        {'en': 'Are you currently pregnant?\n1. Yes\n2. No',
         'sw': 'Je wewe ni mjamzito kwa sasa? \n1. Ndio \n2. Hapana'}
    ),
    new SurveyQuestion( 'q_service',
        {'en': 'service sought', 'sw': 'huduma gani inatafutwa'},
        {'en': 'What service/care are you seeking for this visit?\n1. General treatment\n2. Emergency\n3. Mother and Child\n4. Vaccination\n5. Checkup\n6. Other ',
         'sw': 'Je, umekuja kituoni kupata huduma gani?\n1. Matibabu ya kawaida\n2. Dharura\n3. Mama na mtoto\n4. Chanjo\n5. Uchunguzi\n6. Nyingine'}
    )
]);

const patientSurvey = new SurveyDef([
        new SurveyQuestion( 'q_consent',
                 {'en': 'consent', 'sw': 'ridhaa'},
                 {'en': 'Were you asked for permission or consent before a physical examination?\n1. Yes, all services\n2. Yes, some services\n3. I did not need examination',
                  'sw': 'Je, uliombwa idhini kabla ya kufanyiwa uchunguzi wa mwili wako katika kila huduma uliyopitia?\n1. Ndiyo\n2. Hapana\n3. Sikuhitaji uchunguzi'}
             ),
             new SurveyQuestion( 'q_need',
                 {'en': 'service needed', 'sw': 'huduma inayohitajika'},
                 {'en': 'Did you receive all the services you needed?\n1. Yes, all services\n2. Yes, some services\n3. No, I did not receive care\n4. I was referred to another facility',
                  'sw': 'Je, ulipata huduma zote ulizohitaji katika kituo hiki?\n1. Ndiyo\n2. Ndiyo, baadhi\n3. Hapana\n4. Nilipewa rufaa kwenda kituo kingine'}
             ),
             new SurveyQuestion( 'q_whynot',
                 {'en': 'why not', 'sw': 'kwa nini isiwe hivyo'},
                 {'en': 'Why did you not receive all services?\n1. I could not afford\n2. Waited too long\n3. Service not offered\n4. Staff not present\n5. Other\n6. I received all services',
                  'sw': 'Kwa nini hukupata huduma zote?\n1. Sikumudu gharama\n2. Nilisubiri muda mrefu\n3. Huduma haitolewi\n4. Watoa huduma hawakuwepo\n5. Nyingineyo\n6. Nilipata huduma zote'}
             ),
             new SurveyQuestion( 'q_time',
                 {'en': 'time', 'sw': 'wakati'},
                 {'en': 'Are you satisfied that you were attended on time?\n1. Very satisfied\n2. Somewhat satisfied\n3. Somewhat dissatisfied\n4. Very dissatisfied',
                  'sw': 'Je, umeridhika kwamba ulipatiwa huduma kwa wakati?\n1. Nimeridhika sana\n2. Nimeridhika\n3. Sijaridhika\n4. Sijaridhika kabisa'}
             ),
             new SurveyQuestion( 'q_vitals',
                 {'en': 'vitals', 'sw': 'muhimu'},
                 {'en': 'Were your vital signs measured e.g temperature, weight, blood pressure, heart rate, height?\n1. Yes\n2. No\n3. Do not know',
                  'sw': 'Je, ulipimwa vipimo vya ishara ya muhimu za awali (kama joto, uzito, msukumo wa damu, mapigo ya moyo, urefu, nk)?\n1. Ndiyo\n2. Hapana\n3. Sijui'}
             ),
             new SurveyQuestion( 'q_vitalstime',
                 {'en': 'vitals time', 'sw': 'muhimu wakati'},
                 {'en': 'How long did you wait to have your vital signs measured?\n1. Less than 20 minutes\n2. 20 - 40 minutes\n3. 40 - 60 minutes\n4. 1 - 3 hours\n5. more than 3 hours',
                  'sw': 'Ulisubiri kwa muda gani kupimwa vipimo vya ishara za muhimu za awali?\n1. Chini ya dakika 20\n2. Dakika 20-40 \n3. Dakika 40-60\n4. Saa 1 hadi 3\n5. Zaidi ya saa 3'}
             ),
             new SurveyQuestion( 'q_postvitals',
                 {'en': 'post vitals', 'sw': 'chapisho muhimu'},
                 {'en': 'After vital signs, how long did you wait to receive care?\n1. Less than 20 minutes\n2. 20 - 40 minutes\n3. 40 - 60 minutes\n4. 1 - 3 hours\n5. more than 3 hours',
                  'sw': 'Je, ulisubiri muda gani kupewa huduma?\n1. Chini ya dakika 20\n2. Dakika 20-40 \n3. Dakika 40-60\n4. Saa 1 hadi 3\n5. Zaidi ya saa 3'}
             ),
             new SurveyQuestion( 'q_comfort',
                 {'en': 'comfort', 'sw': 'faraja'},
                 {'en': 'Were there places to sit comfortably while waiting?\n1. Yes\n2. No',
                  'sw': 'Je, kulikuwa na sehemu za kutosha kuketi/kukaa wakati wa kusubiri huduma?\n1. Ndiyo\n2. Hapana'}
             ),
             new SurveyQuestion( 'q_condition',
                 {'en': 'condition', 'sw': 'hali'},
                 {'en': 'Did the practitioner clearly explain your condition and diagnostic tests?\n1. Yes\n2. No',
                  'sw': 'Je, daktari alikuelewesha vizuri juu ya hali yako na vipimo vyako?\n1. Ndiyo\n2. Hapana'}
             ),
             new SurveyQuestion( 'q_tests',
                 {'en': 'tests', 'sw': 'vipimo'},
                 {'en': 'Were you able to get all the tests you needed?\n1. Yes\n2. Some\n3. No\n4. I did not need tests',
                  'sw': 'Je, ulipata vipimo vyote ulivyohitaji?\n1. Ndiyo\n2. Baadhi\n3. Hapana\n4. 4. Sikuhitaji vipimo'}
             ),
             new SurveyQuestion( 'q_testreason',
                 {'en': 'test reasons', 'sw': 'sababu za mtihani'},
                 {'en': 'What was the reason you did not get some or all of the tests?\n1. I could not afford\n2. Wait time too long\n3. Tests not available\n4. Other',
                  'sw': 'Ni kwa sababu gani ulikosa vipimo?\n1. Sikumudu gharama\n2. Nilisubiri sana\n3. Kipimo hakipo\n4. Sababu nyingine'}
             ),
             new SurveyQuestion( 'q_medicine',
                 {'en': 'medicine', 'sw': 'dawa'},
                 {'en': 'What was the reason you did not get some or all of the tests?\n1. Yes\n2. Some\n3. No\n4. I did not need medicine',
                  'sw': 'Je, ulipata dawa zote ulizohitaji?\n1. Ndiyo\n2. Baadhi\n3. Hapana\n4. Sikuhitaji dawa'}
             ),
             new SurveyQuestion( 'q_medicinereasons',
                 {'en': 'medicine reasons', 'sw': 'sababu za dawa'},
                 {'en': 'Why did you not get all the medicine?\n1. Yes\n2. Some\n3. No\n4. I did not need medicine',
                  'sw': 'Kwanini hukupata dawa zote ulizohitaji?\n1. Ndiyo\n2. Baadhi\n3. Hapana\n4. Sikuhitaji dawa'}
             ),
             new SurveyQuestion( 'q_inform',
                 {'en': 'inform', 'sw': 'taarifa'},
                 {'en': 'Were you informed about how to take the medicine you were given?\n1. Yes\n2. No',
                  'sw': 'Je, ulijulishwa kuhusu matumizi sahihi ya dawa ulizopewa?\n1. Ndiyo\n2. Hapana'}
             ),
             new SurveyQuestion( 'q_privacy',
                 {'en': 'privacy', 'sw': 'faragha'},
                 {'en': 'Were you satisfied with privacy during the examination and treatment?\n1. Very satisfied\n2. Somewhat satisfied\n3. Somewhat dissatisfied\n4. Very dissatisfied',
                  'sw': 'Je, umeridhishwa na faragha/usiri wakati wa uchunguzi na matibabu?\n1. Nimeridhika sana\n2. Nimeridhika\n3. Sijaridhika\n4. Sijaridhika kabisa'}
             ),
             new SurveyQuestion( 'q_cleanliness',
                 {'en': 'cleanliness', 'sw': 'usafi'},
                 {'en': 'How satisfied were you with the cleanliness and condition of the facility?\n1. Very satisfied\n2. Somewhat satisfied\n3. Somewhat dissatisfied\n4. Very dissatisfied',
                  'sw': 'Je, umeridhishwa na hali ya usafi ya kituo?\n1. Nimeridhika sana\n2. Nimeridhika\n3. Sijaridhika\n4. Sijaridhika kabisa'}
             ),
             new SurveyQuestion( 'q_respect',
                 {'en': 'respect', 'sw': 'heshima'},
                 {'en': 'Are you satisfied that you were addressed and treated politely and respectfully?\n1. Very satisfied\n2. Somewhat satisfied\n3. Somewhat dissatisfied\n4. Very dissatisfied',
                  'sw': 'Je, umeridhishwa kuwa ulipewa huduma zenye staha na lugha nzuri?\n1. Nimeridhika sana\n2. Nimeridhika\n3. Sijaridhika\n4. Sijaridhika kabisa'}
             ),
             new SurveyQuestion( 'q_concern',
                 {'en': 'concern', 'sw': 'wasiwasi'},
                 {'en': 'If you faced an issue, did someone at the facility listen to your concern?\n1. Yes\n2. I tried; they did not listen\n3. No one available\n4. I did not face an issue',
                  'sw': 'Kulikuwa na mtu wa kukusikiliza ulipopata changamoto wakati wa huduma?\n1. Ndio\n2. Ndio, lakini sikusikilizwa\n3. Hakuna wa kunisikiliza\n4. Sikupata changamoto'}
             ),
             new SurveyQuestion( 'q_payment',
                 {'en': 'payment', 'sw': 'malipo'},
                 {'en': 'How did you pay for the services?\n1. Cash\n2. Insurance\n3. Free\n4. Exemption',
                  'sw': 'Ulilipia vipi huduma za afya ulizopatiwa kwenye kituo hiki?\n1. Fedha taslimu\n2. Bima\n3. Bure\n4. Msamaha'}
             ),
             new SurveyQuestion( 'q_overall',
                 {'en': 'overall', 'sw': 'kwa ujumla'},
                 {'en': 'Overall, how satisfied are you with your visit to this facility?\n1. Very satisfied\n2. Somewhat satisfied\n3. Somewhat dissatisfied\n4. Very dissatisfied',
                  'sw': 'Kwa ujumla, umeridhishwa na huduma ulizopatiwa kwenye kituo hiki?\n1. Nimeridhika sana\n2. Nimeridhika\n3. Sijaridhika\n4. Sijaridhika kabisa'}
             ),
             new SurveyQuestion( 'q_best',
                 {'en': 'best', 'sw': 'bora zaidi'},
                 {'en': 'Which area satisfied you the most?\n1. Reception\n2. Healthcare workers\n3. Lab/tests\n4. Pharmacy\n5. Wards\n6. Environment',
                  'sw': 'Je ni eneo gani limekuridhisha zaidi?\n1. Mapokezi\n2. Watoa huduma\n3. Uchunguzi/vipimo\n4. Dawa\n5. Wodini\n6. Mazingira'}
             ),
             new SurveyQuestion( 'q_worst',
                 {'en': 'worst', 'sw': 'mbaya zaidi'},
                 {'en': 'Which area did not satisfy you the most?\n1. Reception\n2. Healthcare workers\n3. Lab/tests\n4. Pharmacy\n5. Wards\n6. Environment',
                  'sw': 'Je ni eneo gani halikukuridhisha zaidi?\n1. Mapokezi\n2. Watoa huduma\n3. Uchunguzi/vipimo\n4. Dawa\n5. Wodini\n6. Mazingira'}
             )
         ]);

const webSurvey = new SurveyDef([]);

const auditSurvey = new SurveyDef([]);

module.exports = { baseSurvey, patientSurvey, webSurvey, auditSurvey };