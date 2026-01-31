// ITPM Assignment 01 - Positive and negative functional test cases
import { test, expect } from "@playwright/test";

const positiveFunctional = [
  { id: 'Pos_Fun_0001', input: 'Api heta rata yanavaa', expectedOutput: 'අපි හෙට රට යනවා' },
  { id: 'Pos_Fun_0002', input: 'adha paeradhunee hariyata puhunu unee naethi nisaa kiyalaa mata hithenavaa.', expectedOutput: 'අද පැරදුනේ හරියට පුහුනු උනේ නැති නිසා කියලා මට හිතෙනවා' },
  { id: 'Pos_Fun_0003', input: 'oyaa aeyi adha ochchara parakku velaa aavee?', expectedOutput: 'ඔයා ඇයි අද ඔච්චර පරක්කු වෙලා ආවේ?' },
  { id: 'Pos_Fun_0004', input: 'Heta udhee 5 ta kalin office ekata enna.', expectedOutput: 'හෙට උදේ 5 ට කලින් office එකට එන්න.' },
  { id: 'Pos_Fun_0005', input: 'api adha kaeema uyanavaa.', expectedOutput: 'අපි අද කෑම උයනවා.' },
  { id: 'Pos_Fun_0006', input: 'Suba raathriyak veevaa!', expectedOutput: 'සුබ රාත්‍රියක් වේවා!' },
  { id: 'Pos_Fun_0007', input: 'mata salli dhenna puluvandha?', expectedOutput: 'මට සල්ලි දෙන්න පුලුවන්ද?' },
  { id: 'Pos_Fun_0008', input: 'Samaavenna, mama hithanne magee athin loku vaeradhdhak unaa', expectedOutput: 'සමාවෙන්න, මම හිතන්නෙ මගේ අතින් ලොකු වැරද්දක් උනා' },
  { id: 'Pos_Fun_0009', input: 'machan, adha hetama maava hambavenna varen.', expectedOutput: 'මචන්, අද හෙටම මාව හම්බවෙන්න වරෙන්.' },
  { id: 'Pos_Fun_0010', input: 'Api dhaen gedhara yamu.', expectedOutput: 'අපි දැන් ගෙදර යමු.' },
  { id: 'Pos_Fun_0011', input: 'dhurakathana ankaya dhenna.', expectedOutput: 'දුරකථන අංකය දෙන්න.' },
  { id: 'Pos_Fun_0012', input: 'podi podi kaeeli valata kapanna.', expectedOutput: 'පොඩි පොඩි කෑලි වලට කපන්න.' },
  { id: 'Pos_Fun_0013', input: 'mama giya maase lamaa kathaa pothak kiyevvaa.', expectedOutput: 'මම ගිය මාසේ ළමා කතා පොතක් කියෙව්වා.' },
  { id: 'Pos_Fun_0014', input: 'Api heta raeeta kadeeta yamu', expectedOutput: 'අපි හෙට රෑට කඩේට යමු' },
  { id: 'Pos_Fun_0015', input: 'mama adha pothak kiyavanavaa naeththam sellam karanavaa', expectedOutput: 'මම අද පොතක් කියවනවා නැත්තම් සෙල්ලම් කරනවා' },
  { id: 'Pos_Fun_0016', input: 'eyaalaa okkoma dhavalta kanna yanavaa kivvaa, apith yan', expectedOutput: 'එයාලා ඔක්කොම දවල්ට කන්න යනවා කිව්වා, අපිත් යන්' },
  { id: 'Pos_Fun_0017', input: 'oyaa report eka attach kaloth mama eeka email karannam', expectedOutput: 'ඔයා report එක attach කලොත් මම ඒක email කරන්නම්' },
  { id: 'Pos_Fun_0018', input: 'eyaa aehuvaa “kohedha yanne” kiyalaa', expectedOutput: 'එයා ඇහුවා “කොහෙද යන්නෙ” කියලා' },
  { id: 'Pos_Fun_0019', input: '2026/05/20 udhee 8.20 venakota haal 5 kg gaanee dhenavaa eeka ganna RS.500 k geenna.', expectedOutput: '2026/05/20 උදේ 8.20 වෙනකොට හාල් 5 kg ගානේ දෙනවා ඒක ගන්න RS.500 ක් ගේන්න.' },
  { id: 'Pos_Fun_0020', input: 'mata dhaen nidhimathayi ee nisaa,api heta hambavemu.', expectedOutput: 'මට දැන් නිදිමතයි ඒ නිසා,අපි හෙට හම්බවෙමු.' },
  { id: 'Pos_Fun_0021', input: 'ado! eeka nam patta!', expectedOutput: 'අඩෝ! ඒක නම් පට්ට!' },
  { id: 'Pos_Fun_0022', input: 'Oyaage MRI report eka pdf ekakin evanna', expectedOutput: 'ඔයාගෙ MRI report එක pdf එකකින් එවන්න' },
  { id: 'Pos_Fun_0023', input: 'chaamara eeka hariyatama karanna dhannee naee', expectedOutput: 'චාමර ඒක හරියටම කරන්න දන්නේ නෑ' },
  { id: 'Pos_Fun_0024', input: 'TIKA TIKA rasnee vedi veii', expectedOutput: 'ටික ටික රස්නේ වැඩි වෙයි' },
  { id: 'Pos_Fun_0025', input: 'Apihetamavaedeepatangamudha?', expectedOutput: 'අපි හෙට වැඩේ පටන් ගමුද?' },
  { id: 'Pos_Fun_0026', input: 'eyaalaa heta apee gedhara enavaa, iita passee naanna yanavaa', expectedOutput: 'එයාලා හෙට අපේ ගෙදර එනවා, ඊට පස්සේ නාන්න යනවා' },
  { id: 'Pos_Fun_0027', input: 'bindhu bindhu thaarakaa', expectedOutput: 'බිංදු බිංදු තාරකා' },
  { id: 'Pos_Fun_0028', input: 'man ekka enavadha heta yanna oyaa?', expectedOutput: 'මන් එක්ක එනවද හෙට යන්න ඔයා?' },
  { id: 'Pos_Fun_0029', input: 'lidha laga kattiya ekathu velaa nisaa api yanna haedhuvee', expectedOutput: 'ළිඳ ළඟ කට්ටිය එකතු වෙලා නිසා අපි යන්න හැදුවේ' },
  { id: 'Pos_Fun_0030', input: 'mama adha uda thattuvata yanne naee, ee nisaa oyaa yannath epaa', expectedOutput: 'මම අද උඩ තට්ටුවට යන්නෙ නෑ, ඒ නිසා ඔයා යන්නත් එපා' },
  { id: 'Pos_Fun_0031', input: 'anee mata eeka heta genath dhennakoo', expectedOutput: 'අනේ මට ඒක හෙට ගෙනත් දෙන්නකෝ' },
  { id: 'Pos_Fun_0032', input: 'api heta udheema BOC ekata gihin salli dhaamudha?', expectedOutput: 'අපි හෙට උදේම BOC එකට ගිහින් සල්ලි දාමුද?' },
  { id: 'Pos_Fun_0033', input: 'iiyee tiktok eken photo ekak dhaemme oyaa dha? ee photo eka lassanayi', expectedOutput: 'ඊයේ tiktok එකෙන් photo එකක් දැම්මෙ ඔයා ද? ඒ photo එක ලස්සනයි' },
  { id: 'Pos_Fun_0034', input: 'AneeE Puluvan naM Mata Eeka DheNnakoo', expectedOutput: 'අනේ පුලුවන්නම් ඒක දෙන්නකො' },
  { id: 'Pos_Fun_0035', input: 'heta udhee 8 30 ta mata pavan enna kivvaa, aevilla eyaagee anith phone ekata facebook eken message ekak dhaanna kivvaa api inne kohedha kiyalaa, iita passee eyaa bike ekee aevillaa NDB bank ekata yanavaa kivvaa',
    expectedOutput: 'හෙට උදේ 8 30 ට මට පවන් එන්න කිව්වා, ඇවිල්ල එයාගේ අනිත් phone එකට facebook එකෙන් message එකක් දාන්න කිව්වා අපි ඉන්නේ කොහෙද කියලා, ඊට පස්සේ එයා bike එකේ ඇවිල්ලා NDB bank එකට යනවා කිව්වා' }
];

const negativeFunctional = [
  { id: 'Neg_Fun_0001', input: ' S@ba dh@vas@k vev@@!!', expectedOutput: 'සුබ දවසක් වේවා' },
  { id: 'Neg_Fun_0002', input: 'api      dhennaa     paara dhigee       yamuu', expectedOutput: 'අපි දෙන්නා පාර දිගේ යමු' }
];

const functionalTests = [...positiveFunctional, ...negativeFunctional];

for (const tc of functionalTests) {
  test(tc.id, async ({ page }) => {
    await page.goto("https://www.swifttranslator.com/");
    const inputBox = page.locator(
      'textarea[placeholder="Input Your Singlish Text Here."]',
    );
    const outputBox = page
      .locator('div:has(> div.panel-title:has-text("Sinhala")) div.w-full.h-80')
      .first();
    
    await inputBox.fill(tc.input);
    

    await expect(outputBox).toContainText(tc.expectedOutput, {
      timeout: 15000,
    });
  });
}

test('Pos_UI_0001 - Input field should be visible and accessible', async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");
  const inputBox = page.locator(
    'textarea[placeholder="Input Your Singlish Text Here."]',
  );
  await expect(inputBox).toBeVisible();
  await expect(inputBox).toBeEnabled();
});

