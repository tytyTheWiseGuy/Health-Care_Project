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
    new SurveyQuestion( 'q_lang',
        {'en': 'language', 'sw': 'lugha'},
        {'en': 'Please select your language of preference.\n1. Kiswahili\n2. English',
         'sw': 'Chagua lugha utakayoitumia.\n1. Kiswahili\n2. English'}
    )
]);

const webSurvey = new SurveyDef([]);

const auditSurvey = new SurveyDef([]);

module.exports = { baseSurvey, patientSurvey, webSurvey, auditSurvey };