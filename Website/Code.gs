const SPREADSHEET_ID = '1Wodyg3coBiKdQa7Io4Xel1QpelQL-mp-jeZvlLSCSUI';
const UNIQUE_SHEET = 'Unique Candidates';
const ENTRY_SHEET = 'All Panel Entries';
const WAITING_SHEET_CANDIDATES = ['All Waiting List Entries', 'Waiting List Entries', 'Waiting List'];
const README_SHEET = 'Read Me';
const VISITOR_SHEET = 'Visitor_Stats';
const ANNOUNCEMENTS_SHEET = 'Announcements';
const SCHOOL_VACANCIES_SHEET = 'School_Vacancies';
const SUBJECT_REGISTRY_SHEET = 'Subject_Registry';
const DEFAULT_SUBJECT_KEY = 'physics_pg';
const CREATOR_PHOTO_ID = '1Bp9vjq06IhuHjIN7iRV90VbEO9sA_Tie';
// Change this passcode anytime to protect your Hidden Admin Dashboard (?admin=1 / Ctrl+Shift+A / 5x tap on Φ)
const ADMIN_PASSCODE = 'physics2025';
const OFFICIAL_VACANCIES_SHEET = 'Official_Vacancies';
const OFFICIAL_IX_X_SHEET = 'Official_IX_X_Interview';

// 100% Verified Official WBSSC IX-X (GRAD) Revised Preliminary Interview List (30.11.2026 / Order 2134 dated 26.11.2026)
// 11 Subjects · 237 Blocks · 6 Mediums · 22,028 Vacancies · 35,342 (1.6x Target) · 39,197 Shortlisted
// Cell tuple: [Medium, Category, Gender, Vac, Vac16, Called, Cutoff80, Safe1xScore80, MaxScore80, Freshers, FirstPage]
const OFFICIAL_IX_X_DATA = {"meta":{"orderRef":"2134/7028B/CSSC/ESST/2026 (26.11.2026 · Rev 30.11.2026)","subjectsCount":11,"blocksCount":237,"totalVac":22028,"totalVac16":35342,"totalCalled":39197,"totalFreshers":28243,"mediumsCount":6},"subjects":{"bengali_910":{"name":"Bengali (IX–X)","nameBn":"বাংলা (IX–X)","icon":"অ","raw":"BENGALI(GRAD)","vac":2973,"v16":4764,"called":5694,"freshers":4546,"cells":[["Bengali","EWS","FEMALE",74,119,17,27.0,27.0,41.0,16,196,39.0,41.0,43.0,80.75,1],["Bengali","EWS","MALE/FEMALE",215,344,350,42.0,56.0,67.0,349,182,70.8,72.3,74.0,78.5,0],["Bengali","GEN","FEMALE",379,607,996,66.0,67.0,67.0,959,78,83.2,84.5,85.5,93.75,0],["Bengali","GEN","MALE/FEMALE",1116,1786,1985,68.0,69.0,80.0,1071,1,85.6,87.0,88.0,90.5,0],["Bengali","OBC","FEMALE",52,84,136,65.0,65.0,65.0,134,207,81.7,83.0,84.0,91.75,0],["Bengali","OBC","MALE/FEMALE",151,242,244,66.0,66.0,67.0,240,197,81.9,83.2,84.5,89.0,0],["Bengali","PH","FEMALE",22,36,41,58.0,59.0,61.0,35,218,75.2,76.5,77.7,85.25,0],["Bengali","PH","MALE/FEMALE",65,104,115,62.0,63.0,67.0,94,213,79.4,80.8,81.9,83.0,0],["Bengali","SC","FEMALE",155,248,337,61.0,62.0,62.0,328,157,77.7,79.1,80.1,90.0,0],["Bengali","SC","MALE/FEMALE",451,722,1033,63.0,64.0,67.0,1011,117,80.8,82.1,83.0,87.0,0],["Bengali","SC(PH)","FEMALE",7,12,13,39.0,46.0,51.0,13,222,61.3,62.7,63.5,-1,0],["Bengali","SC(PH)","MALE/FEMALE",21,34,34,53.0,55.0,61.0,34,220,71.5,72.6,73.9,75.25,0],["Bengali","ST","FEMALE",43,69,78,56.0,57.0,58.0,57,179,72.7,74.1,75.2,85.0,0],["Bengali","ST","MALE/FEMALE",125,200,221,59.0,61.0,67.0,113,170,77.4,78.7,79.8,83.25,0],["Hindi","GEN","FEMALE",8,13,8,18.0,18.0,24.0,8,227,30.0,32.0,34.0,-1,1],["Hindi","GEN","MALE/FEMALE",48,77,81,25.0,34.0,73.0,79,223,49.9,51.5,52.7,-1,0],["Hindi","OBC","MALE/FEMALE",7,12,1,15.0,15.0,15.0,1,229,27.0,29.0,31.0,-1,1],["Hindi","SC","MALE/FEMALE",20,32,1,14.0,14.0,14.0,1,228,26.0,28.0,30.0,60.75,1],["Urdu","GEN","MALE/FEMALE",14,23,3,23.0,23.0,59.0,3,230,35.0,37.0,39.0,-1,1]]},"english_910":{"name":"English (IX–X)","nameBn":"ইংরেজি (IX–X)","icon":"Aa","raw":"ENGLISH(GRAD)","vac":3190,"v16":5115,"called":6587,"freshers":5085,"cells":[["Bengali","EWS","MALE/FEMALE",215,344,241,35.0,53.0,67.0,241,419,63.1,66.3,70.4,81.75,0],["Bengali","GEN","FEMALE",388,621,699,67.0,67.0,67.0,689,333,82.8,84.1,85.3,96.0,0],["Bengali","GEN","MALE/FEMALE",1104,1767,2613,68.0,72.0,80.0,1275,232,87.9,89.0,90.3,93.5,0],["Bengali","OBC","FEMALE",54,87,158,65.0,65.0,65.0,158,452,81.9,83.2,84.2,95.0,0],["Bengali","OBC","MALE/FEMALE",151,242,577,66.0,67.0,67.0,575,429,83.8,85.1,85.9,93.0,0],["Bengali","PH","FEMALE",23,37,39,53.0,56.0,61.0,38,464,72.1,73.4,74.5,82.75,0],["Bengali","PH","MALE/FEMALE",64,103,111,62.0,64.0,67.0,105,459,79.8,81.2,82.3,87.0,0],["Bengali","SC","FEMALE",158,253,365,63.0,64.0,64.0,365,392,79.9,81.3,82.3,93.25,0],["Bengali","SC","MALE/FEMALE",444,711,810,65.0,65.0,67.0,796,360,81.4,82.8,83.9,90.0,0],["Bengali","SC(PH)","MALE/FEMALE",21,34,17,27.0,27.0,61.0,17,466,39.0,41.0,43.0,76.5,1],["Bengali","ST","FEMALE",46,74,74,54.0,56.0,58.0,69,416,71.4,72.8,74.0,89.25,0],["Bengali","ST","MALE/FEMALE",125,200,229,59.0,62.0,67.0,193,407,77.7,79.0,80.0,86.0,0],["Hindi","EWS","MALE/FEMALE",27,44,1,36.0,36.0,36.0,1,486,48.0,50.0,52.0,-1,1],["Hindi","GEN","FEMALE",24,39,42,62.0,62.0,62.0,41,477,77.8,79.0,80.2,96.5,0],["Hindi","GEN","MALE/FEMALE",139,223,258,63.0,65.0,79.0,188,467,81.6,82.9,83.9,93.0,0],["Hindi","OBC","FEMALE",4,7,11,55.0,57.0,57.0,11,489,73.2,74.4,75.2,-1,0],["Hindi","OBC","MALE/FEMALE",20,32,37,58.0,60.0,62.0,37,487,75.8,77.1,78.2,92.0,0],["Hindi","PH","MALE/FEMALE",8,13,10,25.0,35.0,56.0,10,490,51.0,52.4,53.4,72.75,0],["Hindi","SC","FEMALE",11,18,20,41.0,42.0,43.0,20,483,58.0,59.5,60.5,93.25,0],["Hindi","SC","MALE/FEMALE",58,93,93,44.0,52.0,62.0,92,479,67.1,68.6,69.9,85.5,0],["Hindi","ST","FEMALE",3,5,6,51.0,52.0,52.0,6,485,68.0,69.4,70.3,92.25,0],["Hindi","ST","MALE/FEMALE",16,26,26,53.0,56.0,62.0,26,484,71.6,73.0,74.0,92.25,0],["Nepali","GEN","MALE/FEMALE",6,10,12,64.0,67.0,77.0,8,491,83.9,85.1,86.0,92.0,0],["Nepali","PH","MALE/FEMALE",1,2,1,48.0,48.0,48.0,1,494,60.0,62.0,64.0,-1,1],["Nepali","SC","MALE/FEMALE",3,5,7,48.0,49.0,60.0,7,492,66.8,67.9,68.3,88.0,0],["Nepali","ST","MALE/FEMALE",1,2,2,61.0,62.0,62.0,2,493,78.8,79.9,80.8,-1,0],["Telugu","GEN","MALE/FEMALE",3,5,5,37.0,40.0,56.0,5,495,55.7,57.0,57.9,-1,0],["Urdu","GEN","FEMALE",18,29,30,61.0,62.0,63.0,30,499,77.6,78.9,80.1,93.0,0],["Urdu","GEN","MALE/FEMALE",43,69,69,64.0,66.0,80.0,55,496,81.6,82.9,84.0,94.5,0],["Urdu","OBC","FEMALE",3,5,5,58.0,60.0,60.0,5,502,75.9,77.2,78.1,-1,0],["Urdu","OBC","MALE/FEMALE",6,10,15,61.0,63.0,63.0,15,501,78.9,80.1,80.9,-1,0],["Urdu","PH","MALE/FEMALE",3,5,4,31.0,56.0,62.0,4,503,71.4,72.8,74.0,-1,0]]},"geography_910":{"name":"Geography (IX–X)","nameBn":"ভূগোল (IX–X)","icon":"🗺️","raw":"GEOGRAPHY(GRAD)","vac":1773,"v16":2853,"called":3354,"freshers":2634,"cells":[["Bengali","EWS","FEMALE",42,68,41,37.0,37.0,55.0,41,604,49.0,51.0,53.0,79.0,1],["Bengali","EWS","MALE/FEMALE",109,175,175,56.0,59.0,65.0,175,597,74.8,76.2,77.4,78.25,0],["Bengali","GEN","FEMALE",215,344,559,63.0,64.0,65.0,536,540,80.5,81.8,82.8,90.5,0],["Bengali","GEN","MALE/FEMALE",562,900,904,66.0,67.0,78.0,360,505,83.7,85.1,86.0,87.88,0],["Bengali","OBC","FEMALE",29,47,51,62.0,62.0,62.0,51,613,77.7,79.1,80.3,88.25,0],["Bengali","OBC","MALE/FEMALE",77,124,164,64.0,65.0,65.0,161,606,80.7,82.0,83.1,86.0,0],["Bengali","PH","FEMALE",12,20,23,55.0,56.0,59.0,23,618,72.5,73.9,74.8,83.5,0],["Bengali","PH","MALE/FEMALE",32,52,57,61.0,62.0,65.0,47,615,78.2,79.7,80.8,82.5,0],["Bengali","SC","FEMALE",89,143,163,60.0,60.0,61.0,157,583,76.3,77.6,78.8,86.0,0],["Bengali","SC","MALE/FEMALE",221,354,535,62.0,63.0,65.0,499,562,79.5,80.8,81.8,83.5,0],["Bengali","SC(PH)","FEMALE",4,7,2,41.0,41.0,49.0,2,620,53.0,55.0,57.0,-1,1],["Bengali","SC(PH)","MALE/FEMALE",11,18,19,54.0,57.0,60.0,18,619,72.5,73.8,74.8,77.75,0],["Bengali","ST","FEMALE",23,37,45,54.0,56.0,57.0,41,595,71.6,73.0,74.0,84.5,0],["Bengali","ST","MALE/FEMALE",65,104,105,58.0,59.0,65.0,84,590,75.5,76.9,78.0,81.0,0],["English","GEN","MALE/FEMALE",1,2,2,62.0,63.0,63.0,2,621,79.5,81.0,81.6,-1,0],["English","SC","MALE/FEMALE",1,2,2,56.0,61.0,61.0,2,622,77.4,78.6,79.2,-1,0],["Hindi","GEN","FEMALE",20,32,35,51.0,51.0,53.0,34,631,67.5,68.8,70.0,84.33,0],["Hindi","GEN","MALE/FEMALE",106,170,199,54.0,57.0,74.0,145,623,73.3,74.6,75.6,84.67,0],["Hindi","OBC","FEMALE",3,5,7,46.0,46.0,47.0,6,641,63.2,64.3,65.3,-1,0],["Hindi","OBC","MALE/FEMALE",15,24,28,48.0,49.0,53.0,28,639,65.7,66.9,68.0,79.33,0],["Hindi","PH","MALE/FEMALE",6,10,6,27.0,27.0,48.0,6,642,39.0,41.0,43.0,-1,1],["Hindi","SC","FEMALE",9,15,17,36.0,38.0,40.0,17,636,54.0,55.2,56.1,78.67,0],["Hindi","SC","MALE/FEMALE",43,69,75,41.0,44.0,53.0,75,633,60.3,61.7,62.9,78.0,0],["Hindi","ST","FEMALE",2,4,7,40.0,41.0,42.0,7,638,58.2,59.3,60.0,84.0,0],["Hindi","ST","MALE/FEMALE",12,20,23,43.0,45.0,53.0,23,637,61.9,63.0,63.9,84.33,0],["Nepali","GEN","MALE/FEMALE",5,8,8,55.0,57.0,66.0,6,643,73.5,74.5,75.6,86.33,0],["Nepali","OBC","MALE/FEMALE",1,2,2,52.0,54.0,54.0,2,646,70.9,71.8,72.6,-1,0],["Nepali","SC","MALE/FEMALE",2,4,4,37.0,45.0,54.0,4,644,60.7,62.2,63.5,75.0,0],["Nepali","ST","MALE/FEMALE",1,2,2,49.0,52.0,52.0,2,645,68.5,69.5,70.4,-1,0],["Telugu","GEN","MALE/FEMALE",1,2,2,52.0,68.0,68.0,1,647,84.0,85.5,86.5,-1,0],["Urdu","GEN","FEMALE",11,18,22,50.0,52.0,54.0,22,651,68.3,69.5,70.4,85.0,0],["Urdu","GEN","MALE/FEMALE",34,55,56,55.0,58.0,75.0,43,648,73.5,74.9,75.9,84.25,0],["Urdu","OBC","FEMALE",2,4,4,33.0,46.0,46.0,4,653,61.1,62.8,63.7,-1,0],["Urdu","OBC","MALE/FEMALE",5,8,8,51.0,51.0,54.0,8,652,67.7,69.2,70.2,82.5,0],["Urdu","PH","MALE/FEMALE",2,4,2,28.0,28.0,46.0,2,654,40.0,42.0,44.0,-1,1]]},"hindi_910":{"name":"Hindi (IX–X)","nameBn":"হিন্দি (IX–X)","icon":"हि","raw":"HINDI(GRAD)","vac":379,"v16":611,"called":644,"freshers":570,"cells":[["Bengali","GEN","MALE/FEMALE",66,106,67,13.0,24.0,65.0,58,656,29.2,30.7,41.5,76.0,0],["English","SC","MALE/FEMALE",1,2,1,29.0,29.0,29.0,1,659,41.0,43.0,45.0,-1,1],["Hindi","EWS","MALE/FEMALE",25,40,9,29.0,29.0,48.0,9,682,41.0,43.0,45.0,61.0,1],["Hindi","GEN","FEMALE",36,58,96,56.0,57.0,57.0,96,670,73.2,74.6,75.5,91.0,0],["Hindi","GEN","MALE/FEMALE",127,204,251,58.0,60.0,78.0,199,660,76.3,77.7,78.6,89.25,0],["Hindi","OBC","FEMALE",6,10,14,51.0,52.0,52.0,12,685,68.3,69.4,70.4,-1,0],["Hindi","OBC","MALE/FEMALE",17,28,29,53.0,54.0,57.0,27,683,70.0,71.2,72.4,86.25,0],["Hindi","PH","FEMALE",3,5,5,30.0,33.0,35.0,5,687,48.6,49.9,51.0,-1,0],["Hindi","PH","MALE/FEMALE",8,13,14,42.0,50.0,54.0,14,686,64.9,66.2,67.3,69.75,0],["Hindi","SC","FEMALE",17,28,30,42.0,43.0,45.0,29,678,59.2,60.4,61.6,87.75,0],["Hindi","SC","MALE/FEMALE",53,85,90,46.0,49.0,57.0,84,674,65.0,66.4,67.4,83.5,0],["Hindi","ST","FEMALE",5,8,14,41.0,42.0,42.0,14,681,58.6,59.8,60.7,80.25,0],["Hindi","ST","MALE/FEMALE",15,24,24,43.0,47.0,55.0,22,680,62.8,64.0,65.5,81.75,0]]},"history_910":{"name":"History (IX–X)","nameBn":"ইতিহাস (IX–X)","icon":"🏛️","raw":"HISTORY(GRAD)","vac":2077,"v16":3336,"called":3811,"freshers":2758,"cells":[["Bengali","EWS","FEMALE",48,77,11,22.0,22.0,50.0,11,802,34.0,36.0,38.0,81.25,1],["Bengali","EWS","MALE/FEMALE",132,212,214,52.0,60.0,67.0,213,793,75.6,77.1,78.4,81.5,0],["Bengali","GEN","FEMALE",246,394,414,66.0,66.0,67.0,391,735,81.9,83.3,84.5,94.5,0],["Bengali","GEN","MALE/FEMALE",680,1088,1179,68.0,71.0,80.0,353,689,86.6,88.0,89.0,93.5,0],["Bengali","OBC","FEMALE",34,55,65,65.0,65.0,65.0,64,812,81.0,82.3,83.4,92.75,0],["Bengali","OBC","MALE/FEMALE",92,148,232,66.0,67.0,67.0,227,803,83.0,84.4,85.4,91.5,0],["Bengali","PH","FEMALE",15,24,31,59.0,61.0,63.0,27,818,76.9,78.1,79.1,85.25,0],["Bengali","PH","MALE/FEMALE",38,61,70,64.0,65.0,67.0,54,815,81.1,82.3,83.5,88.0,0],["Bengali","SC","FEMALE",101,162,165,62.0,62.0,63.0,160,777,78.0,79.3,80.5,90.75,0],["Bengali","SC","MALE/FEMALE",270,432,665,64.0,65.0,67.0,644,751,81.7,83.0,84.0,90.0,0],["Bengali","SC(PH)","FEMALE",4,7,7,47.0,49.0,54.0,7,821,65.4,66.6,67.4,78.25,0],["Bengali","SC(PH)","MALE/FEMALE",13,21,21,58.0,60.0,62.0,18,820,75.7,77.0,78.1,84.0,0],["Bengali","ST","FEMALE",28,45,53,57.0,58.0,60.0,36,790,74.4,75.8,76.8,88.25,0],["Bengali","ST","MALE/FEMALE",77,124,138,61.0,63.0,67.0,83,784,78.9,80.3,81.4,87.0,0],["English","SC","MALE/FEMALE",1,2,2,56.0,63.0,63.0,2,822,79.6,80.3,81.4,-1,0],["Hindi","GEN","FEMALE",20,32,37,55.0,55.0,57.0,36,832,71.5,72.7,73.9,93.5,0],["Hindi","GEN","MALE/FEMALE",111,178,219,58.0,60.0,75.0,165,823,76.6,77.9,78.9,89.0,0],["Hindi","OBC","FEMALE",3,5,6,43.0,45.0,46.0,6,842,61.3,62.3,63.2,-1,0],["Hindi","OBC","MALE/FEMALE",16,26,31,47.0,51.0,57.0,29,840,66.8,68.1,69.4,86.0,0],["Hindi","PH","FEMALE",2,4,1,26.0,26.0,26.0,1,844,38.0,40.0,42.0,-1,1],["Hindi","PH","MALE/FEMALE",7,12,12,27.0,31.0,51.0,12,843,46.8,48.5,49.0,69.33,0],["Hindi","SC","FEMALE",10,16,17,30.0,32.0,34.0,17,837,48.0,49.3,50.2,91.0,0],["Hindi","SC","MALE/FEMALE",46,74,76,35.0,41.0,57.0,73,834,56.3,57.7,59.2,79.75,0],["Hindi","ST","FEMALE",2,4,4,39.0,41.0,41.0,4,839,56.9,58.2,59.2,86.0,0],["Hindi","ST","MALE/FEMALE",13,21,23,43.0,46.0,57.0,23,838,62.7,64.1,65.0,85.0,0],["Nepali","GEN","MALE/FEMALE",5,8,9,57.0,63.0,66.0,9,845,77.6,79.0,80.2,79.5,0],["Nepali","OBC","MALE/FEMALE",1,2,3,28.0,50.0,50.0,3,848,66.0,67.3,68.2,-1,0],["Nepali","SC","MALE/FEMALE",3,5,5,43.0,50.0,53.0,4,846,65.8,67.0,67.9,65.0,0],["Nepali","ST","MALE/FEMALE",1,2,2,51.0,53.0,53.0,2,847,69.7,70.5,71.6,-1,0],["Telugu","GEN","MALE/FEMALE",1,2,1,55.0,55.0,55.0,1,849,67.0,69.0,71.0,-1,1],["Urdu","GEN","FEMALE",10,16,17,53.0,55.0,57.0,17,853,70.7,72.1,73.0,86.5,0],["Urdu","GEN","MALE/FEMALE",36,58,59,58.0,60.0,75.0,44,850,76.4,77.9,78.8,88.0,0],["Urdu","OBC","FEMALE",2,4,6,50.0,51.0,51.0,6,855,68.1,69.1,69.9,-1,0],["Urdu","OBC","MALE/FEMALE",6,10,15,52.0,55.0,57.0,15,854,71.2,72.3,73.4,86.75,0],["Urdu","PH","MALE/FEMALE",3,5,1,48.0,48.0,48.0,1,856,60.0,62.0,64.0,-1,1]]},"life_sci_910":{"name":"Life Science (IX–X)","nameBn":"জীবনবিজ্ঞান (IX–X)","icon":"🧬","raw":"LIFE SCIENCE(GRAD)","vac":3736,"v16":5990,"called":6280,"freshers":4304,"cells":[["Bengali","EWS","MALE/FEMALE",269,431,164,27.0,27.0,60.0,164,1051,39.0,41.0,43.0,62.75,1],["Bengali","GEN","FEMALE",419,671,938,57.0,58.0,60.0,809,954,74.7,76.0,77.0,87.67,0],["Bengali","GEN","MALE/FEMALE",1355,2168,2491,61.0,64.0,79.0,986,858,80.5,81.9,83.0,82.5,0],["Bengali","OBC","FEMALE",59,95,108,53.0,53.0,54.0,106,1072,69.3,70.7,71.8,85.38,0],["Bengali","OBC","MALE/FEMALE",189,303,352,55.0,56.0,60.0,318,1058,72.6,74.0,75.0,78.75,0],["Bengali","PH","FEMALE",25,40,4,24.0,24.0,33.0,4,1082,36.0,38.0,40.0,69.25,1],["Bengali","PH","MALE/FEMALE",80,128,130,34.0,43.0,60.0,116,1077,57.7,59.3,60.8,65.25,0],["Bengali","SC","FEMALE",173,277,285,43.0,44.0,47.0,276,1028,60.2,61.6,62.8,80.33,0],["Bengali","SC","MALE/FEMALE",546,874,962,48.0,52.0,60.0,807,991,67.7,69.0,70.1,74.67,0],["Bengali","SC(PH)","MALE/FEMALE",27,44,2,29.0,29.0,32.0,2,1083,41.0,43.0,45.0,47.0,1],["Bengali","ST","FEMALE",49,79,34,24.0,24.0,34.0,34,1049,36.0,38.0,40.0,74.0,1],["Bengali","ST","MALE/FEMALE",153,245,253,35.0,41.0,59.0,215,1039,56.2,57.6,58.9,62.0,0],["English","GEN","MALE/FEMALE",1,2,2,65.0,66.0,66.0,2,1084,82.5,84.1,84.8,82.25,0],["Hindi","EWS","MALE/FEMALE",28,45,1,45.0,45.0,45.0,1,1100,57.0,59.0,61.0,-1,1],["Hindi","GEN","FEMALE",26,42,51,49.0,50.0,51.0,48,1095,65.9,67.4,68.5,87.0,0],["Hindi","GEN","MALE/FEMALE",136,218,244,52.0,56.0,75.0,179,1085,71.5,72.9,74.0,83.0,0],["Hindi","OBC","FEMALE",4,7,9,37.0,38.0,39.0,9,1103,55.0,56.0,56.9,-1,0],["Hindi","OBC","MALE/FEMALE",20,32,35,40.0,44.0,51.0,30,1101,59.6,60.8,62.1,80.88,0],["Hindi","PH","MALE/FEMALE",9,15,3,35.0,35.0,51.0,2,1104,47.0,49.0,51.0,-1,1],["Hindi","SC","MALE/FEMALE",59,95,44,26.0,26.0,49.0,44,1097,38.0,40.0,42.0,79.33,1],["Hindi","ST","MALE/FEMALE",17,28,14,24.0,24.0,44.0,14,1099,36.0,38.0,40.0,61.67,1],["Nepali","GEN","MALE/FEMALE",8,13,14,47.0,52.0,66.0,12,1105,67.6,68.7,69.6,-1,0],["Nepali","OBC","MALE/FEMALE",1,2,2,46.0,46.0,46.0,2,1108,63.3,64.2,65.2,-1,0],["Nepali","PH","MALE/FEMALE",1,2,1,33.0,33.0,33.0,1,1109,45.0,47.0,49.0,-1,1],["Nepali","SC","MALE/FEMALE",4,7,3,35.0,35.0,36.0,3,1106,47.0,49.0,51.0,73.67,1],["Nepali","ST","MALE/FEMALE",1,2,2,44.0,46.0,46.0,2,1107,62.6,63.8,64.5,-1,0],["Urdu","GEN","FEMALE",16,26,27,42.0,43.0,46.0,26,1114,59.3,60.6,61.9,76.5,0],["Urdu","GEN","MALE/FEMALE",51,82,86,47.0,50.0,70.0,73,1110,66.2,67.5,68.6,75.0,0],["Urdu","OBC","FEMALE",3,5,6,38.0,39.0,39.0,6,1117,55.5,56.5,57.4,-1,0],["Urdu","OBC","MALE/FEMALE",7,12,13,40.0,43.0,46.0,13,1116,58.7,60.0,60.7,71.5,0]]},"math_910":{"name":"Mathematics (IX–X)","nameBn":"গণিত (IX–X)","icon":"∑","raw":"MATHEMATICS(GRAD)","vac":3733,"v16":5985,"called":6040,"freshers":4194,"cells":[["Bengali","EWS","FEMALE",97,156,11,23.0,23.0,32.0,11,1311,35.0,37.0,39.0,74.25,1],["Bengali","EWS","MALE/FEMALE",248,397,404,33.0,45.0,63.0,399,1295,59.8,61.5,63.4,75.67,0],["Bengali","GEN","FEMALE",503,805,888,57.0,59.0,63.0,752,1205,75.1,76.5,77.6,88.5,0],["Bengali","GEN","MALE/FEMALE",1284,2055,2236,64.0,67.0,80.0,925,1119,82.8,84.1,85.1,89.0,0],["Bengali","OBC","FEMALE",69,111,112,54.0,55.0,56.0,101,1325,70.4,71.8,73.0,84.75,0],["Bengali","OBC","MALE/FEMALE",174,279,330,60.0,61.0,63.0,295,1312,77.3,78.6,79.8,86.75,0],["Bengali","PH","FEMALE",30,48,9,24.0,24.0,38.0,9,1335,36.0,38.0,40.0,61.75,1],["Bengali","PH","MALE/FEMALE",75,120,120,39.0,46.0,63.0,104,1330,61.3,62.9,64.2,71.25,0],["Bengali","SC","FEMALE",206,330,342,38.0,43.0,50.0,304,1275,58.6,60.0,61.2,80.25,0],["Bengali","SC","MALE/FEMALE",521,834,906,51.0,55.0,63.0,686,1240,70.6,72.0,73.1,80.75,0],["Bengali","SC(PH)","MALE/FEMALE",24,39,4,26.0,26.0,36.0,4,1336,38.0,40.0,42.0,68.25,1],["Bengali","ST","MALE/FEMALE",149,239,143,20.0,20.0,57.0,133,1289,32.0,34.0,36.0,50.25,1],["English","GEN","MALE/FEMALE",1,2,4,64.0,69.0,69.0,2,1337,85.5,86.9,87.2,81.5,0],["English","SC","MALE/FEMALE",1,2,2,55.0,59.0,59.0,2,1338,75.3,76.5,77.4,74.0,0],["Hindi","GEN","FEMALE",32,52,62,37.0,40.0,46.0,56,1348,55.8,57.1,58.1,85.0,0],["Hindi","GEN","MALE/FEMALE",131,210,219,47.0,50.0,72.0,188,1339,66.1,67.5,68.7,76.75,0],["Hindi","OBC","MALE/FEMALE",18,29,31,30.0,33.0,46.0,28,1354,49.7,50.9,52.2,74.25,0],["Hindi","PH","MALE/FEMALE",8,13,4,24.0,24.0,42.0,4,1356,36.0,38.0,40.0,-1,1],["Hindi","SC","MALE/FEMALE",54,87,52,11.0,11.0,46.0,51,1351,23.0,25.0,27.0,67.0,1],["Hindi","ST","MALE/FEMALE",16,26,5,21.0,21.0,32.0,5,1353,33.0,35.0,37.0,-1,1],["Nepali","GEN","MALE/FEMALE",7,12,14,41.0,50.0,54.0,13,1357,65.4,66.6,67.6,75.25,0],["Nepali","OBC","MALE/FEMALE",1,2,2,28.0,38.0,38.0,2,1360,54.1,55.5,56.4,-1,0],["Nepali","SC","MALE/FEMALE",3,5,5,19.0,27.0,32.0,5,1358,42.9,44.0,45.2,-1,0],["Nepali","ST","MALE/FEMALE",1,2,2,38.0,40.0,40.0,2,1359,56.2,57.5,58.5,-1,0],["Telugu","GEN","MALE/FEMALE",1,2,2,25.0,59.0,59.0,1,1361,75.3,76.4,77.3,-1,0],["Urdu","GEN","FEMALE",14,23,23,33.0,34.0,39.0,23,1366,50.3,51.6,52.6,77.25,0],["Urdu","GEN","MALE/FEMALE",55,88,89,40.0,48.0,71.0,71,1362,62.5,64.0,65.6,77.25,0],["Urdu","OBC","FEMALE",3,5,5,32.0,32.0,32.0,5,1368,48.3,49.5,50.5,-1,0],["Urdu","OBC","MALE/FEMALE",7,12,14,34.0,35.0,39.0,13,1367,52.1,53.4,54.2,77.25,0]]},"nepali_910":{"name":"Nepali (IX–X)","nameBn":"নেপালি (IX–X)","icon":"ने","raw":"NEPALI(GRAD)","vac":15,"v16":26,"called":29,"freshers":27,"cells":[["Nepali","GEN","MALE/FEMALE",8,13,17,57.0,59.0,70.0,15,1370,76.1,77.2,78.3,-1,0],["Nepali","OBC","MALE/FEMALE",1,2,2,52.0,54.0,54.0,2,1373,70.5,71.6,72.5,-1,0],["Nepali","PH","MALE/FEMALE",1,2,1,43.0,43.0,43.0,1,1374,55.0,57.0,59.0,-1,1],["Nepali","SC","MALE/FEMALE",4,7,7,40.0,42.0,50.0,7,1371,58.1,59.3,60.1,-1,0],["Nepali","ST","MALE/FEMALE",1,2,2,54.0,56.0,56.0,2,1372,72.3,73.5,74.5,-1,0]]},"physical_sci_910":{"name":"Physical Science (IX–X)","nameBn":"ভৌতবিজ্ঞান (IX–X)","icon":"⚛️","raw":"PHYSICAL SCIENCE(GRAD)","vac":4044,"v16":6485,"called":6542,"freshers":3941,"cells":[["Bengali","EWS","MALE/FEMALE",297,476,295,27.0,27.0,62.0,294,1570,39.0,41.0,43.0,58.88,1],["Bengali","GEN","FEMALE",488,781,836,57.0,59.0,62.0,639,1479,74.5,75.9,77.0,78.71,0],["Bengali","GEN","MALE/FEMALE",1510,2416,2675,63.0,66.0,78.0,726,1376,82.1,83.4,84.5,79.75,0],["Bengali","OBC","FEMALE",67,108,156,53.0,54.0,56.0,144,1599,70.7,72.0,73.0,76.12,0],["Bengali","OBC","MALE/FEMALE",209,335,419,58.0,60.0,62.0,374,1582,75.9,77.2,78.2,76.1,0],["Bengali","PH","MALE/FEMALE",90,144,135,24.0,41.0,62.0,122,1605,56.5,57.9,59.8,51.84,0],["Bengali","SC","FEMALE",199,319,338,36.0,42.0,48.0,306,1553,56.9,58.4,59.7,70.25,0],["Bengali","SC","MALE/FEMALE",606,970,1061,49.0,53.0,62.0,822,1512,69.1,70.5,71.7,68.21,0],["Bengali","ST","MALE/FEMALE",174,279,98,20.0,20.0,60.0,84,1566,32.0,34.0,36.0,36.38,1],["English","EWS","MALE/FEMALE",1,2,2,32.0,36.0,36.0,2,1614,52.1,53.5,54.5,67.25,0],["English","GEN","MALE/FEMALE",2,4,5,61.0,66.0,70.0,4,1611,82.2,83.4,84.3,84.31,0],["English","SC","MALE/FEMALE",1,2,2,58.0,59.0,59.0,2,1612,75.9,77.1,77.7,69.91,0],["English","ST","MALE/FEMALE",1,2,2,42.0,51.0,51.0,2,1613,67.1,68.5,69.4,45.96,0],["Hindi","EWS","MALE/FEMALE",29,47,1,31.0,31.0,31.0,1,1630,43.0,45.0,47.0,58.33,1],["Hindi","GEN","FEMALE",27,44,46,40.0,41.0,44.0,43,1625,56.8,58.2,59.4,84.62,0],["Hindi","GEN","MALE/FEMALE",147,236,258,45.0,49.0,73.0,179,1615,65.1,66.4,67.7,71.88,0],["Hindi","OBC","MALE/FEMALE",21,34,33,27.0,36.0,44.0,29,1631,51.7,53.0,54.5,65.88,0],["Hindi","PH","MALE/FEMALE",9,15,2,34.0,34.0,37.0,2,1633,46.0,48.0,50.0,64.5,1],["Hindi","SC","MALE/FEMALE",62,100,38,15.0,15.0,44.0,33,1627,27.0,29.0,31.0,48.5,1],["Hindi","ST","MALE/FEMALE",18,29,5,32.0,32.0,44.0,5,1629,44.0,46.0,48.0,55.25,1],["Nepali","GEN","MALE/FEMALE",7,12,12,43.0,48.0,61.0,11,1634,64.7,66.0,66.7,-1,0],["Nepali","OBC","MALE/FEMALE",1,2,1,41.0,41.0,41.0,1,1637,53.0,55.0,57.0,-1,1],["Nepali","PH","MALE/FEMALE",1,2,1,28.0,28.0,28.0,1,1638,40.0,42.0,44.0,-1,1],["Nepali","SC","MALE/FEMALE",4,7,1,41.0,41.0,41.0,1,1635,53.0,55.0,57.0,-1,1],["Nepali","ST","MALE/FEMALE",1,2,2,41.0,42.0,42.0,2,1636,58.9,60.2,60.7,-1,0],["Telugu","GEN","MALE/FEMALE",1,2,2,37.0,46.0,46.0,2,1639,62.0,63.6,64.3,-1,0],["Urdu","GEN","FEMALE",16,26,26,25.0,28.0,35.0,26,1644,44.2,45.3,46.7,93.67,0],["Urdu","GEN","MALE/FEMALE",48,77,81,36.0,41.0,74.0,75,1640,56.6,57.8,59.2,66.71,0],["Urdu","OBC","MALE/FEMALE",7,12,9,31.0,32.0,35.0,9,1645,47.8,49.2,50.2,52.75,0]]},"telugu_910":{"name":"Telugu (IX–X)","nameBn":"তেলুগু (IX–X)","icon":"తె","raw":"TELUGU(GRAD)","vac":4,"v16":7,"called":6,"freshers":3,"cells":[["Telugu","GEN","MALE/FEMALE",3,5,5,63.0,70.0,77.0,2,1647,86.3,87.7,88.4,-1,0],["Telugu","SC","MALE/FEMALE",1,2,1,31.0,31.0,31.0,1,1648,43.0,45.0,47.0,-1,1]]},"urdu_910":{"name":"Urdu (IX–X)","nameBn":"উর্দু (IX–X)","icon":"اُ","raw":"URDU(GRAD)","vac":104,"v16":170,"called":210,"freshers":181,"cells":[["Bengali","GEN","MALE/FEMALE",19,31,32,54.0,62.0,73.0,29,1650,77.6,78.8,80.4,92.25,0],["Hindi","GEN","FEMALE",1,2,3,64.0,66.0,66.0,3,1653,82.8,84.0,84.5,-1,0],["Hindi","GEN","MALE/FEMALE",3,5,5,67.0,68.0,77.0,3,1652,85.5,86.5,87.2,-1,0],["Urdu","GEN","FEMALE",19,31,38,67.0,67.0,67.0,38,1658,83.1,84.4,85.5,93.25,0],["Urdu","GEN","MALE/FEMALE",49,79,84,68.0,68.0,79.0,60,1654,84.7,86.1,87.2,92.75,0],["Urdu","OBC","FEMALE",3,5,14,66.0,66.0,66.0,14,1662,83.9,85.2,85.7,-1,0],["Urdu","OBC","MALE/FEMALE",7,12,29,67.0,67.0,67.0,29,1660,84.7,86.0,86.7,91.5,0],["Urdu","PH","MALE/FEMALE",3,5,5,60.0,65.0,67.0,5,1663,80.6,82.0,83.1,-1,0]]}}};

// Official WBSSC XI-XII Phase-1 Counselling Schedule (Memo No. 2337/7028 A/CSSC/ESTT/2026 dated 08.12.2026 — 14 Subjects, 28 Slots)
const XI_XII_COUNSELLING_SCHEDULE = {"memoNo":"2337/7028 A/CSSC/ESTT/2026","memoDate":"08.12.2026","refMemo":"2326/7028A/CSSC/ESTT/2026 (04.12.2026)","commenceDate":"16.12.2026","endDate":"28.12.2026","intimationFrom":"10.12.2026","vacancyReleaseDate":"10.12.2026","website":"https://westbengalssc.com","venue":"DK-7/2, Sector-II, Saltlake, Kolkata-700091 (Near Anandalok Hospital)","mapsUrl":"https://www.google.com/maps/search/?api=1&query=DK-7%2F2+Sector-II+Saltlake+Kolkata+700091+Anandalok+Hospital","phase1SubjectsCount":14,"phase1SessionsCount":28,"slots":[["education","Education (PG)","English","2026-12-16","16.12.2026","9:00 AM",1],["education","Education (PG)","Hindi","2026-12-16","16.12.2026","9:00 AM",1],["education","Education (PG)","Urdu","2026-12-16","16.12.2026","9:00 AM",1],["education","Education (PG)","Bengali","2026-12-16","16.12.2026","9:00 AM",1],["education","Education (PG)","Bengali","2026-12-17","17.12.2026","9:00 AM",1],["education","Education (PG)","Bengali","2026-12-18","18.12.2026","9:00 AM",1],["sanskrit","Sanskrit (PG)","Hindi","2026-12-19","19.12.2026","9:00 AM",1],["sanskrit","Sanskrit (PG)","Bengali","2026-12-19","19.12.2026","9:00 AM",1],["sanskrit","Sanskrit (PG)","Bengali","2026-12-21","21.12.2026","10:00 AM",1],["agriculture","Agriculture (PG)","Bengali","2026-12-21","21.12.2026","10:00 AM",1],["anthropology","Anthropology (PG)","Bengali","2026-12-21","21.12.2026","10:00 AM",1],["home_science","Home Science (PG)","Bengali","2026-12-21","21.12.2026","10:00 AM",1],["music","Music (PG)","Bengali","2026-12-21","21.12.2026","10:00 AM",1],["psychology","Psychology (PG)","Bengali","2026-12-21","21.12.2026","10:00 AM",1],["psychology","Psychology (PG)","Hindi","2026-12-21","21.12.2026","10:00 AM",1],["statistics","Statistics (PG)","Bengali","2026-12-21","21.12.2026","10:00 AM",1],["agronomy","Agronomy (PG)","Bengali","2026-12-21","21.12.2026","10:00 AM",1],["physical_education","Physical Education (PG)","Bengali","2026-12-21","21.12.2026","10:00 AM",1],["environmental_studies","Environmental Studies (PG)","Bengali","2026-12-21","21.12.2026","10:00 AM",1],["environmental_studies","Environmental Studies (PG)","Hindi","2026-12-21","21.12.2026","10:00 AM",1],["home_mgmt_nursing","Home Management & Home Nursing (PG)","Bengali","2026-12-21","21.12.2026","10:00 AM",1],["home_mgmt_nursing","Home Management & Home Nursing (PG)","Hindi","2026-12-21","21.12.2026","10:00 AM",1],["philosophy","Philosophy (PG)","Hindi","2026-12-22","22.12.2026","9:00 AM",1],["philosophy","Philosophy (PG)","Bengali","2026-12-22","22.12.2026","9:00 AM",1],["philosophy","Philosophy (PG)","Bengali","2026-12-23","23.12.2026","9:00 AM",1],["philosophy","Philosophy (PG)","Bengali","2026-12-24","24.12.2026","9:00 AM",1],["bengali","Bengali (PG)","Bengali","2026-12-28","28.12.2026","9:00 AM",1],["bengali","Bengali (PG)","Hindi","2026-12-28","28.12.2026","9:00 AM",1]]};

// Official WBSSC IX-X Phase-1 Verification & Interview Schedule (Memo No. 2177/7028B/CSSC/ESTT/2026 dated 27.11.2026)
const IX_X_INTERVIEW_SCHEDULE = {"memoNo":"2177/7028B (27.11.2026) & 2342/7028B (08.12.2026)","memoDate":"08.12.2026","round1Memo":"2177/7028B/CSSC/ESTT/2026","round1Date":"27.11.2026","round1Intimation":"01.12.2026","round2Memo":"2342/7028 B/CSSC/ESTT/2026","round2Date":"08.12.2026","round2Intimation":"10.12.2026","refMemo":"1861/7028B/CSSC/ESTT/2026 (12.10.2026)","intimationFrom":"01.12.2026 (R1) · 10.12.2026 (R2)","website":"https://www.westbengalssc.com","phase1Note":"Round-1 (Bengali & Life Science, 08–23 Dec 2026, Memo 2177) & Round-2 (Physical Science, Math, English, History, Geography, Hindi & Nepali, 16 Dec 2026 – 06 Feb 2027, Memo 2342) across all 5 Regional SSC offices. Absence leads to automatic disqualification.","awaitedSubjects":["Urdu (IX–X)","Telugu (IX–X)"],"regions":{"1":{"code":"1","name":"Eastern Region","hq":"Purba Bardhaman","phone":"0342-2625596 / 0342-2624534","venue":"West Bengal Regional School Service Commission, Eastern Region, MBC Institute of Engineering & Technology Campus, Sadhanpur, Purba Bardhaman, Pin-713101, West Bengal"},"2":{"code":"2","name":"Northern Region","hq":"Malda","phone":"03512-278055 / 03512-278014","venue":"West Bengal Regional School Service Commission, Northern Region, Ground Floor, B.T. College Hostel, Malanchapally, P.O- Mokdumpur, PS: English Bazar, Dist.: Malda, Pin-732103, West Bengal"},"3":{"code":"3","name":"Southern Region","hq":"Kolkata","phone":"033-24851415","venue":"West Bengal Regional School Service Commission, Southern Region, 84 Sarat Bose Road, Kolkata, Pin-700026, West Bengal"},"4":{"code":"4","name":"Western Region","hq":"Bankura","phone":"03242-255895","venue":"West Bengal Regional School Service Commission, Western Region, Acharya Bhavan, P.O. - Machantala, Dist. - Bankura, Pin-722101, West Bengal (Near Bankura Head Post Office)"},"5":{"code":"5","name":"South-Eastern Region","hq":"Barasat","phone":"033-2584-1070 / 1060","venue":"West Bengal Regional School Service Commission, South Eastern Region, Zilla Parishad Bhavan (Annex Building), Rishi Bankim Sarani, Barasat, Dist. - North 24 Parganas, Pin-700124, West Bengal"}},"subjects":{"bengali_910":{"name":"Bengali (IX–X)","short":"Bengali","icon":"অ","round":1,"phase":"Round 1 · Published","memoNo":"2177/7028B/CSSC/ESTT/2026","intimationFrom":"01.12.2026","range":"08–15 Dec","status":"PUBLISHED","dates":{"1":["2026-12-08","2026-12-12","08.12.2026","12.12.2026"],"2":["2026-12-08","2026-12-15","08.12.2026","15.12.2026"],"3":["2026-12-08","2026-12-10","08.12.2026","10.12.2026"],"4":["2026-12-08","2026-12-12","08.12.2026","12.12.2026"],"5":["2026-12-08","2026-12-11","08.12.2026","11.12.2026"]}},"life_sci_910":{"name":"Life Science (IX–X)","short":"Life Sci","icon":"🧬","round":1,"phase":"Round 1 · Published","memoNo":"2177/7028B/CSSC/ESTT/2026","intimationFrom":"01.12.2026","range":"11–23 Dec","status":"PUBLISHED","dates":{"1":["2026-12-12","2026-12-18","12.12.2026","18.12.2026"],"2":["2026-12-16","2026-12-23","16.12.2026","23.12.2026"],"3":["2026-12-11","2026-12-15","11.12.2026","15.12.2026"],"4":["2026-12-14","2026-12-18","14.12.2026","18.12.2026"],"5":["2026-12-12","2026-12-16","12.12.2026","16.12.2026"]}},"physical_sci_910":{"name":"Physical Science (IX–X)","short":"Phy Sci","icon":"⚛️","round":2,"phase":"Round 2 · Published","memoNo":"2342/7028 B/CSSC/ESTT/2026","intimationFrom":"10.12.2026","range":"16 Dec–04 Jan","status":"PUBLISHED","dates":{"1":["2026-12-21","2026-12-29","21.12.2026","29.12.2026"],"2":["2026-12-24","2027-01-04","24.12.2026","04.01.2027"],"3":["2026-12-16","2026-12-19","16.12.2026","19.12.2026"],"4":["2026-12-21","2026-12-30","21.12.2026","30.12.2026"],"5":["2026-12-17","2026-12-22","17.12.2026","22.12.2026"]}},"geography_910":{"name":"Geography (IX–X)","short":"Geography","icon":"🗺️","round":2,"phase":"Round 2 · Published","memoNo":"2342/7028 B/CSSC/ESTT/2026","intimationFrom":"10.12.2026","range":"21 Dec–08 Jan","status":"PUBLISHED","dates":{"1":["2026-12-29","2026-12-31","29.12.2026","31.12.2026"],"2":["2027-01-05","2027-01-08","05.01.2027","08.01.2027"],"3":["2026-12-21","2026-12-22","21.12.2026","22.12.2026"],"4":["2026-12-31","2027-01-04","31.12.2026","04.01.2027"],"5":["2026-12-23","2026-12-28","23.12.2026","28.12.2026"]}},"history_910":{"name":"History (IX–X)","short":"History","icon":"🏛️","round":2,"phase":"Round 2 · Published","memoNo":"2342/7028 B/CSSC/ESTT/2026","intimationFrom":"10.12.2026","range":"23 Dec–15 Jan","status":"PUBLISHED","dates":{"1":["2027-01-04","2027-01-07","04.01.2027","07.01.2027"],"2":["2027-01-09","2027-01-15","09.01.2027","15.01.2027"],"3":["2026-12-23","2026-12-24","23.12.2026","24.12.2026"],"4":["2027-01-05","2027-01-07","05.01.2027","07.01.2027"],"5":["2026-12-29","2026-12-31","29.12.2026","31.12.2026"]}},"math_910":{"name":"Mathematics (IX–X)","short":"Math","icon":"∑","round":2,"phase":"Round 2 · Published","memoNo":"2342/7028 B/CSSC/ESTT/2026","intimationFrom":"10.12.2026","range":"26 Dec–27 Jan","status":"PUBLISHED","dates":{"1":["2027-01-07","2027-01-13","07.01.2027","13.01.2027"],"2":["2027-01-16","2027-01-27","16.01.2027","27.01.2027"],"3":["2026-12-26","2026-12-30","26.12.2026","30.12.2026"],"4":["2027-01-08","2027-01-14","08.01.2027","14.01.2027"],"5":["2027-01-04","2027-01-07","04.01.2027","07.01.2027"]}},"english_910":{"name":"English (IX–X)","short":"English","icon":"Aa","round":2,"phase":"Round 2 · Published","memoNo":"2342/7028 B/CSSC/ESTT/2026","intimationFrom":"10.12.2026","range":"31 Dec–05 Feb","status":"PUBLISHED","dates":{"1":["2027-01-13","2027-01-19","13.01.2027","19.01.2027"],"2":["2027-01-28","2027-02-05","28.01.2027","05.02.2027"],"3":["2026-12-31","2027-01-05","31.12.2026","05.01.2027"],"4":["2027-01-15","2027-01-20","15.01.2027","20.01.2027"],"5":["2027-01-08","2027-01-14","08.01.2027","14.01.2027"]}},"hindi_910":{"name":"Hindi (IX–X)","short":"Hindi","icon":"हि","round":2,"phase":"Round 2 · Published","memoNo":"2342/7028 B/CSSC/ESTT/2026","intimationFrom":"10.12.2026","range":"18 Dec–06 Feb","status":"PUBLISHED","dates":{"1":["2026-12-18","2026-12-21","18.12.2026","21.12.2026"],"2":["2027-02-06","2027-02-06","06.02.2027","06.02.2027"],"3":["2027-01-06","2027-01-06","06.01.2027","06.01.2027"],"4":["2027-01-07","2027-01-07","07.01.2027","07.01.2027"]}},"nepali_910":{"name":"Nepali (IX–X)","short":"Nepali","icon":"ने","round":2,"phase":"Round 2 · Published","memoNo":"2342/7028 B/CSSC/ESTT/2026","intimationFrom":"10.12.2026","range":"06 Feb 2027","status":"PUBLISHED","dates":{"2":["2027-02-06","2027-02-06","06.02.2027","06.02.2027"]}}}};
const FEEDBACK_SHEET = 'User_Feedback';
const AI_POLL_SHEET = 'AI_Interest_Poll';
const AI_PASS_SHEET = 'AI_Premium_Users';
const SUBSCRIBERS_SHEET = 'Notice_Subscribers';
const INTERVIEW_EXP_SHEET = 'Interview_Experiences';
const CANDIDATE_QUERIES_SHEET = 'Candidate_Queries';
const DEFAULT_GEMINI_MODEL = 'gemini-3.8-flash';
const ALLOWED_GEMINI_MODELS = ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-4-hydrogen', 'gemini-3.6-flash', 'gemini-3.1-flash-lite', 'gemini-3-flash-preview', 'gemini-2.5-flash-lite'];
const GEMINI_TTS_MODELS = ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts', 'gemini-2.5-flash-preview-tts'];
const ALLOWED_TTS_VOICES = ['Aoede', 'Sulafat', 'Kore', 'Charon', 'Puck', 'Zephyr', 'Fenrir', 'Leda', 'Callirrhoe'];

const CREATOR_PROFILE = {
  aiName: 'SUBHA AI',
  creatorName: 'Subhajit Das',
  creatorNameBn: 'শুভজিৎ দাস',
  qualification: 'M.Sc. (Physics), B.Ed.',
  designation: 'PGT (Physics), The Future Scholars Academy',
  location: 'Barasat, North 24 Parganas, West Bengal, India',
  email: 'subhajitdas722@gmail.com',
  whatsapp: '+91 8293425307',
  whatsappUrl: 'https://wa.me/918293425307',
  portalName: 'WBSSC 2nd SLST 2025 All-Subjects Result Intelligence Portal',
  slstStanding: {
    subject: 'Physics (PG)',
    medium: 'Bengali',
    rollNo: '522252600454',
    category: 'OBC (Male)',
    zone: 'Zone 5 — South-Eastern (HQ: Barasat)',
    totalMarks: 73.25,
    officialRosterRank: 'MF12-12 (#12 in OBC Male/Female Final Panel)',
    effectiveRankNote: 'Official SSC Roster #12 (Effective #9 if 3 GEN-Female multiranked OBC females ahead choose Girls schools)'
  }
};

// 100% Verified Official WBBSE Category-Wise Vacancy List (25 Sep 2026 — 12,445 Posts, 36 Subjects, 680 Cells)
// Reconciled against Official WBSSC Revised Final Panel & Waiting List (04 Dec 2026)
// Cell tuple: [Medium, Category, Gender, OfficialVac, PanelFilled, WL, MaxScore, MinScore]
const OFFICIAL_VACANCY_DATA = {"meta":{"totalVac":12445,"totalFilled":11520,"totalUnfilled":925,"zeroCandOmitted":347,"totalWL":13204,"subjectsCount":36,"activeSubjectsCount":33,"vacancyDate":"25 Sep 2026","panelDate":"04 Dec 2026"},"subjects":{"accountancy":{"name":"Accountancy (PG)","page":1,"offVac":178,"filled":104,"wl":36,"cells":[["Bengali","GEN","MALE/FEMALE",77,77,20,88.0,47.25],["Bengali","GEN","FEMALE",6,6,10,68.75,52.5],["Hindi","GEN","MALE/FEMALE",5,5,3,82.75,73.25],["Urdu","GEN","MALE/FEMALE",1,1,1,70.25,70.25],["Bengali","SC","MALE/FEMALE",33,4,0,41.5,36.25],["Bengali","SC","FEMALE",3,2,0,41.5,39.75],["Hindi","SC","MALE/FEMALE",3,3,1,62.75,54.25],["Urdu","SC","MALE/FEMALE",1,0,0,0,0],["Bengali","ST","MALE/FEMALE",9,0,0,0,0],["Bengali","ST","FEMALE",1,0,0,0,0],["Hindi","ST","MALE/FEMALE",1,1,0,51.0,51.0],["Bengali","OBC","MALE/FEMALE",11,4,0,46.75,40.0],["Bengali","OBC","FEMALE",1,0,0,0,0],["Hindi","OBC","MALE/FEMALE",1,1,1,63.5,63.5],["Bengali","PH","MALE/FEMALE",5,0,0,0,0],["Bengali","PH","FEMALE",1,0,0,0,0],["Bengali","SC(PH)","MALE/FEMALE",1,0,0,0,0],["Bengali","EWS","MALE/FEMALE",15,0,0,0,0],["Bengali","EWS","FEMALE",1,0,0,0,0],["Hindi","EWS","MALE/FEMALE",1,0,0,0,0],["Urdu","EWS","MALE/FEMALE",1,0,0,0,0]]},"agriculture":{"name":"Agriculture (PG)","page":1,"offVac":1,"filled":1,"wl":0,"cells":[["Bengali","SC","MALE/FEMALE",1,1,0,64.31,64.31]]},"agronomy":{"name":"Agronomy (PG)","page":2,"offVac":40,"filled":19,"wl":0,"cells":[["Bengali","GEN","MALE/FEMALE",20,19,0,81.75,36.88],["Bengali","SC","MALE/FEMALE",10,0,0,0,0],["Bengali","ST","MALE/FEMALE",2,0,0,0,0],["Bengali","OBC","MALE/FEMALE",3,0,0,0,0],["Bengali","PH","MALE/FEMALE",1,0,0,0,0],["Bengali","EWS","MALE/FEMALE",4,0,0,0,0]]},"anthropology":{"name":"Anthropology (PG)","page":2,"offVac":12,"filled":10,"wl":13,"cells":[["Bengali","GEN","MALE/FEMALE",3,3,0,91.5,90.25],["Bengali","GEN","FEMALE",3,3,4,91.5,90.25],["Bengali","SC","MALE/FEMALE",1,1,2,86.75,86.75],["Bengali","SC","FEMALE",1,1,4,82.0,82.0],["Bengali","ST","MALE/FEMALE",1,1,2,75.25,75.25],["Bengali","ST","FEMALE",1,1,1,75.25,75.25],["Bengali","EWS","MALE/FEMALE",1,0,0,0,0],["Bengali","EWS","FEMALE",1,0,0,0,0]]},"arabic":{"name":"Arabic (PG)","page":3,"offVac":31,"filled":30,"wl":24,"cells":[["Bengali","GEN","MALE/FEMALE",12,12,6,90.5,80.5],["Bengali","GEN","FEMALE",2,2,6,79.5,79.25],["Bengali","SC","MALE/FEMALE",6,6,4,64.5,48.25],["Bengali","SC","FEMALE",1,1,1,64.5,64.5],["Bengali","ST","MALE/FEMALE",2,2,0,46.0,40.75],["Bengali","ST","FEMALE",1,0,0,0,0],["Bengali","OBC","MALE/FEMALE",2,2,6,79.75,79.5],["Bengali","PH","MALE/FEMALE",1,1,1,74.67,74.67],["Bengali","EWS","MALE/FEMALE",3,3,0,72.25,43.75],["Bengali","EWS","FEMALE",1,1,0,72.25,72.25]]},"bengali":{"name":"Bengali (PG)","page":3,"offVac":390,"filled":389,"wl":598,"cells":[["Bengali","GEN","MALE/FEMALE",173,173,92,97.0,90.5],["Bengali","GEN","FEMALE",26,26,95,97.0,93.75],["Bengali","SC","MALE/FEMALE",72,72,105,90.5,87.0],["Bengali","SC","FEMALE",12,12,79,93.0,90.0],["Hindi","SC","MALE/FEMALE",1,1,1,60.75,60.75],["Urdu","SC","MALE/FEMALE",1,0,0,0,0],["Bengali","ST","MALE/FEMALE",20,20,27,87.75,83.25],["Bengali","ST","FEMALE",3,3,18,85.75,85.0],["Bengali","OBC","MALE/FEMALE",24,24,74,90.5,89.0],["Bengali","OBC","FEMALE",4,4,36,93.5,91.75],["Bengali","PH","MALE/FEMALE",10,10,9,89.75,83.0],["Bengali","PH","FEMALE",2,2,6,85.75,85.25],["Bengali","SC(PH)","MALE/FEMALE",3,3,2,80.25,75.25],["Bengali","EWS","MALE/FEMALE",34,34,31,89.25,78.5],["Bengali","EWS","FEMALE",5,5,23,85.0,80.75]]},"biological_science":{"name":"Biological Science (PG)","page":4,"offVac":916,"filled":902,"wl":1172,"cells":[["Bengali","GEN","MALE/FEMALE",407,407,208,97.5,82.5],["Bengali","GEN","FEMALE",44,44,208,96.25,87.67],["Hindi","GEN","MALE/FEMALE",7,7,3,87.0,83.0],["Hindi","GEN","FEMALE",1,1,5,87.0,87.0],["Urdu","GEN","MALE/FEMALE",4,4,3,82.67,75.0],["Urdu","GEN","FEMALE",1,1,4,76.5,76.5],["Bengali","SC","MALE/FEMALE",168,168,226,82.5,74.67],["Bengali","SC","FEMALE",20,20,151,87.5,80.33],["Hindi","SC","MALE/FEMALE",3,3,5,80.0,79.33],["Urdu","SC","MALE/FEMALE",2,0,0,0,0],["Urdu","SC","FEMALE",1,0,0,0,0],["Nepali","SC","MALE/FEMALE",1,1,1,73.67,73.67],["Bengali","ST","MALE/FEMALE",48,48,34,81.75,62.0],["Bengali","ST","FEMALE",5,5,28,78.0,74.0],["Hindi","ST","MALE/FEMALE",1,1,1,61.67,61.67],["Hindi","ST","FEMALE",1,1,3,61.67,61.67],["Urdu","ST","MALE/FEMALE",1,0,0,0,0],["Bengali","OBC","MALE/FEMALE",56,56,109,82.5,78.75],["Bengali","OBC","FEMALE",6,6,65,87.25,85.38],["Hindi","OBC","MALE/FEMALE",1,1,2,80.88,80.88],["Urdu","OBC","MALE/FEMALE",1,1,4,71.5,71.5],["Bengali","PH","MALE/FEMALE",24,24,16,82.0,65.25],["Bengali","PH","FEMALE",3,3,11,83.75,69.25],["Hindi","PH","MALE/FEMALE",1,0,0,0,0],["Bengali","SC(PH)","MALE/FEMALE",8,3,0,60.0,47.0],["Bengali","EWS","MALE/FEMALE",80,80,47,80.75,62.75],["Bengali","EWS","FEMALE",9,9,22,80.75,70.0],["Hindi","EWS","MALE/FEMALE",1,0,0,0,0],["Hindi","EWS","FEMALE",1,0,0,0,0],["Urdu","EWS","MALE/FEMALE",1,0,0,0,0],["English","GEN","MALE/FEMALE",2,2,1,84.75,82.25],["English","GEN","FEMALE",1,1,4,84.75,84.75],["English","SC","MALE/FEMALE",1,1,2,82.0,82.0],["English","SC","FEMALE",1,1,4,82.0,82.0],["English","ST","MALE/FEMALE",1,1,1,70.75,70.75],["English","ST","FEMALE",1,1,3,70.75,70.75],["English","EWS","MALE/FEMALE",1,1,1,62.0,62.0],["English","EWS","FEMALE",1,0,0,0,0]]},"chemistry":{"name":"Chemistry (PG)","page":5,"offVac":1183,"filled":1121,"wl":1012,"cells":[["Bengali","GEN","MALE/FEMALE",503,503,206,96.25,85.5],["Bengali","GEN","FEMALE",82,82,194,93.75,86.75],["Hindi","GEN","MALE/FEMALE",11,11,6,91.25,77.0],["Hindi","GEN","FEMALE",1,1,2,91.25,91.25],["Urdu","GEN","MALE/FEMALE",3,3,2,93.67,75.67],["Urdu","GEN","FEMALE",1,1,2,93.67,93.67],["English","GEN","MALE/FEMALE",2,2,2,85.0,83.88],["English","GEN","FEMALE",1,1,2,80.33,80.33],["Bengali","SC","MALE/FEMALE",205,205,213,85.5,74.67],["Bengali","SC","FEMALE",35,35,128,86.0,80.0],["Hindi","SC","MALE/FEMALE",6,6,2,68.0,56.75],["Hindi","SC","FEMALE",1,1,0,79.67,79.67],["Urdu","SC","MALE/FEMALE",2,0,0,0,0],["Urdu","SC","FEMALE",1,0,0,0,0],["English","SC","MALE/FEMALE",1,1,1,77.33,77.33],["English","SC","FEMALE",1,1,3,74.75,74.75],["Bengali","ST","MALE/FEMALE",59,24,0,75.5,46.25],["Bengali","ST","FEMALE",10,7,0,85.5,46.33],["Hindi","ST","MALE/FEMALE",2,1,0,55.25,55.25],["Urdu","ST","MALE/FEMALE",1,0,0,0,0],["Urdu","ST","FEMALE",1,0,0,0,0],["English","ST","MALE/FEMALE",1,1,1,54.67,54.67],["Bengali","OBC","MALE/FEMALE",70,70,163,85.5,81.33],["Bengali","OBC","FEMALE",12,12,65,86.5,83.5],["Hindi","OBC","MALE/FEMALE",2,2,3,72.75,72.75],["Bengali","PH","MALE/FEMALE",30,30,6,85.0,51.67],["Bengali","PH","FEMALE",5,1,0,84.0,84.0],["Hindi","PH","MALE/FEMALE",1,1,0,64.5,64.5],["Bengali","SC(PH)","MALE/FEMALE",10,0,0,0,0],["Bengali","SC(PH)","FEMALE",1,0,0,0,0],["Bengali","EWS","MALE/FEMALE",99,99,11,81.75,63.5],["Bengali","EWS","FEMALE",17,17,0,81.75,46.25],["Hindi","EWS","MALE/FEMALE",3,2,0,71.0,58.33],["Urdu","EWS","MALE/FEMALE",1,0,0,0,0],["Urdu","EWS","FEMALE",1,0,0,0,0],["English","EWS","MALE/FEMALE",1,1,0,67.25,67.25]]},"commerce":{"name":"Commerce (PG)","page":6,"offVac":622,"filled":403,"wl":155,"cells":[["Bengali","GEN","MALE/FEMALE",276,276,80,93.0,55.25],["Bengali","GEN","FEMALE",20,20,38,87.0,71.25],["Hindi","GEN","MALE/FEMALE",13,13,7,81.5,72.25],["Hindi","GEN","FEMALE",1,1,5,77.0,77.0],["Urdu","GEN","MALE/FEMALE",5,5,3,80.5,73.5],["Urdu","GEN","FEMALE",2,2,4,80.5,74.75],["Bengali","SC","MALE/FEMALE",113,33,0,54.75,34.25],["Bengali","SC","FEMALE",9,9,0,71.0,49.75],["Hindi","SC","MALE/FEMALE",6,6,5,66.0,58.75],["Hindi","SC","FEMALE",1,1,6,74.5,74.5],["Urdu","SC","MALE/FEMALE",3,0,0,0,0],["Urdu","SC","FEMALE",1,0,0,0,0],["English","SC","MALE/FEMALE",1,0,0,0,0],["Bengali","ST","MALE/FEMALE",32,1,0,45.0,45.0],["Bengali","ST","FEMALE",2,0,0,0,0],["Hindi","ST","MALE/FEMALE",2,2,2,68.5,61.75],["Hindi","ST","FEMALE",1,1,1,53.0,53.0],["Urdu","ST","MALE/FEMALE",1,0,0,0,0],["Urdu","ST","FEMALE",1,0,0,0,0],["Bengali","OBC","MALE/FEMALE",38,21,0,55.0,31.5],["Bengali","OBC","FEMALE",3,3,0,55.25,52.75],["Hindi","OBC","MALE/FEMALE",2,2,3,72.0,68.25],["Urdu","OBC","MALE/FEMALE",1,1,1,65.5,65.5],["Bengali","PH","MALE/FEMALE",16,2,0,50.0,42.67],["Bengali","PH","FEMALE",1,1,0,64.0,64.0],["Hindi","PH","MALE/FEMALE",1,1,0,44.67,44.67],["Bengali","SC(PH)","MALE/FEMALE",5,0,0,0,0],["Bengali","EWS","MALE/FEMALE",54,0,0,0,0],["Bengali","EWS","FEMALE",4,1,0,66.5,66.5],["Hindi","EWS","MALE/FEMALE",3,0,0,0,0],["Hindi","EWS","FEMALE",1,0,0,0,0],["Urdu","EWS","MALE/FEMALE",1,0,0,0,0],["Urdu","EWS","FEMALE",1,0,0,0,0],["Telugu","SC","MALE/FEMALE",1,1,0,59.5,59.5]]},"computer_application":{"name":"Computer Application (PG)","page":7,"offVac":257,"filled":228,"wl":159,"cells":[["Bengali","GEN","MALE/FEMALE",94,94,24,93.0,69.75],["Bengali","GEN","FEMALE",33,33,44,91.0,66.75],["Hindi","GEN","MALE/FEMALE",1,1,0,63.0,63.0],["Bengali","SC","MALE/FEMALE",40,40,32,69.5,52.75],["Bengali","SC","FEMALE",15,15,7,60.0,44.75],["Hindi","SC","MALE/FEMALE",1,1,1,54.75,54.75],["Hindi","SC","FEMALE",1,1,1,52.25,52.25],["Urdu","SC","MALE/FEMALE",1,0,0,0,0],["Urdu","SC","FEMALE",1,0,0,0,0],["Bengali","ST","MALE/FEMALE",11,2,0,52.0,42.75],["Bengali","ST","FEMALE",4,0,0,0,0],["Bengali","OBC","MALE/FEMALE",14,14,31,69.5,65.5],["Bengali","OBC","FEMALE",6,6,19,66.5,64.0],["Bengali","PH","MALE/FEMALE",6,6,0,59.0,45.0],["Bengali","PH","FEMALE",2,1,0,45.0,45.0],["Bengali","SC(PH)","MALE/FEMALE",1,0,0,0,0],["Bengali","EWS","MALE/FEMALE",19,13,0,68.5,41.5],["Bengali","EWS","FEMALE",7,1,0,41.5,41.5]]},"computer_science":{"name":"Computer Science (PG)","page":7,"offVac":202,"filled":183,"wl":141,"cells":[["Bengali","GEN","MALE/FEMALE",76,76,24,96.0,78.0],["Bengali","GEN","FEMALE",20,20,39,89.75,78.5],["Hindi","GEN","MALE/FEMALE",1,1,0,74.75,74.75],["Urdu","GEN","MALE/FEMALE",1,1,2,77.5,77.5],["Bengali","SC","MALE/FEMALE",35,35,28,77.75,63.0],["Bengali","SC","FEMALE",10,10,14,78.25,58.75],["Hindi","SC","MALE/FEMALE",1,0,0,0,0],["Hindi","SC","FEMALE",1,1,0,52.0,52.0],["Urdu","SC","MALE/FEMALE",1,0,0,0,0],["Bengali","ST","MALE/FEMALE",9,8,0,72.75,43.5],["Bengali","ST","FEMALE",2,0,0,0,0],["Hindi","ST","MALE/FEMALE",1,0,0,0,0],["Bengali","OBC","MALE/FEMALE",12,12,22,77.75,72.25],["Bengali","OBC","FEMALE",3,3,11,73.25,72.0],["Bengali","PH","MALE/FEMALE",5,5,1,61.33,50.0],["Bengali","PH","FEMALE",1,0,0,0,0],["Bengali","SC(PH)","MALE/FEMALE",1,0,0,0,0],["Bengali","EWS","MALE/FEMALE",17,11,0,76.5,48.5],["Bengali","EWS","FEMALE",4,0,0,0,0],["Hindi","EWS","MALE/FEMALE",1,0,0,0,0]]},"economics":{"name":"Economics (PG)","page":8,"offVac":506,"filled":376,"wl":222,"cells":[["Bengali","GEN","MALE/FEMALE",199,199,83,96.75,73.75],["Bengali","GEN","FEMALE",33,33,91,96.75,82.0],["Hindi","GEN","MALE/FEMALE",17,17,12,94.67,79.0],["Hindi","GEN","FEMALE",1,1,5,94.0,94.0],["Urdu","GEN","MALE/FEMALE",5,5,2,89.0,76.75],["Nepali","GEN","MALE/FEMALE",1,1,1,81.0,81.0],["Bengali","SC","MALE/FEMALE",80,40,0,73.5,39.25],["Bengali","SC","FEMALE",16,16,0,74.25,57.67],["Hindi","SC","MALE/FEMALE",9,9,0,77.75,39.75],["Hindi","SC","FEMALE",1,1,0,79.75,79.75],["Urdu","SC","MALE/FEMALE",3,0,0,0,0],["Nepali","SC","MALE/FEMALE",1,1,1,78.33,78.33],["Bengali","ST","MALE/FEMALE",23,2,0,70.25,59.25],["Bengali","ST","FEMALE",4,2,0,70.25,59.25],["Hindi","ST","MALE/FEMALE",2,2,1,67.0,61.0],["Urdu","ST","MALE/FEMALE",1,0,0,0,0],["Bengali","OBC","MALE/FEMALE",28,28,15,72.5,61.67],["Bengali","OBC","FEMALE",5,5,7,82.0,78.25],["Hindi","OBC","MALE/FEMALE",3,3,3,79.67,71.0],["Urdu","OBC","MALE/FEMALE",1,1,1,70.75,70.75],["Bengali","PH","MALE/FEMALE",12,4,0,64.5,52.75],["Bengali","PH","FEMALE",2,2,0,75.75,52.75],["Hindi","PH","MALE/FEMALE",1,1,0,52.63,52.63],["Urdu","PH","MALE/FEMALE",1,0,0,0,0],["Bengali","SC(PH)","MALE/FEMALE",4,0,0,0,0],["Bengali","EWS","MALE/FEMALE",39,2,0,64.5,50.25],["Bengali","EWS","FEMALE",7,1,0,50.25,50.25],["Hindi","EWS","MALE/FEMALE",4,0,0,0,0],["Hindi","EWS","FEMALE",1,0,0,0,0],["Urdu","EWS","MALE/FEMALE",1,0,0,0,0],["Nepali","EWS","MALE/FEMALE",1,0,0,0,0]]},"education":{"name":"Education (PG)","page":9,"offVac":1145,"filled":1130,"wl":1779,"cells":[["Bengali","GEN","MALE/FEMALE",490,490,305,85.5,72.5],["Bengali","GEN","FEMALE",79,79,321,84.0,77.0],["Hindi","GEN","MALE/FEMALE",10,10,5,88.25,71.5],["Hindi","GEN","FEMALE",3,3,5,88.25,79.25],["Urdu","GEN","MALE/FEMALE",5,5,4,79.5,67.5],["Urdu","GEN","FEMALE",4,4,7,79.5,64.75],["Bengali","SC","MALE/FEMALE",195,195,341,72.5,67.25],["Bengali","SC","FEMALE",33,33,178,77.0,73.38],["Hindi","SC","MALE/FEMALE",6,6,8,70.5,59.25],["Hindi","SC","FEMALE",1,1,3,67.25,67.25],["Urdu","SC","MALE/FEMALE",3,0,0,0,0],["Urdu","SC","FEMALE",2,0,0,0,0],["English","SC","MALE/FEMALE",1,1,1,61.5,61.5],["Bengali","ST","MALE/FEMALE",56,56,60,72.5,62.38],["Bengali","ST","FEMALE",10,10,51,73.0,64.63],["Hindi","ST","FEMALE",1,1,2,59.38,59.38],["Urdu","ST","MALE/FEMALE",1,0,0,0,0],["Urdu","ST","FEMALE",1,0,0,0,0],["Bengali","OBC","MALE/FEMALE",67,67,245,72.5,69.75],["Bengali","OBC","FEMALE",11,11,110,76.75,75.0],["Hindi","OBC","MALE/FEMALE",2,2,2,64.0,63.5],["Urdu","OBC","MALE/FEMALE",1,1,6,65.25,65.25],["Bengali","PH","MALE/FEMALE",29,29,30,72.5,63.75],["Bengali","PH","FEMALE",5,5,15,72.0,64.0],["Hindi","PH","MALE/FEMALE",1,0,0,0,0],["Urdu","PH","MALE/FEMALE",1,0,0,0,0],["Bengali","SC(PH)","MALE/FEMALE",9,9,12,63.5,55.5],["Bengali","SC(PH)","FEMALE",1,1,2,63.5,63.5],["Bengali","EWS","MALE/FEMALE",95,95,46,72.0,58.0],["Bengali","EWS","FEMALE",16,16,20,75.75,63.0],["Hindi","EWS","MALE/FEMALE",2,0,0,0,0],["Hindi","EWS","FEMALE",1,0,0,0,0],["Urdu","EWS","MALE/FEMALE",1,0,0,0,0],["Urdu","EWS","FEMALE",1,0,0,0,0],["Oriya","SC","MALE/FEMALE",1,0,0,0,0]]},"english":{"name":"English (PG)","page":10,"offVac":594,"filled":583,"wl":857,"cells":[["Bengali","GEN","MALE/FEMALE",247,247,171,98.75,93.5],["Bengali","GEN","FEMALE",35,35,124,98.75,96.0],["Hindi","GEN","MALE/FEMALE",9,9,8,96.5,93.0],["Hindi","GEN","FEMALE",1,1,8,96.5,96.5],["Urdu","GEN","MALE/FEMALE",4,4,2,96.5,94.5],["Urdu","GEN","FEMALE",2,2,4,96.25,93.0],["Nepali","GEN","MALE/FEMALE",1,1,1,92.0,92.0],["Bengali","SC","MALE/FEMALE",104,104,151,93.5,90.0],["Bengali","SC","FEMALE",17,17,78,95.5,93.25],["Hindi","SC","MALE/FEMALE",5,5,6,93.0,85.5],["Hindi","SC","FEMALE",1,1,6,93.25,93.25],["Urdu","SC","MALE/FEMALE",2,0,0,0,0],["Urdu","SC","FEMALE",1,0,0,0,0],["Nepali","SC","MALE/FEMALE",1,1,1,88.0,88.0],["Bengali","ST","MALE/FEMALE",29,29,25,93.5,86.0],["Bengali","ST","FEMALE",4,4,18,92.13,89.25],["Hindi","ST","MALE/FEMALE",1,1,2,92.25,92.25],["Hindi","ST","FEMALE",1,1,4,92.25,92.25],["Urdu","ST","MALE/FEMALE",1,0,0,0,0],["Urdu","ST","FEMALE",1,0,0,0,0],["Bengali","OBC","MALE/FEMALE",34,34,95,94.0,93.0],["Bengali","OBC","FEMALE",6,6,50,96.0,95.0],["Hindi","OBC","MALE/FEMALE",2,2,10,92.75,92.0],["Bengali","PH","MALE/FEMALE",15,15,10,93.5,87.0],["Bengali","PH","FEMALE",3,3,7,91.0,82.75],["Hindi","PH","MALE/FEMALE",1,1,1,72.75,72.75],["Bengali","SC(PH)","MALE/FEMALE",4,4,5,86.0,76.5],["Bengali","EWS","MALE/FEMALE",49,49,44,93.5,81.75],["Bengali","EWS","FEMALE",7,7,26,89.0,84.5],["Hindi","EWS","MALE/FEMALE",2,0,0,0,0],["Hindi","EWS","FEMALE",1,0,0,0,0],["Urdu","EWS","MALE/FEMALE",1,0,0,0,0],["Urdu","EWS","FEMALE",1,0,0,0,0],["Nepali","EWS","MALE/FEMALE",1,0,0,0,0]]},"environmental_studies":{"name":"Environmental Studies (PG)","page":10,"offVac":43,"filled":40,"wl":45,"cells":[["Bengali","GEN","MALE/FEMALE",17,17,10,95.25,83.5],["Bengali","GEN","FEMALE",1,1,8,95.25,95.25],["Bengali","SC","MALE/FEMALE",9,9,12,83.0,79.5],["Bengali","SC","FEMALE",1,1,5,81.75,81.75],["Hindi","SC","MALE/FEMALE",1,1,1,69.0,69.0],["Urdu","SC","MALE/FEMALE",1,0,0,0,0],["Urdu","SC","FEMALE",1,0,0,0,0],["Nepali","SC","MALE/FEMALE",1,0,0,0,0],["Bengali","ST","MALE/FEMALE",2,2,2,81.25,77.0],["Bengali","OBC","MALE/FEMALE",3,3,3,81.75,79.5],["Bengali","PH","MALE/FEMALE",1,1,0,71.33,71.33],["Bengali","EWS","MALE/FEMALE",4,4,3,79.25,71.67],["Bengali","EWS","FEMALE",1,1,1,73.5,73.5]]},"geography":{"name":"Geography (PG)","page":11,"offVac":463,"filled":455,"wl":676,"cells":[["Bengali","GEN","MALE/FEMALE",191,191,86,96.5,87.88],["Bengali","GEN","FEMALE",30,30,96,95.0,90.5],["Hindi","GEN","MALE/FEMALE",5,5,2,90.75,84.67],["Hindi","GEN","FEMALE",3,3,6,86.25,84.33],["Urdu","GEN","MALE/FEMALE",4,4,2,92.33,84.25],["Urdu","GEN","FEMALE",1,1,3,85.0,85.0],["Nepali","GEN","MALE/FEMALE",1,1,1,86.33,86.33],["Bengali","SC","MALE/FEMALE",79,79,147,87.75,83.5],["Bengali","SC","FEMALE",14,14,67,90.5,86.0],["Hindi","SC","MALE/FEMALE",3,3,3,83.25,78.0],["Hindi","SC","FEMALE",1,1,3,78.67,78.67],["Urdu","SC","MALE/FEMALE",2,0,0,0,0],["Urdu","SC","FEMALE",1,0,0,0,0],["Nepali","SC","MALE/FEMALE",1,1,1,75.0,75.0],["Bengali","ST","MALE/FEMALE",22,22,28,87.25,81.0],["Bengali","ST","FEMALE",4,4,19,87.25,84.5],["Hindi","ST","MALE/FEMALE",1,1,3,84.33,84.33],["Hindi","ST","FEMALE",1,1,5,84.0,84.0],["Urdu","ST","MALE/FEMALE",1,0,0,0,0],["Bengali","OBC","MALE/FEMALE",27,27,88,87.75,86.0],["Bengali","OBC","FEMALE",5,5,47,90.25,88.25],["Hindi","OBC","MALE/FEMALE",1,1,1,79.33,79.33],["Urdu","OBC","MALE/FEMALE",1,1,2,82.5,82.5],["Bengali","PH","MALE/FEMALE",11,11,8,86.75,82.5],["Bengali","PH","FEMALE",2,2,4,86.5,83.5],["Bengali","SC(PH)","MALE/FEMALE",3,3,5,82.25,77.75],["Bengali","EWS","MALE/FEMALE",37,37,30,84.0,78.25],["Bengali","EWS","FEMALE",7,7,19,82.25,79.0],["Hindi","EWS","MALE/FEMALE",1,0,0,0,0],["Hindi","EWS","FEMALE",1,0,0,0,0],["Urdu","EWS","MALE/FEMALE",1,0,0,0,0],["Nepali","EWS","MALE/FEMALE",1,0,0,0,0]]},"hindi":{"name":"Hindi (PG)","page":11,"offVac":33,"filled":31,"wl":33,"cells":[["Bengali","GEN","MALE/FEMALE",3,3,1,80.5,76.0],["Hindi","GEN","MALE/FEMALE",9,9,3,94.5,89.25],["Hindi","GEN","FEMALE",3,3,6,92.5,91.0],["Bengali","SC","MALE/FEMALE",1,1,0,61.25,61.25],["Hindi","SC","MALE/FEMALE",6,6,7,89.25,83.5],["Hindi","SC","FEMALE",1,1,5,87.75,87.75],["Bengali","ST","MALE/FEMALE",1,0,0,0,0],["Hindi","ST","MALE/FEMALE",1,1,2,81.75,81.75],["Hindi","ST","FEMALE",1,1,3,80.25,80.25],["Hindi","OBC","MALE/FEMALE",2,2,3,88.0,86.25],["Hindi","PH","MALE/FEMALE",1,1,1,69.75,69.75],["Bengali","EWS","MALE/FEMALE",1,0,0,0,0],["Hindi","EWS","MALE/FEMALE",2,2,1,62.25,61.0],["Hindi","EWS","FEMALE",1,1,1,62.25,62.25]]},"history":{"name":"History (PG)","page":12,"offVac":572,"filled":558,"wl":717,"cells":[["Bengali","GEN","MALE/FEMALE",222,222,80,98.75,93.5],["Bengali","GEN","FEMALE",46,46,98,98.0,94.5],["Hindi","GEN","MALE/FEMALE",13,13,6,96.67,89.0],["Hindi","GEN","FEMALE",2,2,10,96.67,93.5],["Urdu","GEN","MALE/FEMALE",5,5,2,95.0,88.0],["Urdu","GEN","FEMALE",1,1,4,86.5,86.5],["Nepali","GEN","MALE/FEMALE",1,1,1,79.5,79.5],["Bengali","SC","MALE/FEMALE",91,91,149,93.33,90.0],["Bengali","SC","FEMALE",20,20,74,94.25,90.75],["Hindi","SC","MALE/FEMALE",6,6,7,86.5,79.75],["Hindi","SC","FEMALE",1,1,8,91.0,91.0],["Urdu","SC","MALE/FEMALE",3,0,0,0,0],["Urdu","SC","FEMALE",1,0,0,0,0],["Nepali","SC","MALE/FEMALE",1,1,1,65.0,65.0],["Bengali","ST","MALE/FEMALE",26,26,26,93.0,87.0],["Bengali","ST","FEMALE",5,5,20,93.0,88.25],["Hindi","ST","MALE/FEMALE",2,2,3,86.0,85.0],["Hindi","ST","FEMALE",1,1,6,86.0,86.0],["Urdu","ST","MALE/FEMALE",1,0,0,0,0],["Urdu","ST","FEMALE",1,0,0,0,0],["Bengali","OBC","MALE/FEMALE",31,31,85,93.25,91.5],["Bengali","OBC","FEMALE",7,7,35,94.25,92.75],["Hindi","OBC","MALE/FEMALE",2,2,6,88.5,86.0],["Urdu","OBC","MALE/FEMALE",1,1,4,86.75,86.75],["Bengali","PH","MALE/FEMALE",13,13,15,91.75,88.0],["Bengali","PH","FEMALE",3,3,8,94.0,85.25],["Hindi","PH","MALE/FEMALE",1,1,1,69.33,69.33],["Bengali","SC(PH)","MALE/FEMALE",4,4,4,85.0,84.0],["Bengali","SC(PH)","FEMALE",1,1,3,78.25,78.25],["Bengali","EWS","MALE/FEMALE",43,43,39,92.25,81.5],["Bengali","EWS","FEMALE",9,9,22,86.0,81.25],["Hindi","EWS","MALE/FEMALE",3,0,0,0,0],["Hindi","EWS","FEMALE",1,0,0,0,0],["Urdu","EWS","MALE/FEMALE",1,0,0,0,0],["Urdu","EWS","FEMALE",1,0,0,0,0],["Nepali","EWS","MALE/FEMALE",1,0,0,0,0],["Oriya","SC","MALE/FEMALE",1,0,0,0,0]]},"home_mgmt_nursing":{"name":"Home Management & Home Nursing (PG)","page":13,"offVac":79,"filled":68,"wl":80,"cells":[["Bengali","GEN","MALE/FEMALE",22,22,6,92.25,82.75],["Bengali","GEN","FEMALE",15,15,27,92.25,86.25],["Bengali","SC","MALE/FEMALE",9,9,14,81.5,68.75],["Bengali","SC","FEMALE",7,7,14,85.75,80.25],["Hindi","SC","MALE/FEMALE",1,1,0,58.25,58.25],["Hindi","SC","FEMALE",1,1,0,58.25,58.25],["Urdu","SC","MALE/FEMALE",1,0,0,0,0],["Urdu","SC","FEMALE",1,0,0,0,0],["Bengali","ST","MALE/FEMALE",3,1,0,59.5,59.5],["Bengali","ST","FEMALE",2,1,0,59.5,59.5],["Bengali","OBC","MALE/FEMALE",3,3,9,80.5,76.75],["Bengali","OBC","FEMALE",3,3,10,84.25,77.0],["Bengali","PH","MALE/FEMALE",2,2,0,70.75,65.0],["Bengali","PH","FEMALE",1,1,0,65.0,65.0],["Bengali","EWS","MALE/FEMALE",5,1,0,73.0,73.0],["Bengali","EWS","FEMALE",3,1,0,73.0,73.0]]},"home_science":{"name":"Home Science (PG)","page":13,"offVac":1,"filled":1,"wl":1,"cells":[["Bengali","SC","MALE/FEMALE",1,1,1,63.0,63.0]]},"mathematics":{"name":"Mathematics (PG)","page":14,"offVac":782,"filled":765,"wl":911,"cells":[["Bengali","GEN","MALE/FEMALE",317,317,203,98.25,89.0],["Bengali","GEN","FEMALE",62,62,130,97.75,88.5],["Hindi","GEN","MALE/FEMALE",8,8,4,85.0,76.75],["Hindi","GEN","FEMALE",1,1,1,85.0,85.0],["Urdu","GEN","MALE/FEMALE",4,4,2,84.25,77.25],["Urdu","GEN","FEMALE",1,1,3,77.25,77.25],["Nepali","GEN","MALE/FEMALE",1,1,1,75.25,75.25],["Bengali","SC","MALE/FEMALE",130,130,142,88.5,80.75],["Bengali","SC","FEMALE",26,26,81,88.0,80.25],["Hindi","SC","MALE/FEMALE",5,5,5,75.0,67.0],["Hindi","SC","FEMALE",1,1,4,75.0,75.0],["Urdu","SC","MALE/FEMALE",2,0,0,0,0],["Urdu","SC","FEMALE",1,0,0,0,0],["Nepali","SC","MALE/FEMALE",1,0,0,0,0],["Bengali","ST","MALE/FEMALE",37,37,19,75.0,50.25],["Bengali","ST","FEMALE",7,7,9,75.0,61.0],["Hindi","ST","MALE/FEMALE",1,0,0,0,0],["Urdu","ST","MALE/FEMALE",1,0,0,0,0],["Bengali","OBC","MALE/FEMALE",44,44,160,89.0,86.75],["Bengali","OBC","FEMALE",9,9,41,88.0,84.75],["Hindi","OBC","MALE/FEMALE",2,2,4,76.5,74.25],["Urdu","OBC","MALE/FEMALE",1,1,3,77.25,77.25],["Bengali","PH","MALE/FEMALE",19,19,11,87.0,71.25],["Bengali","PH","FEMALE",4,4,6,84.0,61.75],["Hindi","PH","MALE/FEMALE",1,0,0,0,0],["Bengali","SC(PH)","MALE/FEMALE",6,2,0,70.67,68.25],["Bengali","SC(PH)","FEMALE",1,0,0,0,0],["Bengali","EWS","MALE/FEMALE",62,62,42,86.0,75.67],["Bengali","EWS","FEMALE",12,12,27,81.25,74.25],["Hindi","EWS","MALE/FEMALE",2,1,0,56.5,56.5],["Hindi","EWS","FEMALE",1,0,0,0,0],["Urdu","EWS","MALE/FEMALE",1,0,0,0,0],["Urdu","EWS","FEMALE",1,0,0,0,0],["Nepali","EWS","MALE/FEMALE",1,0,0,0,0],["English","GEN","MALE/FEMALE",3,3,2,85.5,81.5],["English","GEN","FEMALE",1,1,4,81.5,81.5],["English","SC","MALE/FEMALE",1,1,2,74.0,74.0],["English","SC","FEMALE",1,1,3,74.0,74.0],["English","ST","MALE/FEMALE",1,1,0,68.0,68.0],["English","EWS","MALE/FEMALE",1,1,0,63.0,63.0],["English","EWS","FEMALE",1,1,2,63.0,63.0]]},"music":{"name":"Music (PG)","page":15,"offVac":32,"filled":31,"wl":47,"cells":[["Bengali","GEN","MALE/FEMALE",5,5,0,93.0,87.0],["Bengali","GEN","FEMALE",9,9,15,93.0,81.5],["Bengali","SC","MALE/FEMALE",3,3,5,86.25,77.0],["Bengali","SC","FEMALE",5,5,11,77.0,72.25],["Bengali","ST","MALE/FEMALE",1,1,1,70.0,70.0],["Bengali","ST","FEMALE",1,1,3,70.0,70.0],["Bengali","OBC","MALE/FEMALE",1,1,4,80.25,80.25],["Bengali","OBC","FEMALE",2,2,6,80.25,75.0],["Bengali","PH","MALE/FEMALE",1,1,0,75.5,75.5],["Bengali","PH","FEMALE",1,1,2,72.0,72.0],["Bengali","EWS","MALE/FEMALE",1,1,0,71.25,71.25],["Bengali","EWS","FEMALE",2,1,0,71.25,71.25]]},"nepali":{"name":"Nepali (PG)","page":15,"offVac":1,"filled":0,"wl":0,"cells":[["Nepali","SC","MALE/FEMALE",1,0,0,0,0]]},"nutrition":{"name":"Nutrition (PG)","page":16,"offVac":270,"filled":262,"wl":333,"cells":[["Bengali","GEN","MALE/FEMALE",112,112,47,97.75,86.5],["Bengali","GEN","FEMALE",23,23,86,97.75,93.5],["Hindi","GEN","FEMALE",1,1,1,75.0,75.0],["Bengali","SC","MALE/FEMALE",47,47,56,86.0,76.0],["Bengali","SC","FEMALE",11,11,62,93.5,89.5],["Hindi","SC","FEMALE",1,0,0,0,0],["Urdu","SC","MALE/FEMALE",1,0,0,0,0],["Urdu","SC","FEMALE",1,0,0,0,0],["Bengali","ST","MALE/FEMALE",13,13,3,81.5,61.75],["Bengali","ST","FEMALE",3,3,3,89.25,77.0],["Bengali","OBC","MALE/FEMALE",16,16,34,85.75,81.0],["Bengali","OBC","FEMALE",3,3,34,92.0,90.25],["Bengali","PH","MALE/FEMALE",7,7,5,84.0,71.67],["Bengali","PH","FEMALE",2,2,2,84.0,78.5],["Bengali","SC(PH)","MALE/FEMALE",2,0,0,0,0],["Bengali","EWS","MALE/FEMALE",22,19,0,83.5,59.5],["Bengali","EWS","FEMALE",5,5,0,80.5,76.0]]},"persian":{"name":"Persian (PG)","page":16,"offVac":1,"filled":0,"wl":0,"cells":[["Urdu","SC","MALE/FEMALE",1,0,0,0,0]]},"philosophy":{"name":"Philosophy (PG)","page":17,"offVac":1158,"filled":1083,"wl":1334,"cells":[["Bengali","GEN","MALE/FEMALE",497,497,215,97.0,77.0],["Bengali","GEN","FEMALE",81,81,227,94.0,84.0],["Hindi","GEN","MALE/FEMALE",14,14,6,76.0,45.0],["Hindi","GEN","FEMALE",1,1,2,65.75,65.75],["Urdu","GEN","MALE/FEMALE",1,0,0,0,0],["Urdu","GEN","FEMALE",1,0,0,0,0],["Bengali","SC","MALE/FEMALE",201,201,299,77.0,68.25],["Bengali","SC","FEMALE",35,35,173,83.75,76.5],["Hindi","SC","MALE/FEMALE",7,0,0,0,0],["Hindi","SC","FEMALE",1,0,0,0,0],["Urdu","SC","MALE/FEMALE",1,0,0,0,0],["Urdu","SC","FEMALE",1,0,0,0,0],["Nepali","SC","MALE/FEMALE",1,0,0,0,0],["Bengali","ST","MALE/FEMALE",54,54,50,76.88,60.5],["Bengali","ST","FEMALE",9,9,46,81.25,70.75],["Hindi","ST","MALE/FEMALE",2,2,0,44.0,41.0],["Hindi","ST","FEMALE",1,0,0,0,0],["Urdu","ST","MALE/FEMALE",1,0,0,0,0],["Bengali","OBC","MALE/FEMALE",69,69,190,76.75,73.0],["Bengali","OBC","FEMALE",12,12,95,83.75,81.0],["Hindi","OBC","MALE/FEMALE",3,2,0,38.5,35.25],["Bengali","PH","MALE/FEMALE",29,29,19,76.5,59.0],["Bengali","PH","FEMALE",5,5,12,77.25,70.13],["Hindi","PH","MALE/FEMALE",1,0,0,0,0],["Bengali","SC(PH)","MALE/FEMALE",9,9,0,57.5,36.5],["Bengali","SC(PH)","FEMALE",1,1,0,48.75,48.75],["Bengali","EWS","MALE/FEMALE",97,47,0,75.5,43.5],["Bengali","EWS","FEMALE",17,15,0,83.75,43.5],["Hindi","EWS","MALE/FEMALE",3,0,0,0,0],["Hindi","EWS","FEMALE",1,0,0,0,0],["Urdu","EWS","MALE/FEMALE",1,0,0,0,0],["Urdu","EWS","FEMALE",1,0,0,0,0]]},"physical_education":{"name":"Physical Education (PG)","page":17,"offVac":16,"filled":16,"wl":8,"cells":[["Bengali","GEN","MALE/FEMALE",7,7,1,72.75,68.13],["Bengali","SC","MALE/FEMALE",4,4,3,68.5,66.38],["Bengali","SC","FEMALE",1,1,1,68.5,68.5],["Bengali","ST","MALE/FEMALE",1,1,0,63.0,63.0],["Bengali","OBC","MALE/FEMALE",1,1,1,69.13,69.13],["Bengali","PH","MALE/FEMALE",1,1,0,60.0,60.0],["Bengali","EWS","MALE/FEMALE",1,1,2,59.0,59.0]]},"physics":{"name":"Physics (PG)","page":18,"offVac":861,"filled":815,"wl":645,"cells":[["Bengali","GEN","MALE/FEMALE",340,340,136,96.5,74.0],["Bengali","GEN","FEMALE",74,74,99,87.5,70.67],["Hindi","GEN","MALE/FEMALE",8,8,4,89.0,66.75],["Hindi","GEN","FEMALE",2,2,5,79.5,78.0],["Urdu","GEN","MALE/FEMALE",4,4,3,69.0,57.75],["Bengali","SC","MALE/FEMALE",143,143,129,73.38,61.75],["Bengali","SC","FEMALE",32,32,81,70.0,60.5],["Hindi","SC","MALE/FEMALE",6,4,0,52.0,40.25],["Hindi","SC","FEMALE",1,0,0,0,0],["Urdu","SC","MALE/FEMALE",2,0,0,0,0],["Urdu","SC","FEMALE",1,0,0,0,0],["Nepali","SC","MALE/FEMALE",1,0,0,0,0],["Bengali","ST","MALE/FEMALE",41,21,0,62.75,26.5],["Bengali","ST","FEMALE",9,7,0,59.75,26.5],["Hindi","ST","MALE/FEMALE",1,0,0,0,0],["Hindi","ST","FEMALE",1,0,0,0,0],["Urdu","ST","MALE/FEMALE",1,0,0,0,0],["Urdu","ST","FEMALE",1,0,0,0,0],["Bengali","OBC","MALE/FEMALE",49,49,95,74.0,70.88],["Bengali","OBC","FEMALE",10,10,38,70.5,68.75],["Hindi","OBC","MALE/FEMALE",2,2,2,61.0,59.0],["Urdu","OBC","MALE/FEMALE",1,1,2,52.75,52.75],["Bengali","PH","MALE/FEMALE",21,21,7,71.0,52.0],["Bengali","PH","FEMALE",5,5,0,58.5,42.67],["Hindi","PH","MALE/FEMALE",1,0,0,0,0],["Bengali","SC(PH)","MALE/FEMALE",6,2,0,48.5,40.75],["Bengali","SC(PH)","FEMALE",1,0,0,0,0],["Bengali","EWS","MALE/FEMALE",69,69,36,73.25,54.25],["Bengali","EWS","FEMALE",15,15,3,64.75,44.0],["Hindi","EWS","MALE/FEMALE",2,0,0,0,0],["Hindi","EWS","FEMALE",1,0,0,0,0],["Urdu","EWS","MALE/FEMALE",1,0,0,0,0],["Urdu","EWS","FEMALE",1,0,0,0,0],["English","GEN","MALE/FEMALE",1,1,0,84.75,84.75],["English","GEN","FEMALE",1,1,3,80.0,80.0],["English","SC","MALE/FEMALE",1,1,1,62.5,62.5],["English","SC","FEMALE",1,1,1,53.38,53.38],["English","ST","MALE/FEMALE",1,1,0,37.25,37.25],["English","ST","FEMALE",1,1,0,37.25,37.25],["English","EWS","MALE/FEMALE",1,0,0,0,0],["English","EWS","FEMALE",1,0,0,0,0]]},"political_science":{"name":"Political Science (PG)","page":19,"offVac":1373,"filled":1261,"wl":1337,"cells":[["Bengali","GEN","MALE/FEMALE",575,575,207,98.0,84.25],["Bengali","GEN","FEMALE",106,106,191,97.88,90.0],["Hindi","GEN","MALE/FEMALE",17,17,6,94.0,81.75],["Hindi","GEN","FEMALE",4,4,10,94.0,89.0],["Urdu","GEN","MALE/FEMALE",4,4,3,95.25,81.63],["Urdu","GEN","FEMALE",3,3,6,95.25,82.63],["Nepali","GEN","MALE/FEMALE",1,1,2,84.0,84.0],["Bengali","SC","MALE/FEMALE",232,232,308,84.25,78.25],["Bengali","SC","FEMALE",41,41,161,90.0,81.25],["Hindi","SC","MALE/FEMALE",8,8,5,82.75,71.63],["Hindi","SC","FEMALE",2,2,5,88.0,77.0],["Urdu","SC","MALE/FEMALE",2,0,0,0,0],["Urdu","SC","FEMALE",1,0,0,0,0],["Nepali","SC","MALE/FEMALE",1,1,1,64.0,64.0],["Bengali","ST","MALE/FEMALE",66,66,58,84.25,73.0],["Bengali","ST","FEMALE",13,13,55,88.5,80.0],["Hindi","ST","MALE/FEMALE",2,2,3,79.67,79.0],["Hindi","ST","FEMALE",1,1,5,79.67,79.67],["Urdu","ST","MALE/FEMALE",1,0,0,0,0],["Urdu","ST","FEMALE",1,0,0,0,0],["Bengali","OBC","MALE/FEMALE",79,79,206,84.5,82.25],["Bengali","OBC","FEMALE",14,14,73,89.75,86.0],["Hindi","OBC","MALE/FEMALE",3,3,2,79.5,77.0],["Bengali","PH","MALE/FEMALE",33,33,19,84.25,75.33],["Bengali","PH","FEMALE",6,6,10,82.0,75.0],["Hindi","PH","MALE/FEMALE",1,0,0,0,0],["Bengali","SC(PH)","MALE/FEMALE",11,3,0,70.75,62.0],["Bengali","SC(PH)","FEMALE",2,1,0,67.38,67.38],["Bengali","EWS","MALE/FEMALE",112,33,0,84.25,48.0],["Bengali","EWS","FEMALE",21,12,0,83.75,48.0],["Hindi","EWS","MALE/FEMALE",4,0,0,0,0],["Hindi","EWS","FEMALE",1,0,0,0,0],["Urdu","EWS","MALE/FEMALE",1,0,0,0,0],["Urdu","EWS","FEMALE",1,0,0,0,0],["Nepali","EWS","MALE/FEMALE",1,0,0,0,0],["English","SC","MALE/FEMALE",1,1,1,73.67,73.67],["Oriya","SC","MALE/FEMALE",1,0,0,0,0]]},"psychology":{"name":"Psychology (PG)","page":20,"offVac":21,"filled":16,"wl":17,"cells":[["Bengali","GEN","MALE/FEMALE",3,3,0,84.25,81.0],["Bengali","GEN","FEMALE",7,7,10,84.25,75.83],["Bengali","SC","MALE/FEMALE",1,1,1,75.5,75.5],["Bengali","SC","FEMALE",3,3,5,75.5,72.0],["Hindi","SC","FEMALE",1,1,0,51.0,51.0],["Bengali","ST","MALE/FEMALE",1,0,0,0,0],["Bengali","ST","FEMALE",1,0,0,0,0],["Bengali","OBC","FEMALE",1,1,1,65.0,65.0],["Bengali","PH","FEMALE",1,0,0,0,0],["Bengali","EWS","MALE/FEMALE",1,0,0,0,0],["Bengali","EWS","FEMALE",1,0,0,0,0]]},"sanskrit":{"name":"Sanskrit (PG)","page":20,"offVac":500,"filled":500,"wl":690,"cells":[["Bengali","GEN","MALE/FEMALE",221,221,74,98.13,87.25],["Bengali","GEN","FEMALE",35,35,86,98.13,93.25],["Bengali","SC","MALE/FEMALE",91,91,163,87.25,79.88],["Bengali","SC","FEMALE",16,16,106,93.0,89.5],["Hindi","SC","MALE/FEMALE",1,1,0,66.13,66.13],["Hindi","SC","FEMALE",1,1,0,49.75,49.75],["Bengali","ST","MALE/FEMALE",26,26,20,83.0,72.0],["Bengali","ST","FEMALE",4,4,24,92.25,87.5],["Bengali","OBC","MALE/FEMALE",31,31,85,87.0,82.75],["Bengali","OBC","FEMALE",6,6,61,93.25,91.5],["Bengali","PH","MALE/FEMALE",12,12,9,83.5,75.0],["Bengali","PH","FEMALE",2,2,5,83.5,82.0],["Bengali","SC(PH)","MALE/FEMALE",4,4,5,75.0,67.25],["Bengali","EWS","MALE/FEMALE",43,43,31,84.75,72.25],["Bengali","EWS","FEMALE",7,7,21,83.5,75.5]]},"santhali":{"name":"Santhali (PG)","page":21,"offVac":43,"filled":41,"wl":28,"cells":[["Bengali","GEN","MALE/FEMALE",20,20,11,85.25,75.5],["Santhali","GEN","MALE/FEMALE",1,1,2,77.75,77.75],["Bengali","SC","MALE/FEMALE",10,9,0,67.25,35.75],["Bengali","SC","FEMALE",1,1,0,59.75,59.75],["Santhali","SC","MALE/FEMALE",1,1,0,46.75,46.75],["Bengali","ST","MALE/FEMALE",2,2,12,75.25,75.0],["Bengali","OBC","MALE/FEMALE",3,3,2,68.5,66.25],["Bengali","PH","MALE/FEMALE",1,0,0,0,0],["Bengali","EWS","MALE/FEMALE",4,4,1,68.0,60.5]]},"sociology":{"name":"Sociology (PG)","page":21,"offVac":81,"filled":75,"wl":111,"cells":[["Bengali","GEN","MALE/FEMALE",29,29,22,95.5,84.25],["Bengali","GEN","FEMALE",8,8,29,94.75,88.25],["Hindi","GEN","MALE/FEMALE",1,1,0,79.75,79.75],["Bengali","SC","MALE/FEMALE",13,13,13,84.25,76.0],["Bengali","SC","FEMALE",5,5,16,87.75,78.25],["Hindi","SC","MALE/FEMALE",1,1,0,56.5,56.5],["Hindi","SC","FEMALE",1,1,0,32.75,32.75],["Nepali","SC","MALE/FEMALE",1,1,0,77.75,77.75],["Bengali","ST","MALE/FEMALE",4,4,4,79.25,71.75],["Bengali","ST","FEMALE",1,1,5,79.25,79.25],["Bengali","OBC","MALE/FEMALE",5,5,14,83.75,81.0],["Bengali","OBC","FEMALE",1,1,7,87.0,87.0],["Bengali","PH","MALE/FEMALE",2,2,1,79.75,74.75],["Bengali","PH","FEMALE",1,1,0,66.25,66.25],["Bengali","EWS","MALE/FEMALE",6,2,0,83.25,73.5],["Bengali","EWS","FEMALE",2,0,0,0,0]]},"statistics":{"name":"Statistics (PG)","page":22,"offVac":20,"filled":14,"wl":4,"cells":[["Bengali","GEN","MALE/FEMALE",8,8,3,88.0,71.75],["Bengali","SC","MALE/FEMALE",5,5,0,56.75,42.25],["Urdu","SC","MALE/FEMALE",1,0,0,0,0],["Bengali","ST","MALE/FEMALE",1,0,0,0,0],["Urdu","ST","MALE/FEMALE",1,0,0,0,0],["Bengali","OBC","MALE/FEMALE",1,1,1,65.25,65.25],["Bengali","PH","MALE/FEMALE",1,0,0,0,0],["Bengali","EWS","MALE/FEMALE",2,0,0,0,0]]},"urdu":{"name":"Urdu (PG)","page":22,"offVac":17,"filled":9,"wl":19,"cells":[["Bengali","GEN","MALE/FEMALE",1,1,1,92.25,92.25],["Urdu","GEN","MALE/FEMALE",5,5,7,97.5,92.75],["Urdu","GEN","FEMALE",1,1,4,93.25,93.25],["Bengali","SC","MALE/FEMALE",1,0,0,0,0],["Bengali","SC","FEMALE",1,0,0,0,0],["Urdu","SC","MALE/FEMALE",3,1,0,49.75,49.75],["Urdu","SC","FEMALE",1,0,0,0,0],["Urdu","ST","MALE/FEMALE",1,0,0,0,0],["Urdu","OBC","MALE/FEMALE",1,1,7,91.5,91.5],["Urdu","EWS","MALE/FEMALE",1,0,0,0,0],["Urdu","EWS","FEMALE",1,0,0,0,0]]},"visual_arts":{"name":"Visual Arts (PG)","page":23,"offVac":1,"filled":0,"wl":0,"cells":[["Bengali","SC","FEMALE",1,0,0,0,0]]}}};

function resolveOfficialVacKey_(subjKey, subjName) {
  const map = OFFICIAL_VACANCY_DATA && OFFICIAL_VACANCY_DATA.subjects ? OFFICIAL_VACANCY_DATA.subjects : {};
  const raw = String(subjKey || '').trim().toLowerCase();
  const stripped = raw.replace(/_pg$/, '');
  const aliases = {
    biology: 'biological_science',
    bio_science: 'biological_science',
    comp_science: 'computer_science',
    comp_app: 'computer_application',
    pol_science: 'political_science',
    evs: 'environmental_studies',
    env_studies: 'environmental_studies',
    environment_studies: 'environmental_studies',
    home_mgmt: 'home_mgmt_nursing',
    home_management: 'home_mgmt_nursing',
    home_management_home_nursing: 'home_mgmt_nursing',
    phys_ed: 'physical_education',
    phy_edu: 'physical_education'
  };
  if (map[raw]) return raw;
  if (map[stripped]) return stripped;
  if (aliases[raw] && map[aliases[raw]]) return aliases[raw];
  if (aliases[stripped] && map[aliases[stripped]]) return aliases[stripped];
  const nm = String(subjName || '').toLowerCase().replace(/\(pg\)/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  if (map[nm]) return nm;
  if (aliases[nm] && map[aliases[nm]]) return aliases[nm];
  return '';
}

function getOfficialVacancyForSubject_(subjKey, subjName) {
  const k = resolveOfficialVacKey_(subjKey, subjName);
  return k ? { key: k, data: OFFICIAL_VACANCY_DATA.subjects[k] } : null;
}

function getWebAppUrl_() {
  try {
    return ScriptApp.getService().getUrl() || '';
  } catch (e) {
    return '';
  }
}

function doGet(e) {
  const p = (e && e.parameter) ? e.parameter : {};
  const act = String(p.action || '').trim();
  if (act === 'liveFeed' || act === 'pulse') {
    const clientMeta = {
      apkVersion: String(p.apkVer || p.apkVersion || '').trim(),
      appVersion: String(p.appVer || p.appVersion || '').trim(),
      isNative: String(p.isNative || p.native || '').trim() === '1' || String(p.isNative || '').toLowerCase() === 'true'
    };
    const onLatestApk = isClientOnLatestApk_(clientMeta);
    const bcasts = filterBroadcastsForClient_(readAppBroadcasts_(), onLatestApk);
    const top = bcasts.length ? bcasts[0] : null;
    const pCfg = getPushConfigInternal_();
    const payload = {
      ok: true,
      webVersion: '12.38.0',
      appVersion: LATEST_APP_BUILD_,
      latestApkVersion: LATEST_APK_VERSION_,
      latestApkUrl: LATEST_APK_URL_,
      clientOnLatestApk: onLatestApk,
      needsApkUpdate: !onLatestApk,
      serverTs: Date.now(),
      latestId: top ? top.id : '',
      latestTitle: top ? top.title : '',
      latestBody: top ? top.body : '',
      latestPriority: top ? top.priority : 'NORMAL',
      latestAt: top ? top.at : '',
      pushTopic: pCfg.ntfyTopic || '',
      oneSignalAppId: pCfg.oneSignalAppId || '',
      broadcasts: bcasts.slice(0, 15),
      upcomingExams: readUpcomingExams_()
    };
    const jsonOut = JSON.stringify(payload);
    const cb = String(p.callback || '').replace(/[^a-zA-Z0-9_$.]/g, '');
    if (cb) {
      return ContentService.createTextOutput(cb + '(' + jsonOut + ');').setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonOut).setMimeType(ContentService.MimeType.JSON);
  }
  const boot = {
    subject: String(p.subject || p.sub || '').trim().toLowerCase(),
    medium: String(p.medium || p.med || '').trim(),
    roll: String(p.roll || '').trim(),
    admin: String(p.admin || '').trim() === '1' || String(p.admin || '').toLowerCase() === 'true',
    tab: String(p.tab || '').trim(),
    webAppUrl: getWebAppUrl_()
  };
  let rawHtml = HtmlService.createHtmlOutputFromFile('Index').getContent();
  let coreJsCode = '', p1HubJsCode = '', cmPrepJsCode = '', mockJsCode = '', tutJsCode = '', ntsHubJsCode = '', uxSuiteJsCode = '';
  try {
    const p1Raw = readP1RawFile_();
    if (rawHtml.indexOf('/*__CORE_JS__*/') >= 0) {
      try { coreJsCode = readP1RawTextBlock_('CORE_JS', p1Raw); } catch (eC) { coreJsCode = 'console.error("CORE_JS missing in P1Data.html:", ' + JSON.stringify(String(eC.message || eC)) + ');'; }
    }
    if (rawHtml.indexOf('/*__P1_HUB_JS__*/') >= 0) {
      try { p1HubJsCode = readP1RawTextBlock_('P1_HUB_JS', p1Raw); } catch (eP) { p1HubJsCode = '/* P1_HUB_JS missing */'; }
    }
    if (rawHtml.indexOf('/*__CM_PREP_JS__*/') >= 0) {
      try { cmPrepJsCode = readP1RawTextBlock_('CM_PREP_JS', p1Raw); } catch (ePr) { cmPrepJsCode = '/* CM_PREP_JS missing */'; }
    }
    try { mockJsCode = readP1RawTextBlock_('MOCK_JS', p1Raw); } catch (eM) { mockJsCode = '/* MOCK_JS lazy */'; }
    try { tutJsCode = readP1RawTextBlock_('TUT_JS', p1Raw); } catch (eT) { tutJsCode = '/* TUT_JS lazy */'; }
    if (rawHtml.indexOf('/*__NTS_HUB_JS__*/') >= 0) {
      try { ntsHubJsCode = readP1RawTextBlock_('NTS_HUB_JS', p1Raw); } catch (eN) { ntsHubJsCode = '/* NTS_HUB_JS lazy */'; }
    }
    if (rawHtml.indexOf('/*__UX_SUITE_JS__*/') >= 0) {
      try { uxSuiteJsCode = readP1RawTextBlock_('UX_SUITE_JS', p1Raw); } catch (eU) { uxSuiteJsCode = '/* UX_SUITE_JS lazy */'; }
    }
  } catch (eAll) {
    coreJsCode = 'console.error("P1Data.html read error:", ' + JSON.stringify(String(eAll.message || eAll)) + ');';
  }
  rawHtml = rawHtml.replace('/*__CORE_JS__*/', function() { return coreJsCode; });
  rawHtml = rawHtml.replace('/*__P1_HUB_JS__*/', function() { return p1HubJsCode; });
  rawHtml = rawHtml.replace('/*__CM_PREP_JS__*/', function() { return cmPrepJsCode; });
  rawHtml = rawHtml.replace('/*__MOCK_STUDIO_JS__*/', function() { return mockJsCode; });
  rawHtml = rawHtml.replace('/*__TUT_VIDEO_JS__*/', function() { return tutJsCode; });
  rawHtml = rawHtml.replace('/*__NTS_HUB_JS__*/', function() { return ntsHubJsCode; });
  rawHtml = rawHtml.replace('/*__UX_SUITE_JS__*/', function() { return uxSuiteJsCode; });
  const safeJson = JSON.stringify(boot).replace(/</g, '\u003c');
  const finalHtml = rawHtml.replace('/*__APP_BOOT__*/', function() { return 'window.__APP_BOOT__ = ' + safeJson + ';'; });
  return HtmlService.createHtmlOutput(finalHtml)
    .setTitle('WBSSC 2nd SLST 2025 · All-Subject Result Intelligence Portal')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .addMetaTag('mobile-web-app-capable', 'yes')
    .addMetaTag('apple-mobile-web-app-capable', 'yes')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function testP1Data() {
  const report = [];
  try {
    const idx = HtmlService.createHtmlOutputFromFile('Index').getContent();
    const tailOk = idx.slice(-80).toLowerCase().indexOf('</html>') >= 0;
    const markersOk = idx.indexOf('/*__CORE_JS__*/') >= 0 && idx.indexOf('/*__P1_HUB_JS__*/') >= 0 && idx.indexOf('/*__MOCK_STUDIO_JS__*/') >= 0 && idx.indexOf('/*__TUT_VIDEO_JS__*/') >= 0;
    report.push('1. Slim Index.html: ' + (tailOk && markersOk ? 'OK (v9.8.2 Clean Website Portal — All 11 Blocks · 46 Subjects + 38,374 Gr C & D + 14 IX-X Reports)' : 'TRUNCATED / OLD VERSION') + ' (' + idx.length + ' chars, endsWithHtml=' + tailOk + ')');
  } catch (e) { report.push('1. Index.html: FAIL - ' + e.message); }
  try {
    const p1Raw = readP1RawFile_();
    const v = getP1VacData_();
    const m = getP1MeritData_();
    const g = getP1GeoData_();
    const mk = getMockStudioData();
    const cLen = readP1RawTextBlock_('CORE_JS', p1Raw).length;
    const hLen = readP1RawTextBlock_('P1_HUB_JS', p1Raw).length;
    const pLen = readP1RawTextBlock_('CM_PREP_JS', p1Raw).length;
    const mkJsLen = readP1RawTextBlock_('MOCK_JS', p1Raw).length;
    const tutJsLen = readP1RawTextBlock_('TUT_JS', p1Raw).length;
    const ntsJsLen = readP1RawTextBlock_('NTS_HUB_JS', p1Raw).length;
    const uxJsLen = readP1RawTextBlock_('UX_SUITE_JS', p1Raw).length;
    const pyqObj = JSON.parse(readP1RawTextBlock_('SLST_PYQ_2025', p1Raw));
    report.push('2b. SLST_PYQ_2025 Block: OK (' + pyqObj.meta.totalPapers + ' Papers, ' + pyqObj.meta.totalQuestions + ' Qs, ' + pyqObj.meta.totalDiagrams + ' Diagrams)');
    report.push('2. P1Data.html (All 11 Blocks): OK (' + v.rows.length + ' Schools, ' + m.rows.length + ' Merit, ' + (g.G ? g.G.length : 0) + ' Geo, ' + Object.keys(mk.episodes).length + ' Mock Classes, ' + mk.viva.length + ' Viva, CoreJS=' + cLen + 'c, P1Hub=' + hLen + 'c, Prep=' + pLen + 'c, MockJS=' + mkJsLen + 'c, TutJS=' + tutJsLen + 'c, NtsJS=' + ntsJsLen + 'c, UxSuiteJS=' + uxJsLen + 'c)');
  } catch (e) { report.push('2. P1Data.html: FAIL - ' + e.message); }
  try {
    const init = getInitialData('physics_pg', false, {});
    const uCnt = (init && init.unique && init.unique.rows) ? init.unique.rows.length : 0;
    const eCnt = (init && init.entries && init.entries.rows) ? init.entries.rows.length : 0;
    const wCnt = (init && init.waiting && init.waiting.rows) ? init.waiting.rows.length : 0;
    const sCnt = (init && init.subjects) ? init.subjects.length : 0;
    report.push('3. Live Sheet Data (getInitialData): OK (' + sCnt + ' Subjects, ' + uCnt + ' Unique, ' + eCnt + ' Panel, ' + wCnt + ' Waiting, ' + (init.interviewExperiences || []).length + ' Reports)');
  } catch (e) { report.push('3. Live Sheet Data: FAIL - ' + e.message); }
  const out = report.join('\n');
  Logger.log(out);
  return out;
}
function onOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu('SLST Portal Tools')
      .addItem('Setup Multi-Subject Registry Sheet (35+ Subjects)', 'setupSubjectRegistry')
      .addItem('Setup Announcements & School Vacancies Sheets', 'setupCounsellingSheets')
      .addItem('Write Combined Merit Rank to Panel Sheets', 'writeCombinedMeritRanksToSheets')
      .addItem('Initialize / Test Visitor Counter', 'testVisitorCounter')
      .addItem('Sync Official Vacancies Sheet (12,445 Posts)', 'setupOfficialVacanciesSheet')
      .addItem('Add / Sync IX-X Section (11 Subjects · 22,028 Posts)', 'setupIxXSectionSheets')
      .addItem('Setup User Feedback Sheet', 'setupFeedbackSheet')
      .addItem('Configure Gemini AI API Key', 'setupGeminiApiKeyPrompt')
      .addItem('Verify Phase-1 Hub & 3,460 Schools (testP1Data)', 'testP1Data')
      .addItem('Sync Phase-1 (3,318 Merit + 3,460 Schools) to Sheet Tabs', 'syncPhase1SheetsFromMenu')
      .addToUi();
  } catch (e) {
    // Ignore when not opened from a bound spreadsheet UI
  }
}

function getSpreadsheet_() {
  return SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SPREADSHEET_ID);
}

function testVisitorCounter() {
  const ss = getSpreadsheet_();
  const res = logVisit_(ss, true);
  SpreadsheetApp.getUi().alert(
    'Visitor_Stats is active!\nTotal Views: ' + res.totalViews +
    '\nUnique Visitors: ' + res.uniqueVisitors +
    '\nToday Views: ' + res.todayViews
  );
}

function sanitizeCell_(v, tz) {
  if (v === null || v === undefined) return '';
  if (v instanceof Date) return Utilities.formatDate(v, tz, 'dd-MMM-yyyy');
  if (typeof v === 'number' || typeof v === 'boolean') return v;
  return String(v);
}

function readSheetCompact_(ss, sheetName, requiredHeader) {
  const sh = ss.getSheetByName(sheetName);
  if (!sh) return { headers: [], rows: [] };

  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const values = sh.getDataRange().getValues();
  if (values.length < 2) return { headers: [], rows: [] };

  const headers = values[0].map(function (h) { return String(h).trim(); });
  const reqIdx = headers.indexOf(requiredHeader);
  if (reqIdx === -1) {
    throw new Error('Required header "' + requiredHeader + '" is missing in sheet: ' + sheetName + '. Please check the first row.');
  }
  const rows = [];

  for (let i = 1; i < values.length; i++) {
    const r = values[i];
    if (r[reqIdx] === '' || r[reqIdx] === null || r[reqIdx] === undefined) continue;
    const cleanRow = new Array(r.length);
    for (let j = 0; j < r.length; j++) {
      cleanRow[j] = sanitizeCell_(r[j], tz);
    }
    rows.push(cleanRow);
  }

  return { headers: headers, rows: rows };
}

function readOptionalSheetCompact_(ss, sheetName) {
  const sh = ss.getSheetByName(sheetName);
  if (!sh) return { headers: [], rows: [] };
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const values = sh.getDataRange().getValues();
  if (values.length < 2) return { headers: [], rows: [] };
  const headers = values[0].map(function (h) { return String(h).trim(); });
  const rows = [];
  for (let i = 1; i < values.length; i++) {
    const r = values[i];
    let hasData = false;
    const cleanRow = new Array(r.length);
    for (let j = 0; j < r.length; j++) {
      const cv = sanitizeCell_(r[j], tz);
      cleanRow[j] = cv;
      if (cv !== '' && cv !== null && cv !== undefined) hasData = true;
    }
    if (hasData) rows.push(cleanRow);
  }
  return { headers: headers, rows: rows };
}

function getCachedAuxData_(ssOrGetter) {
  const auxKey = 'AUX_GZ_' + getAuxCacheEpoch_();
  const cached = cacheGetBigJson_(auxKey);
  if (cached && Array.isArray(cached.interviewExperiences) && Array.isArray(cached.publishedQueries)) {
    return cached;
  }
  const ss = (typeof ssOrGetter === 'function') ? ssOrGetter() : (ssOrGetter || getSpreadsheet_());
  const payload = {
    announcements: readOptionalSheetCompact_(ss, ANNOUNCEMENTS_SHEET),
    interviewExperiences: readInterviewExperiences_(ss, true),
    publishedQueries: readCandidateQueries_(ss, true),
    interviewAudio: getInterviewAudioConfig_()
  };
  cachePutBigJson_(auxKey, payload, 900);
  return payload;
}

function initializeCounsellingSheets_() {
  const ss = getSpreadsheet_();
  const created = [];

  let aSh = ss.getSheetByName(ANNOUNCEMENTS_SHEET);
  if (!aSh) {
    aSh = ss.insertSheet(ANNOUNCEMENTS_SHEET);
    const aRows = [
      ['Type', 'Date', 'Title', 'Status', 'Summary', 'Link', 'Pin'],
      ['NOTICE', '16 Dec 2026', 'Official Notice Memo 2406: XI–XII Counselling Kept in Abeyance (IX–X Interviews Continue)', 'ACTIVE', 'WBSSC Memo No. 2406/7028(A)/CSSC/ESTT/2026 dated 16/12/2026 keeps ONLY the XI–XII counselling programme (Memo 2337 dated 08/12/2026) in abeyance till further order. Class IX–X Interviews continue as scheduled!', 'https://westbengalssc.com', 'YES'],
      ['MILESTONE', '04 Dec 2026', 'Revised Panel & Waiting List Published', 'DONE', 'WBSSC Memo No. 2326/7028 A/CSSC/ESTT/2026 published for Physics (PG) XI-XII across all mediums.', 'https://westbengalssc.com', 'YES'],
      ['MILESTONE', 'Dec 2026', 'Counselling Schedule Notification', 'ACTIVE', 'Awaiting official subject-wise and medium-wise counselling dates on westbengalssc.com.', 'https://westbengalssc.com', 'NO'],
      ['MILESTONE', 'Upcoming', 'Document Verification & Affidavit', 'UPCOMING', 'Physical verification of academic, B.Ed., category, and experience certificates.', '', 'NO'],
      ['MILESTONE', 'Upcoming', 'School Choice & Recommendation', 'UPCOMING', 'Preference-based school allotment and official recommendation letter issuance.', '', 'NO'],
      ['NOTICE', '04 Dec 2026', 'Revised Final Panel & Waiting List Live on Portal', 'LIVE', 'All Bengali, English, Hindi & Urdu Physics (PG) candidates are synced. Use the Schools tab to prepare your counselling shortlist.', 'https://westbengalssc.com', 'YES']
    ];
    aSh.getRange(1, 1, aRows.length, aRows[0].length).setValues(aRows);
    aSh.getRange(1, 1, 1, aRows[0].length).setFontWeight('bold');
    aSh.setFrozenRows(1);
    created.push(ANNOUNCEMENTS_SHEET);
  }

  let sSh = ss.getSheetByName(SCHOOL_VACANCIES_SHEET);
  if (!sSh) {
    sSh = ss.insertSheet(SCHOOL_VACANCIES_SHEET);
    const sHeaders = [['School_Code', 'School_Name', 'District', 'Sub_Division', 'Zone', 'Medium', 'Vacancy_Category', 'Vacancy_Gender', 'Vacancies', 'Remarks']];
    sSh.getRange(1, 1, 1, sHeaders[0].length).setValues(sHeaders);
    sSh.getRange(1, 1, 1, sHeaders[0].length).setFontWeight('bold');
    sSh.setFrozenRows(1);
    created.push(SCHOOL_VACANCIES_SHEET);
  }

  bumpAuxCacheEpoch_();
  return created;
}

function setupCounsellingSheets() {
  const created = initializeCounsellingSheets_();
  SpreadsheetApp.getUi().alert(
    created.length
      ? 'Created template sheet(s): ' + created.join(', ') + '\nYou can now edit announcements or paste official WBSSC school vacancies.'
      : 'Both Announcements and School_Vacancies sheets already exist!'
  );
}


/* ==================== MULTI-SUBJECT REGISTRY (OPTION A) ==================== */
function extractSpreadsheetId_(val) {
  const s = String(val == null ? '' : val).trim();
  if (!s) return '';
  const m = s.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (m && m[1]) return m[1];
  return s;
}

function getDefaultSubjectEntry_() {
  return {
    key: DEFAULT_SUBJECT_KEY,
    name: 'Physics (PG)',
    nameBn: 'পদার্থবিদ্যা (PG)',
    level: 'XI–XII',
    stage: 'FINAL_PANEL',
    icon: 'Φ',
    degreeLabel: 'M.Sc. in Physics',
    spreadsheetId: SPREADSHEET_ID,
    uniqueSheet: UNIQUE_SHEET,
    entriesSheet: ENTRY_SHEET,
    waitingSheet: '',
    schoolsSheet: SCHOOL_VACANCIES_SHEET,
    status: 'LIVE',
    sortOrder: 1
  };
}

function getPublicSubjectMeta_(s) {
  return {
    key: s.key,
    name: s.name,
    nameBn: s.nameBn,
    level: s.level,
    stage: s.stage || (String(s.level || '').indexOf('IX') === 0 ? 'INTERVIEW_LIST' : 'FINAL_PANEL'),
    icon: s.icon,
    degreeLabel: s.degreeLabel,
    status: s.status,
    sortOrder: s.sortOrder
  };
}

function readSubjectRegistry_(ssOrGetter) {
  const regKey = 'PORTAL_SUBJ_REG_V951_' + getBundleCacheEpoch_();
  const cache = CacheService.getScriptCache();
  try {
    const cached = cache.get(regKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && parsed.length && parsed.some(function(x){ return x.key === 'group_c_nts'; })) return parsed;
    }
  } catch (e) {}

  const ss = (typeof ssOrGetter === 'function') ? ssOrGetter() : (ssOrGetter || getSpreadsheet_());
  const sh = ss.getSheetByName(SUBJECT_REGISTRY_SHEET);
  if (!sh || sh.getLastRow() < 2) {
    return [getDefaultSubjectEntry_(), {
      key: 'group_c_nts', name: 'Group C (Clerk)', nameBn: 'গ্রুপ C (ক্লার্ক)', level: 'NTS', stage: 'INTERVIEW_LIST',
      icon: '💼', degreeLabel: 'Madhyamik (Class 10) · 1st SLST (NTS) 2025', spreadsheetId: SPREADSHEET_ID,
      uniqueSheet: NTS_GROUP_C_SHEET_, entriesSheet: '', waitingSheet: '', schoolsSheet: '', status: 'LIVE', sortOrder: 901
    }, {
      key: 'group_d_nts', name: 'Group D (NTS)', nameBn: 'গ্রুপ D (শিক্ষাকর্মী)', level: 'NTS', stage: 'INTERVIEW_LIST',
      icon: '🏫', degreeLabel: 'Class VIII Pass · 1st SLST (NTS) 2025', spreadsheetId: SPREADSHEET_ID,
      uniqueSheet: NTS_GROUP_D_SHEET_, entriesSheet: '', waitingSheet: '', schoolsSheet: '', status: 'LIVE', sortOrder: 902
    }];
  }

  const vals = sh.getDataRange().getValues();
  const hdr = vals[0].map(function (h) { return String(h).trim(); });
  const idx = function (name) { return hdr.indexOf(name); };
  const list = [];

  for (let i = 1; i < vals.length; i++) {
    const r = vals[i];
    const key = String(idx('Subject_Key') !== -1 ? (r[idx('Subject_Key')] || '') : '').trim().toLowerCase().replace(/[^a-z0-9_]+/g, '_');
    const name = String(idx('Subject_Name') !== -1 ? (r[idx('Subject_Name')] || '') : '').trim();
    if (!key || !name) continue;
    const rawStatus = String(idx('Status') !== -1 ? (r[idx('Status')] || '') : '').trim().toUpperCase();
    const ssId = extractSpreadsheetId_(idx('Spreadsheet_ID') !== -1 ? r[idx('Spreadsheet_ID')] : '');
    const status = (rawStatus === 'LIVE' && ssId) ? 'LIVE' : (rawStatus === 'HIDDEN' ? 'HIDDEN' : 'COMING_SOON');
    if (status === 'HIDDEN') continue;

    list.push({
      key: key,
      name: name,
      nameBn: String(idx('Subject_Name_BN') !== -1 ? (r[idx('Subject_Name_BN')] || name) : name).trim() || name,
      level: String(idx('Level') !== -1 ? (r[idx('Level')] || 'XI–XII') : 'XI–XII').trim() || 'XI–XII',
      stage: (function() {
        const rawSt = idx('Stage') !== -1 ? String(r[idx('Stage')] || '').trim().toUpperCase() : '';
        if (rawSt === 'INTERVIEW_LIST' || rawSt === 'FINAL_PANEL') return rawSt;
        const lv = String(idx('Level') !== -1 ? (r[idx('Level')] || 'XI–XII') : 'XI–XII').trim();
        return lv.indexOf('IX') === 0 ? 'INTERVIEW_LIST' : 'FINAL_PANEL';
      })(),
      icon: String(idx('Icon') !== -1 ? (r[idx('Icon')] || '📘') : '📘').trim() || '📘',
      degreeLabel: String(idx('Degree_Label') !== -1 ? (r[idx('Degree_Label')] || ('Master\'s Degree in ' + name)) : ('Master\'s Degree in ' + name)).trim(),
      spreadsheetId: ssId || SPREADSHEET_ID,
      uniqueSheet: String(idx('Unique_Sheet') !== -1 ? (r[idx('Unique_Sheet')] || '') : '').trim() || UNIQUE_SHEET,
      entriesSheet: String(idx('Entries_Sheet') !== -1 ? (r[idx('Entries_Sheet')] || '') : '').trim() || ENTRY_SHEET,
      waitingSheet: String(idx('Waiting_Sheet') !== -1 ? (r[idx('Waiting_Sheet')] || '') : '').trim(),
      schoolsSheet: String(idx('Schools_Sheet') !== -1 ? (r[idx('Schools_Sheet')] || '') : '').trim() || SCHOOL_VACANCIES_SHEET,
      status: status,
      sortOrder: Number(idx('Sort_Order') !== -1 ? r[idx('Sort_Order')] : i) || i
    });
  }

  if (!list.length || !list.some(function (s) { return s.status === 'LIVE'; })) {
    list.unshift(getDefaultSubjectEntry_());
  }

  const existingKeys_ = {};
  for (let ek = 0; ek < list.length; ek++) existingKeys_[list[ek].key] = true;
  if (!existingKeys_['group_c_nts']) {
    list.push({
      key: 'group_c_nts',
      name: 'Group C (Clerk)',
      nameBn: 'গ্রুপ C (ক্লার্ক)',
      level: 'NTS',
      stage: 'INTERVIEW_LIST',
      icon: '💼',
      degreeLabel: 'Madhyamik (Class 10) · 1st SLST (NTS) 2025',
      spreadsheetId: SPREADSHEET_ID,
      uniqueSheet: NTS_GROUP_C_SHEET_,
      entriesSheet: '',
      waitingSheet: '',
      schoolsSheet: '',
      status: 'LIVE',
      sortOrder: 901
    });
  }
  if (!existingKeys_['group_d_nts']) {
    list.push({
      key: 'group_d_nts',
      name: 'Group D (NTS)',
      nameBn: 'গ্রুপ D (শিক্ষাকর্মী)',
      level: 'NTS',
      stage: 'INTERVIEW_LIST',
      icon: '🏫',
      degreeLabel: 'Class VIII Pass · 1st SLST (NTS) 2025',
      spreadsheetId: SPREADSHEET_ID,
      uniqueSheet: NTS_GROUP_D_SHEET_,
      entriesSheet: '',
      waitingSheet: '',
      schoolsSheet: '',
      status: 'LIVE',
      sortOrder: 902
    });
  }

  list.sort(function (a, b) {
    if (a.status !== b.status) return a.status === 'LIVE' ? -1 : 1;
    return (a.sortOrder - b.sortOrder) || a.name.localeCompare(b.name);
  });

  try {
    const str = JSON.stringify(list);
    if (str.length < 90000) cache.put(regKey, str, 1200);
  } catch (e) {}

  return list;
}

function resolveLiveSubject_(registry, requestedKey) {
  const live = registry.filter(function (s) { return s.status === 'LIVE'; });
  const _rq = String(requestedKey || '').trim().toLowerCase();
  if (_rq === 'group_c_nts' && !live.some(function(x){ return x.key === 'group_c_nts'; })) {
    return { key: 'group_c_nts', name: 'Group C (Clerk)', nameBn: 'গ্রুপ C (ক্লার্ক)', level: 'NTS', stage: 'INTERVIEW_LIST', icon: '💼', degreeLabel: 'Madhyamik (Class 10) · 1st SLST (NTS) 2025', spreadsheetId: SPREADSHEET_ID, uniqueSheet: NTS_GROUP_C_SHEET_, entriesSheet: '', waitingSheet: '', schoolsSheet: '', status: 'LIVE', sortOrder: 901 };
  }
  if (_rq === 'group_d_nts' && !live.some(function(x){ return x.key === 'group_d_nts'; })) {
    return { key: 'group_d_nts', name: 'Group D (NTS)', nameBn: 'গ্রুপ D (শিক্ষাকর্মী)', level: 'NTS', stage: 'INTERVIEW_LIST', icon: '🏫', degreeLabel: 'Class VIII Pass · 1st SLST (NTS) 2025', spreadsheetId: SPREADSHEET_ID, uniqueSheet: NTS_GROUP_D_SHEET_, entriesSheet: '', waitingSheet: '', schoolsSheet: '', status: 'LIVE', sortOrder: 902 };
  }
  const pool = live.length ? live : [getDefaultSubjectEntry_()];
  const req = String(requestedKey || '').trim().toLowerCase();
  if (req) {
    const exact = pool.find(function (s) { return s.key === req; });
    if (exact) return exact;
    const alias = pool.find(function (s) { return s.key === req + '_pg' || s.key.indexOf(req) === 0 || s.name.toLowerCase().indexOf(req) === 0; });
    if (alias) return alias;
  }
  const def = pool.find(function (s) { return s.key === DEFAULT_SUBJECT_KEY; });
  return def || pool[0];
}

function openSubjectSpreadsheet_(masterSs, subj) {
  const targetId = extractSpreadsheetId_(subj.spreadsheetId);
  if (!targetId || targetId === masterSs.getId()) return masterSs;
  return SpreadsheetApp.openById(targetId);
}

function resolveSheetNameFlex_(ss, preferred, fallbacks) {
  const cands = [preferred].concat(fallbacks || []).filter(Boolean);
  for (let i = 0; i < cands.length; i++) {
    if (ss.getSheetByName(cands[i])) return cands[i];
  }
  return preferred;
}

function loadSubjectBundle_(masterSsOrGetter, subj) {
  const bCacheKey = 'B_GZ_' + getBundleCacheEpoch_() + '_' + String(subj.key || '').toLowerCase();
  const cached = cacheGetBigJson_(bCacheKey);
  if (cached && cached.unique && cached.unique.rows && cached.unique.rows.length) {
    return cached;
  }

  const masterSs = (typeof masterSsOrGetter === 'function') ? masterSsOrGetter() : (masterSsOrGetter || getSpreadsheet_());
  const targetSs = openSubjectSpreadsheet_(masterSs, subj);
  const uniqueName = resolveSheetNameFlex_(targetSs, subj.uniqueSheet || UNIQUE_SHEET, ['Unique_Candidates', 'Unique Candidates', 'Interview_Unique']);
  const entryName = resolveSheetNameFlex_(targetSs, subj.entriesSheet || ENTRY_SHEET, ['All_Panel_Entries', 'All Panel Entries', 'Interview_Entries']);
  const isInterviewStage = String(subj.stage || '').toUpperCase() === 'INTERVIEW_LIST';
  const waitName = isInterviewStage ? '' : (
    (subj.waitingSheet && targetSs.getSheetByName(subj.waitingSheet))
      ? subj.waitingSheet
      : findWaitingSheetName_(targetSs)
  );

  const isNtsSubj = String(subj.level || '').toUpperCase() === 'NTS' || subj.key === 'group_c_nts' || subj.key === 'group_d_nts';
  const uniqueData = readSheetCompact_(targetSs, uniqueName, 'Roll_No');
  if (!uniqueData.headers.length || !uniqueData.rows.length) {
    if (isNtsSubj) {
      return {
        unique: { headers: NTS_HEADERS_, rows: [] },
        entries: { headers: [], rows: [] },
        waiting: { headers: [], rows: [] },
        schoolVacancies: { headers: [], rows: [] },
        hasWaiting: false,
        ntsNeedsImport: true,
        meta: { notice: subj.key === 'group_c_nts' ? 'Memo 2037/7052/CSSC/ESTT/2026 (05.11.2026)' : 'Memo 2036/7053/CSSC/ESTT/2026 (05.11.2026)' }
      };
    }
    throw new Error('Missing or empty sheet "' + uniqueName + '" for subject ' + subj.name + '.');
  }
  const entryData = (isInterviewStage || isNtsSubj) ? { headers: [], rows: [] } : readSheetCompact_(targetSs, entryName, 'Roll_No');
  const waitingData = (!isNtsSubj && waitName)
    ? readSheetCompact_(targetSs, waitName, 'Roll_No')
    : { headers: [], rows: [] };

  let schoolVac = isNtsSubj ? { headers: [], rows: [] } : readOptionalSheetCompact_(targetSs, subj.schoolsSheet || SCHOOL_VACANCIES_SHEET);
  if (!isNtsSubj && !schoolVac.rows.length && targetSs.getId() !== masterSs.getId()) {
    schoolVac = readOptionalSheetCompact_(masterSs, SCHOOL_VACANCIES_SHEET);
  }

  const outBundle = {
    unique: uniqueData,
    entries: entryData,
    waiting: waitingData,
    schoolVacancies: schoolVac,
    hasWaiting: waitingData.rows.length > 0,
    ntsNeedsImport: false,
    meta: isNtsSubj ? { notice: subj.key === 'group_c_nts' ? 'Memo 2037/7052/CSSC/ESTT/2026 (05.11.2026)' : 'Memo 2036/7053/CSSC/ESTT/2026 (05.11.2026)' } : readMeta_(targetSs)
  };
  cachePutBigJson_(bCacheKey, outBundle, 1200);
  return outBundle;
}

function logSubjectHit_(subjectKey) {
  if (!subjectKey) return;
  try {
    const props = PropertiesService.getScriptProperties();
    const raw = props.getProperty('SUBJ_VIEWS_JSON') || '{}';
    const map = JSON.parse(raw);
    map[subjectKey] = (Number(map[subjectKey]) || 0) + 1;
    props.setProperty('SUBJ_VIEWS_JSON', JSON.stringify(map));
  } catch (e) {}
}

function initializeSubjectRegistry_() {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName(SUBJECT_REGISTRY_SHEET);
  if (sh) return false;

  sh = ss.insertSheet(SUBJECT_REGISTRY_SHEET);
  const masterId = ss.getId();
  const rows = [
    ['Subject_Key', 'Subject_Name', 'Subject_Name_BN', 'Level', 'Icon', 'Degree_Label', 'Spreadsheet_ID', 'Unique_Sheet', 'Entries_Sheet', 'Waiting_Sheet', 'Schools_Sheet', 'Status', 'Sort_Order'],
    // LIVE default
    ['physics_pg', 'Physics (PG)', 'পদার্থবিদ্যা (PG)', 'XI–XII', 'Φ', 'M.Sc. in Physics', masterId, 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'LIVE', 1],
    // Class XI-XII (PG) Subjects — Paste Spreadsheet ID and change Status to LIVE anytime!
    ['chemistry_pg', 'Chemistry (PG)', 'রসায়ন (PG)', 'XI–XII', '⚗️', 'M.Sc. in Chemistry', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 2],
    ['mathematics_pg', 'Mathematics (PG)', 'গণিত (PG)', 'XI–XII', '∑', 'M.Sc. in Mathematics', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 3],
    ['biology_pg', 'Biological Science (PG)', 'জীববিজ্ঞান (PG)', 'XI–XII', '🧬', 'M.Sc. in Biological Science / Botany / Zoology', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 4],
    ['comp_science_pg', 'Computer Science (PG)', 'কম্পিউটার সায়েন্স (PG)', 'XI–XII', '💻', 'M.Sc. / MCA / M.Tech in Computer Science', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 5],
    ['comp_app_pg', 'Computer Application (PG)', 'কম্পিউটার অ্যাপ্লিকেশন (PG)', 'XI–XII', '🖥️', 'MCA / M.Sc. in Computer Application', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 6],
    ['bengali_pg', 'Bengali (PG)', 'বাংলা (PG)', 'XI–XII', 'অ', 'M.A. in Bengali', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 7],
    ['english_pg', 'English (PG)', 'ইংরেজি (PG)', 'XI–XII', 'Aa', 'M.A. in English', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 8],
    ['history_pg', 'History (PG)', 'ইতিহাস (PG)', 'XI–XII', '🏛️', 'M.A. in History', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 9],
    ['geography_pg', 'Geography (PG)', 'ভূগোল (PG)', 'XI–XII', '🌍', 'M.A. / M.Sc. in Geography', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 10],
    ['pol_science_pg', 'Political Science (PG)', 'রাষ্ট্রবিজ্ঞান (PG)', 'XI–XII', '⚖️', 'M.A. in Political Science', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 11],
    ['philosophy_pg', 'Philosophy (PG)', 'দর্শন (PG)', 'XI–XII', '🧠', 'M.A. in Philosophy', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 12],
    ['economics_pg', 'Economics (PG)', 'অর্থনীতি (PG)', 'XI–XII', '📈', 'M.A. / M.Sc. in Economics', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 13],
    ['education_pg', 'Education (PG)', 'শিক্ষাবিজ্ঞান (PG)', 'XI–XII', '🎓', 'M.A. in Education', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 14],
    ['sanskrit_pg', 'Sanskrit (PG)', 'সংস্কৃত (PG)', 'XI–XII', 'ॐ', 'M.A. in Sanskrit', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 15],
    ['accountancy_pg', 'Accountancy (PG)', 'হিসাবশাস্ত্র (PG)', 'XI–XII', '🧾', 'M.Com. / Accountancy (PG)', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 16],
    ['commerce_pg', 'Commerce (PG)', 'বাণিজ্য (PG)', 'XI–XII', '💼', 'M.Com. (Commerce)', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 17],
    ['sociology_pg', 'Sociology (PG)', 'সমাজতত্ত্ব (PG)', 'XI–XII', '🤝', 'M.A. in Sociology', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 18],
    ['psychology_pg', 'Psychology (PG)', 'মনোবিজ্ঞান (PG)', 'XI–XII', '🧩', 'M.A. / M.Sc. in Psychology', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 19],
    ['nutrition_pg', 'Nutrition (PG)', 'পুষ্টিবিজ্ঞান (PG)', 'XI–XII', '🥗', 'M.Sc. in Nutrition', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 20],
    ['evs_pg', 'Environmental Studies (PG)', 'পরিবেশবিদ্যা (PG)', 'XI–XII', '🌿', 'M.Sc. in Environmental Science', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 21],
    ['hindi_pg', 'Hindi (PG)', 'হিন্দি (PG)', 'XI–XII', 'हि', 'M.A. in Hindi', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 22],
    ['urdu_pg', 'Urdu (PG)', 'উর্দু (PG)', 'XI–XII', 'اُ', 'M.A. in Urdu', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 23],
    ['agriculture_pg', 'Agriculture (PG)', 'কৃষিবিজ্ঞান (PG)', 'XI–XII', '🌾', 'M.Sc. in Agriculture', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 24],
    ['home_science_pg', 'Home Science (PG)', 'গার্হস্থ্য বিজ্ঞান (PG)', 'XI–XII', '🏠', 'M.Sc. in Home Science', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 25],
    ['statistics_pg', 'Statistics (PG)', 'পরিসংখ্যান (PG)', 'XI–XII', '📊', 'M.Sc. in Statistics', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 26],
    ['music_pg', 'Music (PG)', 'সংগীত (PG)', 'XI–XII', '🎵', 'M.A. / M.Mus. in Music', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 27],
    ['visual_arts_pg', 'Visual Arts (PG)', 'চারুকলা (PG)', 'XI–XII', '🎨', 'M.F.A. / M.V.A. in Visual Arts', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 28],
    // Class IX-X (GRAD) Subjects
    ['physical_sci_910', 'Physical Science (IX–X)', 'ভৌতবিজ্ঞান (IX–X)', 'IX–X', '⚛️', 'B.Sc. in Physical Science / Physics / Chemistry', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 29],
    ['life_sci_910', 'Life Science (IX–X)', 'জীবনবিজ্ঞান (IX–X)', 'IX–X', '🌱', 'B.Sc. in Life Science / Bio-Science', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 30],
    ['math_910', 'Mathematics (IX–X)', 'গণিত (IX–X)', 'IX–X', '📐', 'B.Sc. in Mathematics', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 31],
    ['bengali_910', 'Bengali (IX–X)', 'বাংলা (IX–X)', 'IX–X', 'অ', 'B.A. in Bengali', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 32],
    ['english_910', 'English (IX–X)', 'ইংরেজি (IX–X)', 'IX–X', 'Aa', 'B.A. in English', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 33],
    ['history_910', 'History (IX–X)', 'ইতিহাস (IX–X)', 'IX–X', '📜', 'B.A. in History', '', 'Unique Candidates', 'All Panel Entries', 'All Waiting List Entries', 'School_Vacancies', 'COMING_SOON', 34],
    ['geography_910', 'Geography (IX–X)', 'ভূগোল (IX–X)', 'IX–X', '🗺️', 'B.A. / B.Sc. in Geography', '', 'Unique_Candidates', 'All_Panel_Entries', '', 'School_Vacancies', 'COMING_SOON', 35],
    ['hindi_910', 'Hindi (IX–X)', 'হিন্দি (IX–X)', 'IX–X', 'हि', 'B.A. in Hindi', '', 'Unique_Candidates', 'All_Panel_Entries', '', 'School_Vacancies', 'COMING_SOON', 36],
    ['urdu_910', 'Urdu (IX–X)', 'উর্দু (IX–X)', 'IX–X', 'اُ', 'B.A. in Urdu', '', 'Unique_Candidates', 'All_Panel_Entries', '', 'School_Vacancies', 'COMING_SOON', 37],
    ['nepali_910', 'Nepali (IX–X)', 'নেপালি (IX–X)', 'IX–X', 'ने', 'B.A. in Nepali', '', 'Unique_Candidates', 'All_Panel_Entries', '', 'School_Vacancies', 'COMING_SOON', 38],
    ['telugu_910', 'Telugu (IX–X)', 'তেলুগু (IX–X)', 'IX–X', 'తె', 'B.A. in Telugu', '', 'Unique_Candidates', 'All_Panel_Entries', '', 'School_Vacancies', 'COMING_SOON', 39]
  ];
  sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  sh.getRange(1, 1, 1, rows[0].length).setFontWeight('bold');
  sh.setFrozenRows(1);
  bumpAllCacheEpochs_();
  return true;
}

function setupSubjectRegistry() {
  const created = initializeSubjectRegistry_();
  SpreadsheetApp.getUi().alert(
    created
      ? 'Created Subject_Registry with 35 WBSSC subjects (Physics PG is LIVE).\nTo activate any other subject, paste its Google Sheet ID or URL into Spreadsheet_ID and set Status to LIVE!'
      : 'Subject_Registry sheet already exists!'
  );
}

function findWaitingSheetName_(ss) {
  for (let i = 0; i < WAITING_SHEET_CANDIDATES.length; i++) {
    if (ss.getSheetByName(WAITING_SHEET_CANDIDATES[i])) {
      return WAITING_SHEET_CANDIDATES[i];
    }
  }
  return null;
}

function readMeta_(ss) {
  const sh = ss.getSheetByName(README_SHEET);
  if (!sh) return {};
  const vals = sh.getDataRange().getValues();
  const meta = {};
  for (let i = 1; i < vals.length; i++) {
    if (vals[i][0]) {
      meta[String(vals[i][0]).trim()] = String(vals[i][1] == null ? '' : vals[i][1]).trim();
    }
  }
  return meta;
}

function getCreatorPhotoDataUri_() {
  const fallbackUrl = 'https://lh3.googleusercontent.com/d/' + CREATOR_PHOTO_ID + '=s320';
  try {
    const cached = CacheService.getScriptCache().get('CREATOR_PHOTO_B64');
    if (cached) return cached;
  } catch (e) {}
  return fallbackUrl;
}

function logVisit_(ss, isNewVisitor) {
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const props = PropertiesService.getScriptProperties();
  let lock = LockService.getScriptLock();
  let totalViews = Number(props.getProperty('TOTAL_VIEWS') || 0);
  let uniqueVisitors = Number(props.getProperty('UNIQUE_VISITORS') || 0);
  let todayViews = Number(props.getProperty('TODAY_VIEWS') || 0);

  try {
    // Serialize updates so simultaneous page loads cannot overwrite one another.
    lock.waitLock(15000);
    const lastDay = String(props.getProperty('TODAY_DATE') || '').replace(/^'+/, '').trim();
    totalViews = Number(props.getProperty('TOTAL_VIEWS') || 0) + 1;
    uniqueVisitors = Number(props.getProperty('UNIQUE_VISITORS') || 0) + (isNewVisitor ? 1 : 0);
    todayViews = (lastDay === today ? Number(props.getProperty('TODAY_VIEWS') || 0) : 0) + 1;

    props.setProperties({
      TOTAL_VIEWS: String(totalViews),
      UNIQUE_VISITORS: String(uniqueVisitors),
      TODAY_DATE: today,
      TODAY_VIEWS: String(todayViews)
    });

    try {
      let sh = ss.getSheetByName(VISITOR_SHEET);
      if (!sh) {
        sh = ss.insertSheet(VISITOR_SHEET);
        sh.appendRow(['Date', 'Page_Views', 'Unique_Visitors']);
        sh.getRange('A1:C1').setFontWeight('bold');
      }
      const lastRow = sh.getLastRow();
      const lastCell = lastRow > 1 ? sh.getRange(lastRow, 1).getValue() : '';
      let lastSheetDate = lastCell instanceof Date
        ? Utilities.formatDate(lastCell, tz, 'yyyy-MM-dd')
        : String(lastCell).replace(/^'+/, '').trim();
      if (lastSheetDate && /^\d{1,2}-[A-Za-z]{3}-\d{4}$/.test(lastSheetDate)) {
        const parsed = new Date(lastSheetDate);
        if (!isNaN(parsed.getTime())) lastSheetDate = Utilities.formatDate(parsed, tz, 'yyyy-MM-dd');
      }
      if (lastSheetDate === today) {
        const vals = sh.getRange(lastRow, 2, 1, 2).getValues()[0];
        sh.getRange(lastRow, 2, 1, 2).setValues([[
          (Number(vals[0]) || 0) + 1,
          (Number(vals[1]) || 0) + (isNewVisitor ? 1 : 0)
        ]]);
      } else {
        sh.appendRow([today, 1, isNewVisitor ? 1 : 0]);
      }
    } catch (sheetErr) {
      // The portal can still load if the optional visitor-history sheet cannot be updated.
    }
  } catch (lockOrPropsErr) {
    // Do not make an unlocked update. Return current stored values without incrementing.
    totalViews = Number(props.getProperty('TOTAL_VIEWS') || 0);
    uniqueVisitors = Number(props.getProperty('UNIQUE_VISITORS') || 0);
    const storedDate = String(props.getProperty('TODAY_DATE') || '').replace(/^'+/, '').trim();
    todayViews = storedDate === today ? Number(props.getProperty('TODAY_VIEWS') || 0) : 0;
  } finally {
    try { if (lock.hasLock()) lock.releaseLock(); } catch (e) {}
  }

  return {
    totalViews: totalViews,
    uniqueVisitors: uniqueVisitors,
    todayViews: todayViews
  };
}

function getInitialData(subjectKeyOrIsNew, isNewVisitorOpt, authOpt) {
  let subjectKey = '';
  let isNewVisitor = false;
  if (typeof subjectKeyOrIsNew === 'boolean') {
    isNewVisitor = subjectKeyOrIsNew;
  } else {
    subjectKey = String(subjectKeyOrIsNew || '').trim();
    isNewVisitor = Boolean(isNewVisitorOpt);
  }

  let _lazyMaster = null;
  const getMasterLazy = function() {
    if (!_lazyMaster) _lazyMaster = getSpreadsheet_();
    return _lazyMaster;
  };
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const registry = readSubjectRegistry_(getMasterLazy);
  const activeSubj = resolveLiveSubject_(registry, subjectKey);
  const bundle = loadSubjectBundle_(getMasterLazy, activeSubj);
  const aux = getCachedAuxData_(getMasterLazy);
  const visitStats = logVisitFast_(getMasterLazy, isNewVisitor, activeSubj.key);
  const auth = authOpt || {};
  visitStats.liveOnline = recordLivePresence_(auth.deviceId || '');
  visitStats.proUsers = getActiveProUsersCount_(getMasterLazy);
  const proAllowed = isCounsellingProAllowed_(auth.adminPass, auth.aiPass, auth.deviceId);
  const realSchoolCount = (bundle.schoolVacancies && bundle.schoolVacancies.rows) ? bundle.schoolVacancies.rows.length : 0;

  return {
    subjects: registry.map(getPublicSubjectMeta_),
    activeSubject: getPublicSubjectMeta_(activeSubj),
    unique: bundle.unique,
    entries: bundle.entries,
    waiting: bundle.waiting,
    announcements: aux.announcements,
    interviewExperiences: aux.interviewExperiences || [],
    publishedQueries: aux.publishedQueries || [],
    interviewAudio: aux.interviewAudio || getInterviewAudioConfig_(),
    schoolVacancies: proAllowed ? bundle.schoolVacancies : { headers: [], rows: [] },
    schoolVacanciesCount: realSchoolCount,
    counsellingProUnlocked: proAllowed,
    mapsEmbedKey: getMapsEmbedKey_(),
    hasWaiting: bundle.hasWaiting,
    visitStats: visitStats,
    creatorPhoto: getCreatorPhotoDataUri_(),
    webAppUrl: getWebAppUrl_(),
    meta: bundle.meta,
    officialVacancies: OFFICIAL_VACANCY_DATA,
    officialIxXData: OFFICIAL_IX_X_DATA,
    ixXSchedule: IX_X_INTERVIEW_SCHEDULE,
    xiXiiSchedule: XI_XII_COUNSELLING_SCHEDULE,
    officialVacancy: getOfficialVacancyForSubject_(activeSubj.key, activeSubj.name),
    aiStatus: getAiPublicStatus_(),
    trendingSubjects: getTrendingSubjects_(registry),
    rememberedProfile: (function() {
      try { return readUserProfileByAuth_(getMasterLazy, auth); } catch (eRp) { return null; }
    })(),
    dynamicTuition: (function() {
      try { return readDynamicTuitionBank_(getMasterLazy); } catch (eDt) { return []; }
    })(),
    updated: Utilities.formatDate(new Date(), tz, 'dd MMM yyyy, hh:mm a')
  };
}

function getSubjectData(subjectKey, authOpt) {
  let _lazyMaster = null;
  const getMasterLazy = function() {
    if (!_lazyMaster) _lazyMaster = getSpreadsheet_();
    return _lazyMaster;
  };
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const registry = readSubjectRegistry_(getMasterLazy);
  const activeSubj = resolveLiveSubject_(registry, subjectKey);
  const bundle = loadSubjectBundle_(getMasterLazy, activeSubj);
  logSubjectHitThrottled_(activeSubj.key);

  const auth = authOpt || {};
  const proAllowed = isCounsellingProAllowed_(auth.adminPass, auth.aiPass, auth.deviceId);
  const realSchoolCount = (bundle.schoolVacancies && bundle.schoolVacancies.rows) ? bundle.schoolVacancies.rows.length : 0;

  return {
    subjects: registry.map(getPublicSubjectMeta_),
    activeSubject: getPublicSubjectMeta_(activeSubj),
    unique: bundle.unique,
    entries: bundle.entries,
    waiting: bundle.waiting,
    schoolVacancies: proAllowed ? bundle.schoolVacancies : { headers: [], rows: [] },
    schoolVacanciesCount: realSchoolCount,
    counsellingProUnlocked: proAllowed,
    hasWaiting: bundle.hasWaiting,
    ntsNeedsImport: Boolean(bundle.ntsNeedsImport),
    meta: bundle.meta,
    officialVacancy: getOfficialVacancyForSubject_(activeSubj.key, activeSubj.name),
    updated: Utilities.formatDate(new Date(), tz, 'dd MMM yyyy, hh:mm a')
  };
}

function computeAndWriteMeritRanks_() {
  const ss = getSpreadsheet_();
  const uSh = ss.getSheetByName(UNIQUE_SHEET);
  const eSh = ss.getSheetByName(ENTRY_SHEET);
  if (!uSh) throw new Error('Missing sheet: ' + UNIQUE_SHEET);

  const MONTHS = { JAN:0, FEB:1, MAR:2, APR:3, MAY:4, JUN:5, JUL:6, AUG:7, SEP:8, OCT:9, NOV:10, DEC:11 };
  const parseDob = function (v) {
    if (v instanceof Date) return v.getTime();
    const m = String(v || '').trim().toUpperCase().match(/^(\d{1,2})[-/\s]([A-Z]{3})[-/\s](\d{4})$/);
    if (m && MONTHS[m[2]] !== undefined) return Date.UTC(Number(m[3]), MONTHS[m[2]], Number(m[1]));
    const t = Date.parse(v);
    return isNaN(t) ? Number.MAX_SAFE_INTEGER : t;
  };
  const required = ['Roll_No', 'Total', 'OMR', 'Educational_Qualification', 'Experience_Score', 'Interview', 'DOB'];
  const uVals = uSh.getDataRange().getValues();
  if (!uVals.length) throw new Error('The sheet ' + UNIQUE_SHEET + ' has no header row.');
  const uHdr = uVals[0].map(function (h) { return String(h).trim(); });
  const missing = required.filter(function (name) { return uHdr.indexOf(name) === -1; });
  if (missing.length) throw new Error('Missing required column(s) in ' + UNIQUE_SHEET + ': ' + missing.join(', '));
  const idx = function (name) { return uHdr.indexOf(name); };
  const medCol = idx('Medium');

  const cands = [];
  for (let i = 1; i < uVals.length; i++) {
    const r = uVals[i];
    const roll = String(r[idx('Roll_No')] || '').trim();
    if (!roll) continue;
    cands.push({
      roll: roll,
      medium: medCol !== -1 ? String(r[medCol] || 'Bengali').trim() : 'Bengali',
      total: Number(r[idx('Total')]) || 0,
      omr: Number(r[idx('OMR')]) || 0,
      edu: Number(r[idx('Educational_Qualification')]) || 0,
      exp: Number(r[idx('Experience_Score')]) || 0,
      intv: Number(r[idx('Interview')]) || 0,
      dobMs: parseDob(r[idx('DOB')])
    });
  }

  cands.sort(function (a, b) {
    return (b.total - a.total) || (b.omr - a.omr) || (b.edu - a.edu) ||
      (b.exp - a.exp) || (b.intv - a.intv) || (a.dobMs - b.dobMs) ||
      a.roll.localeCompare(b.roll);
  });

  const rankMap = {};
  const medCounts = {};
  cands.forEach(function (c, i) {
    const tied = (i > 0 && Math.abs(c.total - cands[i - 1].total) < 1e-9)
      ? rankMap[cands[i - 1].roll].tied
      : i + 1;
    medCounts[c.medium] = (medCounts[c.medium] || 0) + 1;
    rankMap[c.roll] = { cmr: i + 1, tied: tied, medCmr: medCounts[c.medium] };
  });

  const stampSheet = function (sh) {
    if (!sh) return;
    const vals = sh.getDataRange().getValues();
    if (!vals.length) throw new Error('The sheet ' + sh.getName() + ' has no header row.');
    const hdr = vals[0].map(function (h) { return String(h).trim(); });
    const rollCol = hdr.indexOf('Roll_No');
    if (rollCol === -1) throw new Error('Required header Roll_No is missing in sheet: ' + sh.getName());
    let cmrCol = hdr.indexOf('Combined_Merit_Rank');
    let tiedCol = hdr.indexOf('Marks_Tied_Rank');
    let medRankCol = hdr.indexOf('Medium_Merit_Rank');
    let nextCol = hdr.length;
    if (cmrCol === -1) { cmrCol = nextCol++; sh.getRange(1, cmrCol + 1).setValue('Combined_Merit_Rank'); }
    if (tiedCol === -1) { tiedCol = nextCol++; sh.getRange(1, tiedCol + 1).setValue('Marks_Tied_Rank'); }
    if (medRankCol === -1) { medRankCol = nextCol++; sh.getRange(1, medRankCol + 1).setValue('Medium_Merit_Rank'); }
    const cmrOut = [], tiedOut = [], medRankOut = [];
    for (let i = 1; i < vals.length; i++) {
      const info = rankMap[String(vals[i][rollCol] || '').trim()];
      cmrOut.push([info ? info.cmr : '']);
      tiedOut.push([info ? info.tied : '']);
      medRankOut.push([info ? info.medCmr : '']);
    }
    if (cmrOut.length) {
      sh.getRange(2, cmrCol + 1, cmrOut.length, 1).setValues(cmrOut);
      sh.getRange(2, tiedCol + 1, tiedOut.length, 1).setValues(tiedOut);
      sh.getRange(2, medRankCol + 1, medRankOut.length, 1).setValues(medRankOut);
    }
  };

  stampSheet(uSh);
  stampSheet(eSh);
  return cands.length;
}

function writeCombinedMeritRanksToSheets() {
  const count = computeAndWriteMeritRanks_();
  SpreadsheetApp.getUi().alert('Updated Combined_Merit_Rank, Marks_Tied_Rank, and Medium_Merit_Rank for ' + count + ' Final Panel candidates.');
}

/* ==================== HIDDEN ADMIN TRAFFIC DASHBOARD API ==================== */
function getAdminPasscode_() {
  try {
    const propPass = PropertiesService.getScriptProperties().getProperty('ADMIN_PASSCODE');
    if (propPass && String(propPass).trim()) return String(propPass).trim();
  } catch (e) {}
  return String(ADMIN_PASSCODE || '').trim();
}

function verifyAdminPasscode_(passcode) {
  const expected = getAdminPasscode_();
  if (!expected) return true;
  if (String(passcode || '').trim() !== expected) {
    throw new Error('Invalid admin passcode.');
  }
  return true;
}

function normalizeIsoDate_(cell, tz) {
  if (cell instanceof Date) {
    return Utilities.formatDate(cell, tz, 'yyyy-MM-dd');
  }
  const s = String(cell == null ? '' : cell).replace(/^'+/, '').trim();
  if (!s) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const parsed = new Date(s);
  if (!isNaN(parsed.getTime())) return Utilities.formatDate(parsed, tz, 'yyyy-MM-dd');
  return s;
}


// ==================== v12.7.0 EXECUTIVE ADMIN INTELLIGENCE, CONVERSION FUNNEL & AI CEO BRIEFING ====================
function buildAdminExecutiveIntel_(ss, daily, monObj, fbObj, intExpObj, qDeskObj, inSync, totalUnique, subjList, devLocObj) {
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const todayIso = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');

  const dArr = Array.isArray(daily) ? daily : [];
  const last7 = dArr.slice(-7);
  const prev7 = dArr.length > 7 ? dArr.slice(Math.max(0, dArr.length - 14), dArr.length - 7) : [];
  const last7Views = last7.reduce(function(s, x) { return s + (Number(x.views) || 0); }, 0);
  const prev7Views = prev7.reduce(function(s, x) { return s + (Number(x.views) || 0); }, 0);
  const last7Uniq  = last7.reduce(function(s, x) { return s + (Number(x.unique) || 0); }, 0);
  const growthPct  = prev7Views > 0 ? Math.round(((last7Views - prev7Views) / prev7Views) * 1000) / 10 : (last7Views > 0 ? 100 : 0);

  let proAccounts = 0, proActiveToday = 0, proTotalQs = 0, proTotalCbts = 0, proBestSum = 0, proBestCnt = 0;
  const topProMembers = [];
  const shAcc = ss.getSheetByName(PRO_ACCOUNTS_SHEET_);
  if (shAcc && shAcc.getLastRow() >= 2) {
    const aVals = shAcc.getDataRange().getValues();
    for (let i = 1; i < aVals.length; i++) {
      const r = aVals[i];
      if (!r[0]) continue;
      proAccounts++;
      const llStr = r[10] instanceof Date ? Utilities.formatDate(r[10], tz, 'yyyy-MM-dd') : String(r[10] || '').slice(0, 10);
      if (llStr === todayIso) proActiveToday++;
      const qs = Number(r[13]) || 0;
      const cbts = Number(r[14]) || 0;
      const bp = Number(r[15]) || 0;
      proTotalQs += qs;
      proTotalCbts += cbts;
      if (bp > 0) { proBestSum += bp; proBestCnt++; }
      topProMembers.push({
        passCode: String(r[0]), name: String(r[1] || 'Pro'), plan: String(r[7] || 'Pro'),
        qs: qs, cbts: cbts, bestPct: bp, streak: Number(r[16]) || 1,
        lastLogin: r[10] instanceof Date ? Utilities.formatDate(r[10], tz, 'dd-MMM HH:mm') : String(r[10] || '').slice(0, 16)
      });
    }
  }
  topProMembers.sort(function(a, b) { return (b.qs + b.cbts * 10) - (a.qs + a.cbts * 10); });

  let totalEvents = 0, todayEvents = 0;
  const mix = { study: 0, ai: 0, notes: 0, security: 0 };
  const shAct = ss.getSheetByName(PRO_ACTIVITY_SHEET_);
  if (shAct && shAct.getLastRow() >= 2) {
    const lVals = shAct.getDataRange().getValues();
    totalEvents = lVals.length - 1;
    const startIdx = Math.max(1, lVals.length - 500);
    for (let j = startIdx; j < lVals.length; j++) {
      const lr = lVals[j];
      const dt = lr[1] instanceof Date ? Utilities.formatDate(lr[1], tz, 'yyyy-MM-dd') : String(lr[1] || '').slice(0, 10);
      if (dt === todayIso) todayEvents++;
      const et = String(lr[5] || '').toUpperCase();
      if (/CBT|QUIZ|DRILL|VOICE|ADAPTIVE/.test(et)) mix.study++;
      else if (/AI_|SIMILAR|SCRATCHPAD|SOCRATIC|AUDIO/.test(et)) mix.ai++;
      else if (/NOTE|BOOKMARK|CONCEPT/.test(et)) mix.notes++;
      else mix.security++;
    }
  }

  let aiPapersCnt = 0, aiQsCnt = 0, pendingAudits = 0;
  const shAp = ss.getSheetByName(AI_PAPERS_SHEET_);
  if (shAp && shAp.getLastRow() >= 2) aiPapersCnt = shAp.getLastRow() - 1;
  const shAq = ss.getSheetByName(AI_QUESTIONS_SHEET_);
  if (shAq && shAq.getLastRow() >= 2) aiQsCnt = shAq.getLastRow() - 1;
  const shAud = ss.getSheetByName(AI_AUDIT_SHEET_);
  if (shAud && shAud.getLastRow() >= 2) {
    const uVals = shAud.getDataRange().getValues();
    for (let u = 1; u < uVals.length; u++) {
      if (String(uVals[u][9] || '').trim().toUpperCase() === 'PENDING') pendingAudits++;
    }
  }

  // Subject Traffic Leaders (Top 6 Subjects)
  const topSubjects = (Array.isArray(subjList) ? subjList : [])
    .filter(function(s) { return (Number(s.views) || 0) > 0; })
    .sort(function(a, b) { return (Number(b.views) || 0) - (Number(a.views) || 0); })
    .slice(0, 6)
    .map(function(s) { return { name: String(s.name || s.key), level: String(s.level || ''), views: Number(s.views) || 0 }; });

  // District / Geo Footprint Summary (Top 6 Districts from Device Locations)
  const distMap = {};
  const devRows = (devLocObj && Array.isArray(devLocObj.rows)) ? devLocObj.rows : [];
  devRows.forEach(function(dr) {
    const d = String(dr.district || dr.zone || dr.city || '').trim();
    if (!d || d === '-' || d === 'Unknown') return;
    distMap[d] = (distMap[d] || 0) + 1;
  });
  const topDistricts = Object.keys(distMap)
    .map(function(k) { return { name: k, count: distMap[k] }; })
    .sort(function(a, b) { return b.count - a.count; })
    .slice(0, 6);

  // Conversion Funnel: Visitors -> Active Passes -> Pro Cloud -> Active Today
  const activePasses = (monObj && monObj.passes && Number(monObj.passes.active)) || 0;
  const revenueRs = (monObj && monObj.passes && Number(monObj.passes.revenueRs)) || 0;
  const pendUpi = (monObj && monObj.passes && Array.isArray(monObj.passes.pendingList)) ? monObj.passes.pendingList.length : 0;
  const openFb = (fbObj && Number(fbObj.openCount)) || 0;
  const pendInt = (intExpObj && Number(intExpObj.pendingCount)) || 0;
  const pendQry = (qDeskObj && Number(qDeskObj.pendingCount)) || 0;
  const convRate = totalUnique > 0 ? Math.round((activePasses / totalUnique) * 10000) / 100 : 0;

  const alerts = [];
  if (pendUpi > 0) alerts.push({ sev: 'high', ico: '💳', txt: pendUpi + ' Pending UPI Pass approval(s) waiting', tab: 'pro' });
  if (pendingAudits > 0) alerts.push({ sev: 'high', ico: '⚑', txt: pendingAudits + ' Flagged AI question(s) ready for 1-tap AI fix', tab: 'pro' });
  if (pendQry > 0) alerts.push({ sev: 'med', ico: '❓', txt: pendQry + ' Unanswered Candidate Query helpdesk ticket(s)', tab: 'content' });
  if (openFb > 0) alerts.push({ sev: 'med', ico: '📬', txt: openFb + ' Open User Feedback report(s) to review', tab: 'content' });
  if (pendInt > 0) alerts.push({ sev: 'med', ico: '🎙️', txt: pendInt + ' Pending IX–X Interview submission(s)', tab: 'content' });
  if (!inSync) alerts.push({ sev: 'low', ico: '🔄', txt: 'Traffic Counter drift detected — click Repair Counter Sync', tab: 'users' });

  return {
    last7Views: last7Views,
    prev7Views: prev7Views,
    last7Unique: last7Uniq,
    growthPct: growthPct,
    proAccounts: proAccounts,
    proActiveToday: proActiveToday,
    proTotalQs: proTotalQs,
    proTotalCbts: proTotalCbts,
    proAvgBestPct: proBestCnt ? Math.round(proBestSum / proBestCnt) : 0,
    topProMembers: topProMembers.slice(0, 8),
    totalEvents: totalEvents,
    todayEvents: todayEvents,
    activityMix: mix,
    aiPapersCnt: aiPapersCnt,
    aiQsCnt: aiQsCnt,
    pendingAudits: pendingAudits,
    topSubjects: topSubjects,
    topDistricts: topDistricts,
    funnel: { unique: Number(totalUnique) || 0, activePasses: activePasses, proCloud: proAccounts, activeToday: proActiveToday, revenueRs: revenueRs, convRate: convRate },
    counts: { pendUpi: pendUpi, pendingAudits: pendingAudits, openFb: openFb, pendInt: pendInt, pendQry: pendQry },
    alerts: alerts
  };
}

function adminGenerateExecutiveDigest(passcode) {
  verifyAdminPasscode_(passcode);
  const cfg = getAiConfigInternal_();
  if (!cfg.hasKey || !cfg.enabled) {
    return { ok: false, error: 'Online Gemini AI is disabled or missing API key. Configure it in AI & Revenue tab.' };
  }
  const dash = getAdminDashboardData(passcode);
  const s = dash.summary || {};
  const it = dash.intel || {};
  const mon = (dash.aiMonetization && dash.aiMonetization.passes) || {};

  const sysInst =
    'You are the Executive AI Operations Analyst for Subhajit Das\'s WB Govt Exams & WBSSC SLST 2025 Super-Portal.\n' +
    'Write a razor-sharp, structured Owner Morning Briefing (under 175 words) with:\n' +
    '1. **📈 Pulse & Wins** (2 crisp bullets citing exact numbers)\n' +
    '2. **🚨 Urgent Owner Actions** (exact pending UPIs, flagged AI questions, feedback, or zero-backlog confirmation)\n' +
    '3. **🚀 Highest-ROI Growth Move Today** (1 actionable idea based on top subjects & Dec 2026 WB exams).\n' +
    'End with a 1-line motivational note in Bengali.';

  const uPrompt =
    'Live Portal Telemetry:\n' +
    '- Total Views: ' + (s.totalViews || 0) + ' | Unique Visitors: ' + (s.totalUnique || 0) + ' | Today: ' + (s.todayViews || 0) + '\n' +
    '- 7-Day Views: ' + (it.last7Views || 0) + ' (Growth vs prior 7d: ' + (it.growthPct || 0) + '%)\n' +
    '- Active Pro Passes: ' + (mon.active || 0) + ' | Est. Revenue: Rs ' + (mon.revenueRs || 0) + ' | Pending UPIs: ' + ((it.counts && it.counts.pendUpi) || 0) + '\n' +
    '- Pro Cloud Accounts: ' + (it.proAccounts || 0) + ' (Active Today: ' + (it.proActiveToday || 0) + ') | Qs Solved: ' + (it.proTotalQs || 0) + ' | CBTs: ' + (it.proTotalCbts || 0) + '\n' +
    '- Activity Log Events: ' + (it.totalEvents || 0) + ' (Today: ' + (it.todayEvents || 0) + ') | Mix: ' + JSON.stringify(it.activityMix || {}) + '\n' +
    '- Top Subjects: ' + JSON.stringify(it.topSubjects || []) + ' | Top Districts: ' + JSON.stringify(it.topDistricts || []) + '\n' +
    '- Saved AI Papers: ' + (it.aiPapersCnt || 0) + ' (' + (it.aiQsCnt || 0) + ' Qs) | Pending AI Audits: ' + (it.pendingAudits || 0) + '\n' +
    '- Open Feedback: ' + ((it.counts && it.counts.openFb) || 0) + ' | Pending Queries: ' + ((it.counts && it.counts.pendQry) || 0) + ' | Pending Interview Reports: ' + ((it.counts && it.counts.pendInt) || 0);

  const res = callGeminiRest_(cfg.apiKey, cfg.model, sysInst, uPrompt, 950);
  if (!res || !res.ok) return { ok: false, error: (res && res.error) || 'AI digest failed.' };
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  return {
    ok: true,
    digest: repairCorruptedLatexGs_(res.text),
    model: res.model,
    generatedAt: Utilities.formatDate(new Date(), tz, 'dd-MMM-yyyy hh:mm a')
  };
}



function getMobileAdminFastData(passcode) {
  verifyAdminPasscode_(passcode);
  const ss = getSpreadsheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const props = PropertiesService.getScriptProperties();

  const propTotalViews = Number(props.getProperty('TOTAL_VIEWS') || 0);
  const propUnique = Number(props.getProperty('UNIQUE_VISITORS') || 0);
  const propTodayDate = String(props.getProperty('TODAY_DATE') || '').replace(/^'+/, '').trim();
  const propTodayViews = propTodayDate === today ? Number(props.getProperty('TODAY_VIEWS') || 0) : 0;

  let sheetTotalViews = propTotalViews;
  let sheetTotalUnique = propUnique;
  let sheetTodayViews = propTodayViews;
  const vSh = ss.getSheetByName(VISITOR_SHEET);
  if (vSh && vSh.getLastRow() > 1) {
    const vals = vSh.getDataRange().getValues();
    let sv = 0, su = 0, st = 0;
    for (let i = 1; i < vals.length; i++) {
      const d = normalizeIsoDate_(vals[i][0], tz);
      if (!d) continue;
      const pv = Number(vals[i][1]) || 0;
      const uv = Number(vals[i][2]) || 0;
      sv += pv; su += uv;
      if (d === today) st += pv;
    }
    sheetTotalViews = sv;
    sheetTotalUnique = su;
    sheetTodayViews = st;
  }

  const monStats = readAiPollAndPassStats_(ss);
  const ps = (monStats && monStats.passes) || {};
  const pendUpi = (ps.pendingList || []).length;
  const alerts = [];
  if (pendUpi > 0) alerts.push({ sev: 'high', ico: '💳', txt: pendUpi + ' Pending UPI Pass approval(s) waiting', tab: 'upi' });
  const pushCfg = getPushConfigInternal_();

  return {
    fastMode: true,
    summary: {
      totalViews: Math.max(propTotalViews, sheetTotalViews),
      totalUnique: Math.max(propUnique, sheetTotalUnique),
      sheetTotalViews: sheetTotalViews,
      sheetTotalUnique: sheetTotalUnique,
      todayViews: Math.max(propTodayViews, sheetTodayViews),
      inSync: (propTotalViews === sheetTotalViews && propUnique === sheetTotalUnique)
    },
    aiConfig: getAdminAiConfig_(),
    aiMonetization: monStats,
    mapsEmbedKey: getMapsEmbedKey_(),
    pushConfig: {
      ntfyTopic: pushCfg.ntfyTopic,
      oneSignalAppId: pushCfg.oneSignalAppId,
      hasOneSignalKey: Boolean(pushCfg.oneSignalApiKey),
      webhookUrl: pushCfg.webhookUrl
    },
    broadcasts: readAppBroadcasts_(),
    intel: {
      healthScore: pendUpi > 0 ? 88 : 96,
      alerts: alerts,
      counts: {
        pendUpi: pendUpi,
        activePasses: ps.active || 0,
        totalPasses: ps.total || 0,
        revenueRs: ps.revenueRs || 0
      },
      funnel: {
        visitors: Math.max(propUnique, sheetTotalUnique),
        proPasses: ps.active || 0
      }
    },
    deviceLocations: readAdminDeviceLocations_(ss, { fastOnly: true }),
    daily: [],
    sheets: {},
    feedbackStats: { total: 0, recent: [] },
    interviewExpStats: { total: 0, live: 0, pending: 0 },
    queryStats: { total: 0, pending: 0, answered: 0 },
    webAppUrl: getWebAppUrl_(),
    generatedAt: Utilities.formatDate(new Date(), tz, 'dd MMM yyyy, hh:mm:ss a')
  };
}

function getAdminDashboardData(passcode) {
  verifyAdminPasscode_(passcode);
  const ss = getSpreadsheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const props = PropertiesService.getScriptProperties();

  const propTotalViews = Number(props.getProperty('TOTAL_VIEWS') || 0);
  const propUnique = Number(props.getProperty('UNIQUE_VISITORS') || 0);
  const propTodayDate = String(props.getProperty('TODAY_DATE') || '').replace(/^'+/, '').trim();
  const propTodayViews = propTodayDate === today ? Number(props.getProperty('TODAY_VIEWS') || 0) : 0;

  const daily = [];
  let sheetTotalViews = 0;
  let sheetTotalUnique = 0;
  let sheetTodayViews = 0;
  let peakDay = null;

  const vSh = ss.getSheetByName(VISITOR_SHEET);
  if (vSh && vSh.getLastRow() > 1) {
    const vals = vSh.getDataRange().getValues();
    const byDate = {};
    for (let i = 1; i < vals.length; i++) {
      const d = normalizeIsoDate_(vals[i][0], tz);
      if (!d) continue;
      const pv = Number(vals[i][1]) || 0;
      const uv = Number(vals[i][2]) || 0;
      if (!byDate[d]) byDate[d] = { date: d, views: 0, unique: 0 };
      byDate[d].views += pv;
      byDate[d].unique += uv;
    }
    Object.keys(byDate).sort().forEach(function (d) {
      const item = byDate[d];
      daily.push(item);
      sheetTotalViews += item.views;
      sheetTotalUnique += item.unique;
      if (d === today) sheetTodayViews = item.views;
      if (!peakDay || item.views > peakDay.views) {
        peakDay = { date: item.date, views: item.views, unique: item.unique };
      }
    });
  }

  const countRows = function (name) {
    const sh = name ? ss.getSheetByName(name) : null;
    return sh ? Math.max(0, sh.getLastRow() - 1) : 0;
  };
  const waitName = findWaitingSheetName_(ss);
  const cache = CacheService.getScriptCache();
  const photoCached = Boolean(cache.get('CREATOR_PHOTO_B64'));

  const totalViews = Math.max(propTotalViews, sheetTotalViews);
  const totalUnique = Math.max(propUnique, sheetTotalUnique);
  const daysLogged = daily.length;
  const avgDailyViews = daysLogged ? (sheetTotalViews / daysLogged) : 0;

  const _devLocs = readAdminDeviceLocations_(ss, { fastOnly: true });
  const _fbStats = readAdminFeedbackStats_(ss);
  const _monStats = readAiPollAndPassStats_(ss);
  const _intStats = readAdminInterviewExpStats_(ss);
  const _qStats = readAdminCandidateQueryStats_(ss);
  const _inSync = (propTotalViews === sheetTotalViews && propUnique === sheetTotalUnique);
  const _subjStats = (function () {
    const reg = readSubjectRegistry_(ss);
    let hits = {};
    try { hits = JSON.parse(props.getProperty('SUBJ_VIEWS_JSON') || '{}'); } catch (e) {}
    const liveCnt = reg.filter(function (s) { return s.status === 'LIVE'; }).length;
    return {
      hasRegistrySheet: Boolean(ss.getSheetByName(SUBJECT_REGISTRY_SHEET)),
      totalSubjects: reg.length, liveCount: liveCnt, comingSoonCount: reg.length - liveCnt,
      list: reg.map(function (s) { return { key: s.key, name: s.name, level: s.level, status: s.status, views: Number(hits[s.key]) || 0 }; })
    };
  })();
  return {
    daily: daily,
    deviceLocations: _devLocs,
    props: {
      totalViews: propTotalViews,
      uniqueVisitors: propUnique,
      todayDate: propTodayDate,
      todayViews: propTodayViews
    },
    summary: {
      totalViews: totalViews,
      totalUnique: totalUnique,
      sheetTotalViews: sheetTotalViews,
      sheetTotalUnique: sheetTotalUnique,
      todayViews: Math.max(propTodayViews, sheetTodayViews),
      daysLogged: daysLogged,
      avgDailyViews: avgDailyViews,
      viewsPerVisitor: totalUnique > 0 ? (totalViews / totalUnique) : 0,
      peakDay: peakDay,
      inSync: (propTotalViews === sheetTotalViews && propUnique === sheetTotalUnique)
    },
    sheets: {
      uniqueCandidates: countRows(UNIQUE_SHEET),
      panelEntries: countRows(ENTRY_SHEET),
      waitingEntries: countRows(waitName),
      visitorDays: daysLogged,
      announcements: countRows(ANNOUNCEMENTS_SHEET),
      schoolVacancies: countRows(SCHOOL_VACANCIES_SHEET),
      feedbackCount: countRows(FEEDBACK_SHEET),
      interviewExperiences: countRows(INTERVIEW_EXP_SHEET),
      candidateQueries: countRows(CANDIDATE_QUERIES_SHEET)
    },
    feedbackStats: _fbStats,
    aiConfig: getAdminAiConfig_(),
    aiMonetization: _monStats,
    subscriberStats: readNoticeSubscribersStats_(ss),
    interviewExpStats: _intStats,
    queryStats: _qStats,
    interviewAudio: getInterviewAudioConfig_(),
    subjectStats: _subjStats,
    intel: buildAdminExecutiveIntel_(ss, daily, _monStats, _fbStats, _intStats, _qStats, _inSync, totalUnique, _subjStats.list, _devLocs),
    cacheStatus: {
      creatorPhotoCached: photoCached
    },
    mapsEmbedKey: getMapsEmbedKey_(),
    pushConfig: (function(){ const c = getPushConfigInternal_(); return { ntfyTopic: c.ntfyTopic, oneSignalAppId: c.oneSignalAppId, hasOneSignalKey: Boolean(c.oneSignalApiKey), webhookUrl: c.webhookUrl }; })(),
    broadcasts: readAppBroadcasts_(),
    webAppUrl: getWebAppUrl_(),
    generatedAt: Utilities.formatDate(new Date(), tz, 'dd MMM yyyy, hh:mm:ss a')
  };
}

function clearPortalServerCache(passcode) {
  verifyAdminPasscode_(passcode);
  bumpAllCacheEpochs_();
  CacheService.getScriptCache().removeAll(['CREATOR_PHOTO_B64', 'PORTAL_AUX_V1', 'PORTAL_INT_EXP_V1', 'PORTAL_SUBJ_REG_V1', 'SUBHA_META_V1', 'SUBHA_META_V2', 'AI_WORKING_MODEL']);
  return {
    ok: true,
    message: 'All Gzip server caches cleared instantly (all 44 subjects + notices + interviews + Q&A refreshed) ⚡'
  };
}

function adminInitSubjectRegistry(passcode) {
  verifyAdminPasscode_(passcode);
  const created = initializeSubjectRegistry_();
  return {
    ok: true,
    created: created,
    message: created
      ? 'Created Subject_Registry with 35 WBSSC subjects (Physics PG LIVE)!'
      : 'Subject_Registry sheet already exists!'
  };
}

function adminInitCounsellingSheets(passcode) {
  verifyAdminPasscode_(passcode);
  const created = initializeCounsellingSheets_();
  return {
    ok: true,
    created: created,
    message: created.length
      ? 'Created sheet(s): ' + created.join(', ')
      : 'Announcements and School_Vacancies sheets already exist!'
  };
}

function syncVisitorCountersFromSheet(passcode) {
  verifyAdminPasscode_(passcode);
  const ss = getSpreadsheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const vSh = ss.getSheetByName(VISITOR_SHEET);
  if (!vSh || vSh.getLastRow() < 2) {
    throw new Error('Visitor_Stats sheet has no logged rows yet.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const vals = vSh.getDataRange().getValues();
    let totalViews = 0;
    let totalUnique = 0;
    let todayViews = 0;
    for (let i = 1; i < vals.length; i++) {
      const d = normalizeIsoDate_(vals[i][0], tz);
      if (!d) continue;
      const pv = Number(vals[i][1]) || 0;
      const uv = Number(vals[i][2]) || 0;
      totalViews += pv;
      totalUnique += uv;
      if (d === today) todayViews += pv;
    }
    PropertiesService.getScriptProperties().setProperties({
      TOTAL_VIEWS: String(totalViews),
      UNIQUE_VISITORS: String(totalUnique),
      TODAY_DATE: today,
      TODAY_VIEWS: String(todayViews)
    });
  } finally {
    try { if (lock.hasLock()) lock.releaseLock(); } catch (e) {}
  }

  return getAdminDashboardData(passcode);
}

function adminWriteMeritRanks(passcode) {
  verifyAdminPasscode_(passcode);
  const count = computeAndWriteMeritRanks_();
  return {
    ok: true,
    count: count,
    message: 'Updated Combined_Merit_Rank, Marks_Tied_Rank, and Medium_Merit_Rank for ' + count + ' Final Panel candidates.'
  };
}


function syncOfficialVacanciesSheet_() {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName(OFFICIAL_VACANCIES_SHEET);
  if (!sh) sh = ss.insertSheet(OFFICIAL_VACANCIES_SHEET);
  sh.clearContents();
  const rows = [[
    'Subject_Key', 'Subject_Name', 'PDF_Page', 'Medium', 'Vacancy_Category',
    'Vacancy_Gender', 'Official_Vacancies', 'Panel_Filled', 'Unfilled',
    'Fill_Status', 'Waiting_List', 'Panel_Top_Score', 'Panel_Min_Score'
  ]];
  const subjs = OFFICIAL_VACANCY_DATA.subjects || {};
  Object.keys(subjs).sort().forEach(function(sk) {
    const s = subjs[sk];
    (s.cells || []).forEach(function(c) {
      const unf = Math.max(0, c[3] - c[4]);
      const st = c[4] === 0 ? 'ZERO_CANDIDATE_OMITTED' : (unf > 0 ? 'PARTIAL_UNFILLED' : 'FILLED_100');
      rows.push([sk, s.name, s.page, c[0], c[1], c[2], c[3], c[4], unf, st, c[5], c[4] > 0 ? c[6] : '', c[4] > 0 ? c[7] : '']);
    });
  });
  sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  sh.getRange(1, 1, 1, rows[0].length).setFontWeight('bold');
  sh.setFrozenRows(1);
  return rows.length - 1;
}

function setupOfficialVacanciesSheet() {
  const count = syncOfficialVacanciesSheet_();
  SpreadsheetApp.getUi().alert('Synced ' + count + ' verified WBBSE official vacancy cells (12,445 posts across 36 subjects) to "' + OFFICIAL_VACANCIES_SHEET + '"!');
}

function adminSyncOfficialVacancies(passcode) {
  verifyAdminPasscode_(passcode);
  const count = syncOfficialVacanciesSheet_();
  return {
    ok: true,
    count: count,
    message: 'Synced ' + count + ' official WBBSE vacancy cells (12,445 posts across 36 subjects) into "' + OFFICIAL_VACANCIES_SHEET + '"!'
  };
}


// ==================== v4.0 CROSS-SUBJECT & XI-XII <-> IX-X UPWARD OVERLAP ENGINE ====================
function normalizePersonSig_(name, dob, gender) {
  const n = String(name || '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
  const d = String(dob || '').toUpperCase().replace(/[^A-Z0-9]+/g, '').trim();
  const g = String(gender || '').toUpperCase().charAt(0);
  return n && d ? (n + '|' + d + '|' + g) : '';
}

function getCrossSubjectOverlaps(activeSubjKey) {
  const cache = CacheService.getScriptCache();
  const cKey = 'PORTAL_CROSS_OV_V1_' + String(activeSubjKey || 'all').toLowerCase();
  const cached = cache.get(cKey);
  if (cached) {
    try { return JSON.parse(cached); } catch (e) {}
  }

  const masterSs = getSpreadsheet_();
  const registry = readSubjectRegistry_(masterSs);
  const liveList = registry.filter(function(s) { return s.status === 'LIVE'; });
  const activeSubj = resolveLiveSubject_(registry, activeSubjKey);
  const activeLevel = String(activeSubj.level || 'XI–XII');

  const ixToXiMap = {
    physical_sci_910: ['physics_pg', 'chemistry_pg'],
    life_sci_910: ['biology_pg'],
    math_910: ['mathematics_pg'],
    bengali_910: ['bengali_pg'],
    english_910: ['english_pg'],
    history_910: ['history_pg'],
    geography_910: ['geography_pg'],
    hindi_910: ['hindi_pg'],
    urdu_910: ['urdu_pg']
  };

  const activeBundle = loadSubjectBundle_(masterSs, activeSubj);
  const activeSigToRoll = {};
  const activeRolls = {};
  const idxCompact = function(compact, listType) {
    if (!compact || !compact.headers || !compact.rows) return;
    const h = compact.headers;
    const iRoll = h.indexOf('Roll_No'), iName = h.indexOf('Name'), iDob = h.indexOf('DOB'),
          iGen = h.indexOf('Candidate_Gender'), iMed = h.indexOf('Medium'),
          iTot = h.indexOf('Total'), iRnk = h.indexOf('Vacancy_Rank') >= 0 ? h.indexOf('Vacancy_Rank') : h.indexOf('Waiting_Rank');
    if (iRoll < 0 || iName < 0) return;
    compact.rows.forEach(function(r) {
      const roll = String(r[iRoll] || '').trim();
      if (!roll) return;
      const sig = normalizePersonSig_(r[iName], iDob >= 0 ? r[iDob] : '', iGen >= 0 ? r[iGen] : '');
      if (sig) activeSigToRoll[sig] = roll;
      if (!activeRolls[roll]) {
        activeRolls[roll] = {
          roll: roll, name: String(r[iName] || ''), med: iMed >= 0 ? String(r[iMed] || '') : '',
          listType: listType, total: iTot >= 0 ? Number(r[iTot]) || 0 : 0, rank: iRnk >= 0 ? String(r[iRnk] || '') : ''
        };
      }
    });
  };
  idxCompact(activeBundle.unique, 'PANEL');
  idxCompact(activeBundle.waiting, 'WAITING');

  const peerKeys = new Set();
  if (ixToXiMap[activeSubj.key]) {
    ixToXiMap[activeSubj.key].forEach(function(k) { peerKeys.add(k); });
  }
  Object.keys(ixToXiMap).forEach(function(ixK) {
    if (ixToXiMap[ixK].indexOf(activeSubj.key) >= 0) peerKeys.add(ixK);
  });
  const peers = liveList.filter(function(s) { return s.key !== activeSubj.key; })
    .sort(function(a, b) {
      const aPri = peerKeys.has(a.key) ? 0 : (a.level !== activeLevel ? 1 : 2);
      const bPri = peerKeys.has(b.key) ? 0 : (b.level !== activeLevel ? 1 : 2);
      return aPri - bPri || (a.sortOrder - b.sortOrder);
    }).slice(0, 10);

  const matchesByRoll = {};
  const scannedSubjects = [];
  let crossLevelCount = 0;
  let sameLevelCount = 0;

  peers.forEach(function(peer) {
    try {
      const pSs = openSubjectSpreadsheet_(masterSs, peer);
      const pU = readSheetCompact_(pSs, peer.uniqueSheet || UNIQUE_SHEET, 'Roll_No');
      if (!pU.headers.length) return;
      scannedSubjects.push({ key: peer.key, name: peer.name, level: peer.level, count: pU.rows.length });
      const h = pU.headers;
      const iRoll = h.indexOf('Roll_No'), iName = h.indexOf('Name'), iDob = h.indexOf('DOB'),
            iGen = h.indexOf('Candidate_Gender'), iMed = h.indexOf('Medium'),
            iTot = h.indexOf('Total'), iRnk = h.indexOf('Vacancy_Rank');
      const seenPeerRolls = {};
      pU.rows.forEach(function(r) {
        const pRoll = String(r[iRoll] || '').trim();
        if (!pRoll || seenPeerRolls[pRoll]) return;
        seenPeerRolls[pRoll] = true;
        const sig = normalizePersonSig_(r[iName], iDob >= 0 ? r[iDob] : '', iGen >= 0 ? r[iGen] : '');
        const matchedRoll = activeRolls[pRoll] ? pRoll : (sig && activeSigToRoll[sig] ? activeSigToRoll[sig] : '');
        if (matchedRoll) {
          const isCrossLevel = String(peer.level || '') !== activeLevel;
          if (isCrossLevel) crossLevelCount++;
          else sameLevelCount++;
          (matchesByRoll[matchedRoll] = matchesByRoll[matchedRoll] || []).push({
            subjectKey: peer.key, subjectName: peer.name, level: peer.level,
            isCrossLevel: isCrossLevel, peerRoll: pRoll,
            medium: iMed >= 0 ? String(r[iMed] || '') : '',
            total: iTot >= 0 ? Number(r[iTot]) || 0 : 0,
            rank: iRnk >= 0 ? String(r[iRnk] || '') : ''
          });
        }
      });
    } catch (e) {}
  });

  const liveIxCount = liveList.filter(function(s) { return String(s.level || '').indexOf('IX') === 0; }).length;
  const liveXiCount = liveList.filter(function(s) { return String(s.level || '').indexOf('XI') === 0; }).length;
  const result = {
    activeKey: activeSubj.key,
    activeLevel: activeLevel,
    scannedCount: scannedSubjects.length,
    scannedSubjects: scannedSubjects,
    liveXiCount: liveXiCount,
    liveIxCount: liveIxCount,
    sameLevelMatches: sameLevelCount,
    crossLevelMatches: crossLevelCount,
    matchesByRoll: matchesByRoll,
    officialXiAuditNote: 'Official 04 Dec 2026 Revised XI-XII Final Panel audit (11,520 rows across 33 active subjects) confirms 0 multi-subject duplicates within XI-XII (single exam date). Upward overlap activates automatically as Class IX-X panels go LIVE.'
  };
  try {
    const raw = JSON.stringify(result);
    if (raw.length < 90000) cache.put(cKey, raw, 600);
  } catch (e) {}
  return result;
}


// ==================== v4.1 USER FEEDBACK & ADMIN INBOX MODULE ====================
function ensureFeedbackSheet_(ss) {
  let sh = ss.getSheetByName(FEEDBACK_SHEET);
  if (!sh) {
    sh = ss.insertSheet(FEEDBACK_SHEET);
    const headers = [
      'Feedback_ID', 'Timestamp', 'Category', 'Rating', 'User_Name',
      'Roll_No', 'Contact', 'Message', 'Subject_Key', 'Medium',
      'Active_Tab', 'Device', 'Status', 'Admin_Note'
    ];
    sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sh.setFrozenRows(1);
    try {
      sh.setColumnWidth(1, 145);
      sh.setColumnWidth(2, 145);
      sh.setColumnWidth(3, 145);
      sh.setColumnWidth(8, 360);
      sh.setColumnWidth(13, 110);
      sh.setColumnWidth(14, 220);
    } catch (e) {}
  }
  return sh;
}

function setupFeedbackSheet() {
  const ss = getSpreadsheet_();
  ensureFeedbackSheet_(ss);
  SpreadsheetApp.getUi().alert('"' + FEEDBACK_SHEET + '" sheet is ready! User feedback submitted from the portal will appear here and inside the Admin Dashboard.');
}

function submitUserFeedback(payload) {
  const p = payload || {};
  // Silent honeypot check for bots
  if (String(p.website || '').trim()) {
    return { ok: true, id: 'FB-OK', message: 'Thank you for your feedback!' };
  }

  const allowedCats = ['Bug Report', 'Data / Rank Doubt', 'Feature Suggestion', 'Appreciation', 'Submit School Vacancy'];
  const rawCat = String(p.category || 'Feature Suggestion').trim();
  const category = allowedCats.indexOf(rawCat) >= 0 ? rawCat : 'Feature Suggestion';
  const rating = Math.min(5, Math.max(1, parseInt(p.rating, 10) || 5));
  const message = String(p.message || '').trim().slice(0, 1200);
  if (message.length < 5) {
    throw new Error('Please write at least 5 characters in your message.');
  }

  // Server-side per-device cooldown (90 seconds) & daily cap (6/day) via CacheService
  const devId = String(p.deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'anon';
  const cache = CacheService.getScriptCache();
  const coolKey = 'FB_COOL_' + devId;
  if (cache.get(coolKey)) {
    throw new Error('Please wait ~2 minutes before sending another feedback submission.');
  }
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const dayTag = Utilities.formatDate(new Date(), tz, 'yyyyMMdd');
  const dayKey = 'FB_DAY_' + dayTag + '_' + devId;
  const dayCnt = Number(cache.get(dayKey) || 0);
  if (dayCnt >= 6) {
    throw new Error('Daily feedback limit reached for this device. Thank you for helping improve the portal!');
  }

  const cleanField = function(v, maxLen) {
    return String(v || '').replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
  };
  const userName = cleanField(p.userName, 80) || 'Anonymous';
  const rollNo = cleanField(p.rollNo, 24);
  const contact = cleanField(p.contact, 80);
  const subjectKey = cleanField(p.subjectKey, 48);
  const medium = cleanField(p.medium, 24);
  const activeTab = cleanField(p.activeTab, 24);
  const device = cleanField(p.device, 32);

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  let fbId = '';
  try {
    const ss = getSpreadsheet_();
    const sh = ensureFeedbackSheet_(ss);
    const now = new Date();
    const ts = Utilities.formatDate(now, tz, 'dd MMM yyyy, hh:mm a');
    const rnd = String(Math.floor(1000 + Math.random() * 9000));
    fbId = 'FB-' + Utilities.formatDate(now, tz, 'yyMMdd') + '-' + rnd;
    sh.appendRow([
      fbId, ts, category, rating, userName,
      rollNo, contact, message, subjectKey, medium,
      activeTab, device, 'OPEN', ''
    ]);
  } finally {
    lock.releaseLock();
  }

  try {
    cache.put(coolKey, '1', 90);
    cache.put(dayKey, String(dayCnt + 1), 21600);
  } catch (e) {}

  return {
    ok: true,
    id: fbId,
    message: 'Feedback received (' + fbId + '). Thank you for helping improve the portal!'
  };
}

function readAdminFeedbackStats_(ss) {
  const sh = ss.getSheetByName(FEEDBACK_SHEET);
  if (!sh || sh.getLastRow() <= 1) {
    return { total: 0, openCount: 0, resolvedCount: 0, avgRating: 0, byCategory: {}, items: [] };
  }
  const vals = sh.getDataRange().getValues();
  const items = [];
  let openCount = 0, resolvedCount = 0, sumRating = 0;
  const byCategory = {};
  for (let i = 1; i < vals.length; i++) {
    const r = vals[i];
    const id = String(r[0] || '').trim();
    if (!id) continue;
    const cat = String(r[2] || 'General').trim();
    const rating = Number(r[3]) || 0;
    const st = String(r[12] || 'OPEN').trim().toUpperCase();
    if (st === 'RESOLVED' || st === 'DISMISSED') resolvedCount++;
    else openCount++;
    sumRating += rating;
    byCategory[cat] = (byCategory[cat] || 0) + 1;
    items.push({
      id: id,
      timestamp: String(r[1] || ''),
      category: cat,
      rating: rating,
      userName: String(r[4] || 'Anonymous'),
      rollNo: String(r[5] || ''),
      contact: String(r[6] || ''),
      message: String(r[7] || ''),
      subjectKey: String(r[8] || ''),
      medium: String(r[9] || ''),
      activeTab: String(r[10] || ''),
      device: String(r[11] || ''),
      status: st,
      adminNote: String(r[13] || '')
    });
  }
  const total = items.length;
  return {
    total: total,
    openCount: openCount,
    resolvedCount: resolvedCount,
    avgRating: total ? Number((sumRating / total).toFixed(2)) : 0,
    byCategory: byCategory,
    items: items.reverse().slice(0, 100)
  };
}

function adminUpdateFeedbackStatus(passcode, feedbackId, newStatus, adminNote) {
  verifyAdminPasscode_(passcode);
  const targetId = String(feedbackId || '').trim();
  if (!targetId) throw new Error('Missing feedback ID.');
  const st = String(newStatus || 'RESOLVED').trim().toUpperCase();
  const allowedSt = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'DISMISSED'];
  const finalSt = allowedSt.indexOf(st) >= 0 ? st : 'RESOLVED';

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  let found = false;
  try {
    const ss = getSpreadsheet_();
    const sh = ensureFeedbackSheet_(ss);
    const last = sh.getLastRow();
    if (last > 1) {
      const ids = sh.getRange(2, 1, last - 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) {
        if (String(ids[i][0] || '').trim() === targetId) {
          sh.getRange(i + 2, 13).setValue(finalSt);
          if (adminNote !== undefined && adminNote !== null) {
            sh.getRange(i + 2, 14).setValue(String(adminNote).trim().slice(0, 300));
          }
          found = true;
          break;
        }
      }
    }
  } finally {
    lock.releaseLock();
  }
  if (!found) throw new Error('Feedback ID not found: ' + targetId);
  return { ok: true, id: targetId, status: finalSt, feedbackStats: readAdminFeedbackStats_(getSpreadsheet_()) };
}


// ==================== v4.2 HYBRID GEMINI AI ASSISTANT ENGINE ====================
function getAiConfigInternal_() {
  const props = PropertiesService.getScriptProperties();
  const apiKey = String(props.getProperty('GEMINI_API_KEY') || '').trim();
  const rawModel = String(props.getProperty('GEMINI_MODEL') || DEFAULT_GEMINI_MODEL).trim();
  const model = ALLOWED_GEMINI_MODELS.indexOf(rawModel) >= 0 ? rawModel : DEFAULT_GEMINI_MODEL;
  const enabledProp = props.getProperty('AI_ENABLED');
  const enabled = enabledProp === null ? Boolean(apiKey) : (String(enabledProp) === '1');
  const publicVisible = String(props.getProperty('AI_PUBLIC_VISIBLE') || '0') === '1';
  const pollPopupEnabled = String(props.getProperty('AI_POLL_POPUP') || '0') === '1';
  const counsellingPaywall = String(props.getProperty('COUNSELLING_PAYWALL') === null ? '1' : props.getProperty('COUNSELLING_PAYWALL')) === '1';
  const globalDailyLimit = Math.max(10, Math.min(10000, parseInt(props.getProperty('AI_DAILY_LIMIT') || '400', 10) || 400));
  const userDailyLimit = Math.max(1, Math.min(50, parseInt(props.getProperty('AI_USER_DAILY_LIMIT') || '6', 10) || 6));
  const rawTrial = props.getProperty('AI_FREE_TRIAL_COUNT');
  const freeTrialCount = rawTrial === null ? 2 : Math.max(0, Math.min(10, parseInt(rawTrial, 10) || 0));

  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const savedDay = String(props.getProperty('AI_USAGE_DATE') || '');
  const todayCalls = savedDay === today ? (parseInt(props.getProperty('AI_USAGE_COUNT') || '0', 10) || 0) : 0;

  return {
    apiKey: apiKey,
    hasKey: Boolean(apiKey),
    model: model,
    enabled: enabled,
    publicVisible: publicVisible,
    pollPopupEnabled: pollPopupEnabled,
    counsellingPaywall: counsellingPaywall,
    globalDailyLimit: globalDailyLimit,
    userDailyLimit: userDailyLimit,
    freeTrialCount: freeTrialCount,
    today: today,
    todayCalls: todayCalls
  };
}

function getAiPublicStatus_() {
  const cfg = getAiConfigInternal_();
  return {
    cloudReady: Boolean(cfg.hasKey && cfg.enabled && cfg.todayCalls < cfg.globalDailyLimit),
    hasKey: cfg.hasKey,
    enabled: cfg.enabled,
    publicVisible: cfg.publicVisible,
    pollPopupEnabled: cfg.pollPopupEnabled,
    counsellingPaywall: cfg.counsellingPaywall,
    model: cfg.model,
    userDailyLimit: cfg.userDailyLimit,
    freeTrialCount: cfg.freeTrialCount,
    globalRemaining: Math.max(0, cfg.globalDailyLimit - cfg.todayCalls),
    upi: getUpiConfigInternal_()
  };
}

function getAdminAiConfig_() {
  const cfg = getAiConfigInternal_();
  const k = cfg.apiKey;
  const masked = k ? (k.length > 10 ? (k.slice(0, 6) + '••••••' + k.slice(-4)) : '••••••••') : '';
  return {
    hasKey: cfg.hasKey,
    maskedKey: masked,
    model: cfg.model,
    allowedModels: ALLOWED_GEMINI_MODELS,
    enabled: cfg.enabled,
    publicVisible: cfg.publicVisible,
    pollPopupEnabled: cfg.pollPopupEnabled,
    counsellingPaywall: cfg.counsellingPaywall,
    globalDailyLimit: cfg.globalDailyLimit,
    userDailyLimit: cfg.userDailyLimit,
    freeTrialCount: cfg.freeTrialCount,
    todayCalls: cfg.todayCalls,
    today: cfg.today,
    upi: getUpiConfigInternal_()
  };
}

function setupGeminiApiKeyPrompt() {
  const ui = SpreadsheetApp.getUi();
  const res = ui.prompt(
    'Configure Gemini AI API Key',
    'Paste your Google AI Studio Gemini API key (stored securely in ScriptProperties, never exposed to users). Leave blank to cancel:',
    ui.ButtonSet.OK_CANCEL
  );
  if (res.getSelectedButton() === ui.Button.OK) {
    const key = String(res.getResponseText() || '').trim();
    if (key) {
      const props = PropertiesService.getScriptProperties();
      props.setProperty('GEMINI_API_KEY', key);
      props.setProperty('AI_ENABLED', '1');
      if (!props.getProperty('GEMINI_MODEL')) props.setProperty('GEMINI_MODEL', DEFAULT_GEMINI_MODEL);
      ui.alert('Gemini API key saved securely! Hybrid Cloud AI is now ACTIVE on your portal.');
    }
  }
}

function incrementGlobalAiUsage_(today) {
  const lock = LockService.getScriptLock();
  try {
    if (!lock.tryLock(350)) return 0;
    const props = PropertiesService.getScriptProperties();
    const curDay = String(props.getProperty('AI_USAGE_DATE') || '');
    const curCnt = curDay === today ? (parseInt(props.getProperty('AI_USAGE_COUNT') || '0', 10) || 0) : 0;
    props.setProperties({ AI_USAGE_DATE: today, AI_USAGE_COUNT: String(curCnt + 1) }, false);
    return curCnt + 1;
  } catch (e) {
    return 0;
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

function assertAiAccessAllowed_(adminPassOpt, aiPassOpt, deviceIdOpt) {
  const cfg = getAiConfigInternal_();
  const expAdmin = getAdminPasscode_();
  if (expAdmin && adminPassOpt && String(adminPassOpt).trim() === expAdmin) {
    return { cfg: cfg, accessRole: 'admin', passInfo: null };
  }
  if (aiPassOpt && String(aiPassOpt).trim()) {
    const pv = validateAiPassInternal_(aiPassOpt, deviceIdOpt, false);
    if (pv && pv.ok) {
      return { cfg: cfg, accessRole: 'paid_pass', passInfo: pv };
    }
    throw new Error(pv && pv.reason ? pv.reason : 'Invalid or expired SUBHA AI Pass Code.');
  }
  if (cfg.publicVisible) {
    return { cfg: cfg, accessRole: 'public', passInfo: null };
  }
  if (cfg.freeTrialCount > 0 && cfg.hasKey && cfg.enabled) {
    return { cfg: cfg, accessRole: 'free_trial', passInfo: null };
  }
  verifyAdminPasscode_(adminPassOpt);
  return { cfg: cfg, accessRole: 'admin', passInfo: null };
}

function warmSubhaAiServer(adminPassOpt, aiPassOpt, deviceIdOpt) {
  // Lightweight container pre-warmer (supports Admin, Valid Paid Pass, or Public Mode)
  assertAiAccessAllowed_(adminPassOpt, aiPassOpt, deviceIdOpt);
  try {
    const cache = CacheService.getScriptCache();
    if (!cache.get('SUBHA_META_V2')) {
      getCachedMasterSheetsMeta_();
    }
  } catch (e) {}
  return { ok: true, aiStatus: getAiPublicStatus_() };
}

function callGeminiRest_(apiKey, primaryModel, systemInstruction, userPrompt, maxTokens) {
  const cache = CacheService.getScriptCache();
  const cachedWorking = cache.get('AI_WORKING_MODEL');
  const preferred = (cachedWorking && ALLOWED_GEMINI_MODELS.indexOf(cachedWorking) >= 0) ? cachedWorking : primaryModel;
  const chain = [preferred].concat(
    ALLOWED_GEMINI_MODELS.filter(function(m) { return m !== preferred; })
  );
  let lastErr = 'Gemini API request failed.';

  for (let i = 0; i < chain.length; i++) {
    const model = chain[i];
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';

    // Gemini 3.8 Flash & Gemini 4 Hydrogen require thinkingLevel 'LOW' (not 'MINIMAL'); 3.5/3.6/3.1 support 'MINIMAL'
    const genCfg = {
      temperature: 0.3,
      maxOutputTokens: Math.max(256, Number(maxTokens) || 512)
    };
    if (/gemini-3\.8|gemini-4/i.test(model)) {
      genCfg.thinkingConfig = { thinkingLevel: 'LOW' };
    } else if (/gemini-3\.[156]|gemini-3-flash/i.test(model)) {
      genCfg.thinkingConfig = { thinkingLevel: 'MINIMAL' };
    }

    const doFetch = function(cfgObj) {
      return UrlFetchApp.fetch(url, {
        method: 'post',
        contentType: 'application/json',
        headers: { 'x-goog-api-key': apiKey },
        payload: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: cfgObj
        }),
        muteHttpExceptions: true
      });
    };

    let resp = doFetch(genCfg);
    let rCode = resp.getResponseCode();
    let rawText = resp.getContentText() || '';

    if (rCode === 400 && genCfg.thinkingConfig) {
      delete genCfg.thinkingConfig;
      genCfg.maxOutputTokens = Math.max(512, genCfg.maxOutputTokens);
      resp = doFetch(genCfg);
      rCode = resp.getResponseCode();
      rawText = resp.getContentText() || '';
    }

    if (rCode >= 200 && rCode < 300) {
      const json = JSON.parse(rawText);
      const parts = json && json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts;
      const out = (parts || []).filter(function(p) { return !p.thought; }).map(function(p) { return p.text || ''; }).join('').trim();
      if (out) {
        try { cache.put('AI_WORKING_MODEL', model, 3600); } catch (e) {}
        return { ok: true, model: model, text: out };
      }
      lastErr = 'Empty response from ' + model + ' (thinking consumed tokens)';
      if (i < chain.length - 1) continue;
    }
    if ((rCode === 400 || rCode === 403 || rCode === 404 || rCode === 429 || rCode === 500 || rCode === 503) && i < chain.length - 1) {
      let shortErr = 'HTTP ' + rCode;
      try {
        const ej2 = JSON.parse(rawText);
        if (ej2 && ej2.error && ej2.error.message) shortErr = 'HTTP ' + rCode + ' (' + ej2.error.message.slice(0, 90) + ')';
      } catch (e) {}
      lastErr = model + ': ' + shortErr;
      continue;
    }
    let errMsg = 'HTTP ' + rCode;
    try {
      const ej = JSON.parse(rawText);
      if (ej && ej.error && ej.error.message) errMsg = ej.error.message;
    } catch (e) {}
    return { ok: false, code: rCode, error: errMsg };
  }
  return { ok: false, code: 404, error: lastErr };
}

function callGeminiJsonRest_(apiKey, primaryModel, systemInstruction, userPrompt, maxTokens, responseSchemaObj) {
  const cache = CacheService.getScriptCache();
  const cachedWorking = cache.get('AI_WORKING_MODEL');
  const preferred = (cachedWorking && ALLOWED_GEMINI_MODELS.indexOf(cachedWorking) >= 0) ? cachedWorking : primaryModel;
  const chain = [preferred].concat(
    ALLOWED_GEMINI_MODELS.filter(function(m) { return m !== preferred; })
  );
  let lastErr = 'Gemini JSON API request failed.';

  for (let i = 0; i < chain.length; i++) {
    const model = chain[i];
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';

    const genCfg = {
      temperature: 0.3,
      maxOutputTokens: Math.max(2048, Number(maxTokens) || 8192),
      responseMimeType: 'application/json'
    };
    if (responseSchemaObj) {
      genCfg.responseSchema = responseSchemaObj;
    }
    if (/gemini-3\.8|gemini-4/i.test(model)) {
      genCfg.thinkingConfig = { thinkingLevel: 'LOW' };
    } else if (/gemini-3\.[156]|gemini-3-flash/i.test(model)) {
      genCfg.thinkingConfig = { thinkingLevel: 'MINIMAL' };
    }

    const doFetch = function(cfgObj) {
      return UrlFetchApp.fetch(url, {
        method: 'post',
        contentType: 'application/json',
        headers: { 'x-goog-api-key': apiKey },
        payload: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: cfgObj
        }),
        muteHttpExceptions: true
      });
    };

    let resp = doFetch(genCfg);
    let rCode = resp.getResponseCode();
    let rawText = resp.getContentText() || '';

    if (rCode === 400 && genCfg.responseSchema) {
      delete genCfg.responseSchema;
      resp = doFetch(genCfg);
      rCode = resp.getResponseCode();
      rawText = resp.getContentText() || '';
    }
    if (rCode === 400 && genCfg.thinkingConfig) {
      delete genCfg.thinkingConfig;
      resp = doFetch(genCfg);
      rCode = resp.getResponseCode();
      rawText = resp.getContentText() || '';
    }
    if (rCode === 400 && genCfg.responseMimeType) {
      delete genCfg.responseMimeType;
      resp = doFetch(genCfg);
      rCode = resp.getResponseCode();
      rawText = resp.getContentText() || '';
    }

    if (rCode >= 200 && rCode < 300) {
      const json = JSON.parse(rawText);
      const parts = json && json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts;
      const out = (parts || []).filter(function(p) { return !p.thought; }).map(function(p) { return p.text || ''; }).join('').trim();
      if (out) {
        try { cache.put('AI_WORKING_MODEL', model, 3600); } catch (e) {}
        return { ok: true, model: model, text: out };
      }
      lastErr = 'Empty response from ' + model + ' (thinking consumed tokens)';
      if (i < chain.length - 1) continue;
    }
    if ((rCode === 400 || rCode === 403 || rCode === 404 || rCode === 429 || rCode === 500 || rCode === 503) && i < chain.length - 1) {
      let shortErr = 'HTTP ' + rCode;
      try {
        const ej2 = JSON.parse(rawText);
        if (ej2 && ej2.error && ej2.error.message) shortErr = 'HTTP ' + rCode + ' (' + ej2.error.message.slice(0, 90) + ')';
      } catch (e) {}
      lastErr = model + ': ' + shortErr;
      continue;
    }
    let errMsg = 'HTTP ' + rCode;
    try {
      const ej = JSON.parse(rawText);
      if (ej && ej.error && ej.error.message) errMsg = ej.error.message;
    } catch (e) {}
    return { ok: false, code: rCode, error: errMsg };
  }
  return { ok: false, code: 404, error: lastErr };
}

// ==================== SUBHA AI ALL-SHEETS LIVE ACCESS ENGINE (TURBO CACHED) ====================
const SUBHA_SUBJECT_ALIASES_ = {
  physics: ['physics', 'phy', 'পদার্থবিদ্যা', 'ফিজিক্স'],
  chemistry: ['chemistry', 'chem', 'রসায়ন', 'কেমিস্ট্রি'],
  mathematics: ['mathematics', 'maths', 'math', 'গণিত', 'অঙ্ক'],
  biological_science: ['biological science', 'biology', 'bio science', 'life science', 'জীববিজ্ঞান', 'বায়োলজি'],
  bengali: ['bengali', 'bangla', 'বাংলা'],
  english: ['english', 'ইংরেজি'],
  history: ['history', 'ইতিহাস'],
  geography: ['geography', 'ভূগোল'],
  sanskrit: ['sanskrit', 'সংস্কৃত'],
  political_science: ['political science', 'pol science', 'রাষ্ট্রবিজ্ঞান'],
  philosophy: ['philosophy', 'দর্শন'],
  education: ['education', 'শিক্ষাবিজ্ঞান'],
  economics: ['economics', 'অর্থনীতি'],
  commerce: ['commerce', 'বাণিজ্য'],
  accountancy: ['accountancy', 'accounts', 'হিসাবশাস্ত্র'],
  computer_science: ['computer science', 'comp science', 'কম্পিউটার সায়েন্স'],
  computer_application: ['computer application', 'comp app', 'কম্পিউটার অ্যাপ্লিকেশন'],
  nutrition: ['nutrition', 'পুষ্টিবিজ্ঞান'],
  sociology: ['sociology', 'সমাজবিজ্ঞান'],
  psychology: ['psychology', 'মনোবিজ্ঞান'],
  environmental_studies: ['environmental studies', 'evs', 'env studies', 'পরিবেশবিদ্যা'],
  home_mgmt_nursing: ['home management', 'home nursing', 'হোম ম্যানেজমেন্ট'],
  home_science: ['home science', 'হোম সায়েন্স'],
  physical_education: ['physical education', 'phys ed', 'শারীরশিক্ষা'],
  music: ['music', 'সংগীত'],
  hindi: ['hindi', 'হিন্দি'],
  urdu: ['urdu', 'উর্দু'],
  arabic: ['arabic', 'আরবি'],
  santhali: ['santhali', 'সাঁওতালি'],
  agriculture: ['agriculture', 'কৃষিবিজ্ঞান'],
  agronomy: ['agronomy', 'অ্যাগ্রোনমি'],
  anthropology: ['anthropology', 'নৃবিজ্ঞান'],
  statistics: ['statistics', 'রাশিবিজ্ঞান'],
  nepali: ['nepali', 'নেপালি'],
  persian: ['persian', 'ফার্সি'],
  visual_arts: ['visual arts', 'চারুকলা']
};

function detectMentionedSubjects_(question) {
  const q = String(question || '').toLowerCase();
  const hits = [];
  Object.keys(SUBHA_SUBJECT_ALIASES_).forEach(function(key) {
    const terms = SUBHA_SUBJECT_ALIASES_[key];
    for (let i = 0; i < terms.length; i++) {
      const t = terms[i];
      if (t.length <= 3) {
        if (new RegExp('\\b' + t + '\\b', 'i').test(q)) { hits.push(key); break; }
      } else if (q.indexOf(t) >= 0) {
        hits.push(key); break;
      }
    }
  });
  return hits;
}

function getCachedMasterSheetsMeta_() {
  const cache = CacheService.getScriptCache();
  const cached = cache.get('SUBHA_META_V2');
  if (cached) {
    try { return JSON.parse(cached); } catch (e) {}
  }

  const masterSs = getSpreadsheet_();
  const registry = readSubjectRegistry_(masterSs);
  const liveSubjects = registry.filter(function(s) { return s.status === 'LIVE'; });

  let announcements = [];
  try {
    const aComp = readSheetCompact_(masterSs, ANNOUNCEMENTS_SHEET, 'Title');
    if (aComp.headers && aComp.rows && aComp.rows.length) {
      const h = aComp.headers;
      const iT = h.indexOf('Type'), iD = h.indexOf('Date'), iTi = h.indexOf('Title'),
            iSt = h.indexOf('Status'), iSu = h.indexOf('Summary');
      announcements = aComp.rows.slice(0, 6).map(function(r) {
        return {
          type: iT >= 0 ? String(r[iT] || '') : '',
          date: iD >= 0 ? String(r[iD] || '') : '',
          title: iTi >= 0 ? String(r[iTi] || '') : '',
          status: iSt >= 0 ? String(r[iSt] || '') : '',
          summary: iSu >= 0 ? String(r[iSu] || '').slice(0, 120) : ''
        };
      });
    }
  } catch (e) {}

  let schoolRows = [];
  try {
    const sComp = readSheetCompact_(masterSs, SCHOOL_VACANCIES_SHEET, 'School_Name');
    if (sComp.headers && sComp.rows && sComp.rows.length) {
      const h = sComp.headers;
      const iN = h.indexOf('School_Name'), iDi = h.indexOf('District'),
            iM = h.indexOf('Medium'), iC = h.indexOf('Vacancy_Category'),
            iG = h.indexOf('Vacancy_Gender'), iV = h.indexOf('Vacancies');
      schoolRows = sComp.rows.slice(0, 220).map(function(r) {
        return [
          iN >= 0 ? String(r[iN] || '') : '',
          iDi >= 0 ? String(r[iDi] || '') : '',
          iM >= 0 ? String(r[iM] || '') : '',
          iC >= 0 ? String(r[iC] || '') : '',
          iG >= 0 ? String(r[iG] || '') : '',
          iV >= 0 ? (Number(r[iV]) || 1) : 1
        ];
      });
    }
  } catch (e) {}

  const meta = {
    totalSubjects: registry.length,
    liveSubjects: liveSubjects.map(function(s) {
      return {
        key: s.key, name: s.name, level: s.level || 'XI–XII',
        stage: s.stage || (String(s.level || '').indexOf('IX') === 0 ? 'INTERVIEW_LIST' : 'FINAL_PANEL'),
        sortOrder: s.sortOrder || 99,
        spreadsheetId: s.spreadsheetId || '',
        uniqueSheet: s.uniqueSheet || '',
        entriesSheet: s.entriesSheet || s.entrySheet || '',
        entrySheet: s.entriesSheet || s.entrySheet || '',
        waitingSheet: s.waitingSheet || ''
      };
    }),
    announcements: announcements,
    schoolRows: schoolRows
  };
  try {
    const raw = JSON.stringify(meta);
    if (raw.length < 90000) cache.put('SUBHA_META_V2', raw, 600);
  } catch (e) {}
  return meta;
}

function normalizeAiFuzzy_(str) {
  let s = String(str || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  const pairs = [
    [/\bmondal\b/g, 'mandal'], [/\bchattopadhyay\b/g, 'chatterjee'], [/\bbandyopadhyay\b/g, 'banerjee'],
    [/\bmukhopadhyay\b/g, 'mukherjee'], [/\bbhattacharyya\b/g, 'bhattacharya'], [/\bchakrabarty\b/g, 'chakraborty'],
    [/\bmazumdar\b/g, 'majumdar'], [/\bmajumder\b/g, 'majumdar'], [/\bshaw\b/g, 'saha'], [/\bray\b/g, 'roy'],
    [/\bhaldar\b/g, 'halder'], [/\bmaiti\b/g, 'maity'], [/\bde\b/g, 'dey'], [/\bgangopadhyay\b/g, 'ganguly'],
    [/\bpal\b/g, 'paul'], [/\bmahato\b/g, 'mahata']
  ];
  for (let i = 0; i < pairs.length; i++) s = s.replace(pairs[i][0], pairs[i][1]);
  return s;
}

function summarizeLiveSubjectSheet_(masterSs, subjEntry, queryLower, targetRoll, nameTokens) {
  const isCandidateSearch = Boolean(targetRoll || (nameTokens && nameTokens.length >= 1));
  const cache = CacheService.getScriptCache();
  const sumKey = 'SUBHA_SUBJ_SUM_' + String(subjEntry.key || '').toLowerCase();

  // For non-candidate queries, return 10-min cached subject summary in ~5ms!
  if (!isCandidateSearch) {
    const cached = cache.get(sumKey);
    if (cached) {
      try { return JSON.parse(cached); } catch (e) {}
    }
  }

  const out = {
    key: subjEntry.key,
    name: subjEntry.name,
    level: subjEntry.level || 'XI–XII',
    panelUniqueCount: 0,
    panelEntriesCount: 0,
    waitingEntriesCount: 0,
    mediums: {},
    cutoffs: [],
    top3: [],
    matchedCandidates: []
  };
  try {
    const sSs = openSubjectSpreadsheet_(masterSs, subjEntry);
    const isIntStage = String(subjEntry.stage || '').toUpperCase() === 'INTERVIEW_LIST' || String(subjEntry.level || '').indexOf('IX') === 0;
    const uTabName = resolveSheetNameFlex_(sSs, subjEntry.uniqueSheet || UNIQUE_SHEET, ['Unique_Candidates', 'Unique Candidates', 'Interview_Unique']);
    const eTabName = resolveSheetNameFlex_(sSs, subjEntry.entriesSheet || subjEntry.entrySheet || ENTRY_SHEET, ['All_Panel_Entries', 'All Panel Entries', 'Interview_Entries']);
    const pU = readSheetCompact_(sSs, uTabName, 'Roll_No');
    // For IX-X Interview List (0 duplicates, Unique == Entries), skip redundant 2nd sheet read for 2x faster scanning!
    const pE = (isIntStage && pU.rows && pU.rows.length) ? { headers: [], rows: [] } : readSheetCompact_(sSs, eTabName, 'Roll_No');
    const wName = isIntStage ? '' : (subjEntry.waitingSheet && sSs.getSheetByName(subjEntry.waitingSheet) ? subjEntry.waitingSheet : findWaitingSheetName_(sSs));
    const wE = wName ? readSheetCompact_(sSs, wName, 'Roll_No') : { headers: [], rows: [] };

    out.panelUniqueCount = (pU.rows || []).length;
    out.panelEntriesCount = (pE.rows || []).length;
    out.waitingEntriesCount = (wE.rows || []).length;

    const parseRows = function(compact, listType) {
      if (!compact || !compact.headers || !compact.rows || !compact.rows.length) return [];
      const h = compact.headers;
      const idx = function(names) {
        for (let i = 0; i < names.length; i++) {
          const p = h.indexOf(names[i]);
          if (p >= 0) return p;
        }
        return -1;
      };
      const iRoll = idx(['Roll_No']), iName = idx(['Name']), iMed = idx(['Medium']),
            iDob = idx(['DOB', 'Date_of_Birth']), iSl = idx(['SL_No']), iVac = idx(['Vacancies']),
            iPg = idx(['PDF_Page']),
            iCCat = idx(['Candidate_Category']), iCGen = idx(['Candidate_Gender']),
            iVCat = idx(['Vacancy_Category']), iVGen = idx(['Vacancy_Gender']),
            iTot = idx(['Total']), iOmr = idx(['OMR']), iInt = idx(['Interview']),
            iEdu = idx(['Educational_Qualification', 'Qualification']),
            iExp = idx(['Experience_Score', 'Experience']),
            iRnk = idx(['Vacancy_Rank', 'Waiting_Rank']);
      return compact.rows.map(function(r) {
        return {
          listType: listType,
          slNo: iSl >= 0 ? (Number(r[iSl]) || 0) : 0,
          vacancies: iVac >= 0 ? (Number(r[iVac]) || 0) : 0,
          pdfPage: iPg >= 0 ? String(r[iPg] || '').trim() : '',
          dob: iDob >= 0 ? String(r[iDob] || '').trim() : '',
          roll: iRoll >= 0 ? String(r[iRoll] || '').trim() : '',
          name: iName >= 0 ? String(r[iName] || '').trim() : '',
          medium: iMed >= 0 && String(r[iMed] || '').trim() ? String(r[iMed]).trim() : 'Bengali',
          cCat: iCCat >= 0 ? String(r[iCCat] || '').trim() : '',
          cGen: iCGen >= 0 ? String(r[iCGen] || '').trim() : '',
          vCat: iVCat >= 0 ? String(r[iVCat] || '').trim() : '',
          vGen: iVGen >= 0 ? String(r[iVGen] || '').trim() : '',
          total: iTot >= 0 ? (Number(r[iTot]) || 0) : 0,
          omr: iOmr >= 0 ? (Number(r[iOmr]) || 0) : 0,
          edu: iEdu >= 0 ? (Number(r[iEdu]) || 0) : 0,
          interview: iInt >= 0 ? (Number(r[iInt]) || 0) : 0,
          exp: iExp >= 0 ? (Number(r[iExp]) || 0) : 0,
          rank: iRnk >= 0 ? String(r[iRnk] || '').trim() : ''
        };
      });
    };

    const panelRows = parseRows(pE.rows && pE.rows.length ? pE : pU, 'PANEL');
    const waitRows = parseRows(wE, 'WAITING');

    if (!isCandidateSearch) {
    const grpMap = {};
    const seenPanelRolls = {};
    panelRows.forEach(function(r) {
      if (!seenPanelRolls[r.roll]) {
        seenPanelRolls[r.roll] = true;
        out.mediums[r.medium] = (out.mediums[r.medium] || 0) + 1;
      }
      const gk = r.medium + '|' + r.vCat + '|' + r.vGen;
      if (!grpMap[gk]) grpMap[gk] = { med: r.medium, cat: r.vCat, gen: r.vGen, pCnt: 0, pMax: -1, pMin: 999, wCnt: 0, wMax: -1, wMin: 999 };
      const g = grpMap[gk];
      g.pCnt++;
      if (r.total > g.pMax) g.pMax = r.total;
      if (r.total < g.pMin) g.pMin = r.total;
    });
    waitRows.forEach(function(r) {
      const gk = r.medium + '|' + r.vCat + '|' + r.vGen;
      if (!grpMap[gk]) grpMap[gk] = { med: r.medium, cat: r.vCat, gen: r.vGen, pCnt: 0, pMax: -1, pMin: 999, wCnt: 0, wMax: -1, wMin: 999 };
      const g = grpMap[gk];
      g.wCnt++;
      if (r.total > g.wMax) g.wMax = r.total;
      if (r.total < g.wMin) g.wMin = r.total;
    });

    out.cutoffs = Object.keys(grpMap).map(function(k) {
      const g = grpMap[k];
      return {
        med: g.med, cat: g.cat, gen: g.gen,
        pCnt: g.pCnt, pMin: g.pCnt ? g.pMin : null, pMax: g.pCnt ? g.pMax : null,
        wCnt: g.wCnt, wMin: g.wCnt ? g.wMin : null, wMax: g.wCnt ? g.wMax : null
      };
    }).slice(0, 22);

    const uniqueByRoll = {};
    panelRows.forEach(function(r) { if (!uniqueByRoll[r.roll]) uniqueByRoll[r.roll] = r; });
    out.top3 = Object.keys(uniqueByRoll).map(function(k) { return uniqueByRoll[k]; })
      .sort(function(a, b) { return (b.total - a.total) || (b.omr - a.omr); })
      .slice(0, 3)
      .map(function(r) { return { name: r.name, roll: r.roll, med: r.medium, cat: r.cCat, total: r.total, omr: r.omr, rank: r.rank }; });

      try {
        const rawS = JSON.stringify(out);
        if (rawS.length < 40000) cache.put(sumKey, rawS, 600);
      } catch (e) {}
    }

    if (isCandidateSearch) {
      const zMapFull = {
        '1': 'Eastern (Burdwan)',
        '2': 'Northern (Malda)',
        '3': 'Southern (Kolkata)',
        '4': 'Western (Bankura)',
        '5': 'South-Eastern (Barasat)'
      };
      const allR = panelRows.concat(waitRows);
      const hitMap = {};
      const hitPrimaryRow = {};
      allR.forEach(function(r) {
        let isHit = false;
        if (targetRoll && r.roll === targetRoll) isHit = true;
        else if (nameTokens && nameTokens.length >= 1) {
          const nmLow = r.name.toLowerCase();
          const nmFz = normalizeAiFuzzy_(nmLow);
          isHit = nameTokens.every(function(tok) {
            const fzT = normalizeAiFuzzy_(tok);
            return nmLow.indexOf(tok) >= 0 || nmFz.indexOf(fzT) >= 0;
          });
        }
        if (isHit) {
          if (!hitMap[r.roll]) {
            const zCode = String(r.roll || '').charAt(0);
            hitMap[r.roll] = {
              subject: subjEntry.name, subjectKey: subjEntry.key, roll: r.roll, name: r.name, dob: r.dob,
              slNo: r.slNo, vacancies: r.vacancies, pdfPage: r.pdfPage, medium: r.medium,
              zoneCode: zCode,
              zone: zMapFull[zCode] || ('Zone ' + zCode),
              cCat: r.cCat, cGen: r.cGen, total: r.total, edu: r.edu, omr: r.omr, interview: r.interview, exp: r.exp,
              panelRanks: [], waitingRanks: []
            };
            hitPrimaryRow[r.roll] = r;
          } else if (hitPrimaryRow[r.roll].listType === 'WAITING' && r.listType === 'PANEL') {
            hitPrimaryRow[r.roll] = r;
          }
          const lbl = r.vCat + ' ' + r.vGen + ' (' + r.rank + ')';
          if (r.listType === 'PANEL') {
            if (hitMap[r.roll].panelRanks.indexOf(lbl) < 0) hitMap[r.roll].panelRanks.push(lbl);
          } else {
            if (hitMap[r.roll].waitingRanks.indexOf(lbl) < 0) hitMap[r.roll].waitingRanks.push(lbl);
          }
        }
      });

      const hitRolls = Object.keys(hitMap).slice(0, 6);
      if (hitRolls.length) {
        // Build fast panel-roll lookup & pool maps for exact Candidate Card Competition + Prediction math!
        const panelRollsByMed = {};
        const panelMultiCount = {};
        const poolPanelMap = {};
        const poolWaitMap = {};
        panelRows.forEach(function(pr) {
          const mk = pr.medium + '|' + pr.roll;
          panelMultiCount[mk] = (panelMultiCount[mk] || 0) + 1;
          panelRollsByMed[mk] = true;
          const pk = pr.medium + '|' + pr.vCat + '|' + pr.vGen;
          if (!poolPanelMap[pk]) poolPanelMap[pk] = [];
          poolPanelMap[pk].push(pr);
        });
        waitRows.forEach(function(wr) {
          const pk = wr.medium + '|' + wr.vCat + '|' + wr.vGen;
          if (!poolWaitMap[pk]) poolWaitMap[pk] = [];
          poolWaitMap[pk].push(wr);
        });
        const meritCmp = function(a, b) {
          return (b.total - a.total) || (b.omr - a.omr) || (b.edu - a.edu) || (b.exp - a.exp) || (b.interview - a.interview) || (a.slNo - b.slNo);
        };

        // Build exact Website-parity unique lists (Master Unique + Medium Panel Unique) for Zone Panel Rank (#103/199 etc.)!
        const masterUniqMap = {};
        const panelUniqByMed = {};
        const masterUniqByMed = {};
        panelRows.forEach(function(pr) {
          if (!masterUniqMap[pr.roll]) masterUniqMap[pr.roll] = pr;
          if (!panelUniqByMed[pr.medium]) panelUniqByMed[pr.medium] = {};
          if (!panelUniqByMed[pr.medium][pr.roll]) panelUniqByMed[pr.medium][pr.roll] = pr;
          if (!masterUniqByMed[pr.medium]) masterUniqByMed[pr.medium] = {};
          if (!masterUniqByMed[pr.medium][pr.roll]) masterUniqByMed[pr.medium][pr.roll] = pr;
        });
        waitRows.forEach(function(wr) {
          if (!masterUniqMap[wr.roll]) masterUniqMap[wr.roll] = wr;
          if (!masterUniqByMed[wr.medium]) masterUniqByMed[wr.medium] = {};
          if (!masterUniqByMed[wr.medium][wr.roll]) masterUniqByMed[wr.medium][wr.roll] = wr;
        });
        const sortedMasterAll = Object.keys(masterUniqMap).map(function(k) { return masterUniqMap[k]; }).sort(meritCmp);
        const sortedPanelMedCache = {};
        const sortedMasterMedCache = {};

        hitRolls.forEach(function(rkRoll) {
          const cObj = hitMap[rkRoll];
          const prim = hitPrimaryRow[rkRoll];
          const pk = prim.medium + '|' + prim.vCat + '|' + prim.vGen;
          const pPool = (poolPanelMap[pk] || []).slice().sort(meritCmp);
          const wPoolAll = (poolWaitMap[pk] || []).slice().sort(meritCmp);
          const wNetPool = wPoolAll.filter(function(wr) { return !panelRollsByMed[wr.medium + '|' + wr.roll]; });

          let aheadRows = [];
          let officialPos = prim.slNo || 1;
          let netWaitPos = null;
          if (prim.listType === 'PANEL') {
            const pIdx = pPool.findIndex(function(x) { return x.roll === prim.roll; });
            officialPos = pIdx >= 0 ? (pIdx + 1) : (prim.slNo || 1);
            aheadRows = pIdx >= 0 ? pPool.slice(0, pIdx) : pPool.filter(function(x) { return x.slNo < prim.slNo; });
          } else {
            const wIdx = wNetPool.findIndex(function(x) { return x.roll === prim.roll; });
            netWaitPos = wIdx >= 0 ? (wIdx + 1) : (prim.slNo || 1);
            const wAhead = wIdx >= 0 ? wNetPool.slice(0, wIdx) : wNetPool.filter(function(x) { return x.slNo < prim.slNo; });
            aheadRows = pPool.concat(wAhead);
            officialPos = pPool.length + netWaitPos;
          }

          const myZ = String(cObj.zoneCode || '');
          const zCounts = {
            'Eastern (Burdwan)': 0, 'Northern (Malda)': 0, 'Southern (Kolkata)': 0,
            'Western (Bankura)': 0, 'South-Eastern (Barasat)': 0
          };
          let sameZoneAhead = 0, multiAhead = 0, expAhead = 0;
          aheadRows.forEach(function(ar) {
            const az = String(ar.roll || '').charAt(0);
            const zNm = zMapFull[az];
            if (zNm && zCounts[zNm] != null) zCounts[zNm]++;
            if (az && az === myZ) sameZoneAhead++;
            if ((panelMultiCount[ar.medium + '|' + ar.roll] || 0) > 1) multiAhead++;
            if (ar.exp > 0) expAhead++;
          });

          // Compute exact Website Candidate Card Master CMR, Medium Panel Rank, & Overall Zone Panel Rank (e.g. Western Panel: #103 / 199 -> 102 ahead!)
          const medKey = prim.medium;
          if (!sortedPanelMedCache[medKey]) {
            const pm = panelUniqByMed[medKey] || {};
            sortedPanelMedCache[medKey] = Object.keys(pm).map(function(k) { return pm[k]; }).sort(meritCmp);
          }
          if (!sortedMasterMedCache[medKey]) {
            const mm = masterUniqByMed[medKey] || {};
            sortedMasterMedCache[medKey] = Object.keys(mm).map(function(k) { return mm[k]; }).sort(meritCmp);
          }
          const medPanelArr = sortedPanelMedCache[medKey];
          const medMasterArr = sortedMasterMedCache[medKey];
          const masterCmrPos = sortedMasterAll.findIndex(function(x) { return x.roll === rkRoll; }) + 1;
          const medPanelIdx = medPanelArr.findIndex(function(x) { return x.roll === rkRoll; });
          const medMasterIdx = medMasterArr.findIndex(function(x) { return x.roll === rkRoll; });

          const zonePanelList = medPanelArr.filter(function(x) { return String(x.roll || '').charAt(0) === myZ; });
          const zoneMasterList = medMasterArr.filter(function(x) { return String(x.roll || '').charAt(0) === myZ; });
          const zPanelPos = medPanelIdx >= 0 ? (zonePanelList.findIndex(function(x) { return x.roll === rkRoll; }) + 1) : null;
          const zMasterPos = medMasterIdx >= 0 ? (zoneMasterList.findIndex(function(x) { return x.roll === rkRoll; }) + 1) : null;

          // 5-Zone breakdown of ALL candidates ahead in the entire Medium Panel (or Medium Master if Waiting!)
          const medAheadArr = medPanelIdx >= 0 ? medPanelArr.slice(0, medPanelIdx) : (medMasterIdx >= 0 ? medMasterArr.slice(0, medMasterIdx) : []);
          const medZoneAheadCounts = {
            'Eastern (Burdwan)': 0, 'Northern (Malda)': 0, 'Southern (Kolkata)': 0,
            'Western (Bankura)': 0, 'South-Eastern (Barasat)': 0
          };
          medAheadArr.forEach(function(ar) {
            const az = String(ar.roll || '').charAt(0);
            const zNm = zMapFull[az];
            if (zNm && medZoneAheadCounts[zNm] != null) medZoneAheadCounts[zNm]++;
          });

          const effRank = Math.max(1, officialPos - multiAhead);
          cObj.overallZoneStanding = {
            masterCmr: masterCmrPos > 0 ? masterCmrPos : null,
            masterTotal: sortedMasterAll.length,
            medium: medKey,
            mediumPanelRank: medPanelIdx >= 0 ? (medPanelIdx + 1) : null,
            mediumPanelTotal: medPanelArr.length,
            mediumPanelTotalAhead: medAheadArr.length,
            zoneName: cObj.zone,
            zoneCode: myZ,
            zonePanelRank: zPanelPos,
            zonePanelTotal: zonePanelList.length,
            zonePanelAhead: zPanelPos ? (zPanelPos - 1) : null,
            zoneMasterRank: zMasterPos,
            zoneMasterTotal: zoneMasterList.length,
            zoneMasterAhead: zMasterPos ? (zMasterPos - 1) : null,
            mediumAheadByAll5Zones: medZoneAheadCounts
          };
          cObj.competitionAhead = {
            poolLabel: prim.vCat + ' ' + prim.vGen,
            listType: prim.listType,
            officialPos: officialPos,
            netWaitRank: netWaitPos,
            totalAhead: aheadRows.length,
            sameZoneAhead: sameZoneAhead,
            sameZoneName: cObj.zone,
            multiRankedAhead: multiAhead,
            effectiveRank: effRank,
            experiencedAhead: expAhead,
            zoneBreakdown: zCounts
          };

          // Exact Website Candidate Card Prediction!
          if (isIntStage) {
            const vac = Number(prim.vacancies) || pPool.length || 1;
            const called = pPool.length || vac;
            const safeIdx = Math.min(vac, called) - 1;
            const safe1xScore = safeIdx >= 0 ? pPool[safeIdx].total : prim.total;
            const cutoff80 = pPool.length ? pPool[pPool.length - 1].total : prim.total;
            const spread = Math.max(0, safe1xScore - cutoff80);
            const overRatio = vac > 0 ? (called / vac) : 1.6;
            const belowNear = pPool.filter(function(x) { return x.total <= safe1xScore && x.total >= safe1xScore - 2; }).length;
            const densityRatio = vac > 0 ? (belowNear / vac) : 0.6;
            const selShift = +Math.min(0.95, Math.max(0.25,
              0.22 + (spread <= 1 ? 0.38 : spread === 2 ? 0.2 : 0.06) +
              Math.max(0, overRatio - 1.6) * 0.4 + Math.max(0, densityRatio - 0.5) * 0.25
            )).toFixed(2);
            const ratio = vac > 0 ? +(officialPos / vac).toFixed(2) : 1;
            const cushion = +(prim.total - safe1xScore).toFixed(2);
            const calcNeed = function(bAvg) {
              const predCut = +(safe1xScore + bAvg + selShift).toFixed(2);
              const req = +(predCut - prim.total).toFixed(2);
              return { boardAvg: bAvg, predFinalCutoff100: predCut, marksNeededOutOf20: Math.max(0, Math.min(20.5, req)) };
            };
            const sMod = calcNeed(16.0);
            const sReal = calcNeed(17.5);
            const sHigh = calcNeed(18.5);
            const zoneTier = ratio <= 0.85 ? 'SAFE ≤0.85×' : (ratio <= 1.15 ? 'DECIDER 1.0×' : 'COMEBACK 1.6×');
            const nR = sReal.marksNeededOutOf20;
            const needSummary = nR <= 13 ? ('≤' + nR.toFixed(1) + '/20 (Very Safe)')
              : (nR <= 16.5 ? (nR.toFixed(1) + '/20 (High Chance)')
              : (nR <= 18.8 ? (nR.toFixed(1) + '/20 (Strong Interview Needed)')
              : (nR <= 20.0 ? (nR.toFixed(1) + '/20 (Top Board Score Needed)') : '>20/20 (Waiting List Likely)')));
            cObj.candidateCardPrediction = {
              type: 'IX_X_INTERVIEW_TARGET',
              vacancies: vac, called: called, safe1xScore80: safe1xScore, cutoff80: cutoff80,
              cushionVsSafe1x: cushion, positionRatio: ratio, zoneTier: zoneTier, selShift: selShift,
              moderateBoard_16_0: sMod,
              realisticWbsscBoard_17_5: sReal,
              highScoringBoard_18_5: sHigh,
              needSummary: needSummary
            };
          } else {
            const pCut = pPool.length ? pPool[pPool.length - 1].total : 0;
            const vac = Number(prim.vacancies) || pPool.length || 1;
            const gapToPanel = prim.listType === 'WAITING' ? +(pCut - prim.total).toFixed(2) : +(prim.total - pCut).toFixed(2);
            let pct = 95, tier = 'Confirmed Final Panel';
            if (prim.listType === 'PANEL') {
              const frac = vac > 0 ? (effRank / vac) : 0.5;
              pct = frac <= 0.5 ? 98 : (frac <= 0.85 ? 95 : 90);
              tier = 'Final Panel Seat Assured (Check Preferred Zone Schools)';
            } else {
              const nw = netWaitPos || 1;
              const wlRatio = vac > 0 ? (nw / vac) : 1;
              pct = wlRatio <= 0.1 ? 72 : (wlRatio <= 0.25 ? 48 : (wlRatio <= 0.5 ? 25 : 10));
              tier = pct >= 70 ? 'Strong WL Conversion Chance' : (pct >= 45 ? 'Moderate WL Chance' : 'Waiting List Reserve');
            }
            cObj.candidateCardPrediction = {
              type: 'XI_XII_COUNSELLING_CHANCE',
              vacancies: vac, filledInPanel: pPool.length, panelCutoff100: pCut,
              gapVsPanelCutoff: gapToPanel, counsellingChancePct: pct, counsellingTier: tier
            };
          }
        });
      }
      out.matchedCandidates = hitRolls.map(function(k) { return hitMap[k]; });
    }
  } catch (e) {
    out.error = String(e && e.message ? e.message : e);
  }
  return out;
}

function gatherAllSheetsContextForAI_(question, clientCtx) {
  const t0 = Date.now();
  const q = String(question || '').trim();
  const qLow = q.toLowerCase();
  const sheetsConsulted = [];

  // 1. Instant cached Master Sheets metadata (~5ms on cache hit!)
  const meta = getCachedMasterSheetsMeta_();
  const liveSubjects = meta.liveSubjects || [];
  sheetsConsulted.push('Subject_Registry (' + meta.totalSubjects + ')');

  // 2. Official Vacancies Master Matrix (IN-RAM, 0ms — ALL 36 subjects, 680 cells, 12,445 posts!)
  const mentionedVacKeys = detectMentionedSubjects_(q);
  const officialVacSnippets = [];
  const ovSubjs = (OFFICIAL_VACANCY_DATA && OFFICIAL_VACANCY_DATA.subjects) ? OFFICIAL_VACANCY_DATA.subjects : {};
  mentionedVacKeys.slice(0, 2).forEach(function(vk) {
    if (ovSubjs[vk]) {
      const s = ovSubjs[vk];
      officialVacSnippets.push({
        subject: s.name, pdfPage: s.page, officialVacancies: s.offVac,
        panelFilled: s.filled, unfilled: s.offVac - s.filled, waitingList: s.wl,
        cells: (s.cells || []).slice(0, 20).map(function(c) {
          return { med: c[0], cat: c[1], gen: c[2], vac: c[3], filled: c[4], wl: c[5], max: c[6], min: c[7] };
        })
      });
    }
  });
  sheetsConsulted.push('Official_Vacancies (36 Subjects)');

  // 3. Smart Roll No & Natural Candidate Name Extraction ("my name is sajal kumar...", "i am ...", "rank of ...", etc.)
  const rollMatch = q.match(/\b(\d{12})\b/);
  const targetRoll = rollMatch ? rollMatch[1] : '';
  const asksTopperName = /\b(topper|top\s*3|rank\s*1|first\s*rank|highest\s*scorer|who\s*topped)\b/i.test(qLow);
  const clientSearch = (clientCtx && clientCtx.candidateSearch) ? clientCtx.candidateSearch : null;
  const clientMatchedAlready = Boolean(clientSearch && clientSearch.matches && clientSearch.matches.length > 0);

  const stopWords = {
    find:1, search:1, lookup:1, check:1, show:1, tell:1, about:1, what:1, who:1, where:1, when:1, why:1,
    rank:1, ranks:1, position:1, standing:1, status:1, score:1, marks:1, cutoff:1, cutoffs:1, panel:1, waiting:1,
    list:1, roll:1, number:1, subject:1, subjects:1, medium:1, bengali:1, english:1, hindi:1, urdu:1,
    physics:1, chemistry:1, math:1, maths:1, mathematics:1, biology:1, biological:1, science:1,
    history:1, geography:1, sanskrit:1, commerce:1, accountancy:1, economics:1, education:1,
    philosophy:1, political:1, sociology:1, psychology:1, nutrition:1, music:1, computer:1,
    obc:1, sc:1, st:1, ews:1, gen:1, general:1, male:1, female:1, zone:1, region:1,
    sheet:1, sheets:1, school:1, schools:1, vacancy:1, vacancies:1, seat:1, seats:1, post:1, posts:1,
    subha:1, ai:1, please:1, give:1, details:1, result:1, results:1, slst:1, wbssc:1,
    my:1, mine:1, name:1, is:1, am:1, was:1, are:1, of:1, in:1, on:1, at:1, to:1,
    the:1, for:1, and:1, with:1, from:1, how:1, many:1, total:1, all:1, live:1,
    notice:1, notices:1, counselling:1, chance:1, probability:1, roster:1, effective:1,
    affidavit:1, document:1, documents:1, verification:1, filter:1, above:1, below:1,
    fresher:1, freshers:1, experienced:1, candidate:1, candidates:1, hello:1, hi:1, hey:1,
    this:1, that:1, here:1, there:1, can:1, you:1, me:1, know:1, get:1, see:1, check:1,
    sir:1, mam:1, brother:1, dada:1, didi:1, pg:1, grad:1, class:1, level:1,
    strategy:1, advice:1, explain:1, plan:1, compare:1, counsel:1, topper:1, lowest:1, highest:1,
    unfilled:1, filled:1, pinned:1, creator:1, developer:1, maker:1, owner:1, contact:1,
    difference:1, differ:1, should:1, could:1, would:1, best:1, good:1, bad:1, safe:1,
    category:1, categories:1, mandatory:1, required:1, needed:1, need:1, rules:1, rule:1,
    ncl:1, bed:1, omr:1, cmr:1, interview:1, qualification:1, experience:1, barasat:1, kolkata:1,
    malda:1, burdwan:1, bankura:1, howrah:1, hooghly:1, nadia:1, district:1, districts:1
  };

  let nameTokens = [];
  if (!targetRoll) {
    if (clientSearch && clientSearch.queryName) {
      nameTokens = String(clientSearch.queryName).toLowerCase().split(/\s+/).filter(function(w) { return w.length >= 2; }).slice(0, 3);
    }
    if (!nameTokens.length) {
      // Explicit intro phrases: "my name is X", "i am X", "name: X", "rank/position of X"
      const mIntro = q.match(/(?:my\s+name\s+is|i\s+am|i'm|this\s+is|name\s*[:=-]|(?:position|rank|result|score|status|details)\s+of)\s+([a-zA-Z][a-zA-Z\s\.]{2,40})/i);
      if (mIntro) {
        const seg = mIntro[1].split(/[,;?!]|\b(?:tell|show|what|in|for|from|physics|chemistry|math|biology|bengali|english|history|geography|position|rank|score|result|please)\b/i)[0];
        nameTokens = seg.replace(/[^a-zA-Z\s]/g, ' ').toLowerCase().trim().split(/\s+/).filter(function(w) {
          return w.length >= 2 && !stopWords[w];
        }).slice(0, 3);
      }
    }
    if (!nameTokens.length) {
      const rawWords = q.replace(/[^a-zA-Z\s]/g, ' ').toLowerCase().split(/\s+/).filter(function(w) {
        return w.length >= 2 && !stopWords[w];
      });
      const hasRealWord = rawWords.some(function(w) { return w.length >= 3; });
      if (hasRealWord && rawWords.length >= 1 && rawWords.length <= 4) {
        nameTokens = rawWords.slice(0, 4);
      }
    }
  }

  // 4. Open external subject spreadsheets ONLY when needed (skip if client already found exact active-subject match & no other subject mentioned!)
  const liveSubjectData = [];
  const activeKey = String((clientCtx && clientCtx.subjectKey) || '').toLowerCase();
  const activeOvKey = resolveOfficialVacKey_(activeKey, (clientCtx && clientCtx.subject) || '');
  const targetLiveSubjs = [];
  let askedOtherSubject = false;
  mentionedVacKeys.forEach(function(vk) {
    if (vk !== activeOvKey) askedOtherSubject = true;
    const match = liveSubjects.find(function(s) {
      return resolveOfficialVacKey_(s.key, s.name) === vk;
    });
    if (match && targetLiveSubjs.indexOf(match) < 0) targetLiveSubjs.push(match);
  });

  const needServerCandScan = Boolean((targetRoll || nameTokens.length >= 1) && (!clientMatchedAlready || askedOtherSubject));
  if (needServerCandScan) {
    const masterSs = getSpreadsheet_();
    // If specific subject mentioned (e.g. Physics), scan that subject FIRST; otherwise scan active + all live subjects
    const ordered = liveSubjects.slice().sort(function(a, b) {
      const aT = targetLiveSubjs.indexOf(a) >= 0 ? 0 : (a.key === activeKey ? 1 : 2);
      const bT = targetLiveSubjs.indexOf(b) >= 0 ? 0 : (b.key === activeKey ? 1 : 2);
      return aT - bT || (a.sortOrder - b.sortOrder);
    });
    const maxSheetsToScan = targetLiveSubjs.length > 0 ? Math.min(3, ordered.length) : ordered.length;
    for (let i = 0; i < maxSheetsToScan && (Date.now() - t0) < 6500; i++) {
      const s = ordered[i];
      // Skip re-scanning active subject sheet if client RAM already searched all mediums of active subject with 0 hits
      if (s.key === activeKey && clientSearch && clientSearch.searchedAllActiveMediums && !targetRoll) {
        sheetsConsulted.push(s.name + ' (Client RAM verified)');
        continue;
      }
      const sum = summarizeLiveSubjectSheet_(masterSs, s, qLow, targetRoll, nameTokens);
      if (sum.matchedCandidates.length > 0 || targetLiveSubjs.indexOf(s) >= 0) {
        liveSubjectData.push(sum);
        sheetsConsulted.push(s.name + ' Sheet');
        if ((targetRoll || nameTokens.length >= 1) && sum.matchedCandidates.length > 0) break;
      }
    }
  } else if (asksTopperName && targetLiveSubjs.length > 0) {
    const masterSs = getSpreadsheet_();
    const s = targetLiveSubjs[0];
    liveSubjectData.push(summarizeLiveSubjectSheet_(masterSs, s, qLow, '', []));
    sheetsConsulted.push(s.name + ' Sheet');
  }

  // 5. Announcements (from instant cache, 0ms!)
  const announcements = meta.announcements || [];
  if (announcements.length) sheetsConsulted.push('Announcements (' + announcements.length + ')');

  // 6. School_Vacancies (from instant cache, 0ms!)
  let schoolSummary = null;
  if (/(school|district|vacancy|vacancies|choice|shortlist|barasat|kolkata|howrah|hooghly|nadia|malda|bankura|burdwan|bardhaman|medinipur|midnapore|purulia|birbhum|murshidabad|siliguri|darjeeling|jalpaiguri|dinajpur|cooch|স্কুল|জেলা)/.test(qLow)) {
    const sRows = meta.schoolRows || [];
    if (sRows.length) {
      const distCounts = {};
      const matchedSchools = [];
      sRows.forEach(function(r) {
        const nm = r[0], di = r[1], med = r[2], cat = r[3], gen = r[4], vac = r[5];
        if (di) distCounts[di] = (distCounts[di] || 0) + vac;
        const hay = (nm + ' ' + di + ' ' + med + ' ' + cat).toLowerCase();
        if (matchedSchools.length < 10 && qLow.split(/\s+/).some(function(w) { return w.length >= 4 && hay.indexOf(w) >= 0; })) {
          matchedSchools.push({ name: nm, district: di, med: med, cat: cat, gen: gen, seats: vac });
        }
      });
      schoolSummary = { totalRows: sRows.length, districtTotals: distCounts, matchedSchools: matchedSchools };
      sheetsConsulted.push('School_Vacancies (' + sRows.length + ')');
    }
  }

  // 7. Portal Aggregate Stats (only when asked)
  let portalMetrics = null;
  if (/(visitor|views|traffic|feedback|rating|how many users|portal stats|ভিউ|ভিজিটর)/.test(qLow)) {
    const props = PropertiesService.getScriptProperties();
    const fb = readAdminFeedbackStats_(getSpreadsheet_());
    portalMetrics = {
      totalViews: Number(props.getProperty('TOTAL_VIEWS') || 0),
      uniqueVisitors: Number(props.getProperty('UNIQUE_VISITORS') || 0),
      feedbackTotal: fb.total,
      avgRating: fb.avgRating
    };
    sheetsConsulted.push('Visitor_Stats & User_Feedback');
  }

  return {
    priorityCandidateMatches: (clientSearch && clientSearch.matches && clientSearch.matches.length) ? clientSearch.matches : [],
    liveSubjectSheets: liveSubjectData,
    activeTabContext: clientCtx || {},
    officialVacancyDetails: officialVacSnippets,
    ixXInterviewOverview: /(ix|9-10|9–10|grad|interview|schedule|date|venue|bengali|life\s+science|physical\s+science|22028|39197|cutoff)/i.test(q) ? { meta: OFFICIAL_IX_X_DATA.meta, phase1Schedule: IX_X_INTERVIEW_SCHEDULE } : null,
    announcements: announcements,
    schoolVacancies: schoolSummary,
    portalMetrics: portalMetrics,
    sheetsConsulted: sheetsConsulted,
    creator: CREATOR_PROFILE,
    registryOverview: {
      totalSubjectsInRegistry: meta.totalSubjects,
      liveCount: liveSubjects.length,
      liveSubjects: liveSubjects.slice(0, 36).map(function(s) { return s.name; }),
      officialStateTotals: OFFICIAL_VACANCY_DATA ? OFFICIAL_VACANCY_DATA.meta : null
    }
  };
}

function collectStructuredCards_(data) {
  const cards = [];
  const seen = {};
  (data.liveSubjectSheets || []).forEach(function(s) {
    (s.matchedCandidates || []).forEach(function(c) {
      if (seen[c.roll]) return;
      seen[c.roll] = true;
      const inP = (c.panelRanks || []).length > 0;
      const inW = (c.waitingRanks || []).length > 0;
      cards.push({
        name: c.name,
        roll: c.roll,
        subject: c.subject,
        subjectKey: c.subjectKey || '',
        medium: c.medium,
        zone: c.zone || '',
        category: c.cCat,
        gender: c.cGen,
        status: inP && inW ? 'BOTH' : (inP ? 'PANEL' : 'WAITING'),
        total: Number(c.total) || 0,
        edu: Number(c.edu) || 0,
        exp: Number(c.exp) || 0,
        omr: Number(c.omr) || 0,
        interview: Number(c.interview) || 0,
        panelRanks: c.panelRanks || [],
        waitingRanks: c.waitingRanks || []
      });
    });
  });
  return cards.slice(0, 5);
}

function buildDirectAllSheetsText_(data) {
  const lines = [];
  const allMatches = [];
  (data.liveSubjectSheets || []).forEach(function(s) {
    (s.matchedCandidates || []).forEach(function(c) { allMatches.push(c); });
  });
  if (allMatches.length) {
    lines.push('### Verified Candidate Result (' + allMatches.length + ' Match' + (allMatches.length > 1 ? 'es' : '') + ')');
    allMatches.slice(0, 5).forEach(function(c) {
      const st = (c.panelRanks.length && c.waitingRanks.length) ? 'Final Panel + Waiting List' : (c.panelRanks.length ? 'Final Panel' : 'Waiting List');
      lines.push('**' + c.name + '** (' + st + ')');
      lines.push('- **Roll No:** ' + c.roll + ' · **Subject:** ' + c.subject + ' (' + c.medium + ' Medium)');
      lines.push('- **Category & Zone:** ' + c.cCat + ' (' + c.cGen + ')' + (c.zone ? (' · ' + c.zone) : ''));
      lines.push('- **Score Breakdown:** Total **' + Number(c.total).toFixed(2) + '/100** (OMR ' + c.omr + '/60, Interview ' + c.interview + '/20, Edu ' + (c.edu || 0) + '/10, Exp ' + c.exp + '/10)');
      if (c.panelRanks.length) lines.push('- **Official Final Panel:** ' + c.panelRanks.join(', '));
      if (c.waitingRanks.length) lines.push('- **Official Waiting List:** ' + c.waitingRanks.join(', '));
    });
  }

  if (!allMatches.length && (data.officialVacancyDetails || []).length) {
    data.officialVacancyDetails.forEach(function(ov) {
      lines.push('📊 ' + ov.subject + ' — Official Posts: ' + ov.officialVacancies + ' | Filled: ' + ov.panelFilled + ' | Unfilled: ' + ov.unfilled + ' | WL: ' + ov.waitingList);
      (ov.cells || []).slice(0, 10).forEach(function(c) {
        if (c.filled > 0 || c.vac > 0) {
          lines.push('• ' + c.med + ' · ' + c.cat + ' (' + (c.gen === 'FEMALE' ? 'F' : 'M/F') + '): ' + c.filled + '/' + c.vac + ' filled' + (c.filled > 0 ? (' · Cutoff ' + Number(c.min).toFixed(2) + ' (Top ' + Number(c.max).toFixed(2) + ')') : ' · 0-Cand') + (c.wl > 0 ? (' · WL ' + c.wl) : ''));
        }
      });
    });
  }

  if (data.schoolVacancies && data.schoolVacancies.totalRows > 0) {
    lines.push('🏫 Live School_Vacancies Sheet (' + data.schoolVacancies.totalRows + ' entries):');
    (data.schoolVacancies.matchedSchools || []).slice(0, 6).forEach(function(sc) {
      lines.push('• ' + sc.name + ' (' + sc.district + ') · ' + sc.med + ' · ' + sc.cat + ' ' + sc.gen + ' (' + sc.seats + ' seat)');
    });
  }

  if (!lines.length && (data.announcements || []).length) {
    lines.push('📢 Live Announcements Sheet:');
    data.announcements.slice(0, 5).forEach(function(a) {
      lines.push('• [' + a.status + '] ' + a.date + ' — ' + a.title + (a.summary ? (': ' + a.summary) : ''));
    });
  }
  return lines.join('\n');
}

function subhaAiQueryAllSheets(payload) {
  const p = payload || {};
  assertAiAccessAllowed_(p.adminPass, p.aiPass, p.deviceId);
  const question = String(p.question || '').trim().slice(0, 500);
  const data = gatherAllSheetsContextForAI_(question, p.context || {});
  const text = buildDirectAllSheetsText_(data);
  return {
    ok: true,
    found: Boolean(text),
    sheetsConsulted: data.sheetsConsulted,
    structuredCards: collectStructuredCards_(data),
    text: text,
    summary: data.registryOverview
  };
}

// ==================== v7.0 ONLINE-ONLY MULTI-TURN AGENTIC SUBHA AI (FUNCTION CALLING) ====================
const SUBHA_AI_TOOL_DECLARATIONS_ = [
  {
    name: 'search_candidate_across_sheets',
    description: 'Search any WBSSC 2nd SLST 2025 candidate by 12-digit Roll Number or full/partial Name (with Bengali surname fuzzy matching) across ALL live XI-XII (Final Panel + Waiting List) and IX-X (1.6x Revised Preliminary Interview List) Google Sheets. Returns scores, ranks, category, zone, IX-X interview target, and Phase-1 interview dates if applicable.',
    parameters: {
      type: 'OBJECT',
      properties: {
        query: { type: 'STRING', description: 'Candidate 12-digit Roll Number or Name (e.g. "Sajal Kumar De", "522252600547").' },
        subject_hint: { type: 'STRING', description: 'Optional subject name hint (e.g. "Physics", "Bengali", "Physical Science", "Life Science").' },
        level_hint: { type: 'STRING', description: 'Optional level hint: "XI-XII", "IX-X", or "ALL".' }
      },
      required: ['query']
    }
  },
  {
    name: 'get_subject_cutoffs_and_vacancies',
    description: 'Fetch verified official vacancies, filled/unfilled posts, Final Panel & Waiting List cutoffs (for all 36 XI-XII subjects), AND 1.0x Safe Boundary (/80), 1.6x Interview Cutoff (/80), Monte Carlo Expected Final Panel Cutoff Range (/100), and Under-Subscribed All-Clear status (for all 11 IX-X subjects).',
    parameters: {
      type: 'OBJECT',
      properties: {
        subject_name: { type: 'STRING', description: 'Subject name (e.g. "Physics", "Chemistry", "Physical Science", "Life Science", "Bengali", "Mathematics", "English", "History", "Geography").' },
        level: { type: 'STRING', description: 'Exam level: "XI-XII", "IX-X", or "BOTH" (use "BOTH" to compare XI-XII vs IX-X).' },
        medium: { type: 'STRING', description: 'Optional medium filter: "Bengali", "English", "Hindi", "Urdu", "Nepali", "Telugu", or "ALL".' },
        category: { type: 'STRING', description: 'Optional category filter: "GEN", "OBC", "SC", "ST", "EWS", "PH", "SC(PH)", or "ALL".' }
      },
      required: ['subject_name']
    }
  },
  {
    name: 'check_ix_x_interview_schedule_and_venue',
    description: 'Get official WBSSC schedules for BOTH Class XI-XII 1st Phase Counselling (Memo No. 2337/7028 A dated 08.12.2026 — 14 PG subjects from 16–28 Dec at DK-7/2 Saltlake, intimation & school vacancies from 10.12.2026) AND Class IX-X Round-1 (Memo 2177 dated 27.11.2026 — Bengali & Life Science, 08–23 Dec) + Round-2 (Memo 2342 dated 08.12.2026 — Physical Science, Math, English, History, Geography, Hindi & Nepali, 16 Dec 2026 – 06 Feb 2027, Intimation from 10.12.2026) across all 5 Regional SSC venues.',
    parameters: {
      type: 'OBJECT',
      properties: {
        subject_name: { type: 'STRING', description: 'Optional IX-X subject name (e.g. "Bengali", "Life Science", "Physical Science").' },
        roll_or_zone: { type: 'STRING', description: 'Optional 12-digit Roll Number, Zone number (1-5), or Region name (Eastern/Burdwan, Northern/Malda, Southern/Kolkata, Western/Bankura, South-Eastern/Barasat).' }
      }
    }
  },
  {
    name: 'simulate_what_if_score',
    description: 'Run a live conversational What-If Score & Interview Target simulation for any XI-XII (/100) or IX-X (/80 + expected interview /20) candidate across all eligible category/gender blocks (GEN + reserved category, M/F + Female).',
    parameters: {
      type: 'OBJECT',
      properties: {
        subject_name: { type: 'STRING', description: 'Subject name.' },
        level: { type: 'STRING', description: '"IX-X" or "XI-XII".' },
        medium: { type: 'STRING', description: 'Medium name (default "Bengali").' },
        category: { type: 'STRING', description: 'Candidate category: "GEN", "OBC", "SC", "ST", "EWS", "PH", "SC(PH)".' },
        gender: { type: 'STRING', description: '"MALE" or "FEMALE".' },
        score: { type: 'NUMBER', description: 'Pre-Interview score out of 80 (for IX-X) OR Total score out of 100 (for XI-XII).' },
        expected_interview: { type: 'NUMBER', description: 'Optional expected Interview + Demo score out of 20 (for IX-X What-If).' }
      },
      required: ['subject_name', 'level', 'category', 'score']
    }
  },
  {
    name: 'check_cross_level_overlap',
    description: 'Check ALL 4 exam levels (Class XI-XII Panel/WL, Class IX-X Interview List, Group C Clerk, AND Group D NTS) to show EVERY place where a candidate is selected across the entire WBSSC 2025 portal!',
    parameters: {
      type: 'OBJECT',
      properties: {
        candidate_name: { type: 'STRING', description: 'Full candidate name to cross-match across XI-XII and IX-X sheets.' },
        dob_optional: { type: 'STRING', description: 'Optional DOB (e.g. "10-08-1992" or "10-AUG-1992") to confirm identity.' }
      },
      required: ['candidate_name']
    }
  },
  {
    name: 'get_school_vacancies_and_notices',
    description: 'Read live portal Announcements (counselling timeline, affidavit notices) and School_Vacancies sheet (district-wise seat counts and matching schools) for XI-XII school-choice counselling strategy.',
    parameters: {
      type: 'OBJECT',
      properties: {
        keyword: { type: 'STRING', description: 'Optional district, school name, or notice keyword (e.g. "Barasat", "North 24 Parganas", "Kolkata", "Howrah", "affidavit").' },
        category: { type: 'STRING', description: 'Optional category filter (GEN, OBC, SC, ST, EWS, PH).' },
        medium: { type: 'STRING', description: 'Optional medium filter.' }
      }
    }
  },
  {
    name: 'get_ix_x_interview_experiences',
    description: 'Read verified LIVE candidate interview, lecture demonstration, board behavior, exact questions asked, and document verification reports from the Interview_Experiences Google Sheet (including Day-1 08-Dec-2026 & ongoing IX-X regional reports across Southern, Western/Bankura, Northern/Malda, Eastern, and South-Eastern zones). Use whenever a user asks about real questions asked in IX-X interviews, demo rules, own topic policy, board behavior, or document verification trends (OBC-NCL, EWS, B.Ed. NCTE).',
    parameters: {
      type: 'OBJECT',
      properties: {
        subject: { type: 'STRING', description: 'Optional subject filter (e.g. "Bengali", "Life Science", "Physical Science").' },
        zone: { type: 'STRING', description: 'Optional zone/region filter (e.g. "Southern", "Western", "Bankura", "Northern", "Malda", "Eastern", "South-Eastern").' },
        date: { type: 'STRING', description: 'Optional date filter in YYYY-MM-DD format (e.g. "2026-12-08").' },
        keyword: { type: 'STRING', description: 'Optional keyword search across questions, demo topic, and verification notes (e.g. "ছন্দ", "কারক", "NCTE", "রবীন্দ্র", "B.Ed").' }
      }
    }
  },
  {
    name: 'analyze_full_candidate_card',
    description: 'Deep Candidate Card Analyzer matching EVERY calculation on the website: automatically finds a candidate by Name or 12-digit Roll (or automatically uses the user\'s Pinned Roll / Pro Cloud Profile if query is omitted), auto-detects their WBSSC Zone (1-5) from Roll No when zone is not mentioned, computes EXACT candidates ahead overall, same-zone ahead, 5-zone breakdown, multi-ranked effective rank, AND exact IX-X Interview Marks Needed (/20 across 16.0 Moderate, 17.5 Realistic WBSSC, and 18.5 High-Scoring boards) OR XI-XII Counselling Chance %.',
    parameters: {
      type: 'OBJECT',
      properties: {
        query: { type: 'STRING', description: 'Optional Candidate Name or 12-digit Roll No. Leave empty to automatically inspect the current user\'s Pinned Roll or Pro Cloud Profile.' },
        subject_hint: { type: 'STRING', description: 'Optional subject hint (e.g. "Physics", "Physical Science", "Life Science", "Bengali").' },
        level_hint: { type: 'STRING', description: 'Optional level hint: "XI-XII", "IX-X", or "ALL".' }
      }
    }
  },
  {
    name: 'analyze_phase1_schools_and_salary',
    description: 'Search the 3,460 official XI-XII Phase-1 School Vacancies (with live Taken/Available status) by subject, district, regional zone, medium, and gender; ALSO returns official WB ROPA 2019 Assistant Teacher Salary (PG XI-XII Level 14 vs GRAD IX-X Level 11) and updated December 2026 West Bengal Government Schemes (Sarathi, Kanyaratna, Annapurna Yojana, Bhagini Nivedita ₹50,000, Rishi Bankim Jeevan Preparation ₹30,000, BHARSHA).',
    parameters: {
      type: 'OBJECT',
      properties: {
        subject: { type: 'STRING', description: 'Optional Phase-1 subject name (e.g. "PHYSICS", "CHEMISTRY", "BENGALI", "MATHEMATICS", "COMPUTER SCIENCE").' },
        district: { type: 'STRING', description: 'Optional WB district filter (e.g. "NORTH 24 PARGANAS", "BANKURA", "HOOGHLY", "PURBA BURDWAN", "KOLKATA").' },
        zone: { type: 'STRING', description: 'Optional regional zone filter (e.g. "SOUTHERN", "SOUTH-EASTERN", "WESTERN", "EASTERN", "NORTHERN").' },
        medium: { type: 'STRING', description: 'Optional medium (default "BENGALI").' },
        gender: { type: 'STRING', description: 'Optional gender ("MALE/FEMALE" or "FEMALE").' }
      }
    }
  },
  {
    name: 'search_nts_group_cd',
    description: 'Search WBSSC 1st SLST (Non-Teaching Staff) 2025 Group C (Clerk — 2,989 vacancies, 5,978 shortlisted, Memo 2037) and Group D (5,488 vacancies, 10,976 shortlisted, Memo 2036) candidates by 12-digit Roll No or Name, auto-detect Regional SSC Zone (1-5) and Post (108/208/308/408/508 = Clerk, 124/224/324/424/524 = Group D), return exact 1:2 safety tier, Zone Rank, published cutoffs, Group C 20 Net WPM typing test rules, and ROPA 2019 in-hand salary.',
    parameters: {
      type: 'OBJECT',
      properties: {
        query: { type: 'STRING', description: 'Optional 12-digit Roll No or Candidate Name to search in Group_C_Clerk_NTS / Group_D_NTS tabs.' },
        post: { type: 'STRING', description: 'Optional post filter: "GROUP_C", "GROUP_D", or "ALL".' }
      }
    }
  },
  {
    name: 'get_portal_overview_and_stats',
    description: 'Get full list of all LIVE XI-XII & IX-X subjects in Subject_Registry, statewide vacancy totals (12,445 XI-XII + 22,028 IX-X), creator profile (Subhajit Das), and live portal visitor/feedback stats.',
    parameters: {
      type: 'OBJECT',
      properties: {
        scope: { type: 'STRING', description: 'Optional scope: "ALL", "SUBJECTS", "STATS", or "CREATOR".' }
      }
    }
  },
  {
    name: 'analyze_cross_panel_combinations',
    description: 'EXACT AHEAD-OF-ME & CROSS-PANEL ENGINE (Works for BOTH Class IX-X and Class XI-XII): Computes exact counts of candidates ahead of any candidate (Roll/Name) or Score — broken down by Candidate Category (OBC, GEN, SC, ST, EWS, PH) WITH exact Freshers vs 10-Mark Experienced split for EVERY category, Same Zone vs Other Zones, Gender, AND (for IX-X) who ALSO got Class XI-XII Final Panel/Waiting List in Physics/Chemistry/any PG subject! Always use for questions like "How many OBC are in front of me, and among them how many are freshers?" or "How many ahead of me in IX-X got XI-XII Physics?".',
    parameters: {
      type: 'OBJECT',
      properties: {
        ix_subject: { type: 'STRING', description: 'Source subject name (Class IX-X like "Physical Science", "Mathematics", "Bengali" OR Class XI-XII like "Physics", "Chemistry").' },
        level: { type: 'STRING', description: '"IX-X", "XI-XII", or "AUTO" (default AUTO).' },
        candidate_category: { type: 'STRING', description: 'Optional filter by candidate own category ahead of user: "OBC", "GEN", "SC", "ST", "EWS", "PH", or "ALL".' },
        query: { type: 'STRING', description: 'Optional 12-digit Roll Number or Candidate Name to anchor "ahead of me". Leave blank if using score/category or auto-resolving pinned candidate.' },
        score: { type: 'NUMBER', description: 'Optional IX-X pre-interview score out of 80 (used if query is omitted).' },
        medium: { type: 'STRING', description: 'Optional medium: "Bengali", "English", "Hindi", "Urdu", "Nepali", or "ALL".' },
        category: { type: 'STRING', description: 'Optional category: "GEN", "OBC", "SC", "ST", "EWS", "PH", "SC(PH)", or "ALL".' },
        gender: { type: 'STRING', description: 'Optional gender: "MALE", "FEMALE", "MALE/FEMALE", or "ALL".' },
        zone: { type: 'STRING', description: 'Optional zone: "Eastern", "Northern", "Southern", "Western", "South-Eastern", "1"-"5", or "ALL".' },
        exp_type: { type: 'STRING', description: 'Optional experience filter: "ALL", "EXPERIENCED" (10-mark/in-service), or "FRESHER".' },
        target_xi_subject: { type: 'STRING', description: 'Optional target XI-XII PG subject filter: "ALL", "Physics", "Chemistry", "Physics, Chemistry", "Mathematics", "Biological Science", "Bengali", etc.' },
        target_xi_status: { type: 'STRING', description: '"PANEL", "WAITING", or "BOTH" (default "BOTH").' },
        compare_mode: { type: 'STRING', description: '"AHEAD_STRICT" (strictly ahead), "AHEAD_OR_TIED" (>= score), or "ALL_IN_FILTER" (all matching candidates).' }
      },
      required: ['ix_subject']
    }
  }
];

function resolveIxXSubjectKey_(nameOrKey) {
  const raw = String(nameOrKey || '').toLowerCase().trim();
  if (!raw) return '';
  const ixSubjs = (OFFICIAL_IX_X_DATA && OFFICIAL_IX_X_DATA.subjects) ? OFFICIAL_IX_X_DATA.subjects : {};
  if (ixSubjs[raw]) return raw;
  const map = [
    ['physical_sci_910', ['physical science', 'physical sci', 'phy sci', 'physics', 'chemistry', 'ভৌতবিজ্ঞান']],
    ['life_sci_910',     ['life science', 'life sci', 'bio science', 'biology', 'biological', 'জীবনবিজ্ঞান']],
    ['math_910',         ['mathematics', 'maths', 'math', 'গণিত']],
    ['bengali_910',      ['bengali', 'bangla', 'বাংলা']],
    ['english_910',      ['english', 'ইংরেজি']],
    ['history_910',      ['history', 'ইতিহাস']],
    ['geography_910',    ['geography', 'ভূগোল']],
    ['hindi_910',        ['hindi', 'হিন্দি']],
    ['urdu_910',         ['urdu', 'উর্দু']],
    ['nepali_910',       ['nepali', 'নেপালি']],
    ['telugu_910',       ['telugu', 'তেলুগু']]
  ];
  for (let i = 0; i < map.length; i++) {
    for (let j = 0; j < map[i][1].length; j++) {
      if (raw.indexOf(map[i][1][j]) >= 0) return map[i][0];
    }
  }
  return '';
}

function resolveZoneCodeFromInput_(val) {
  const s = String(val || '').trim().toLowerCase();
  if (!s) return '';
  if (/^\d{12}$/.test(s)) return s.charAt(0);
  if (/^[1-5]$/.test(s)) return s;
  if (/south[\s-]*east|barasat|nadia|north\s*24|zone\s*5/.test(s)) return '5';
  if (/east|burdwan|bardhaman|hooghly|birbhum|zone\s*1/.test(s)) return '1';
  if (/north|malda|murshidabad|siliguri|jalpaiguri|dinajpur|cooch|zone\s*2/.test(s)) return '2';
  if (/south|kolkata|howrah|south\s*24|zone\s*3/.test(s)) return '3';
  if (/west|bankura|purulia|medinipur|midnapore|jhargram|zone\s*4/.test(s)) return '4';
  return '';
}

function executeSubhaAiTool_(toolName, args, state) {
  const a = args || {};
  const t0 = Date.now();
  if (state.toolsUsed.indexOf(toolName) < 0) state.toolsUsed.push(toolName);

  try {
    if (toolName === 'search_candidate_across_sheets') {
      const qRaw = String(a.query || '').trim();
      if (!qRaw) return { error: 'Empty query' };
      const rollM = qRaw.match(/\b(\d{12})\b/);
      const targetRoll = rollM ? rollM[1] : '';
      const nameTokens = targetRoll ? [] : qRaw.replace(/[^a-zA-Z\s]/g, ' ').toLowerCase().trim().split(/\s+/).filter(function(w) { return w.length >= 2; }).slice(0, 4);
      const subjHint = String(a.subject_hint || '').toLowerCase().trim();
      const lvlHint = String(a.level_hint || 'ALL').toUpperCase().replace(/–/g, '-');

      const meta = getCachedMasterSheetsMeta_();
      const allLive = (meta.liveSubjects || []).slice();
      const activeKey = String((state.clientCtx && state.clientCtx.subjectKey) || '').toLowerCase();

      // Exact subject matching without falsely aliasing "physical science" -> XI-XII "physics"
      const isIxHintWord = /physical\s*sci|life\s*sci|ix|9[\s-]*10|grad/i.test(subjHint);
      const hintOvXi = (subjHint && !isIxHintWord) ? resolveOfficialVacKey_(subjHint, subjHint) : '';
      const hintIx = subjHint ? resolveIxXSubjectKey_(subjHint) : '';

      const scoreSubj = function(s) {
        let sc = 100;
        const isIx = String(s.level || '').indexOf('IX') === 0 || String(s.stage || '') === 'INTERVIEW_LIST';
        const nmLow = String(s.name || '').toLowerCase();
        if (subjHint) {
          if (s.key === hintIx) sc -= 85;
          if (hintOvXi && resolveOfficialVacKey_(s.key, s.name) === hintOvXi) sc -= 75;
          if (nmLow.indexOf(subjHint) >= 0) sc -= 65;
        }
        if (lvlHint.indexOf('IX') >= 0 && isIx) sc -= 40;
        if (lvlHint.indexOf('XI') >= 0 && !isIx) sc -= 40;
        if (s.key === activeKey) sc -= 20;
        return sc;
      };

      // Filter by levelHint first
      const filteredLive = allLive.filter(function(s) {
        const isIx = String(s.level || '').indexOf('IX') === 0 || String(s.stage || '') === 'INTERVIEW_LIST';
        if (lvlHint === 'IX-X' && !isIx) return false;
        if (lvlHint === 'XI-XII' && isIx) return false;
        return true;
      });

      // When searching ALL levels without a specific subject hint, interleave IX-X and XI-XII so BOTH levels are always covered!
      let ordered = [];
      if (!subjHint && lvlHint === 'ALL') {
        const ixList = filteredLive.filter(function(s) { return String(s.level || '').indexOf('IX') === 0; }).sort(function(x, y) { return scoreSubj(x) - scoreSubj(y) || (x.sortOrder - y.sortOrder); });
        const xiList = filteredLive.filter(function(s) { return String(s.level || '').indexOf('IX') !== 0; }).sort(function(x, y) { return scoreSubj(x) - scoreSubj(y) || (x.sortOrder - y.sortOrder); });
        const maxLen = Math.max(ixList.length, xiList.length);
        for (let k = 0; k < maxLen; k++) {
          if (k < ixList.length) ordered.push(ixList[k]);
          if (k < xiList.length) ordered.push(xiList[k]);
        }
      } else {
        ordered = filteredLive.sort(function(x, y) { return scoreSubj(x) - scoreSubj(y) || (x.sortOrder - y.sortOrder); });
      }

      const matches = [];
      const scanned = [];
      const scanErrors = [];
      const masterSs = getSpreadsheet_();

      for (let i = 0; i < ordered.length && (Date.now() - t0) < 16000; i++) {
        const s = ordered[i];
        const isIx = String(s.level || '').indexOf('IX') === 0 || String(s.stage || '') === 'INTERVIEW_LIST';
        const sum = summarizeLiveSubjectSheet_(masterSs, s, qRaw.toLowerCase(), targetRoll, nameTokens);
        scanned.push(s.name + (isIx ? ' [IX-X]' : ' [XI-XII]'));
        if (sum.error) scanErrors.push(s.name + ': ' + sum.error);

        if (sum.matchedCandidates && sum.matchedCandidates.length) {
          state.sheetsConsulted.push(s.name + ' Sheet');
          sum.matchedCandidates.forEach(function(c) {
            c.level = s.level || (isIx ? 'IX–X' : 'XI–XII');
            c.stage = isIx ? 'INTERVIEW_LIST' : 'FINAL_PANEL';
            if (!isIx && XI_XII_COUNSELLING_SCHEDULE) {
              const xiOvK = resolveOfficialVacKey_(s.key, s.name);
              const myXiSlots = (XI_XII_COUNSELLING_SCHEDULE.slots || []).filter(function(sl) {
                return sl[0] === xiOvK && String(sl[2]).toLowerCase() === String(c.medium || '').toLowerCase();
              });
              c.xiXiiCounselling = myXiSlots.length
                ? { status: 'Phase-1 Published (Memo 2337)', dates: myXiSlots.map(function(sl) { return sl[4] + ' (' + sl[5] + ', Board ' + sl[6] + ')'; }), venue: XI_XII_COUNSELLING_SCHEDULE.venue, intimationFrom: XI_XII_COUNSELLING_SCHEDULE.intimationFrom }
                : { status: 'Phase-2 Counselling Schedule Awaited', venue: XI_XII_COUNSELLING_SCHEDULE.venue };
            }
            if (isIx && OFFICIAL_IX_X_DATA && OFFICIAL_IX_X_DATA.subjects && OFFICIAL_IX_X_DATA.subjects[s.key]) {
              const cells = OFFICIAL_IX_X_DATA.subjects[s.key].cells || [];
              const blk = cells.find(function(cl) { return cl[0] === c.medium && cl[1] === c.cCat; }) || cells.find(function(cl) { return cl[0] === c.medium && cl[1] === 'GEN'; });
              if (blk) {
                c.ixXBlock = {
                  vacancies: blk[3], called: blk[5], safe1xScore80: blk[7], cutoff80: blk[6],
                  expectedFinalCutoff100: blk[15] ? 'Under-Subscribed (All Clear)' : (blk[11] + '–' + blk[13] + '/100'),
                  xiXiiActualRef: blk[14] > 0 ? blk[14] : null
                };
              }
              const zc = String(c.roll || '').charAt(0);
              const schSubj = IX_X_INTERVIEW_SCHEDULE && IX_X_INTERVIEW_SCHEDULE.subjects && IX_X_INTERVIEW_SCHEDULE.subjects[s.key];
              const reg = IX_X_INTERVIEW_SCHEDULE && IX_X_INTERVIEW_SCHEDULE.regions && IX_X_INTERVIEW_SCHEDULE.regions[zc];
              if (reg) {
                c.interviewSchedule = {
                  region: reg.name, venue: reg.venue, phone: reg.phone,
                  round: schSubj ? ('Round ' + schSubj.round + ' · Memo ' + schSubj.memoNo) : 'Awaited', intimationFrom: schSubj ? schSubj.intimationFrom : 'Awaited', dates: (schSubj && schSubj.dates && schSubj.dates[zc]) ? (schSubj.dates[zc][2] + ' to ' + schSubj.dates[zc][3]) : (schSubj ? 'Check Intimation Letter (no separate slot listed for this zone)' : 'Round-3 Schedule Awaited')
                };
              }
            }
            matches.push(c);
            const inP = (c.panelRanks || []).length > 0;
            const inW = (c.waitingRanks || []).length > 0;
            if (!state.seenCardRolls[c.roll]) {
              state.seenCardRolls[c.roll] = true;
              state.structuredCards.push({
                name: c.name, roll: c.roll, dob: c.dob || '', subject: c.subject, subjectKey: c.subjectKey || s.key,
                level: c.level, stage: c.stage, medium: c.medium, zone: c.zone || '',
                category: c.cCat, gender: c.cGen,
                status: isIx ? 'INTERVIEW' : (inP && inW ? 'BOTH' : (inP ? 'PANEL' : 'WAITING')),
                total: Number(c.total) || 0, edu: Number(c.edu) || 0, exp: Number(c.exp) || 0,
                omr: Number(c.omr) || 0, interview: Number(c.interview) || 0,
                panelRanks: c.panelRanks || [], waitingRanks: c.waitingRanks || [],
                overallZoneStanding: c.overallZoneStanding || null,
                competitionAhead: c.competitionAhead || null,
                candidateCardPrediction: c.candidateCardPrediction || null
              });
            }
          });
          if (targetRoll) break;
          // If an explicit subject_hint matched on the top priority sheet, still allow checking the 2nd sheet (e.g. PG + GRAD pair) before stopping
          if (subjHint && i >= 1 && matches.length > 0) break;
          if (matches.length >= 12) break;
        }
        if (subjHint && i >= 3 && matches.length === 0) break;
      }

      return {
        query: qRaw,
        subjectHint: subjHint || 'ALL',
        levelHint: lvlHint,
        matchesCount: matches.length,
        matches: matches.slice(0, 12),
        totalLiveSubjectsAvailable: ordered.length,
        sheetsActuallyScannedCount: scanned.length,
        sheetsActuallyScanned: scanned.slice(0, 20),
        scanComplete: scanned.length >= ordered.length || Boolean(targetRoll && matches.length > 0),
        scanErrors: scanErrors.slice(0, 5)
      };
    }

    if (toolName === 'get_subject_cutoffs_and_vacancies') {
      const sName = String(a.subject_name || '').trim();
      const lvl = String(a.level || 'BOTH').toUpperCase();
      const medF = String(a.medium || 'ALL').trim().toLowerCase();
      const catF = String(a.category || 'ALL').trim().toUpperCase();
      const out = { subjectQuery: sName, xiXii: null, ixX: null };

      if (lvl !== 'IX-X' && lvl !== 'IX–X') {
        const xiKey = resolveOfficialVacKey_(sName, sName);
        const ov = (OFFICIAL_VACANCY_DATA && OFFICIAL_VACANCY_DATA.subjects && xiKey) ? OFFICIAL_VACANCY_DATA.subjects[xiKey] : null;
        if (ov) {
          state.sheetsConsulted.push('Official_Vacancies (XI-XII)');
          let cells = ov.cells || [];
          if (medF && medF !== 'all') cells = cells.filter(function(c) { return String(c[0]).toLowerCase() === medF; });
          if (catF && catF !== 'ALL') cells = cells.filter(function(c) { return String(c[1]).toUpperCase() === catF; });
          out.xiXii = {
            subject: ov.name, officialVacancies: ov.offVac, filled: ov.filled, unfilled: ov.offVac - ov.filled, waitingList: ov.wl,
            blocks: cells.slice(0, 24).map(function(c) {
              return { med: c[0], cat: c[1], gen: c[2], vac: c[3], filled: c[4], wl: c[5], panelTop100: c[6], panelCutoff100: c[7] };
            })
          };
        }
      }

      if (lvl !== 'XI-XII' && lvl !== 'XI–XII') {
        const ixKey = resolveIxXSubjectKey_(sName);
        const ixS = (OFFICIAL_IX_X_DATA && OFFICIAL_IX_X_DATA.subjects && ixKey) ? OFFICIAL_IX_X_DATA.subjects[ixKey] : null;
        if (ixS) {
          state.sheetsConsulted.push('Official_IX_X_Interview (237 Blocks)');
          let cells = ixS.cells || [];
          if (medF && medF !== 'all') cells = cells.filter(function(c) { return String(c[0]).toLowerCase() === medF; });
          if (catF && catF !== 'ALL') cells = cells.filter(function(c) { return String(c[1]).toUpperCase() === catF; });
          out.ixX = {
            subject: ixS.name, vacancies: ixS.vac, target16x: ixS.v16, shortlisted: ixS.called, freshers: ixS.freshers,
            blocks: cells.slice(0, 24).map(function(c) {
              return {
                med: c[0], cat: c[1], gen: c[2], vac: c[3], called: c[5],
                safe1xScore80: c[7], interviewCutoff80: c[6], top80: c[8],
                expectedFinalLow100: c[11], expectedFinalMid100: c[12], expectedFinalHigh100: c[13],
                xiXiiActualRef100: c[14] > 0 ? c[14] : null,
                allClearUnderSubscribed: Boolean(c[15])
              };
            })
          };
        }
      }
      return out;
    }

    if (toolName === 'check_ix_x_interview_schedule_and_venue') {
      state.sheetsConsulted.push('XI-XII Counselling Schedule (Memo 2337) & IX-X Interview Schedule (Memo 2177)');
      const schIx = IX_X_INTERVIEW_SCHEDULE;
      const schXi = XI_XII_COUNSELLING_SCHEDULE;
      const subjIn = String(a.subject_name || '').trim();
      const ixKey = resolveIxXSubjectKey_(subjIn);
      const xiKey = resolveOfficialVacKey_(subjIn, subjIn);
      const zc = resolveZoneCodeFromInput_(a.roll_or_zone || '');

      const xiSlots = xiKey
        ? schXi.slots.filter(function(sl) { return sl[0] === xiKey; })
        : schXi.slots;

      const res = {
        xiXiiPhase1Counselling: {
          memoNo: schXi.memoNo, memoDate: schXi.memoDate,
          commenceDate: schXi.commenceDate, endDate: schXi.endDate,
          intimationFrom: schXi.intimationFrom, vacancyReleaseDate: schXi.vacancyReleaseDate,
          venue: schXi.venue, website: schXi.website,
          subjectStatus: subjIn ? (xiSlots.length ? 'PUBLISHED (Phase 1)' : 'Phase-2 Counselling Schedule Awaited') : '14 PG Subjects Published (28 Slots)',
          matchedSlots: xiSlots.map(function(sl) {
            return { subject: sl[1], medium: sl[2], date: sl[4], time: sl[5], boardNo: sl[6] };
          })
        },
        ixXPhase1Interview: {
          memoNo: schIx.memoNo, memoDate: schIx.memoDate, intimationFrom: schIx.intimationFrom,
          website: schIx.website, note: schIx.phase1Note,
          round1PublishedSubjects: ['Bengali (IX–X)', 'Life Science (IX–X)'],
          round2PublishedSubjects: ['Physical Science (IX–X)', 'Mathematics (IX–X)', 'English (IX–X)', 'History (IX–X)', 'Geography (IX–X)', 'Hindi (IX–X)', 'Nepali (IX–X)'],
          awaitedSubjects: ['Urdu (IX–X)', 'Telugu (IX–X)'],
          matchedRegion: (zc && schIx.regions[zc]) ? schIx.regions[zc] : null,
          allRegions: zc ? null : schIx.regions,
          subjectSchedule: (ixKey && schIx.subjects[ixKey])
            ? { subject: schIx.subjects[ixKey].name, round: 'Round ' + schIx.subjects[ixKey].round, memoNo: schIx.subjects[ixKey].memoNo, intimationFrom: schIx.subjects[ixKey].intimationFrom, status: 'PUBLISHED (Round ' + schIx.subjects[ixKey].round + ')', dates: (zc && schIx.subjects[ixKey].dates[zc]) ? { [zc]: { start: schIx.subjects[ixKey].dates[zc][2], end: schIx.subjects[ixKey].dates[zc][3] } } : schIx.subjects[ixKey].dates }
            : (subjIn ? { subject: subjIn, status: 'Round-3 Schedule Awaited (only Urdu & Telugu remain)' } : schIx.subjects)
        }
      };
      return res;
    }

    if (toolName === 'simulate_what_if_score') {
      const sName = String(a.subject_name || '').trim();
      const lvl = String(a.level || 'IX-X').toUpperCase();
      const med = String(a.medium || 'Bengali').trim();
      const cat = String(a.category || 'GEN').trim().toUpperCase();
      const gen = String(a.gender || 'MALE').trim().toUpperCase();
      const score = Number(a.score) || 0;
      const expInt = a.expected_interview != null ? Number(a.expected_interview) : null;

      if (lvl.indexOf('IX') >= 0) {
        const ixKey = resolveIxXSubjectKey_(sName);
        const ixS = (OFFICIAL_IX_X_DATA && OFFICIAL_IX_X_DATA.subjects && ixKey) ? OFFICIAL_IX_X_DATA.subjects[ixKey] : null;
        if (!ixS) return { error: 'IX-X subject not found: ' + sName };
        state.sheetsConsulted.push('IX-X Monte Carlo Simulator (' + ixS.name + ')');
        const elig = (ixS.cells || []).filter(function(c) {
          return String(c[0]).toLowerCase() === med.toLowerCase() &&
            (c[1] === 'GEN' || c[1] === cat) &&
            (c[2] === 'MALE/FEMALE' || (gen === 'FEMALE' && c[2] === 'FEMALE'));
        });
        return {
          level: 'IX-X', subject: ixS.name, medium: med, category: cat, gender: gen,
          preInterviewScore80: score, expectedInterview20: expInt,
          projectedTotal100: expInt != null ? +(score + expInt).toFixed(2) : null,
          eligibleBlocks: elig.map(function(c) {
            const safe1x = c[7], cut80 = c[6], pLow = c[11], pMid = c[12], pHigh = c[13], isUnder = Boolean(c[15]);
            const needMod = Math.max(0, +(pLow - score).toFixed(1));
            const needTyp = Math.max(0, +(pMid - score).toFixed(1));
            const needHigh = Math.max(0, +(pHigh - score).toFixed(1));
            let verdict = score < cut80 ? 'BELOW_1.6X_INTERVIEW_CUTOFF' : (isUnder ? 'UNDER_SUBSCRIBED_ALL_CLEAR' : (score >= safe1x ? 'IN_SAFE_1X_ZONE' : 'IN_1.6X_BATTLEGROUND'));
            let withExpInt = null;
            if (expInt != null && score >= cut80) {
              const proj = score + expInt;
              withExpInt = isUnder ? 'CLEARS (Under-subscribed)' : (proj >= pHigh ? 'VERY STRONG FINAL PANEL' : proj >= pMid ? 'LIKELY FINAL PANEL' : proj >= pLow ? 'BORDERLINE / WAITING LIST' : 'BELOW EXPECTED PANEL CUTOFF');
            }
            return {
              block: c[1] + ' ' + c[2], vac: c[3], called: c[5], safe1xScore80: safe1x, interviewCutoff80: cut80,
              gapVsSafe1x: +(score - safe1x).toFixed(1),
              expectedFinalCutoff100: isUnder ? 'All Clear' : (pLow + '–' + pHigh),
              interviewNeededOutOf20: { moderateBoard: needMod, typicalWbsscBoard: needTyp, highScoringBoard: needHigh },
              preInterviewVerdict: verdict, verdictWithExpectedInterview: withExpInt
            };
          })
        };
      } else {
        const xiKey = resolveOfficialVacKey_(sName, sName);
        const ov = (OFFICIAL_VACANCY_DATA && OFFICIAL_VACANCY_DATA.subjects && xiKey) ? OFFICIAL_VACANCY_DATA.subjects[xiKey] : null;
        if (!ov) return { error: 'XI-XII subject not found: ' + sName };
        state.sheetsConsulted.push('Official_Vacancies XI-XII (' + ov.name + ')');
        const elig = (ov.cells || []).filter(function(c) {
          return String(c[0]).toLowerCase() === med.toLowerCase() &&
            (c[1] === 'GEN' || c[1] === cat) &&
            (c[2] === 'MALE/FEMALE' || (gen === 'FEMALE' && c[2] === 'FEMALE'));
        });
        return {
          level: 'XI-XII', subject: ov.name, medium: med, category: cat, gender: gen, score100: score,
          eligibleBlocks: elig.map(function(c) {
            return {
              block: c[1] + ' ' + c[2], vac: c[3], filled: c[4], unfilled: c[3] - c[4], wl: c[5],
              panelCutoff100: c[7], panelTop100: c[6],
              diffVsPanel: c[4] > 0 ? +(score - c[7]).toFixed(2) : null,
              verdict: c[4] === 0 ? 'OPEN (0-Cand Unfilled)' : (score >= c[7] ? 'CLEARS_FINAL_PANEL' : 'BELOW_FINAL_PANEL_CUTOFF')
            };
          })
        };
      }
    }

    if (toolName === 'check_cross_level_overlap') {
      const _all4 = getCandidateAllSelections({ name: a.candidate_name || '', dob: a.dob_optional || '' });
      if (_all4 && _all4.ok && _all4.totalFound > 0) {
        state.sheetsConsulted.push('4-Way Cross-Selection Index (XI–XII + IX–X + Group C + Group D)');
        return _all4;
      }
      const nm = String(a.candidate_name || '').trim();
      const dobOpt = String(a.dob_optional || '').trim().toLowerCase();
      if (!nm) return { error: 'candidate_name required' };
      const tokens = nm.replace(/[^a-zA-Z\s]/g, ' ').toLowerCase().trim().split(/\s+/).filter(function(w) { return w.length >= 2; }).slice(0, 4);
      const meta = getCachedMasterSheetsMeta_();
      const liveSubjects = meta.liveSubjects || [];
      const masterSs = getSpreadsheet_();
      const xiHits = [], ixHits = [];

      for (let i = 0; i < liveSubjects.length && (Date.now() - t0) < 9500; i++) {
        const s = liveSubjects[i];
        const isIx = String(s.level || '').indexOf('IX') === 0;
        const sum = summarizeLiveSubjectSheet_(masterSs, s, nm.toLowerCase(), '', tokens);
        if (sum.matchedCandidates && sum.matchedCandidates.length) {
          state.sheetsConsulted.push(s.name + ' Sheet');
          sum.matchedCandidates.forEach(function(c) {
            const rec = { subject: s.name, level: s.level, roll: c.roll, name: c.name, medium: c.medium, cat: c.cCat, total: c.total, panelRanks: c.panelRanks, waitingRanks: c.waitingRanks };
            if (isIx) ixHits.push(rec); else xiHits.push(rec);
          });
        }
      }
      return {
        searchedName: nm, dobHint: dobOpt || null,
        xiXiiMatches: xiHits.slice(0, 5),
        ixXMatches: ixHits.slice(0, 5),
        hasCrossLevelOverlap: xiHits.length > 0 && ixHits.length > 0
      };
    }

    if (toolName === 'get_school_vacancies_and_notices') {
      const kw = String(a.keyword || '').trim().toLowerCase();
      const catF = String(a.category || '').trim().toUpperCase();
      const medF = String(a.medium || '').trim().toLowerCase();
      const meta = getCachedMasterSheetsMeta_();
      state.sheetsConsulted.push('Announcements & School_Vacancies');
      const sRows = meta.schoolRows || [];
      const distTotals = {};
      const matched = [];
      sRows.forEach(function(r) {
        const nm = r[0], di = r[1], med = r[2], cat = r[3], gen = r[4], seats = r[5];
        if (di) distTotals[di] = (distTotals[di] || 0) + seats;
        if (catF && catF !== 'ALL' && String(cat).toUpperCase() !== catF) return;
        if (medF && medF !== 'all' && String(med).toLowerCase() !== medF) return;
        if (kw && (nm + ' ' + di + ' ' + med + ' ' + cat).toLowerCase().indexOf(kw) < 0) return;
        if (matched.length < 15) matched.push({ school: nm, district: di, medium: med, category: cat, gender: gen, seats: seats });
      });
      return {
        announcements: (meta.announcements || []).slice(0, 8),
        schoolVacanciesTotalRows: sRows.length,
        districtTotals: distTotals,
        matchedSchools: matched
      };
    }

    if (toolName === 'get_ix_x_interview_experiences') {
      state.sheetsConsulted.push('Interview_Experiences Sheet (LIVE)');
      const allLive = readInterviewExperiences_(getSpreadsheet_(), true);
      const fSubj = String(a.subject || '').trim().toLowerCase();
      const fZone = String(a.zone || '').trim().toLowerCase();
      const fDate = String(a.date || '').trim();
      const fKw   = String(a.keyword || '').trim().toLowerCase();

      const filtered = allLive.filter(function(r) {
        if (fSubj && String(r.Subject || '').toLowerCase().indexOf(fSubj) < 0) return false;
        if (fZone && String(r.Zone || '').toLowerCase().indexOf(fZone) < 0) return false;
        if (fDate && String(r.Date || '').indexOf(fDate) < 0) return false;
        if (fKw) {
          const hay = [r.Subject, r.Zone, r.Board_Info, r.Demo_Topic, r.Verification_Notes, r.Questions_Asked, r.Board_Behavior, r.Source_Title].join(' ').toLowerCase();
          if (hay.indexOf(fKw) < 0) return false;
        }
        return true;
      });

      return {
        totalLiveReports: allLive.length,
        matchedCount: filtered.length,
        verificationHighlights: {
          strictChecks: 'Official Intimation Letter (Notification 764-SE dt 29.05.2025 & Memo 2098 dt 13.11.2026): All docs (except specified) issued on/before 21.07.2025; EWS (2025-26) issued 01.04.2025–12.08.2025; OBC per 945-BCW & 1037-BCW issued on/after 18.05.2026; B.Ed. recognition in year of passing (strict for private/out-of-state UGC/NCTE); plus 04.12.2026 Indian Citizenship & No-Court-Conviction Sworn Affidavit.',
          reassurance: 'Candidates missing same-year/current-year B.Ed. NCTE proof were NOT rejected on the spot — allowed to complete viva & demo, signed a shortfall form, and got grace deadlines (7–8 days / 16–20 Dec) to submit college-stamped NCTE or a University Concern Certificate.',
          quickTip: 'Carry 3–4 extra photocopies of the Intimation Letter.'
        },
        reports: filtered.slice(0, 12)
      };
    }

    if (toolName === 'analyze_full_candidate_card') {
      const ctx = state.clientCtx || {};
      let q = String(a.query || '').trim();
      let sHint = String(a.subject_hint || '').trim();
      let lHint = String(a.level_hint || 'ALL').trim();

      // Auto-resolve identity if user says "in front of me" / "my interview marks" without giving name/roll!
      if (!q) {
        if (ctx.openModalCandidate && ctx.openModalCandidate.roll) {
          q = String(ctx.openModalCandidate.roll);
          if (!sHint && ctx.openModalCandidate.subject) sHint = String(ctx.openModalCandidate.subject);
        } else if (ctx.candidate && ctx.candidate.roll) {
          q = String(ctx.candidate.roll);
          if (!sHint && ctx.subject) sHint = String(ctx.subject);
        } else if (ctx.proCloudProfile && (ctx.proCloudProfile.rollNo || ctx.proCloudProfile.fullName)) {
          q = String(ctx.proCloudProfile.rollNo || ctx.proCloudProfile.fullName);
          if (!sHint && ctx.proCloudProfile.subject) sHint = String(ctx.proCloudProfile.subject);
        } else if (ctx.activeFocusFromEarlierTurns && (ctx.activeFocusFromEarlierTurns.roll || ctx.activeFocusFromEarlierTurns.name)) {
          q = String(ctx.activeFocusFromEarlierTurns.roll || ctx.activeFocusFromEarlierTurns.name);
          if (!sHint && ctx.activeFocusFromEarlierTurns.subject) sHint = String(ctx.activeFocusFromEarlierTurns.subject);
        }
      }
      if (!q) {
        return {
          needsIdentity: true,
          message: 'No Pinned Roll, Pro Cloud Profile, or Name provided yet. Politely ask the user for their Name or 12-digit Roll Number (and optionally Subject) so you can instantly look up their Zone, exact competitors ahead, and Candidate Card prediction!'
        };
      }
      const res = executeSubhaAiTool_('search_candidate_across_sheets', { query: q, subject_hint: sHint, level_hint: lHint }, state);
      res.autoResolvedIdentity = q;
      res.proCloudProfile = ctx.proCloudProfile || null;
      return res;
    }

    if (toolName === 'analyze_phase1_schools_and_salary') {
      const subjQ = String(a.subject || '').toUpperCase().trim();
      const distQ = String(a.district || '').toUpperCase().trim();
      const zoneQ = String(a.zone || '').toUpperCase().trim();
      const medQ  = String(a.medium || '').toUpperCase().trim();
      const genQ  = String(a.gender || '').toUpperCase().trim();
      state.sheetsConsulted.push('Phase-1 Official 3,460 Schools & ROPA 2019');
      let schoolIntel = null;
      try {
        const v = getP1VacData_();
        const taken = readP1TakenMap_().byCode || {};
        const S = v.S || [], M = v.M || [], G = v.G || [], D = v.D || [], R = v.R || [];
        let totalMatched = 0, availMatched = 0, takenMatched = 0;
        const distCounts = {};
        const zoneCounts = {};
        const sampleSchools = [];
        (v.rows || []).forEach(function(r) {
          const codeStr = String(r[0] || '');
          const sNm = String(S[r[1]] || '').toUpperCase();
          const mNm = String(M[r[2]] || '').toUpperCase();
          const gNm = String(G[r[3]] || '').toUpperCase();
          const schNm = String(r[4] || '');
          const addr = String(r[5] || '');
          const dNm = String(D[r[6]] || '').toUpperCase();
          const pin = String(r[7] || '');
          const rNm = String(R[r[8]] || '').toUpperCase();
          if (subjQ && sNm.indexOf(subjQ) < 0) return;
          if (distQ && dNm.indexOf(distQ) < 0) return;
          if (zoneQ && rNm.indexOf(zoneQ) < 0) return;
          if (medQ && mNm.indexOf(medQ) < 0) return;
          if (genQ && genQ === 'MALE' && gNm === 'FEMALE') return;
          if (genQ && genQ === 'FEMALE' && gNm !== 'FEMALE' && gNm !== 'MALE/FEMALE') return;
          totalMatched++;
          const isTkn = Boolean(taken[codeStr] && taken[codeStr].status === 'CONFIRMED');
          if (isTkn) takenMatched++; else availMatched++;
          distCounts[dNm] = (distCounts[dNm] || 0) + 1;
          zoneCounts[rNm] = (zoneCounts[rNm] || 0) + 1;
          if (!isTkn && sampleSchools.length < 12) {
            sampleSchools.push({ code: codeStr, school: schNm, subject: sNm, medium: mNm, gender: gNm, district: dNm, pin: pin, region: rNm, address: addr });
          }
        });
        const topDists = Object.keys(distCounts).sort(function(x, y) { return distCounts[y] - distCounts[x]; }).slice(0, 8).map(function(k) { return k + ': ' + distCounts[k]; });
        schoolIntel = {
          filters: { subject: subjQ || 'ALL', district: distQ || 'ALL', zone: zoneQ || 'ALL', medium: medQ || 'ALL', gender: genQ || 'ALL' },
          totalMatchingVacancies: totalMatched,
          currentlyAvailable: availMatched,
          confirmedTakenInHall: takenMatched,
          zoneDistribution: zoneCounts,
          topDistricts: topDists,
          sampleAvailableSchools: sampleSchools
        };
      } catch (eSch) {
        schoolIntel = { error: String(eSch.message || eSch) };
      }
      return {
        phase1Schools: schoolIntel,
        ropa2019Salary: {
          xiXiiPg: { payLevel: 'Level 14 (ROPA 2019)', entryBasic: 42600, daNote: 'WB State DA (18%)', hra: '12% of Basic', ma: 500, approxGross: '~₹55,800 – ₹57,500/month' },
          ixXGrad: { payLevel: 'Level 11 (ROPA 2019)', entryBasic: 33400, daNote: 'WB State DA (18%)', hra: '12% of Basic', ma: 500, approxGross: '~₹43,900 – ₹45,500/month' }
        },
        dec2026WbSchemes: [
          'Sarathi (renamed from Sabuj Sathi — free bicycle for Class IX students)',
          'Kanyaratna (renamed from Kanyashree — girls education scholarship)',
          'Annapurna Yojana (renamed from Lakshmir Bhandar)',
          'Bhagini Nivedita Scheme (₹50,000 higher education grant for female students)',
          'Rishi Bankim Jeevan Preparation Scheme (₹30,000 career/exam preparation grant)',
          'BHARSHA (WB youth & skill support scheme)'
        ]
      };
    }

    if (toolName === 'search_nts_group_cd') {
      const res = searchNtsCandidate(String(a.query || '').trim(), String(a.post || 'ALL').trim());
      state.sheetsConsulted.push('WBSSC 1st SLST NTS (Group C & Group D)');
      return res;
    }

    if (toolName === 'get_portal_overview_and_stats') {
      const meta = getCachedMasterSheetsMeta_();
      const props = PropertiesService.getScriptProperties();
      const fb = readAdminFeedbackStats_(getSpreadsheet_());
      state.sheetsConsulted.push('Subject_Registry & Portal Stats');
      const xiLive = (meta.liveSubjects || []).filter(function(s) { return String(s.level || '').indexOf('IX') !== 0; }).map(function(s) { return s.name + ' (' + s.key + ')'; });
      const ixLive = (meta.liveSubjects || []).filter(function(s) { return String(s.level || '').indexOf('IX') === 0; }).map(function(s) { return s.name + ' (' + s.key + ')'; });
      return {
        creator: CREATOR_PROFILE,
        liveXiXiiCount: xiLive.length, liveXiXiiSubjects: xiLive,
        liveIxXCount: ixLive.length, liveIxXSubjects: ixLive,
        stateTotalsXiXii: OFFICIAL_VACANCY_DATA ? OFFICIAL_VACANCY_DATA.meta : null,
        stateTotalsIxX: OFFICIAL_IX_X_DATA ? OFFICIAL_IX_X_DATA.meta : null,
        traffic: {
          totalViews: Number(props.getProperty('TOTAL_VIEWS') || 0),
          uniqueVisitors: Number(props.getProperty('UNIQUE_VISITORS') || 0),
          feedbackTotal: fb.total, avgRating: fb.avgRating
        }
      };
    }

    if (toolName === 'analyze_cross_panel_combinations') {
      const ctx = state.clientCtx || {};
      let q = String(a.query || '').trim();
      let ixS = String(a.ix_subject || '').trim();
      if (!q && (a.score === undefined || a.score === null)) {
        if (ctx.openModalCandidate && ctx.openModalCandidate.roll) q = String(ctx.openModalCandidate.roll);
        else if (ctx.candidate && ctx.candidate.roll) q = String(ctx.candidate.roll);
        else if (ctx.proCloudProfile && (ctx.proCloudProfile.rollNo || ctx.proCloudProfile.fullName)) q = String(ctx.proCloudProfile.rollNo || ctx.proCloudProfile.fullName);
        else if (ctx.activeFocusFromEarlierTurns && (ctx.activeFocusFromEarlierTurns.roll || ctx.activeFocusFromEarlierTurns.name)) q = String(ctx.activeFocusFromEarlierTurns.roll || ctx.activeFocusFromEarlierTurns.name);
      }
      const res = analyzeCrossPanelCombinations({
        ixSubject: ixS || (ctx.subject || 'Physical Science'),
        level: a.level || 'AUTO',
        candidateCategory: a.candidate_category || 'ALL',
        query: q,
        score: a.score,
        medium: a.medium || 'ALL',
        category: a.category || 'ALL',
        gender: a.gender || 'ALL',
        zone: a.zone || 'ALL',
        expType: a.exp_type || 'ALL',
        targetXiSubject: a.target_xi_subject || 'ALL',
        targetXiStatus: a.target_xi_status || 'BOTH',
        compareMode: a.compare_mode || 'AHEAD_STRICT'
      });
      if (res && res.ok) {
        state.sheetsConsulted.push(res.ixSubject + ' + ' + (res.scannedSources || []).slice(0, 3).join(', '));
        return {
          ok: true,
          ixSubject: res.ixSubject,
          filters: res.filters,
          anchor: res.anchor,
          scopes: res.scopes,
          scenarios: res.scenarios,
          combinations: res.combinations,
          topMatchedAheadSample: (res.matchedAheadList || []).slice(0, 25),
          totalMatchedAheadCount: (res.matchedAheadList || []).length,
          scannedSources: res.scannedSources
        };
      }
      return res || { error: 'Combinatorial cross-panel query failed.' };
    }

    return { error: 'Unknown tool: ' + toolName };
  } catch (e) {
    return { error: String(e && e.message ? e.message : e) };
  }
}

function parseSubhaMetaFromText_(rawText) {
  let clean = String(rawText || '').trim();
  let followUps = [];
  let actions = [];
  let charts = [];
  const chartRe = /<<<SUBHA_CHART>>>([\s\S]*?)<<<END_CHART>>>/g;
  let cm;
  while ((cm = chartRe.exec(clean)) !== null) {
    try {
      const cj = JSON.parse(cm[1].trim());
      if (cj && Array.isArray(cj.items) && cj.items.length) {
        charts.push({
          title: String(cj.title || 'Analytics Breakdown').slice(0, 90),
          unit: String(cj.unit || '').slice(0, 16),
          items: cj.items.slice(0, 8).map(function(it) {
            return {
              label: String(it.label || '').slice(0, 42),
              value: Number(it.value) || 0,
              max: Number(it.max) || 0,
              note: String(it.note || '').slice(0, 40),
              highlight: Boolean(it.highlight)
            };
          })
        });
      }
    } catch (eC) {}
  }
  clean = clean.replace(chartRe, '').trim();
  const m = clean.match(/<<<SUBHA_META>>>([\s\S]*?)<<<END_META>>>/);
  if (m) {
    clean = clean.replace(m[0], '').trim();
    try {
      const j = JSON.parse(m[1].trim());
      if (j && Array.isArray(j.followUps)) {
        followUps = j.followUps.map(function(x) { return String(x || '').trim(); }).filter(Boolean).slice(0, 3);
      }
      if (j && Array.isArray(j.actions)) {
        actions = j.actions.filter(function(x) { return x && x.type && x.label; }).slice(0, 3);
      }
    } catch (e) {}
  }
  return { text: clean, followUps: followUps, actions: actions, charts: charts };
}

function callGeminiAgentWithTools_(apiKey, primaryModel, systemInstruction, contentsIn, deepThink, clientCtx) {
  const cache = CacheService.getScriptCache();
  const cachedWorking = cache.get('AI_WORKING_MODEL');
  const liteModels = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-2.5-flash-lite'];
  let preferred = (cachedWorking && ALLOWED_GEMINI_MODELS.indexOf(cachedWorking) >= 0) ? cachedWorking : primaryModel;
  let chain;
  if (!deepThink) {
    // Smart Model Routing: use fast Flash-Lite first for quick factual lookups, falling back to primary smart model!
    const fastHead = liteModels.indexOf(primaryModel) >= 0 ? [primaryModel] : [liteModels[0], primaryModel];
    chain = fastHead.concat(ALLOWED_GEMINI_MODELS.filter(function(m) { return fastHead.indexOf(m) < 0; }));
  } else {
    chain = [primaryModel].concat(ALLOWED_GEMINI_MODELS.filter(function(m) { return m !== primaryModel; }));
  }

  const toolState = {
    clientCtx: clientCtx || {},
    toolsUsed: [],
    sheetsConsulted: [],
    structuredCards: [],
    seenCardRolls: {}
  };

  let lastErr = 'Gemini API request failed.';

  for (let mIdx = 0; mIdx < chain.length; mIdx++) {
    const model = chain[mIdx];
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
    const convo = contentsIn.map(function(turn) { return turn; });
    let modelFailedFatal = false;
    let shouldTryNextModel = false;

    for (let step = 0; step < 4; step++) {
      const genCfg = {
        temperature: deepThink ? 0.35 : 0.3,
        maxOutputTokens: deepThink ? 1200 : 720
      };
      if (/gemini-3\.8|gemini-4/i.test(model)) {
        genCfg.thinkingConfig = { thinkingLevel: 'LOW' };
      } else if (/gemini-3\.[156]|gemini-3-flash/i.test(model)) {
        genCfg.thinkingConfig = { thinkingLevel: deepThink ? 'LOW' : 'MINIMAL' };
      }

      const doReq = function(cfgObj, includeTools) {
        const bodyObj = {
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: convo,
          generationConfig: cfgObj
        };
        if (includeTools) {
          bodyObj.tools = [{ functionDeclarations: SUBHA_AI_TOOL_DECLARATIONS_ }];
        }
        return UrlFetchApp.fetch(url, {
          method: 'post',
          contentType: 'application/json',
          headers: { 'x-goog-api-key': apiKey },
          payload: JSON.stringify(bodyObj),
          muteHttpExceptions: true
        });
      };

      let resp = doReq(genCfg, true);
      let rCode = resp.getResponseCode();
      let rawText = resp.getContentText() || '';

      // Unconditionally retry cleanly without thinkingConfig on ANY HTTP 400
      if (rCode === 400 && genCfg.thinkingConfig) {
        delete genCfg.thinkingConfig;
        resp = doReq(genCfg, true);
        rCode = resp.getResponseCode();
        rawText = resp.getContentText() || '';
      }
      // Last-resort compatibility guard on step 0 if a model rejects tools
      if (rCode === 400 && step === 0) {
        resp = doReq(genCfg, false);
        rCode = resp.getResponseCode();
        rawText = resp.getContentText() || '';
      }

      if (rCode < 200 || rCode >= 300) {
        if ((rCode === 404 || rCode === 429 || rCode === 503) && mIdx < chain.length - 1) {
          lastErr = 'Model ' + model + ' HTTP ' + rCode;
          shouldTryNextModel = true;
          break;
        }
        let errMsg = 'HTTP ' + rCode;
        try {
          const ej = JSON.parse(rawText);
          if (ej && ej.error && ej.error.message) errMsg = ej.error.message;
        } catch (e) {}
        lastErr = errMsg;
        modelFailedFatal = true;
        break;
      }

      const json = JSON.parse(rawText);
      const cand = json && json.candidates && json.candidates[0];
      const parts = (cand && cand.content && cand.content.parts) ? cand.content.parts : [];
      const fnCalls = parts.filter(function(p) { return p && p.functionCall; });

      if (fnCalls.length > 0 && step < 3) {
        // Preserve full model turn (including any thoughtSignature on Gemini 3.x)
        convo.push({ role: 'model', parts: parts });
        const fnRespParts = fnCalls.map(function(fcPart) {
          const fc = fcPart.functionCall;
          const resultObj = executeSubhaAiTool_(fc.name, fc.args || {}, toolState);
          return {
            functionResponse: {
              name: fc.name,
              response: { result: resultObj }
            }
          };
        });
        convo.push({ role: 'user', parts: fnRespParts });
        continue;
      }

      const outRaw = parts.filter(function(p) { return p && p.text && !p.thought; }).map(function(p) { return p.text; }).join('').trim();
      if (outRaw) {
        try { cache.put('AI_WORKING_MODEL', model, 3600); } catch (e) {}
        const parsed = parseSubhaMetaFromText_(outRaw);
        return {
          ok: true,
          model: model,
          text: parsed.text,
          followUps: parsed.followUps,
          actions: parsed.actions,
          charts: parsed.charts || [],
          toolsUsed: toolState.toolsUsed,
          sheetsConsulted: toolState.sheetsConsulted,
          structuredCards: toolState.structuredCards
        };
      }
      lastErr = 'Empty response from ' + model;
      modelFailedFatal = true;
      break;
    }

    if (shouldTryNextModel) continue;
    if (modelFailedFatal) break;
  }

  return { ok: false, error: lastErr };
}

function askHybridAI(payload) {
  const tStart = Date.now();
  const p = payload || {};
  const devId = String(p.deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'anon';
  const access = assertAiAccessAllowed_(p.adminPass, p.aiPass, devId);
  const cfg = access.cfg;
  const isAdminSession = access.accessRole === 'admin';
  const passInfo = access.passInfo;

  const question = String(p.question || '').trim().slice(0, 700);
  if (question.length < 1) {
    return { ok: false, onlineOnlyError: true, reason: 'Please enter a question for SUBHA AI.', elapsedMs: Date.now() - tStart };
  }

  const mode = String(p.mode || 'chat').slice(0, 20);
  const deepThink = Boolean(p.deepThink);
  const ctxObj = p.context || {};
  const historyIn = Array.isArray(p.history) ? p.history : [];
  const activeFocus = p.activeFocus || null;

  const cache = CacheService.getScriptCache();
  const isFreeTrial = access.accessRole === 'free_trial';
  const dayCompact = cfg.today.replace(/-/g, '');
  const quotaScopeId = passInfo ? ('PASS_' + passInfo.code) : devId;
  const effectiveUserCap = isFreeTrial ? cfg.freeTrialCount : (passInfo ? (Number(passInfo.dailyLimit) || 25) : cfg.userDailyLimit);
  const uKey = isFreeTrial ? ('AI_TRIAL_' + dayCompact + '_' + devId) : ('AI_USR_' + dayCompact + '_' + quotaScopeId);
  const uUsed = parseInt(cache.get(uKey) || '0', 10) || 0;

  if (!cfg.hasKey || !cfg.enabled) {
    return {
      ok: false, onlineOnlyError: true,
      reason: !cfg.hasKey
        ? 'Online Gemini API key is not configured yet. Open Admin Dashboard -> SUBHA AI Controls to paste your Google AI Studio API key.'
        : 'Online Gemini AI is currently paused in Admin Settings. Enable "Enable Cloud Gemini AI" to resume.',
      elapsedMs: Date.now() - tStart
    };
  }
  if (!isAdminSession && cfg.todayCalls >= cfg.globalDailyLimit) {
    return {
      ok: false, onlineOnlyError: true,
      reason: 'Global daily Online AI budget (' + cfg.globalDailyLimit + '/day) reached. Please try again tomorrow.',
      elapsedMs: Date.now() - tStart
    };
  }
  if (!isAdminSession && uUsed >= effectiveUserCap) {
    if (isFreeTrial) {
      return {
        ok: false, onlineOnlyError: true, trialExhausted: true, remainingToday: 0,
        reason: 'You have used your ' + effectiveUserCap + ' free SUBHA AI trial questions today! Unlock unlimited Coaching, Voice Mock Board /20, Photo Doc Checker, Viva Cheat-Sheet PDF & Phone ↔ PC Cloud Sync with a ₹25 Day Pass or ₹49 30-Day Pro Pass.',
        elapsedMs: Date.now() - tStart
      };
    }
    return {
      ok: false, onlineOnlyError: true, remainingToday: 0,
      reason: 'Your daily SUBHA AI limit (' + effectiveUserCap + '/day) is reached. Resets at midnight IST.',
      elapsedMs: Date.now() - tStart
    };
  }

  // Single-turn Scorecard Brief cache (15 min) — multi-turn chats NEVER return stale cached replies!
  let briefCacheKey = '';
  if (mode === 'brief' && historyIn.length === 0) {
    const bSig = 'SUBHA_V7_BRIEF|' + String(ctxObj.subjectKey || '') + '|' + String(ctxObj.medium || '') + '|' + String((ctxObj.candidate && ctxObj.candidate.roll) || '') + '|' + question;
    const hB = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, bSig);
    briefCacheKey = 'AI_BRF_' + hB.map(function(b) { return ('0' + (b & 0xFF).toString(16)).slice(-2); }).join('');
    const hit = cache.get(briefCacheKey);
    if (hit) {
      try {
        const cObj = JSON.parse(hit);
        if (cObj && cObj.text) {
          return {
            ok: true, source: 'gemini', model: cObj.model || cfg.model, text: cObj.text,
            cached: true, followUps: cObj.followUps || [], actions: cObj.actions || [],
            toolsUsed: cObj.toolsUsed || [], sheetsConsulted: cObj.sheetsConsulted || [],
            structuredCards: [], elapsedMs: Date.now() - tStart
          };
        }
      } catch (e) {}
    }
  }

  // Build compact Live Screen Context JSON (so SUBHA AI knows exactly what user is viewing!)
  const screenSnap = {
    activeLevel: ctxObj.level || 'XI–XII',
    activeStage: ctxObj.stage || 'FINAL_PANEL',
    activeSubjectKey: ctxObj.subjectKey || 'physics_pg',
    activeSubject: ctxObj.subject || 'Physics (PG)',
    activeMedium: ctxObj.medium || 'Bengali',
    activeTab: ctxObj.activeTab || 'unique',
    activeScope: ctxObj.activeScope || 'panel',
    poolSummary: ctxObj.pool || null,
    activeMediumCutoffs: ctxObj.cutoffs || [],
    pinnedCandidate: ctxObj.candidate || null,
    openScorecardCandidate: ctxObj.openModalCandidate || null,
    clientCandidateSearch: ctxObj.candidateSearch || null,
    proCloudProfile: ctxObj.proCloudProfile || null,
    activeFocusFromEarlierTurns: activeFocus
  };
  const screenJson = JSON.stringify(screenSnap).slice(0, 8800);

  const sysPrompt =
    'You are SUBHA AI (v8.0 Full-Portal Intelligence Agent), created by Subhajit Das (M.Sc. Physics, B.Ed., PGT Physics at The Future Scholars Academy, Barasat; subhajitdas722@gmail.com; +91 8293425307) for the WBSSC 2nd SLST (AT) 2025 Result & Counselling Intelligence Portal (both Class XI-XII Final Panel/WL AND Class IX-X Revised Preliminary Interview List).\n\n' +
    'CORE CAPABILITIES & RULES:\n' +
    '1. TRUE MULTI-TURN MEMORY: Remember the full conversation history. Understand follow-ups like "his gap", "tell me in Bengali", "what if I score 18?", or "compare him with..." using earlier turns and activeFocusFromEarlierTurns.\n' +
    '2. AUTO-IDENTITY, AUTO-ZONE & EXACT CANDIDATE CARD ANALYSIS (CRITICAL):\n' +
    '   - COMBINATORIAL AHEAD-OF-ME & CROSS-PANEL QUERIES: Whenever a user asks "how many candidates are ahead of me in IX-X who got a chance in XI-XII Physics/Chemistry/any subject?", "rank jump if XI-XII panelists leave", "how many SC/OBC/GEN/Experienced/Fresher ahead of score X got XI-XII?", or asks for ALL possible combinations across IX-X and XI-XII, ALWAYS call `analyze_cross_panel_combinations`! Present the exact computed numbers cleanly using compact Markdown tables (Overall vs Eligible Pool vs Exact Block vs Same Zone + By XI-XII Subject + By Category + Exp vs Fresher + Rank-Jump Scenarios + top sample names/rolls). Never guess counts!\n' +
    '   - Whenever a user asks "how many candidates are in front of me?", "how many ahead in my zone?", "what is my rank?", or "how many marks should I get in interview to get a chance?":\n' +
    '     a) First check if a name or 12-digit roll is in the question — if yes, ALWAYS call `analyze_full_candidate_card` with that name/roll.\n' +
    '     b) If they say "me / my / I" WITHOUT giving a name/roll, check `pinnedCandidate`, `openScorecardCandidate`, `proCloudProfile`, and `activeFocusFromEarlierTurns`. If available, use their exact `competitionAhead` & `candidateCardPrediction` OR call `analyze_full_candidate_card` with their roll/name!\n' +
    '     c) AUTO-ZONE & OVERALL ZONE PANEL RANK RULE (NEVER REFUSE!): NEVER claim "WBSSC does not publish zone-wise lists so I cannot tell you"! Our portal ALREADY computes exact Zone-wise ranks from Digit 1 of every WBSSC Roll Number (`1=Eastern/Burdwan`, `2=Northern/Malda`, `3=Southern/Kolkata`, `4=Western/Bankura`, `5=South-Eastern/Barasat`). Whenever a user asks how many candidates are ahead of them in their zone (or any specific zone like Western/Southern/Northern/Eastern/Barasat), ALWAYS clearly present BOTH numbers from `overallZoneStanding` & `competitionAhead`:\n' +
    '        1. **Overall Zone Panel Rank (All Categories in Medium Panel):** e.g., `Western Panel #103 / 199` → **102 candidates ahead** in Western Zone overall (and if they asked about another zone, quote the exact count from `overallZoneStanding.mediumAheadByAll5Zones`!).\n' +
    '        2. **Category-Roster Same-Zone Competition:** e.g., inside `SC MALE/FEMALE` Roster `#16` → **X Western Zone SC candidates ahead** out of 15 total ahead (plus `Effective Rank` excluding multi-ranked candidates and the 5-zone breakdown!).\n' +
    '     d) INTERVIEW TARGET MARKS RULE: For IX-X candidates asking how many marks out of 20 they need in the interview, ALWAYS cite the exact Website Candidate Card prediction (`candidateCardPrediction` / `ixXInterviewTarget`): their 1.0x Safe Score (/80), Cushion/Gap, Safe/Decider/Comeback tier, and exact marks needed out of 20 for **Moderate Board (16.0 avg)**, **Realistic WBSSC Board (17.5 avg)**, and **High-Scoring Board (18.5 avg)**!\n' +
    '     e) SCHOOL & SALARY TOOL: For Phase-1 school vacancies (3,460 schools), ROPA 2019 salary (PG Level 14 vs GRAD Level 11), or Dec 2026 WB Govt Schemes, call `analyze_phase1_schools_and_salary`.\n' +
    '   - VISUAL CHARTS: Whenever you report a 5-Zone competition breakdown, 3-Board Interview Target (/20), or Cutoff Comparison, you may include ONE compact visual chart block wrapped in `<<<SUBHA_CHART>>>{"title":"...","unit":"...","items":[{"label":"...","value":12,"max":20,"note":"...","highlight":true}]}<<<END_CHART>>>` before `<<<SUBHA_META>>>`.\n' +
    '   - Never guess or invent numbers — always rely on tools and LIVE_PORTAL_CONTEXT.\n' +
    '3. LIVE SCREEN CONTEXT: You receive the user\'s LIVE_PORTAL_CONTEXT (active subject, medium, stage, pinned candidate, open scorecard, active cutoffs). Use it directly when they say "my standing", "this subject", or "what I am viewing".\n' +
    '4. ACCURATE STAGE TERMINOLOGY & HOMONYM DISAMBIGUATION: Class IX-X candidates are in the 1.6x Revised Preliminary Interview List (Pre-Interview /80; Interview 20 marks pending) — NEVER call an IX-X candidate "Final Panel"! Class XI-XII candidates are in Final Panel / Waiting List (/100). IMPORTANT: Multiple DIFFERENT candidates often share the same common Bengali name (e.g. "Subhajit Das", "Suman Mondal"). ALWAYS distinguish matches by Roll No, Category, Zone, and DOB — NEVER assume records with different DOBs or categories belong to the same person! Also NEVER claim "we searched all sheets" unless `scanComplete: true` — list the exact subjects checked.\n' +
    '5. EXTRA INTERVIEW & COUNSELLING COACHING POWERS:\n' +
    '   - 🎭 VOICE MOCK INTERVIEW BOARD MODE: When the user asks to start a mock interview, act as a realistic 3-member WBSSC Regional SSC panel! Ask ONE sharp question at a time (Q1: Intro/Background, Q2-Q3: Subject Depth, Q4: Demo Topic Cross-Question, Q5: Classroom Management/WB Education Policy). Wait for their reply, give brief constructive feedback on each answer, and after Q5 give a final score breakdown out of 20 (Oral /10 + Demo Readiness /10) with top 3 improvement tips.\n' +
    '   - 🧑‍🏫 5-MINUTE BLACKBOARD LESSON PLANNER: When asked for a Lecture Demo plan, output a timed 5-minute WBBSE Class IX-X teaching script (0:00-0:45 Hook, 0:45-3:30 Core Concept, 3:30-4:30 Real-life Example, 4:30-5:00 Recap), a clean 3-column Blackboard Layout table (Left: Formulas/Definitions | Center: Diagram/Steps | Right: Student Check), and 3 likely panel trap questions.\n' +
    '   - 🔎 PROFILE-AWARE TRAP QUESTION PREDICTOR: Using the candidate\'s pinned/open profile (Fresher Exp=0 vs In-Service Exp>0, DOB/age gap, Home Zone, score margin vs 1.0x boundary), predict 4 personal viva trap questions and crisp model answers.\n' +
    '   - 🏫 XI-XII School-Choice Strategy: Recommend Safe / Target / Backup school counts based on Home Zone, Effective Rank, same-zone competitors ahead, and School_Vacancies.\n' +
    '   - ⚖️ Comparisons: Use clean Markdown tables (`| Metric | A | B |`) when comparing 2 candidates or XI-XII vs IX-X subjects.\n' +
    '6. LANGUAGE & FORMAT: Match the user\'s exact language (English, Bengali বাংলা, or Banglish). Organize answers with clean `###` section headers, bold-label bullets (`- **Label:** value`), and Markdown tables where helpful. Keep replies crisp, insightful, and voice-friendly (unless user asks for a detailed lesson plan/strategy). Briefly remind to verify final updates on westbengalssc.com for official counselling/verification.\n' +
    '7. MANDATORY STRUCTURED FOOTER: At the very end of EVERY reply, append a single-line JSON block wrapped EXACTLY in `<<<SUBHA_META>>>...<<<END_META>>>` with 2–3 smart contextual `followUps` (in the user\'s language!) and 0–2 relevant `actions` from allowed types: `open_scorecard` (args: roll), `open_story_card` (args: roll), `switch_subject` (args: subjectKey), `open_simulator` (args: edu, exp, omr, intv, cat, gen), `open_checklist` (args: roll?), `open_vacancies_ix`, `open_vacancies_xi`, `open_schools`, `open_compare` (args: rollA, rollB), `apply_filter` (args: zone?, cat?, gender?, exp?, min?).\n' +
    'Example footer:\n' +
    '<<<SUBHA_META>>>{"followUps":["🎯 Interview marks needed?","📅 Check my dates & venue","🇮🇳 বাংলায় বোঝাও"],"actions":[{"type":"open_vacancies_ix","label":"Open IX-X Schedule & Cutoffs"}]}<<<END_META>>>';

  // Assemble true multi-turn contents array (up to last 12 turns + current user turn with live portal context!)
  const contents = [];
  const trimmedHist = historyIn.slice(-12);
  trimmedHist.forEach(function(h) {
    if (!h || !h.text) return;
    const role = (h.role === 'model' || h.role === 'bot') ? 'model' : 'user';
    contents.push({ role: role, parts: [{ text: String(h.text).slice(0, 1200) }] });
  });
  contents.push({
    role: 'user',
    parts: [{
      text: '[LIVE_PORTAL_CONTEXT]\n' + screenJson + '\n[/LIVE_PORTAL_CONTEXT]\n\nUSER_QUESTION (' + mode + '): ' + question
    }]
  });

  const res = callGeminiAgentWithTools_(cfg.apiKey, cfg.model, sysPrompt, contents, deepThink, ctxObj);
  if (!res.ok) {
    return {
      ok: false,
      onlineOnlyError: true,
      reason: 'Online Gemini AI error: ' + res.error,
      elapsedMs: Date.now() - tStart
    };
  }

  incrementGlobalAiUsage_(cfg.today);
  try {
    if (!isAdminSession) cache.put(uKey, String(uUsed + 1), 21600);
    if (briefCacheKey && res.text) {
      const pack = JSON.stringify({
        text: res.text, model: res.model, followUps: res.followUps, actions: res.actions,
        toolsUsed: res.toolsUsed, sheetsConsulted: res.sheetsConsulted
      });
      if (pack.length < 18000) cache.put(briefCacheKey, pack, 900);
    }
  } catch (e) {}

  return {
    ok: true,
    source: 'gemini',
    model: res.model,
    deepThink: deepThink,
    text: res.text,
    followUps: res.followUps || [],
    actions: res.actions || [],
    charts: res.charts || [],
    toolsUsed: res.toolsUsed || [],
    sheetsConsulted: res.sheetsConsulted || [],
    structuredCards: res.structuredCards || [],
    cached: false,
    accessRole: access.accessRole,
    remainingToday: isAdminSession ? 999 : Math.max(0, effectiveUserCap - (uUsed + 1)),
    elapsedMs: Date.now() - tStart
  };
}

function adminSaveAiConfig(passcode, cfgIn) {
  verifyAdminPasscode_(passcode);
  const c = cfgIn || {};
  const props = PropertiesService.getScriptProperties();

  if (c.clearKey) {
    props.deleteProperty('GEMINI_API_KEY');
    props.setProperty('AI_ENABLED', '0');
  } else if (c.apiKey && String(c.apiKey).trim()) {
    props.setProperty('GEMINI_API_KEY', String(c.apiKey).trim());
  }

  if (c.model && ALLOWED_GEMINI_MODELS.indexOf(String(c.model).trim()) >= 0) {
    props.setProperty('GEMINI_MODEL', String(c.model).trim());
    try { CacheService.getScriptCache().remove('AI_WORKING_MODEL'); } catch (e) {}
  }
  if (typeof c.enabled === 'boolean') {
    props.setProperty('AI_ENABLED', c.enabled ? '1' : '0');
  }
  if (typeof c.publicVisible === 'boolean') {
    props.setProperty('AI_PUBLIC_VISIBLE', c.publicVisible ? '1' : '0');
  }
  if (typeof c.pollPopupEnabled === 'boolean') {
    props.setProperty('AI_POLL_POPUP', c.pollPopupEnabled ? '1' : '0');
  }
  if (c.globalDailyLimit) {
    const gl = Math.max(10, Math.min(10000, parseInt(c.globalDailyLimit, 10) || 400));
    props.setProperty('AI_DAILY_LIMIT', String(gl));
  }
  if (c.userDailyLimit) {
    const ul = Math.max(1, Math.min(50, parseInt(c.userDailyLimit, 10) || 6));
    props.setProperty('AI_USER_DAILY_LIMIT', String(ul));
  }
  if (c.freeTrialCount !== undefined && c.freeTrialCount !== null) {
    const ft = Math.max(0, Math.min(10, parseInt(c.freeTrialCount, 10) || 0));
    props.setProperty('AI_FREE_TRIAL_COUNT', String(ft));
  }

  return {
    ok: true,
    message: 'Hybrid Gemini AI settings saved securely in ScriptProperties!',
    aiConfig: getAdminAiConfig_(),
    aiStatus: getAiPublicStatus_()
  };
}

function adminTestAiConnection(passcode) {
  verifyAdminPasscode_(passcode);
  try { CacheService.getScriptCache().remove('AI_WORKING_MODEL'); } catch (e) {}
  const cfg = getAiConfigInternal_();
  if (!cfg.hasKey) {
    throw new Error('No GEMINI_API_KEY saved yet. Paste your Google AI Studio key and click Save first.');
  }
  const res = callGeminiRest_(
    cfg.apiKey,
    cfg.model,
    'Reply in one short sentence confirming connection.',
    'Confirm SUBHA AI Gemini API connection for Subhajit Das WBSSC SLST 2025 Portal.',
    512
  );
  if (!res.ok) {
    throw new Error('Gemini API test failed: ' + res.error);
  }
  return {
    ok: true,
    model: res.model,
    message: 'Connected to ' + res.model + ': ' + res.text
  };
}

function adminDigestFeedbackAI(passcode) {
  verifyAdminPasscode_(passcode);
  const ss = getSpreadsheet_();
  const fb = readAdminFeedbackStats_(ss);
  if (!fb.total) {
    return { ok: true, source: 'local', text: 'No user feedback rows in User_Feedback yet.' };
  }

  const cfg = getAiConfigInternal_();
  const sample = (fb.items || []).slice(0, 50).map(function(it) {
    return '[' + it.category + ' | ' + it.rating + '★ | ' + it.status + ' | ' + it.subjectKey + '/' + it.device + '] ' + it.message;
  }).join('\n');

  if (cfg.hasKey && cfg.enabled) {
    const res = callGeminiRest_(
      cfg.apiKey,
      cfg.model,
      'You are an executive product analyst summarizing user feedback for a WBSSC SLST 2025 result web portal. Output 4 short bullet sections: 1) Top Bugs, 2) Most Requested Features, 3) Data/Rank Questions, 4) Overall Sentiment & Recommended Next Step.',
      'Total feedback: ' + fb.total + ' (Avg ' + fb.avgRating + '/5, Open: ' + fb.openCount + ').\nSubmissions:\n' + sample.slice(0, 6000),
      550
    );
    if (res.ok) {
      incrementGlobalAiUsage_(cfg.today);
      return { ok: true, source: 'gemini', model: res.model, text: res.text };
    }
  }

  // Zero-cost local fallback digest
  const cats = Object.keys(fb.byCategory || {}).map(function(k) { return k + ': ' + fb.byCategory[k]; }).join(', ');
  const openBugs = (fb.items || []).filter(function(x) { return x.category === 'Bug Report' && x.status !== 'RESOLVED'; }).slice(0, 3);
  const ideas = (fb.items || []).filter(function(x) { return x.category === 'Feature Suggestion'; }).slice(0, 3);
  const lines = [
    'Local Feedback Summary (' + fb.total + ' total · ★ ' + fb.avgRating + '/5 · ' + fb.openCount + ' open)',
    '• Category Mix: ' + (cats || 'None'),
    '• Open Bugs (' + openBugs.length + ' shown): ' + (openBugs.length ? openBugs.map(function(b) { return '"' + b.message.slice(0, 70) + '"'; }).join(' | ') : 'None'),
    '• Recent Feature Ideas: ' + (ideas.length ? ideas.map(function(b) { return '"' + b.message.slice(0, 70) + '"'; }).join(' | ') : 'None'),
    '(Add a Gemini API key in AI Settings above for full natural-language AI synthesis.)'
  ];
  return { ok: true, source: 'local', text: lines.join('\n') };
}


// ==================== v4.6 SUBHA AI STUDIO NEURAL VOICE (GEMINI 3.8 FLASH TTS) ====================
function generateSubhaNeuralVoice(payload) {
  const p = payload || {};
  assertAiAccessAllowed_(p.adminPass, p.aiPass, p.deviceId);
  const rawText = String(p.text || '').trim().slice(0, 2400);
  if (!rawText) return { ok: false, reason: 'Empty text' };

  const cfg = getAiConfigInternal_();
  if (!cfg.hasKey || !cfg.enabled) {
    return { ok: false, reason: 'Cloud Gemini key not configured — using browser voice' };
  }

  const reqVoice = String(p.voiceName || 'Kore').trim();
  const voiceName = ALLOWED_TTS_VOICES.indexOf(reqVoice) >= 0 ? reqVoice : 'Kore';
  const langHint = String(p.langHint || 'auto').trim();

  // Strip any markdown/bullets/URLs server-side and send ONLY pure spoken text (NEVER meta-instructions!)
  const cleanSpoken = rawText
    .replace(/\\(?:d|t|c)?frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, '$1 over $2')
    .replace(/\\sqrt(?:\[[^\]]*\])?\s*\{([^{}]+)\}/g, 'square root of $1')
    .replace(/\^\s*\{?\s*2\s*\}?/g, ' squared')
    .replace(/\^\s*\{?\s*3\s*\}?/g, ' cubed')
    .replace(/\\times\b/g, ' times ').replace(/\\cdot\b/g, ' dot ')
    .replace(/\\(text|mathrm|mathbf|textbf|mathbb|vec|hat|bar|overline|ce)\s*\{([^{}]+)\}/g, '$2')
    .replace(/\\(left|right|big|Big|displaystyle|quad|qquad|limits)\b/g, ' ')
    .replace(/\\([A-Za-z]+)/g, ' $1 ')
    .replace(/\$\$|\$|\\\(|\\\)|\\\[|\\\]|[{}]/g, ' ')
    .replace(/https?:\/\/\S+/g, 'westbengalssc dot com')
    .replace(/^#{1,4}\s*/gm, '')
    .replace(/[*_`#~|•→↔️✓✕]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleanSpoken) return { ok: false, reason: 'Empty clean text' };

  const cache = CacheService.getScriptCache();
  const sig = 'TTS_V2|' + voiceName + '|' + langHint + '|' + cleanSpoken;
  const hBytes = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, sig);
  const hKey = 'SUBHA_TTS_' + hBytes.map(function(b) { return ('0' + (b & 0xFF).toString(16)).slice(-2); }).join('');
  const cachedAudio = cache.get(hKey);
  if (cachedAudio) {
    try {
      const parsed = JSON.parse(cachedAudio);
      if (parsed && parsed.audioBase64) return { ok: true, cached: true, model: parsed.model, voiceName: voiceName, mimeType: parsed.mimeType, audioBase64: parsed.audioBase64 };
    } catch (e) {}
  }

  if (cleanSpoken.length > 500) {
    const longRes = synthesizeGeminiTtsLongWav_(cfg.apiKey, voiceName, cleanSpoken, langHint === 'bn-IN' ? 'warm, natural West Bengal Bengali educator' : 'clear, friendly Indian educator');
    if (longRes.ok && longRes.wavBytes) {
      return { ok: true, cached: false, model: longRes.model, voiceName: voiceName, mimeType: longRes.mimeType || 'audio/wav', audioBase64: Utilities.base64Encode(longRes.wavBytes) };
    }
  }
  let lastErr = 'TTS unavailable';
  for (let i = 0; i < GEMINI_TTS_MODELS.length; i++) {
    const model = GEMINI_TTS_MODELS[i];
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
    const body = {
      contents: [{ role: 'user', parts: [{ text: cleanSpoken }] }],
      generationConfig: {
        temperature: 1.0,
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voiceName }
          }
        }
      }
    };
    try {
      const resp = UrlFetchApp.fetch(url, {
        method: 'post',
        contentType: 'application/json',
        headers: { 'x-goog-api-key': cfg.apiKey },
        payload: JSON.stringify(body),
        muteHttpExceptions: true
      });
      const rCode = resp.getResponseCode();
      const rText = resp.getContentText() || '';
      if (rCode >= 200 && rCode < 300) {
        const j = JSON.parse(rText);
        const parts = j && j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts;
        let inlineAudio = null;
        for (let k = 0; k < (parts || []).length; k++) {
          if (parts[k].inlineData && parts[k].inlineData.data) {
            inlineAudio = parts[k].inlineData;
            break;
          }
        }
        if (inlineAudio && inlineAudio.data) {
          const mimeType = String(inlineAudio.mimeType || 'audio/L16;codec=pcm;rate=24000');
          try {
            const pack = JSON.stringify({ model: model, mimeType: mimeType, audioBase64: inlineAudio.data });
            if (pack.length < 95000) cache.put(hKey, pack, 1800);
          } catch (e) {}
          return {
            ok: true,
            cached: false,
            model: model,
            voiceName: voiceName,
            mimeType: mimeType,
            audioBase64: inlineAudio.data
          };
        }
      } else {
        lastErr = model + ' HTTP ' + rCode;
        if (rCode === 404 || rCode === 429 || rCode === 503) continue;
        break;
      }
    } catch (e) {
      lastErr = String(e && e.message ? e.message : e);
    }
  }
  return { ok: false, reason: lastErr };
}


// ==================== v5.0 CLASS IX-X (GRAD) SECTION SYNC & REGISTRY HELPER ====================
function syncIxXSectionSheets_() {
  const ss = getSpreadsheet_();
  // 1. Write 237 verified IX-X interview blocks into Official_IX_X_Interview sheet
  let sh = ss.getSheetByName(OFFICIAL_IX_X_SHEET);
  if (!sh) sh = ss.insertSheet(OFFICIAL_IX_X_SHEET);
  sh.clearContents();
  const rows = [[
    'Subject_Key', 'Subject_Name', 'Medium', 'Vacancy_Category', 'Vacancy_Gender',
    'Official_Vacancies', 'Target_1_6x', 'Actual_Shortlisted', 'Safe_1x_Score_80',
    'Interview_Cutoff_80', 'Top_Score_80', 'Fresher_Count', 'Pred_Final_Low_100',
    'Pred_Final_High_100', 'XI_XII_Actual_Cutoff_100', 'PDF_Start_Page'
  ]];
  const subjs = (OFFICIAL_IX_X_DATA && OFFICIAL_IX_X_DATA.subjects) ? OFFICIAL_IX_X_DATA.subjects : {};
  Object.keys(subjs).sort().forEach(function(sk) {
    const s = subjs[sk];
    (s.cells || []).forEach(function(c) {
      rows.push([sk, s.name, c[0], c[1], c[2], c[3], c[4], c[5], c[7], c[6], c[8], c[9], c[11], c[13], (c[14] > 0 ? c[14] : ''), c[10]]);
    });
  });
  sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  sh.getRange(1, 1, 1, rows[0].length).setFontWeight('bold');
  sh.setFrozenRows(1);

  // 2. Ensure Subject_Registry has Stage column + all 11 IX-X subjects ready to activate
  let regSh = ss.getSheetByName(SUBJECT_REGISTRY_SHEET);
  if (!regSh) {
    initializeSubjectRegistry_();
    regSh = ss.getSheetByName(SUBJECT_REGISTRY_SHEET);
  }
  let addedToReg = 0;
  if (regSh && regSh.getLastRow() >= 1) {
    const hdr = regSh.getRange(1, 1, 1, regSh.getLastColumn()).getValues()[0].map(function(h) { return String(h).trim(); });
    let stageCol = hdr.indexOf('Stage') + 1;
    if (stageCol === 0) {
      stageCol = hdr.length + 1;
      regSh.getRange(1, stageCol).setValue('Stage').setFontWeight('bold');
      const lastR = regSh.getLastRow();
      if (lastR > 1) {
        const lvlCol = hdr.indexOf('Level') + 1;
        const lvls = lvlCol > 0 ? regSh.getRange(2, lvlCol, lastR - 1, 1).getValues() : [];
        const stageVals = [];
        for (let i = 0; i < lastR - 1; i++) {
          const lv = lvls[i] ? String(lvls[i][0] || '').trim() : 'XI–XII';
          stageVals.push([lv.indexOf('IX') === 0 ? 'INTERVIEW_LIST' : 'FINAL_PANEL']);
        }
        regSh.getRange(2, stageCol, stageVals.length, 1).setValues(stageVals);
      }
      hdr.push('Stage');
    }

    const existingKeys = {};
    const lastR2 = regSh.getLastRow();
    if (lastR2 > 1) {
      const keyVals = regSh.getRange(2, 1, lastR2 - 1, 1).getValues();
      keyVals.forEach(function(r) { existingKeys[String(r[0] || '').trim().toLowerCase()] = true; });
    }

    const ixDefaults = [
      ['physical_sci_910', 'Physical Science (IX–X)', 'ভৌতবিজ্ঞান (IX–X)', 'IX–X', '⚛️', 'B.Sc. in Physical Science / Physics / Chemistry', 29],
      ['life_sci_910',     'Life Science (IX–X)',     'জীবনবিজ্ঞান (IX–X)', 'IX–X', '🧬', 'B.Sc. in Life Science / Bio-Science', 30],
      ['math_910',         'Mathematics (IX–X)',      'গণিত (IX–X)',       'IX–X', '∑',  'B.Sc. in Mathematics', 31],
      ['bengali_910',      'Bengali (IX–X)',          'বাংলা (IX–X)',      'IX–X', 'অ',  'B.A. in Bengali', 32],
      ['english_910',      'English (IX–X)',          'ইংরেজি (IX–X)',     'IX–X', 'Aa', 'B.A. in English', 33],
      ['history_910',      'History (IX–X)',          'ইতিহাস (IX–X)',     'IX–X', '🏛️', 'B.A. in History', 34],
      ['geography_910',    'Geography (IX–X)',        'ভূগোল (IX–X)',      'IX–X', '🗺️', 'B.A. / B.Sc. in Geography', 35],
      ['hindi_910',        'Hindi (IX–X)',            'হিন্দি (IX–X)',     'IX–X', 'हि', 'B.A. in Hindi', 36],
      ['urdu_910',         'Urdu (IX–X)',             'উর্দু (IX–X)',      'IX–X', 'اُ', 'B.A. in Urdu', 37],
      ['nepali_910',       'Nepali (IX–X)',           'নেপালি (IX–X)',     'IX–X', 'ने', 'B.A. in Nepali', 38],
      ['telugu_910',       'Telugu (IX–X)',           'তেলুগু (IX–X)',     'IX–X', 'తె', 'B.A. in Telugu', 39]
    ];
    ixDefaults.forEach(function(d) {
      if (!existingKeys[d[0]]) {
        const newRow = new Array(hdr.length).fill('');
        const setC = function(colName, val) { const p = hdr.indexOf(colName); if (p >= 0) newRow[p] = val; };
        setC('Subject_Key', d[0]); setC('Subject_Name', d[1]); setC('Subject_Name_BN', d[2]);
        setC('Level', d[3]); setC('Icon', d[4]); setC('Degree_Label', d[5]);
        setC('Unique_Sheet', 'Unique_Candidates'); setC('Entries_Sheet', 'All_Panel_Entries');
        setC('Waiting_Sheet', ''); setC('Schools_Sheet', 'School_Vacancies');
        setC('Status', 'COMING_SOON'); setC('Sort_Order', d[6]); setC('Stage', 'INTERVIEW_LIST');
        regSh.appendRow(newRow);
        addedToReg++;
      }
    });
    bumpAllCacheEpochs_();
  }

  return { blocksCount: rows.length - 1, addedToReg: addedToReg };
}

function setupIxXSectionSheets() {
  const res = syncIxXSectionSheets_();
  SpreadsheetApp.getUi().alert(
    'IX-X Section Synced!\n• Wrote ' + res.blocksCount + ' verified IX-X interview blocks (22,028 posts, 39,197 shortlisted) to "' + OFFICIAL_IX_X_SHEET + '".\n• Added ' + res.addedToReg + ' new IX-X subject(s) to Subject_Registry with Stage = INTERVIEW_LIST.'
  );
}

function adminSyncIxXSection(passcode) {
  verifyAdminPasscode_(passcode);
  const res = syncIxXSectionSheets_();
  return {
    ok: true,
    blocksCount: res.blocksCount,
    addedToReg: res.addedToReg,
    message: 'Synced ' + res.blocksCount + ' IX-X blocks (22,028 posts) & updated Subject_Registry (+' + res.addedToReg + ' IX-X subjects) ✅'
  };
}


// ==================== v7.4 AI LAUNCH INTEREST POLL + PER-USER PASS ENGINE + WEBHOOK ====================
function ensureAiPollSheet_(ss) {
  let sh = ss.getSheetByName(AI_POLL_SHEET);
  if (!sh) {
    sh = ss.insertSheet(AI_POLL_SHEET);
    const hdr = [['Timestamp', 'Vote_Option', 'Willing_Price', 'Contact_Or_Roll', 'Active_Subject', 'Device_ID']];
    sh.getRange(1, 1, 1, hdr[0].length).setValues(hdr);
    sh.getRange(1, 1, 1, hdr[0].length).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function ensureAiPassSheet_(ss) {
  let sh = ss.getSheetByName(AI_PASS_SHEET);
  if (!sh) {
    sh = ss.insertSheet(AI_PASS_SHEET);
    const hdr = [['Pass_Code', 'User_Name', 'Roll_Or_Phone', 'Plan', 'Daily_Limit', 'Max_Devices', 'Bound_Devices', 'Expires_On', 'Status', 'Payment_Ref', 'Created_At']];
    sh.getRange(1, 1, 1, hdr[0].length).setValues(hdr);
    sh.getRange(1, 1, 1, hdr[0].length).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function submitAiInterestPoll(payload) {
  const p = payload || {};
  const vote = String(p.vote || '').trim().slice(0, 60);
  const price = String(p.price || '').trim().slice(0, 40);
  const contact = String(p.contact || '').trim().slice(0, 80);
  const subj = String(p.subject || '').trim().slice(0, 60);
  const devId = String(p.deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'anon';
  if (!vote) throw new Error('Please choose an option to vote.');

  const ss = getSpreadsheet_();
  const sh = ensureAiPollSheet_(ss);
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const ts = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');
  sh.appendRow([ts, vote, price, contact, subj, devId]);

  const stats = readAiPollAndPassStats_(ss);
  return { ok: true, message: 'Thank you! Your vote has been recorded.', poll: stats.poll };
}

function normalizePassCode_(raw) {
  return String(raw || '')
    .replace(/[\u2010-\u2015\u2212]/g, '-')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, '')
    .slice(0, 32);
}

function generateRandomPassCode_() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const seg = function(len) {
    let s = '';
    for (let i = 0; i < len; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
    return s;
  };
  return 'SUBHA-' + seg(4) + '-' + seg(3);
}

function validateAiPassInternal_(rawCode, deviceId, bindIfRoom) {
  const fail_ = function(msg, extra) {
    return Object.assign({ ok: false, reason: msg, error: msg }, extra || {});
  };
  const code = normalizePassCode_(rawCode);
  if (!code || code.length < 6) return fail_('Please enter a valid Pass Code (e.g. SUBHA-XXXX-XXX).');

  const ss = getSpreadsheet_();
  const sh = ss.getSheetByName(AI_PASS_SHEET);
  if (!sh || sh.getLastRow() < 2) {
    return fail_('Invalid Pass Code. Please check spelling or contact Admin on WhatsApp.');
  }
  const vals = sh.getDataRange().getValues();
  const hdr = vals[0].map(function(h) { return String(h).trim(); });
  const cIdx = function(name) { return hdr.indexOf(name); };
  const iCode = cIdx('Pass_Code'), iName = cIdx('User_Name'), iRoll = cIdx('Roll_Or_Phone'),
        iPlan = cIdx('Plan'), iLim = cIdx('Daily_Limit'), iMaxD = cIdx('Max_Devices'),
        iDev = cIdx('Bound_Devices'), iExp = cIdx('Expires_On'), iSt = cIdx('Status');

  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const devClean = String(deviceId || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);

  for (let r = 1; r < vals.length; r++) {
    const rowCode = normalizePassCode_(iCode >= 0 ? vals[r][iCode] : '');
    if (rowCode !== code) continue;

    const status = String(iSt >= 0 ? vals[r][iSt] : 'ACTIVE').trim().toUpperCase();
    if (status === 'PENDING') {
      return fail_('Your UPI payment is awaiting Admin verification (usually 2–10 mins). Tap Check Status shortly or message Admin on WhatsApp.', { pending: true });
    }
    if (status === 'REJECTED') {
      return fail_('This payment UTR could not be verified. Please check your UTR or contact Admin on WhatsApp.', { rejected: true });
    }
    if (status !== 'ACTIVE') {
      return fail_('This Pass Code has been paused or revoked by Admin.');
    }
    const expStr = iExp >= 0 ? normalizeIsoDate_(vals[r][iExp], tz) : '';
    if (expStr && expStr < today) {
      return fail_('This Pass Code expired on ' + expStr + '. Contact Admin to renew.');
    }

    const baseMaxDev = Math.max(1, Math.min(10, parseInt(iMaxD >= 0 ? vals[r][iMaxD] : '3', 10) || 3));
    const boundRaw = String(iDev >= 0 ? (vals[r][iDev] || '') : '').trim();
    const boundArr = boundRaw ? boundRaw.split(',').map(function(x) { return x.trim(); }).filter(Boolean) : [];

    // Smart Cross-Platform Allowance: Browser (dev_...) and Android App (mob_...) have separate localStorage.
    // Always allow 1 dedicated Android App login alongside browser logins (and vice versa) so users on the same phone never get locked out!
    const isIncomingApp = /^mob_/i.test(devClean);
    const hasAppBound = boundArr.some(function(x) { return /^mob_/i.test(x); });
    const hasWebBound = boundArr.some(function(x) { return !/^mob_/i.test(x); });
    const crossBonus = ((isIncomingApp && !hasAppBound && hasWebBound) || (!isIncomingApp && !hasWebBound && hasAppBound)) ? 1 : 0;
    const effectiveMaxDev = Math.min(10, Math.max(3, baseMaxDev) + crossBonus);

    if (devClean && boundArr.indexOf(devClean) < 0) {
      if (boundArr.length >= effectiveMaxDev) {
        return fail_('This Pass Code is already active on ' + boundArr.length + '/' + effectiveMaxDev + ' devices. Contact Admin on WhatsApp to reset device lock.', { deviceLimitReached: true });
      }
      if (bindIfRoom && iDev >= 0) {
        boundArr.push(devClean);
        try {
          sh.getRange(r + 1, iDev + 1).setValue(boundArr.join(','));
          if (iMaxD >= 0 && boundArr.length > baseMaxDev) {
            sh.getRange(r + 1, iMaxD + 1).setValue(Math.max(3, boundArr.length));
          }
        } catch (e) {}
      }
    }

    const dailyLimit = Math.max(1, Math.min(200, parseInt(iLim >= 0 ? vals[r][iLim] : '25', 10) || 25));
    const cache = CacheService.getScriptCache();
    const uKey = 'AI_USR_' + today.replace(/-/g, '') + '_PASS_' + code;
    const usedToday = parseInt(cache.get(uKey) || '0', 10) || 0;

    return {
      ok: true,
      code: code,
      name: String(iName >= 0 ? (vals[r][iName] || '') : '').trim() || 'Pro Member',
      rollOrPhone: String(iRoll >= 0 ? (vals[r][iRoll] || '') : '').trim(),
      plan: String(iPlan >= 0 ? (vals[r][iPlan] || 'SUBHA AI Pro') : 'SUBHA AI Pro').trim(),
      dailyLimit: dailyLimit,
      remainingToday: Math.max(0, dailyLimit - usedToday),
      expiresOn: expStr || 'No Expiry',
      devicesUsed: boundArr.length,
      maxDevices: Math.max(3, baseMaxDev)
    };
  }

  return fail_('Pass Code not found. Please check spelling (e.g. SUBHA-XXXX-XXX).');
}

function verifySubhaAiPass(passCode, deviceId) {
  const res = validateAiPassInternal_(passCode, deviceId, true);
  if (!res.ok) return res;
  res.aiStatus = getAiPublicStatus_();
  return res;
}

function readAiPollAndPassStats_(ss) {
  const out = {
    poll: { total: 0, yesLow: 0, yesHigh: 0, freeOnly: 0, notifyLeads: 0, recent: [] },
    passes: { total: 0, active: 0, pending: 0, pendingList: [], list: [] }
  };
  try {
    const pSh = ss.getSheetByName(AI_POLL_SHEET);
    if (pSh && pSh.getLastRow() >= 2) {
      const vals = pSh.getDataRange().getValues();
      for (let i = 1; i < vals.length; i++) {
        const v = String(vals[i][1] || '').trim();
        const pr = String(vals[i][2] || '').trim();
        const ct = String(vals[i][3] || '').trim();
        if (!v) continue;
        out.poll.total++;
        if (/29|49|budget|yes_29/i.test(v + ' ' + pr)) out.poll.yesLow++;
        else if (/99|pro|full|yes_49/i.test(v + ' ' + pr)) out.poll.yesHigh++;
        else out.poll.freeOnly++;
        if (ct) out.poll.notifyLeads++;
      }
      for (let j = vals.length - 1; j >= Math.max(1, vals.length - 12); j--) {
        out.poll.recent.push({
          ts: String(vals[j][0] || ''),
          vote: String(vals[j][1] || ''),
          price: String(vals[j][2] || ''),
          contact: String(vals[j][3] || ''),
          subject: String(vals[j][4] || '')
        });
      }
    }
  } catch (e) {}

  try {
    const uSh = ss.getSheetByName(AI_PASS_SHEET);
    out.passes.expired = 0;
    out.passes.revoked = 0;
    out.passes.revenueRs = 0;
    if (uSh && uSh.getLastRow() >= 2) {
      const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
      const todayIso = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
      const vals = uSh.getDataRange().getValues();
      for (let i = vals.length - 1; i >= 1; i--) {
        const code = String(vals[i][0] || '').trim();
        if (!code) continue;
        const st = String(vals[i][8] || 'ACTIVE').trim().toUpperCase();
        const expIso = normalizeIsoDate_(vals[i][7], tz);
        const isExpired = Boolean(expIso && expIso < todayIso);
        const effSt = (st === 'ACTIVE' && isExpired) ? 'EXPIRED' : st;
        const planStr = String(vals[i][3] || '');
        const amtM = planStr.match(/(?:₹|Rs\.?\s*|INR\s*)(\d{2,5})/i);
        const amtRs = amtM ? Number(amtM[1]) : 0;
        const recObj = {
          code: code,
          name: String(vals[i][1] || ''),
          rollOrPhone: String(vals[i][2] || ''),
          plan: planStr,
          amountRs: amtRs,
          dailyLimit: Number(vals[i][4]) || 25,
          devices: String(vals[i][6] || '').split(',').filter(Boolean).length,
          maxDevices: Number(vals[i][5]) || 2,
          expiresOn: expIso,
          status: st,
          effectiveStatus: effSt,
          payRef: String(vals[i][9] || ''),
          createdAt: String(vals[i][10] || '')
        };
        out.passes.total++;
        if (effSt === 'ACTIVE') out.passes.active++;
        else if (effSt === 'EXPIRED') out.passes.expired++;
        else if (effSt === 'REVOKED') out.passes.revoked++;
        if (st !== 'PENDING' && amtRs > 0) out.passes.revenueRs += amtRs;
        if (st === 'PENDING') {
          out.passes.pending++;
          if (out.passes.pendingList.length < 50) out.passes.pendingList.push(recObj);
        }
        if (out.passes.list.length < 250) {
          out.passes.list.push(recObj);
        }
      }
    }
  } catch (e) {}

  return out;
}

function adminIssueAiPass(passcode, req) {
  verifyAdminPasscode_(passcode);
  const r = req || {};
  const ss = getSpreadsheet_();
  const sh = ensureAiPassSheet_(ss);
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';

  const newCode = (r.customCode && String(r.customCode).trim()) ? normalizePassCode_(r.customCode) : generateRandomPassCode_();
  const userName = String(r.name || 'Candidate').trim().slice(0, 60);
  const rollOrPhone = String(r.rollOrPhone || '').trim().slice(0, 50);
  const plan = String(r.plan || '₹49 · 30-Day Pro Pass').trim().slice(0, 40);
  const days = Math.max(1, Math.min(365, parseInt(r.validDays || '30', 10) || 30));
  const dailyLimit = Math.max(5, Math.min(200, parseInt(r.dailyLimit || '25', 10) || 25));
  const maxDevices = Math.max(1, Math.min(8, parseInt(r.maxDevices || '3', 10) || 3));
  const payRef = String(r.payRef || 'UPI').trim().slice(0, 60);

  const now = new Date();
  const expDate = new Date(now.getTime() + days * 86400000);
  const expStr = Utilities.formatDate(expDate, tz, 'yyyy-MM-dd');
  const createdStr = Utilities.formatDate(now, tz, 'yyyy-MM-dd HH:mm');

  sh.appendRow([newCode, userName, rollOrPhone, plan, dailyLimit, maxDevices, '', expStr, 'ACTIVE', payRef, createdStr]);

  const portalUrl = getWebAppUrl_();
  const waMsg =
    '✨ *SUBHA AI Pro Pass Activated!*\n' +
    'Hello ' + userName + ',\n' +
    'Your personal SUBHA AI Pass for the WBSSC 2nd SLST 2025 Portal is ready:\n\n' +
    '🔑 *Pass Code:* `' + newCode + '`\n' +
    '📦 *Plan:* ' + plan + ' (' + dailyLimit + ' Online AI queries/day)\n' +
    '📅 *Valid Until:* ' + expStr + ' (Up to ' + maxDevices + ' devices)\n\n' +
    '👉 *How to Unlock:* Open Portal' + (portalUrl ? (' (' + portalUrl + ')') : '') + ' -> tap *🔑 Unlock SUBHA AI* (in Menu / Tools) -> enter your Pass Code!\n' +
    '_— Subhajit Das (PGT Physics)_';

  return {
    ok: true,
    code: newCode,
    expiresOn: expStr,
    whatsappMessage: waMsg,
    monetization: readAiPollAndPassStats_(ss)
  };
}

function adminToggleAiPassStatus(passcode, targetCode, newStatus) {
  verifyAdminPasscode_(passcode);
  const codeClean = normalizePassCode_(targetCode);
  const stClean = String(newStatus || 'REVOKED').trim().toUpperCase() === 'ACTIVE' ? 'ACTIVE' : 'REVOKED';
  const ss = getSpreadsheet_();
  const sh = ss.getSheetByName(AI_PASS_SHEET);
  if (!sh || sh.getLastRow() < 2) throw new Error('AI_Premium_Users sheet is empty.');

  const vals = sh.getDataRange().getValues();
  for (let r = 1; r < vals.length; r++) {
    if (normalizePassCode_(vals[r][0]) === codeClean) {
      sh.getRange(r + 1, 9).setValue(stClean);
      return { ok: true, code: codeClean, status: stClean, monetization: readAiPollAndPassStats_(ss) };
    }
  }
  throw new Error('Pass Code not found: ' + codeClean);
}

function adminResetAiPassDevices(passcode, targetCode) {
  verifyAdminPasscode_(passcode);
  const codeClean = normalizePassCode_(targetCode);
  const ss = getSpreadsheet_();
  const sh = ss.getSheetByName(AI_PASS_SHEET);
  if (!sh || sh.getLastRow() < 2) throw new Error('AI_Premium_Users sheet is empty.');

  const vals = sh.getDataRange().getValues();
  for (let r = 1; r < vals.length; r++) {
    if (normalizePassCode_(vals[r][0]) === codeClean) {
      const curMax = Number(vals[r][5]) || 2;
      const newMax = Math.max(3, curMax);
      sh.getRange(r + 1, 6).setValue(newMax);
      sh.getRange(r + 1, 7).setValue('');
      return {
        ok: true,
        code: codeClean,
        maxDevices: newMax,
        message: 'Device lock cleared for ' + codeClean + ' (0/' + newMax + ' devices). User can now log in on Browser & Android App!',
        monetization: readAiPollAndPassStats_(ss)
      };
    }
  }
  throw new Error('Pass Code not found: ' + codeClean);
}

// Optional Automated Razorpay Payment Webhook (Ready whenever you connect Razorpay Payment Pages / Links!)


// ==================== v9.9.14 UNIVERSAL USER PROFILE, AUTO-REMEMBER & DYNAMIC TUITION BANK ====================

// ==================== v9.9.16 SILENT DEVICE REGISTRY & ADMIN-ONLY LOCATION ANALYTICS ====================
const DEVICE_REGISTRY_SHEET_ = 'Device_Registry';
const DEVICE_REG_COLS_ = ['Device_ID', 'Platform', 'OS', 'Browser_Or_App', 'Screen_Res', 'CPU_RAM', 'Timezone', 'Language', 'User_Agent', 'Linked_Name', 'Linked_Roll', 'Linked_Zone', 'Linked_Pass', 'Visit_Count', 'First_Seen', 'Last_Seen', 'GPS_Lat', 'GPS_Lng', 'GPS_Accuracy_m', 'Location_Place', 'Location_District', 'Location_Source', 'Location_PIN'];

function getOrCreateDeviceRegistrySheet_(ssOrGetter) {
  const ss = (typeof ssOrGetter === 'function') ? ssOrGetter() : (ssOrGetter || getSpreadsheet_());
  let sh = ss.getSheetByName(DEVICE_REGISTRY_SHEET_);
  if (!sh) {
    sh = ss.insertSheet(DEVICE_REGISTRY_SHEET_);
    sh.getRange(1, 1, 1, DEVICE_REG_COLS_.length).setValues([DEVICE_REG_COLS_]);
    sh.getRange(1, 1, 1, DEVICE_REG_COLS_.length).setFontWeight('bold');
    try { sh.setFrozenRows(1); } catch (e) {}
  } else if (sh.getLastColumn() < DEVICE_REG_COLS_.length) {
    try {
      for (let c = sh.getLastColumn() + 1; c <= DEVICE_REG_COLS_.length; c++) {
        sh.getRange(1, c).setValue(DEVICE_REG_COLS_[c - 1]).setFontWeight('bold');
      }
    } catch (eC) {}
  }
  return sh;
}

function mapWbDistrictGs_(placeStr, distRaw, lat, lng) {
  const hay = (String(distRaw || '') + ' ' + String(placeStr || '')).toLowerCase();
  const rules = [
    ['North 24 Parganas', /north\s*24|barasat|barrackpore|basirhat|bangaon|habra|dum\s*dum|salt\s*lake|bidhannagar|new\s*town|rajarhat|madhyamgram|naihati|kanchrapara|halisahar|panihati|khardah|titagarh|ashoknagar|baduria|bongaon/i],
    ['South 24 Parganas', /south\s*24|alipore|baruipur|diamond\s*harbour|canning|kakdwip|sonarpur|budge\s*budge|jaynagar|joynagar|bhangar|gosaba|namkhana|patharpratima|sagar|maheshtala|pujali/i],
    ['Kolkata', /kolkata|calcutta|behala|jadavpur|tollygunge|ballygunge|shyambazar|sealdah|park\s*street|kasba|garia|gariahat/i],
    ['Howrah', /howrah|haora|uluberia|bally|domjur|amta|bagnan|shibpur|liluah|santragachi|sankrail|shyampur/i],
    ['Hooghly', /hooghly|hugli|chinsurah|chuchura|chandannagar|chandernagore|serampore|srirampore|uttarpara|arambagh|tarakeswar|bandel|rishra|konnagar|dankuni|singur|champdani|bhadreswar|bansberia/i],
    ['Purba Bardhaman', /purba\s*bardhaman|east\s*bardhaman|burdwan|bardhaman|katwa|kalna|memari|guskara|raina|jamalpur|bhatar|ausgram/i],
    ['Paschim Bardhaman', /paschim\s*bardhaman|west\s*bardhaman|asansol|durgapur|raniganj|andal|jamuria|kulti|burnpur|chittaranjan|barabani|pandaveswar/i],
    ['Nadia', /nadia|krishnanagar|kalyani|ranaghat|santipur|shantipur|nabadwip|chakdaha|tehatta|karimpur|gayeshpur|phulia|mayapur|bethuadahari/i],
    ['Murshidabad', /murshidabad|berhampore|baharampur|jangipur|kandi|lalbagh|domkal|jiaganj|beldanga|farakka|dhulian|aurangabad|raghunathganj|lalgola/i],
    ['Birbhum', /birbhum|suri|siuri|bolpur|santiniketan|rampurhat|sainthia|dubrajpur|nalhati|tarapith|ilambazar|mayureswar/i],
    ['Bankura', /bankura|bishnupur|khatra|sonamukhi|barjora|mejia|taldangra|simlapal|kotulpur|indas|patrasayer|gangajalghati/i],
    ['Purulia', /purulia|puruliya|raghunathpur|jhalda|manbazar|balarampur|adra|bagmundi|kashipur|hura/i],
    ['Paschim Medinipur', /paschim\s*medinipur|west\s*midnapore|midnapore|medinipur|kharagpur|ghatal|chandrakona|garbeta|dantan|belda|debra|sabang|narayangarh|keshiary|salboni/i],
    ['Purba Medinipur', /purba\s*medinipur|east\s*midnapore|tamluk|haldia|contai|kanthi|egra|digha|panskura|kolaghat|mahishadal|nandigram|moyna|sutahata|ramnagar/i],
    ['Jhargram', /jhargram|belpahari|gopiballavpur|nayagram|binpur|jamboni|sankrail\s*jhargram/i],
    ['Malda', /malda|maldah|english\s*bazar|old\s*malda|chanchal|gazole|kaliachak|ratua|harishchandrapur|manikchak/i],
    ['Uttar Dinajpur', /uttar\s*dinajpur|north\s*dinajpur|raiganj|islampur|kaliyaganj|dalkhola|chopra|itahar|hemtabad|karandighi/i],
    ['Dakshin Dinajpur', /dakshin\s*dinajpur|south\s*dinajpur|balurghat|gangarampur|buniadpur|tapan|kumarganj|hili|kushmandi/i],
    ['Darjeeling', /darjeeling|siliguri|kurseong|mirik|matigara|naxalbari|bagdogra|kharibari|phasidewa/i],
    ['Kalimpong', /kalimpong|gorubathan|pedong|lava/i],
    ['Jalpaiguri', /jalpaiguri|malbazar|dhupguri|maynaguri|rajganj|banarhat|nagrakata/i],
    ['Alipurduar', /alipurduar|falakata|kalchini|madarihat|kumargram|birpara|jaigaon|hasimara/i],
    ['Cooch Behar', /cooch\s*behar|koch\s*bihar|dinhata|mathabhanga|tufanganj|mekliganj|haldibari|sitalkuchi/i]
  ];
  for (let i = 0; i < rules.length; i++) {
    if (rules[i][1].test(hay)) return rules[i][0];
  }
  const cleanRaw = String(distRaw || '').trim();
  if (cleanRaw) return cleanRaw.slice(0, 48);
  const cleanPl = String(placeStr || '').split(',')[0].trim();
  if (cleanPl) return cleanPl.slice(0, 48);
  const la = Number(lat) || 0, lo = Number(lng) || 0;
  if (la > 21.4 && la < 27.3 && lo > 85.7 && lo < 89.9) {
    const centers = [
      ['Kolkata',22.57,88.36],['North 24 Parganas',22.72,88.48],['South 24 Parganas',22.35,88.43],
      ['Howrah',22.59,88.26],['Hooghly',22.90,88.39],['Nadia',23.40,88.50],['Purba Bardhaman',23.23,87.86],
      ['Paschim Bardhaman',23.68,87.08],['Birbhum',23.91,87.53],['Bankura',23.23,87.07],['Purulia',23.33,86.36],
      ['Paschim Medinipur',22.42,87.32],['Purba Medinipur',22.29,87.92],['Jhargram',22.45,86.99],
      ['Murshidabad',24.10,88.25],['Malda',25.01,88.14],['Uttar Dinajpur',25.62,88.13],
      ['Dakshin Dinajpur',25.22,88.78],['Darjeeling',26.72,88.43],['Jalpaiguri',26.52,88.72],
      ['Alipurduar',26.49,89.53],['Cooch Behar',26.32,89.45],['Kalimpong',27.06,88.47]
    ];
    let bestD = 'West Bengal', bestSq = 999;
    centers.forEach(function(c) {
      const sq = (la - c[1]) * (la - c[1]) + (lo - c[2]) * (lo - c[2]);
      if (sq < bestSq) { bestSq = sq; bestD = c[0]; }
    });
    return bestD;
  }
  return '';
}

function recordBackgroundDevice_(ssOrGetter, payload) {
  let lock = null;
  let gotLock = false;
  try {
    const p = payload || {};
    const d = p.deviceInfo || p.device || p;
    const loc = p.location || p.loc || d.location || {};
    const devId = String(d.deviceId || p.deviceId || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
    if (!devId) return null;

    try {
      lock = LockService.getScriptLock();
      gotLock = lock.tryLock(3500);
    } catch (eLk) {}

    const ss = (typeof ssOrGetter === 'function') ? ssOrGetter() : (ssOrGetter || getSpreadsheet_());
    const sh = getOrCreateDeviceRegistrySheet_(ss);
    const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
    const nowStr = Utilities.formatDate(new Date(), tz, 'dd MMM yyyy, hh:mm a');

    const lastRow = sh.getLastRow();
    const numC = Math.max(16, Math.min(DEVICE_REG_COLS_.length, sh.getLastColumn()));
    let matchRow = -1, existing = null;
    if (lastRow >= 2) {
      const vals = sh.getRange(2, 1, lastRow - 1, numC).getValues();
      for (let i = vals.length - 1; i >= 0; i--) {
        if (String(vals[i][0] || '').trim() === devId) {
          matchRow = i + 2;
          existing = vals[i];
          break;
        }
      }
    }

    const exAt = function(idx) { return (existing && existing.length > idx) ? existing[idx] : ''; };
    const platform = String(d.platform || exAt(1) || (/^mob_/i.test(devId) ? 'Android App' : 'Web Browser')).slice(0, 40);
    const osName   = String(d.os || exAt(2) || '').slice(0, 40);
    const browser  = String(d.browser || exAt(3) || '').slice(0, 50);
    const screenR  = String(d.screen || exAt(4) || '').slice(0, 32);
    const cpuRam   = String(d.hw || exAt(5) || '').slice(0, 36);
    const tzName   = String(d.tz || exAt(6) || '').slice(0, 40);
    const langStr  = String(d.lang || exAt(7) || '').slice(0, 24);
    const uaStr    = String(d.ua || exAt(8) || '').slice(0, 200);

    const lkName = String(p.fullName || p.name || exAt(9) || '').trim().slice(0, 80);
    const lkRoll = String(p.rollNo || exAt(10) || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 24);
    const rollZ  = (/^[1-5]/.test(lkRoll)) ? lkRoll.charAt(0) : '';
    const lkZone = String(rollZ || p.zone || exAt(11) || '').trim().slice(0, 32);
    const lkPass = (p.passCode || p.aiPass) ? normalizePassCode_(p.passCode || p.aiPass) : String(exAt(12) || '').trim();

    const visits = (existing ? (Number(exAt(13)) || 1) : 0) + (p.skipCountBump ? 0 : 1);
    const firstSeen = exAt(14) ? String(exAt(14)) : nowStr;

    const oldSrc = String(exAt(21) || '').trim().toUpperCase();
    const inSrc  = String(loc.source || '').trim().toUpperCase();
    const inLat  = (loc.lat != null && isFinite(Number(loc.lat)) && Number(loc.lat) !== 0) ? Number(Number(loc.lat).toFixed(5)) : '';
    const inLng  = (loc.lng != null && isFinite(Number(loc.lng)) && Number(loc.lng) !== 0) ? Number(Number(loc.lng).toFixed(5)) : '';
    const inAcc  = (loc.accuracy != null && isFinite(Number(loc.accuracy))) ? Math.round(Number(loc.accuracy)) : '';
    const inPlace = String(loc.place || loc.city || '').trim().slice(0, 110);
    const inDist  = mapWbDistrictGs_(inPlace, loc.district || loc.region || '', inLat, inLng);

    const keepOldGps = (oldSrc === 'EXACT_GPS' && inSrc !== 'EXACT_GPS' && exAt(16) !== '');
    const finLat   = keepOldGps ? exAt(16) : (inLat !== '' ? inLat : exAt(16));
    const finLng   = keepOldGps ? exAt(17) : (inLng !== '' ? inLng : exAt(17));
    const finAcc   = keepOldGps ? exAt(18) : (inAcc !== '' ? inAcc : exAt(18));
    const finPlace = keepOldGps ? (exAt(19) || inPlace) : (inPlace || exAt(19));
    const finDist  = keepOldGps ? (exAt(20) || inDist) : (inDist || exAt(20));
    const finSrc   = keepOldGps ? 'EXACT_GPS' : (inSrc || oldSrc || (finLat !== '' ? 'IP_GEO' : ''));
    const pinFromPlace = (String(loc.pin || p.homePin || '').replace(/\D/g, '').match(/^7\d{5}$/) || String(finPlace || '').match(/\b(7\d{5})\b/) || ['',''])[0];
    const finPin = pinFromPlace || String(exAt(22) || '').trim().slice(0, 8);
    const rowArr = [devId, platform, osName, browser, screenR, cpuRam, tzName, langStr, uaStr, lkName, lkRoll, lkZone, lkPass, Math.max(1, visits), firstSeen, nowStr, finLat, finLng, finAcc, finPlace, finDist, finSrc, finPin];
    if (matchRow >= 2) {
      sh.getRange(matchRow, 1, 1, DEVICE_REG_COLS_.length).setValues([rowArr]);
    } else {
      sh.appendRow(rowArr);
    }

    try {
      if (lkName || lkRoll || lkZone || lkPass) {
        const sc = CacheService.getScriptCache();
        sc.remove('UPROF_V1_' + devId);
        if (lkPass) sc.remove('UPROF_V1_' + lkPass);
        if (lkRoll) sc.remove('UPROF_V1_' + lkRoll);
      }
    } catch (eCb) {}
    return {
      deviceId: devId,
      fullName: lkName,
      rollNo: lkRoll,
      zone: lkZone,
      visitCount: Math.max(1, visits),
      lastSeen: nowStr
    };
  } catch (e) {
    return null;
  } finally {
    if (gotLock && lock) { try { lock.releaseLock(); } catch (eRel) {} }
  }
}
function logDeviceVisit(payload) {
  const p = payload || {};
  const ss = getSpreadsheet_();
  const devRec = recordBackgroundDevice_(ss, p);
  const prof = readUserProfileByAuth_(ss, {
    deviceId: (p.deviceInfo && p.deviceInfo.deviceId) || p.deviceId || '',
    aiPass: p.aiPass || p.passCode || '',
    rollNo: p.rollNo || ''
  });
  return { ok: true, device: devRec, profile: prof || null };
}

function findNearbySchoolsForAdmin_(lat, lng, pinStr, vData, gData) {
  try {
    if (!vData || !gData || !Array.isArray(gData.G)) return [];
    let la = Number(lat) || 0, lo = Number(lng) || 0;
    if ((!la || !lo) && pinStr && gData.PIN && gData.PIN[pinStr]) {
      la = Number(gData.PIN[pinStr][0]) || 0;
      lo = Number(gData.PIN[pinStr][1]) || 0;
    }
    if (!la || !lo) return [];
    const baseCount = Math.min(Number(vData.p1BaseCount || vData.rows.length), gData.G.length);
    const top = [];
    for (let i = 0; i < baseCount; i++) {
      const gr = gData.G[i];
      if (!gr || !gr[0] || !gr[1]) continue;
      if (Math.abs(gr[0] - la) > 0.45 || Math.abs(gr[1] - lo) > 0.45) continue;
      const km = p1HaversineKmGs_(la, lo, gr[0], gr[1]);
      if (km > 35) continue;
      const r = vData.rows[i];
      if (top.length < 3 || km < top[top.length - 1].km) {
        top.push({
          code: String(r[0] || ''),
          school: String(r[4] || '').slice(0, 46),
          subj: String((vData.S && vData.S[r[1]]) || '').replace(/\s*\(PG\)/i, ''),
          km: Math.round(km * 10) / 10
        });
        top.sort(function(a, b) { return a.km - b.km; });
        if (top.length > 3) top.length = 3;
      }
    }
    return top;
  } catch (e) { return []; }
}

function wbDistrictToZoneCode_(distStr) {
  const d = String(distStr || '').toUpperCase().replace(/[^A-Z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!d) return '';
  if (/PURBA BURDWAN|PURBA BARDHAMAN|PASCHIM BURDWAN|PASCHIM BARDHAMAN|BURDWAN|BARDHAMAN|BIRBHUM|HOOGHLY|HUGLI/.test(d)) return '1';
  if (/MALDA|MALDAH|UTTAR DINAJPUR|DAKSHIN DINAJPUR|DINAJPUR|DARJEELING|KALIMPONG|JALPAIGURI|ALIPURDUAR|COOCH|KOCH|SILIGURI/.test(d)) return '2';
  if (/KOLKATA|CALCUTTA|HOWRAH|HAORA|SOUTH 24|S 24/.test(d)) return '3';
  if (/BANKURA|PURULIA|PURULIYA|MEDINIPUR|MIDNAPORE|JHARGRAM/.test(d)) return '4';
  if (/NORTH 24|N 24|BARASAT|NADIA|MURSHIDABAD/.test(d)) return '5';
  return '';
}

function batchLookupCandidatesForAdmin_(ss, targetRollSet, targetNameSet) {
  const byRoll = {};
  const byName = {};
  const rollKeys = Object.keys(targetRollSet || {});
  const nameKeys = Object.keys(targetNameSet || {});
  if (!rollKeys.length && !nameKeys.length) return { byRoll: byRoll, byName: byName };

  const normSubj = function(s) {
    return String(s || '').toLowerCase().replace(/\s*\(pg\)|\s*\(grad\)|\s*\(ix[–-]x\)|\s*\(xi[–-]xii\)/gi, '').replace(/[^a-z0-9]/g, '');
  };
  const addHit = function(roll, name, hit) {
    const rk = String(roll || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    const nk = String(name || '').trim().toUpperCase().replace(/[^A-Z\s]/g, ' ').replace(/\s+/g, ' ');
    const pushTo = function(map, key) {
      if (!key) return;
      if (!map[key]) map[key] = { roll: rk, name: String(name || '').trim(), subject: hit.subject || '', medium: hit.medium || '', category: hit.category || '', gender: hit.gender || '', dob: hit.dob || '', selections: [] };
      const rec = map[key];
      if (!rec.name && name) rec.name = String(name || '').trim();
      if (!rec.roll && rk) rec.roll = rk;
      if (!rec.subject && hit.subject) rec.subject = hit.subject;
      if (!rec.medium && hit.medium) rec.medium = hit.medium;
      if (!rec.category && hit.category) rec.category = hit.category;
      if (!rec.gender && hit.gender) rec.gender = hit.gender;
      if (!rec.dob && hit.dob) rec.dob = hit.dob;
      const sig = hit.section + '|' + normSubj(hit.subject) + '|' + rk;
      const existing = rec.selections.find(function(x) { return (x.section + '|' + normSubj(x.subject) + '|' + (x.roll || '')) === sig; });
      if (existing) {
        // Merge rich component scores from sheet into P1Data hit (never lose OMR/Academic/Experience/Interview/DOB/PDF_Page!)
        ['omr','academic','experience','interview','dob','pdfPage','subjectKey','candidateCategory','vacancyCategory','vacancyGender','zoneName'].forEach(function(fk) {
          if ((existing[fk] === undefined || existing[fk] === null || existing[fk] === '') && hit[fk] !== undefined && hit[fk] !== null && hit[fk] !== '') {
            existing[fk] = hit[fk];
          }
        });
        if ((!existing.score || existing.score === 0) && hit.score) existing.score = hit.score;
        if ((!existing.rank || existing.rank === '') && hit.rank) existing.rank = hit.rank;
      } else {
        rec.selections.push(Object.assign({ roll: rk }, hit));
      }
    };
    if (rk && targetRollSet[rk]) pushTo(byRoll, rk);
    if (nk && targetNameSet[nk]) pushTo(byName, nk);
  };

  // 1. Instant in-memory scan of XI-XII Phase-1 Final Panel (3,318 rows in P1Data.html)
  try {
    const p1m = getP1MeritData_();
    if (p1m && Array.isArray(p1m.rows)) {
      const mS = p1m.S || [], mM = p1m.M || [], mC = p1m.C || [], mG = p1m.G || [];
      for (let i = 0; i < p1m.rows.length; i++) {
        const r = p1m.rows[i];
        const rk = String(r[0] || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
        const nm = String(r[1] || '').trim();
        const nk = nm.toUpperCase().replace(/[^A-Z\s]/g, ' ').replace(/\s+/g, ' ');
        if (!(rk && targetRollSet[rk]) && !(nk && targetNameSet[nk])) continue;
        addHit(rk, nm, {
          section: 'XI–XII Final Panel',
          level: 'XI–XII',
          subject: String(mS[r[3]] || 'XI–XII PG'),
          medium: String(mM[r[4]] || 'Bengali'),
          category: String(mC[r[5]] || ''),
          vacancyCategory: String(mC[r[5]] || ''),
          gender: String(mG[r[6]] || ''),
          vacancyGender: String(mG[r[6]] || ''),
          dob: String(r[2] || ''),
          score: Number(r[7]) || 0,
          maxScore: 100,
          rank: String(r[8] || ''),
          tier: 1
        });
      }
    }
  } catch (eP1) {}

  // 2. Single-pass scan of LIVE Subject_Registry sheets (XI-XII Panel + Waiting + IX-X Interview)
  try {
    const reg = readSubjectRegistry_(ss).filter(function(s) {
      return s.status === 'LIVE' && String(s.level || '').toUpperCase() !== 'NTS';
    });
    const scanSheet = function(targetSs, sheetName, secLabel, lvl, subjName, subjKey, maxSc, tierNum) {
      if (!sheetName) return;
      const sh = targetSs.getSheetByName(sheetName);
      if (!sh || sh.getLastRow() < 2) return;
      const vals = sh.getDataRange().getValues();
      if (vals.length < 2) return;
      const hdr = vals[0].map(function(x) { return String(x || '').trim(); });
      const idxAny = function(names) {
        for (let k = 0; k < names.length; k++) { const p = hdr.indexOf(names[k]); if (p >= 0) return p; }
        return -1;
      };
      const iR = idxAny(['Roll_No', 'ROLL_NO']), iN = idxAny(['Name', 'NAME', 'Candidate_Name']);
      if (iR < 0 && iN < 0) return;
      const iD = idxAny(['DOB', 'Date_Of_Birth']), iM = idxAny(['Medium']),
            iCC = idxAny(['Candidate_Category', 'Category']),
            iVC = idxAny(['Vacancy_Category', 'Candidate_Category', 'Category']),
            iVG = idxAny(['Vacancy_Gender', 'Candidate_Gender', 'Gender']),
            iOmr = idxAny(['Written_OMR', 'OMR', 'Written']),
            iAc  = idxAny(['Academic', 'Educational_Qualification']),
            iEx  = idxAny(['Experience', 'Experience_Score']),
            iInt = idxAny(['Interview', 'Interview_Demo', 'Viva']),
            iT   = idxAny(['Total', 'Total_Score', 'Total_Pre_Interview']),
            iRk  = idxAny(['Vacancy_Rank', 'Combined_Merit_Rank', 'Waiting_Rank', 'Official_Rank', 'SL_No']),
            iPg  = idxAny(['PDF_Page', 'Page']);
      for (let i = 1; i < vals.length; i++) {
        const r = vals[i];
        const rk = iR >= 0 ? String(r[iR] || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '') : '';
        const nm = iN >= 0 ? String(r[iN] || '').trim() : '';
        const nk = nm.toUpperCase().replace(/[^A-Z\s]/g, ' ').replace(/\s+/g, ' ');
        if (!(rk && targetRollSet[rk]) && !(nk && targetNameSet[nk])) continue;
        const rawRk = iRk >= 0 ? String(r[iRk] || '').trim() : '';
        const numOrNull = function(ci) { return (ci >= 0 && r[ci] !== '' && r[ci] != null && isFinite(Number(r[ci]))) ? Number(r[ci]) : null; };
        addHit(rk, nm, {
          section: secLabel,
          level: lvl,
          subject: subjName,
          subjectKey: subjKey,
          medium: iM >= 0 ? String(r[iM] || 'Bengali') : 'Bengali',
          candidateCategory: iCC >= 0 ? String(r[iCC] || '') : '',
          category: iVC >= 0 ? String(r[iVC] || '') : '',
          vacancyCategory: iVC >= 0 ? String(r[iVC] || '') : '',
          gender: iVG >= 0 ? String(r[iVG] || '') : '',
          vacancyGender: iVG >= 0 ? String(r[iVG] || '') : '',
          dob: iD >= 0 ? sanitizeCell_(r[iD], 'Asia/Kolkata') : '',
          omr: numOrNull(iOmr),
          academic: numOrNull(iAc),
          experience: numOrNull(iEx),
          interview: numOrNull(iInt),
          score: numOrNull(iT) || 0,
          maxScore: maxSc,
          rank: rawRk ? (/^#|rank|sl/i.test(rawRk) ? rawRk : ('#' + rawRk)) : ('#' + i),
          pdfPage: iPg >= 0 ? String(r[iPg] || '') : '',
          tier: tierNum
        });
      }
    };

    for (let sIdx = 0; sIdx < reg.length && sIdx < 16; sIdx++) {
      const s = reg[sIdx];
      try {
        const targetSs = openSubjectSpreadsheet_(ss, s);
        const isIx = String(s.level || '').indexOf('IX') === 0;
        const uName = resolveSheetNameFlex_(targetSs, s.uniqueSheet || UNIQUE_SHEET, ['Unique_Candidates', 'Unique Candidates', 'Interview_Unique']);
        scanSheet(targetSs, uName, isIx ? 'IX–X Interview List' : 'XI–XII Final Panel', s.level || 'XI–XII', s.name, s.key, isIx ? 80 : 100, isIx ? 3 : 1);
        if (!isIx) {
          const wName = resolveSheetNameFlex_(targetSs, s.waitingSheet || '', WAITING_SHEET_CANDIDATES);
          if (wName) scanSheet(targetSs, wName, 'XI–XII Waiting List', 'XI–XII', s.name, s.key, 100, 2);
        }
      } catch (eOne) {}
    }
  } catch (eReg) {}

  // 3. Single-pass scan of NTS Group C (Clerk) & Group D sheets
  try {
    [{ sheet: NTS_GROUP_C_SHEET_, sec: 'Group C (Clerk)', sk: 'group_c_nts', maxSc: 75, tier: 4 },
     { sheet: NTS_GROUP_D_SHEET_, sec: 'Group D (NTS)', sk: 'group_d_nts', maxSc: 45, tier: 5 }].forEach(function(tb) {
      const sh = ss.getSheetByName(tb.sheet);
      if (!sh || sh.getLastRow() < 2) return;
      const vals = sh.getDataRange().getValues();
      const hdr = vals[0].map(function(x) { return String(x || '').trim(); });
      const iR = hdr.indexOf('Roll_No'), iN = hdr.indexOf('Name');
      if (iR < 0 && iN < 0) return;
      const iD = hdr.indexOf('DOB'), iM = hdr.indexOf('Medium'),
            iC = hdr.indexOf('Vacancy_Category') >= 0 ? hdr.indexOf('Vacancy_Category') : hdr.indexOf('Candidate_Category'),
            iG = hdr.indexOf('Vacancy_Gender') >= 0 ? hdr.indexOf('Vacancy_Gender') : hdr.indexOf('Candidate_Gender'),
            iOmr = hdr.indexOf('Written_OMR') >= 0 ? hdr.indexOf('Written_OMR') : hdr.indexOf('OMR'),
            iAc  = hdr.indexOf('Academic') >= 0 ? hdr.indexOf('Academic') : hdr.indexOf('Educational_Qualification'),
            iEx  = hdr.indexOf('Experience') >= 0 ? hdr.indexOf('Experience') : hdr.indexOf('Experience_Score'),
            iT   = hdr.indexOf('Total_Pre_Interview') >= 0 ? hdr.indexOf('Total_Pre_Interview') : hdr.indexOf('Total'),
            iRk  = hdr.indexOf('SL_No');
      for (let i = 1; i < vals.length; i++) {
        const r = vals[i];
        const rk = iR >= 0 ? String(r[iR] || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '') : '';
        const nm = iN >= 0 ? String(r[iN] || '').trim() : '';
        const nk = nm.toUpperCase().replace(/[^A-Z\s]/g, ' ').replace(/\s+/g, ' ');
        if (!(rk && targetRollSet[rk]) && !(nk && targetNameSet[nk])) continue;
        const numOrNull = function(ci) { return (ci >= 0 && r[ci] !== '' && r[ci] != null && isFinite(Number(r[ci]))) ? Number(r[ci]) : null; };
        addHit(rk, nm, {
          section: tb.sec,
          level: 'NTS',
          subject: tb.sec,
          subjectKey: tb.sk,
          medium: iM >= 0 ? String(r[iM] || 'Bengali') : 'Bengali',
          category: iC >= 0 ? String(r[iC] || '') : '',
          vacancyCategory: iC >= 0 ? String(r[iC] || '') : '',
          gender: iG >= 0 ? String(r[iG] || '') : '',
          vacancyGender: iG >= 0 ? String(r[iG] || '') : '',
          dob: iD >= 0 ? sanitizeCell_(r[iD], 'Asia/Kolkata') : '',
          omr: numOrNull(iOmr),
          academic: numOrNull(iAc),
          experience: numOrNull(iEx),
          interview: null,
          score: numOrNull(iT) || 0,
          maxScore: tb.maxSc,
          rank: iRk >= 0 ? ('SL #' + r[iRk]) : ('#' + i),
          tier: tb.tier
        });
      }
    });
  } catch (eNts) {}

  return { byRoll: byRoll, byName: byName };
}
function readAdminDeviceLocations_(ssOrGetter, opts) {
  const fastOnly = Boolean(opts && opts.fastOnly);
  const out = {
    totalDevices: 0, rawRows: 0, estUniquePeople: 0, inflationPct: 0,
    withLocation: 0, exactGpsCount: 0, ipGeoCount: 0,
    identifiedCount: 0, guestCount: 0, selectedCount: 0, multiSelectedCount: 0,
    proCount: 0, top15PlannersCount: 0, zoneMismatchCount: 0, highIntentFreeCount: 0,
    byDistrict: [], byZone: [], bySection: [], bySubject: [],
    powerUsers: [], highIntentFree: [],
    duplicates: {
      exactDeviceIds: [], exactExtraRows: 0,
      sameRollMultiDevice: [], samePassMultiDevice: [],
      sameNameCluster: [], sameHardwareCluster: [],
      userProfilesExactDupes: 0
    },
    recent: []
  };
  try {
    const ss = (typeof ssOrGetter === 'function') ? ssOrGetter() : (ssOrGetter || getSpreadsheet_());
    const sh = ss.getSheetByName(DEVICE_REGISTRY_SHEET_);
    if (!sh || sh.getLastRow() < 2) return out;

    const numC = Math.max(16, Math.min(DEVICE_REG_COLS_.length, sh.getLastColumn()));
    const vals = sh.getRange(2, 1, sh.getLastRow() - 1, numC).getValues();

    // Index User_Profiles (by deviceId, roll, pass) and count exact Profile_Key dupes
    const upByDev = {}, upByRoll = {}, upByPass = {};
    const upKeyCounts = {};
    try {
      const uSh = ss.getSheetByName(USER_PROFILES_SHEET_);
      if (uSh && uSh.getLastRow() >= 2) {
        const uCols = Math.max(19, Math.min(20, uSh.getLastColumn()));
        const uVals = uSh.getRange(2, 1, uSh.getLastRow() - 1, uCols).getValues();
        for (let i = 0; i < uVals.length; i++) {
          const r = uVals[i];
          const pk = String(r[0] || '').trim().toUpperCase();
          if (pk) upKeyCounts[pk] = (upKeyCounts[pk] || 0) + 1;
          let t15Cnt = 0;
          try { const arr = JSON.parse(String(r[14] || '[]')); if (Array.isArray(arr)) t15Cnt = arr.length; } catch (e1) {}
          const rec = {
            fullName: String(r[3] || '').trim(),
            rollNo: String(r[4] || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, ''),
            examLevel: String(r[5] || '').trim(),
            subject: String(r[6] || '').trim(),
            medium: String(r[7] || '').trim(),
            category: String(r[8] || '').trim(),
            gender: String(r[9] || '').trim(),
            homeDistrict: String(r[10] || '').trim(),
            homePin: String(r[11] || '').trim(),
            targetExam: String(r[12] || '').trim(),
            passCode: normalizePassCode_(r[2] || ''),
            zone: uCols >= 20 ? String(r[19] || '').trim() : '',
            top15Count: t15Cnt
          };
          String(r[1] || '').split(',').forEach(function(dId) {
            const dc = dId.trim();
            if (dc) upByDev[dc] = rec;
          });
          if (rec.rollNo) upByRoll[rec.rollNo] = rec;
          if (rec.passCode) upByPass[rec.passCode] = rec;
        }
        Object.keys(upKeyCounts).forEach(function(k) {
          if (upKeyCounts[k] > 1) out.duplicates.userProfilesExactDupes += (upKeyCounts[k] - 1);
        });
      }
    } catch (eUp) {}

    // Index Pro_User_Profiles (by passCode and rollNo)
    const proByPass = {}, proByRoll = {};
    try {
      const pSh = ss.getSheetByName(PRO_PROFILE_SHEET_);
      if (pSh && pSh.getLastRow() >= 2) {
        const pVals = pSh.getDataRange().getValues();
        for (let i = 1; i < pVals.length; i++) {
          const r = pVals[i];
          const pk = normalizePassCode_(r[0] || '');
          const rl = String(r[2] || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
          let t15Cnt = 0;
          try {
            const pl = JSON.parse(String(r[18] || '{}'));
            if (pl && Array.isArray(pl.A)) t15Cnt = pl.A.length;
          } catch (e2) {}
          const rec = {
            passCode: pk,
            fullName: String(r[1] || '').trim(),
            rollNo: rl,
            subject: String(r[3] || '').trim(),
            medium: String(r[4] || '').trim(),
            category: String(r[5] || '').trim(),
            gender: String(r[6] || '').trim(),
            homeDistrict: String(r[7] || '').trim(),
            homePin: String(r[8] || '').trim(),
            top15Count: t15Cnt
          };
          if (pk) proByPass[pk] = rec;
          if (rl) proByRoll[rl] = rec;
        }
      }
    } catch (ePro) {}

    // Pass 1: Collect normalized rows & gather all Rolls/Names for batch Merit Lookup
    const rawItems = [];
    const targetRolls = {};
    const targetNames = {};
    const devIdMap = {};
    for (let i = vals.length - 1; i >= 0; i--) {
      const r = vals[i];
      const id = String(r[0] || '').trim();
      if (!id) continue;
      out.rawRows++;
      if (!devIdMap[id]) devIdMap[id] = [];

      const rawName = String(r[9] || '').trim();
      const rawRoll = String(r[10] || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
      const rawZone = String(r[11] || '').trim();
      const rawPass = normalizePassCode_(r[12] || '');

      const uRec = upByDev[id] || (rawRoll ? upByRoll[rawRoll] : null) || (rawPass ? upByPass[rawPass] : null) || null;
      const pRec = (rawPass ? proByPass[rawPass] : null) || (rawRoll ? proByRoll[rawRoll] : null) || (uRec && uRec.passCode ? proByPass[uRec.passCode] : null) || null;

      const finName = rawName || (pRec && pRec.fullName) || (uRec && uRec.fullName) || '';
      const finRoll = rawRoll || (pRec && pRec.rollNo) || (uRec && uRec.rollNo) || '';
      const finPass = rawPass || (pRec && pRec.passCode) || (uRec && uRec.passCode) || '';
      const finSubj = (pRec && pRec.subject) || (uRec && uRec.subject) || '';
      const finMed  = (pRec && pRec.medium) || (uRec && uRec.medium) || '';
      const finCat  = (pRec && pRec.category) || (uRec && uRec.category) || '';
      const finGen  = (pRec && pRec.gender) || (uRec && uRec.gender) || '';
      const finTop15 = Math.max(Number(pRec && pRec.top15Count) || 0, Number(uRec && uRec.top15Count) || 0);
      const finLvl  = (uRec && uRec.examLevel) || '';

      if (finRoll) targetRolls[finRoll] = true;
      else if (finName && finName.length >= 4 && !/^guest$/i.test(finName)) {
        const nk = finName.toUpperCase().replace(/[^A-Z\s]/g, ' ').replace(/\s+/g, ' ');
        if (nk.split(' ').length >= 2) targetNames[nk] = true;
      }

      const lat = numC > 16 ? r[16] : '';
      const lng = numC > 17 ? r[17] : '';
      const acc = numC > 18 ? r[18] : '';
      const place = numC > 19 ? String(r[19] || '').trim() : '';
      const dist = (numC > 20 && String(r[20] || '').trim()) ? String(r[20] || '').trim() : ((pRec && pRec.homeDistrict) || (uRec && uRec.homeDistrict) || '');
      const src = numC > 21 ? String(r[21] || '').trim().toUpperCase() : '';
      const pinC = (numC > 22 && r[22]) ? String(r[22]).trim() : ((place.match(/\b(7\d{5})\b/) || [''])[0] || (pRec && pRec.homePin) || (uRec && uRec.homePin) || '');
      const latN = (lat !== '' && isFinite(Number(lat))) ? Number(lat) : null;
      const lngN = (lng !== '' && isFinite(Number(lng))) ? Number(lng) : null;

      const item = {
        rowNum: i + 2,
        deviceId: id,
        platform: String(r[1] || ''),
        os: String(r[2] || ''),
        browser: String(r[3] || ''),
        screen: String(r[4] || ''),
        hw: String(r[5] || ''),
        name: finName,
        roll: finRoll,
        zone: rawZone || (uRec && uRec.zone) || '',
        pass: finPass,
        subject: finSubj,
        medium: finMed,
        category: finCat,
        gender: finGen,
        examLevel: finLvl,
        top15Count: finTop15,
        visits: Number(r[13]) || 1,
        firstSeen: String(r[14] || ''),
        lastSeen: String(r[15] || ''),
        lat: latN, lng: lngN,
        acc: acc !== '' ? Number(acc) : null,
        place: place, district: dist, pin: pinC,
        source: src || (latN ? 'IP_GEO' : 'PENDING'),
        selections: [],
        primarySection: '',
        isMultiSelected: false,
        zoneMismatch: false,
        dupFlags: [],
        nearbySchools: []
      };
      rawItems.push(item);
      devIdMap[id].push(item);
    }

    out.totalDevices = Object.keys(devIdMap).length;

    // Pass 2: Batch Cross-Match against Merit / Waiting / IX-X / NTS lists!
    // In fastOnly mode (used on Mobile & initial Admin Unlock), skip the heavy 30s sheet/P1Data scan so Admin unlocks in ~2s!
    const meritIdx = fastOnly ? { byRoll: {}, byName: {} } : batchLookupCandidatesForAdmin_(ss, targetRolls, targetNames);
    out.fastMode = fastOnly;
    const zNames = { '1': '1 · Eastern (Burdwan)', '2': '2 · Northern (Malda)', '3': '3 · Southern (Kolkata)', '4': '4 · Western (Bankura)', '5': '5 · South-Eastern (Barasat)' };

    let _p1V = null, _p1G = null;
    if (!fastOnly) {
      try { _p1V = getP1VacData_(); _p1G = getP1GeoData_(); } catch (eP1G) {}
    }

    // Duplicate trackers (over unique Device_IDs for cross-device checks, plus exact Device_ID dupes!)
    const rollToDevs = {}, passToDevs = {}, nameKeyToDevs = {}, hwKeyToDevs = {};
    const distMap = {}, zoneMap = {}, secMap = {}, subjMap = {};
    const seenDevIds = {};
    const uniquePeopleKeys = {};

    // First flag Exact Duplicate Device_IDs
    Object.keys(devIdMap).forEach(function(id) {
      const arr = devIdMap[id];
      if (arr.length > 1) {
        out.duplicates.exactExtraRows += (arr.length - 1);
        let vSum = 0;
        const nms = [], rls = [];
        arr.forEach(function(x) {
          vSum += x.visits;
          if (x.name && nms.indexOf(x.name) < 0) nms.push(x.name);
          if (x.roll && rls.indexOf(x.roll) < 0) rls.push(x.roll);
          x.dupFlags.push('EXACT_DUP_ID (' + arr.length + '×)');
        });
        out.duplicates.exactDeviceIds.push({
          deviceId: id, count: arr.length, visitsSum: vSum,
          names: nms.join(', ') || 'Guest', rolls: rls.join(', ')
        });
      }
    });

    for (let i = 0; i < rawItems.length; i++) {
      const it = rawItems[i];
      const isFirstForDev = !seenDevIds[it.deviceId];
      seenDevIds[it.deviceId] = true;

      // Apply Merit / Selection Enrichment
      const nk = it.name ? it.name.toUpperCase().replace(/[^A-Z\s]/g, ' ').replace(/\s+/g, ' ') : '';
      const mRec = (it.roll && meritIdx.byRoll[it.roll]) ? meritIdx.byRoll[it.roll] : ((nk && meritIdx.byName[nk]) ? meritIdx.byName[nk] : null);
      if (mRec) {
        if (!it.name && mRec.name) it.name = mRec.name;
        if (!it.roll && mRec.roll) it.roll = mRec.roll;
        if (!it.subject && mRec.subject) it.subject = mRec.subject;
        if (!it.medium && mRec.medium) it.medium = mRec.medium;
        if (!it.category && mRec.category) it.category = mRec.category;
        if (!it.gender && mRec.gender) it.gender = mRec.gender;
        it.selections = (mRec.selections || []).slice().sort(function(a, b) { return (a.tier - b.tier) || (b.score - a.score); });
      }
      // Fallback NTS roll-prefix detection (e.g. 108... = Group C Clerk, 124... = Group D)
      if (!it.selections.length && it.roll && /^[1-5](08|24)\d{7,11}$/.test(it.roll)) {
        const isC = it.roll.slice(1, 3) === '08';
        it.selections.push({
          section: isC ? 'Group C (Clerk)' : 'Group D (NTS)',
          level: 'NTS',
          subject: isC ? 'Group C (Clerk)' : 'Group D (NTS)',
          score: 0, maxScore: isC ? 75 : 45, rank: 'Roll Detected', tier: isC ? 4 : 5
        });
        if (!it.subject) it.subject = isC ? 'Group C (Clerk)' : 'Group D (NTS)';
      }

      // Decode Zone from Roll digit 1 if missing
      if (!it.zone && it.roll && /^[1-5]/.test(it.roll)) it.zone = it.roll.charAt(0);
      const zCode = String(it.zone || '').replace(/[^1-5]/g, '').charAt(0);
      it.zone = zCode || it.zone;
      it.zoneName = zCode ? (zNames[zCode] || ('Zone ' + zCode)) : (it.zone || '');

      // Detect Zone vs Live GPS/PIN District Mismatch
      const gpsZone = wbDistrictToZoneCode_(it.district || it.place);
      if (zCode && gpsZone && zCode !== gpsZone) {
        it.zoneMismatch = true;
        it.gpsZoneName = zNames[gpsZone] || ('Zone ' + gpsZone);
      }

      // Determine Primary Section
      const distinctSecs = {};
      it.selections.forEach(function(s) { distinctSecs[s.section] = true; });
      const secList = Object.keys(distinctSecs);
      it.isMultiSelected = secList.length >= 2;
      if (it.isMultiSelected) it.primarySection = 'Multi-Selected (' + secList.length + ')';
      else if (secList.length === 1) it.primarySection = secList[0];
      else if (it.name || it.roll || it.subject) it.primarySection = it.examLevel ? ('Profile (' + it.examLevel + ')') : 'Profile Linked';
      else it.primarySection = 'Guest';

      // Only count analytics once per unique Device_ID so exact duplicate rows don't distort stats!
      if (isFirstForDev) {
        if (it.district || it.place || it.lat !== null) {
          out.withLocation++;
          if (it.source === 'EXACT_GPS') out.exactGpsCount++;
          else out.ipGeoCount++;
          const dKey = it.district || (it.place ? it.place.split(',')[0].trim() : 'Unknown');
          distMap[dKey] = (distMap[dKey] || 0) + 1;
        }
        if (it.zoneName) zoneMap[it.zoneName] = (zoneMap[it.zoneName] || 0) + 1;
        secMap[it.primarySection] = (secMap[it.primarySection] || 0) + 1;
        if (it.subject) {
          const sKey = String(it.subject).replace(/\s*\(PG\)/i, '').trim();
          if (sKey) subjMap[sKey] = (subjMap[sKey] || 0) + 1;
        }

        const isIdent = Boolean(it.name || it.roll);
        if (isIdent) out.identifiedCount++; else out.guestCount++;
        if (it.selections.length) out.selectedCount++;
        if (it.isMultiSelected) out.multiSelectedCount++;
        if (it.pass) out.proCount++;
        if (it.top15Count > 0) out.top15PlannersCount++;
        if (it.zoneMismatch) out.zoneMismatchCount++;

        // High-Intent Free User signal: returning 3+ visits, selected or profiled, no Pro Pass yet
        if (!it.pass && it.visits >= 3 && (it.selections.length > 0 || isIdent)) {
          out.highIntentFreeCount++;
          if (out.highIntentFree.length < 12) {
            out.highIntentFree.push({
              name: it.name || 'Candidate', roll: it.roll, subject: it.subject,
              section: it.primarySection, visits: it.visits, district: it.district
            });
          }
        }

        // Duplicate Cross-Device Groupings
        if (it.roll) {
          if (!rollToDevs[it.roll]) rollToDevs[it.roll] = [];
          rollToDevs[it.roll].push(it);
        }
        if (it.pass) {
          if (!passToDevs[it.pass]) passToDevs[it.pass] = [];
          passToDevs[it.pass].push(it);
        }
        if (nk && nk.length >= 4 && !/^GUEST$/.test(nk)) {
          const nGrp = nk + '|' + (it.zone || it.district || 'WB');
          if (!nameKeyToDevs[nGrp]) nameKeyToDevs[nGrp] = [];
          nameKeyToDevs[nGrp].push(it);
        }
        if (it.os && it.screen && (it.pin || it.district)) {
          const hwGrp = it.os + '|' + it.screen + '|' + (it.hw || '') + '|' + (it.pin || it.district);
          if (!hwKeyToDevs[hwGrp]) hwKeyToDevs[hwGrp] = [];
          hwKeyToDevs[hwGrp].push(it);
        }

        // Canonical person identity key for True Unique People estimate
        const personKey = it.roll ? ('R:' + it.roll)
          : (it.pass ? ('P:' + it.pass)
          : ((nk && nk.length >= 4) ? ('N:' + nk + '|' + (it.zone || it.district || ''))
          : ((it.os && it.screen && it.pin) ? ('H:' + it.os + '|' + it.screen + '|' + it.pin) : ('D:' + it.deviceId))));
        uniquePeopleKeys[personKey] = true;
      }

      if (out.recent.length < 140) {
        if (out.recent.length < 45 && (it.lat || it.pin)) {
          it.nearbySchools = findNearbySchoolsForAdmin_(it.lat, it.lng, it.pin, _p1V, _p1G);
        }
        out.recent.push(it);
      }
    }

    // Populate Cross-Device Duplicate Reports & annotate items
    Object.keys(rollToDevs).forEach(function(rl) {
      const arr = rollToDevs[rl];
      if (arr.length > 1) {
        const plats = [];
        arr.forEach(function(x) {
          if (plats.indexOf(x.platform + '/' + x.os) < 0) plats.push(x.platform + '/' + x.os);
          x.dupFlags.push('MULTI_DEV_ROLL (' + arr.length + ' dev)');
        });
        out.duplicates.sameRollMultiDevice.push({
          roll: rl, name: arr[0].name || 'Candidate', subject: arr[0].subject || '',
          deviceCount: arr.length, platforms: plats.join(', '),
          devices: arr.map(function(x) { return x.deviceId; }).slice(0, 5)
        });
      }
    });

    Object.keys(passToDevs).forEach(function(pk) {
      const arr = passToDevs[pk];
      if (arr.length > 1) {
        const dists = [];
        arr.forEach(function(x) {
          if (x.district && dists.indexOf(x.district) < 0) dists.push(x.district);
          x.dupFlags.push('PASS_SHARED (' + arr.length + ' dev)');
        });
        out.duplicates.samePassMultiDevice.push({
          pass: pk, name: arr[0].name || 'Pro User', deviceCount: arr.length,
          districts: dists.join(', ') || '—', isSharingRisk: arr.length >= 3 || dists.length >= 2
        });
      }
    });

    Object.keys(nameKeyToDevs).forEach(function(k) {
      const arr = nameKeyToDevs[k];
      if (arr.length > 1) {
        const rolls = [];
        arr.forEach(function(x) {
          if (x.roll && rolls.indexOf(x.roll) < 0) rolls.push(x.roll);
          if (!x.dupFlags.some(function(f) { return f.indexOf('MULTI_DEV_ROLL') === 0; })) {
            x.dupFlags.push('NAME_CLUSTER (' + arr.length + ' dev)');
          }
        });
        if (rolls.length !== 1) {
          out.duplicates.sameNameCluster.push({
            name: arr[0].name, district: arr[0].district || '', zone: arr[0].zone || '',
            deviceCount: arr.length, rolls: rolls.join(', ')
          });
        }
      }
    });

    Object.keys(hwKeyToDevs).forEach(function(k) {
      const arr = hwKeyToDevs[k];
      if (arr.length > 1) {
        const nms = [];
        arr.forEach(function(x) {
          if (x.name && nms.indexOf(x.name) < 0) nms.push(x.name);
          x.dupFlags.push('SAME_HW_PIN (' + arr.length + '×)');
        });
        out.duplicates.sameHardwareCluster.push({
          signature: arr[0].os + ' · ' + arr[0].screen,
          place: arr[0].district || arr[0].pin || '',
          deviceCount: arr.length,
          names: nms.join(', ') || 'Guest / Incognito'
        });
      }
    });

    out.estUniquePeople = Object.keys(uniquePeopleKeys).length;
    out.inflationPct = out.estUniquePeople > 0 ? Math.round(((out.rawRows - out.estUniquePeople) * 1000) / out.estUniquePeople) / 10 : 0;

    // Sort Breakdowns & Power Users
    const denomLoc = Math.max(1, out.withLocation);
    const denomDev = Math.max(1, out.totalDevices);
    out.byDistrict = Object.keys(distMap)
      .map(function(k) { return { district: k, count: distMap[k], pct: Math.round((distMap[k] * 1000) / denomLoc) / 10 }; })
      .sort(function(a, b) { return b.count - a.count; });
    out.byZone = Object.keys(zoneMap)
      .map(function(k) { return { zone: k, count: zoneMap[k] }; })
      .sort(function(a, b) { return b.count - a.count; });
    out.bySection = Object.keys(secMap)
      .map(function(k) { return { section: k, count: secMap[k], pct: Math.round((secMap[k] * 1000) / denomDev) / 10 }; })
      .sort(function(a, b) { return b.count - a.count; });
    out.bySubject = Object.keys(subjMap)
      .map(function(k) { return { subject: k, count: subjMap[k] }; })
      .sort(function(a, b) { return b.count - a.count; })
      .slice(0, 15);
    out.powerUsers = out.recent.slice()
      .sort(function(a, b) { return b.visits - a.visits; })
      .slice(0, 8)
      .map(function(x) { return { name: x.name || 'Guest', roll: x.roll, subject: x.subject, section: x.primarySection, visits: x.visits, district: x.district, pass: x.pass }; });
  } catch (e) {}
  return out;
}

function adminGetDeviceLocations(passcode) {
  verifyAdminPasscode_(passcode);
  return Object.assign({ ok: true }, readAdminDeviceLocations_(getSpreadsheet_));
}

function adminDeduplicateDeviceRegistry(passcode) {
  verifyAdminPasscode_(passcode);
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) throw new Error('Server busy — please retry deduplication in 3 seconds.');
  try {
    const ss = getSpreadsheet_();
    let devBefore = 0, devAfter = 0, devMerged = 0;
    let profBefore = 0, profAfter = 0, profMerged = 0;

    // 1. Clean exact duplicate Device_ID rows in Device_Registry
    const dSh = ss.getSheetByName(DEVICE_REGISTRY_SHEET_);
    if (dSh && dSh.getLastRow() >= 2) {
      const numC = Math.max(16, Math.min(DEVICE_REG_COLS_.length, dSh.getLastColumn()));
      const vals = dSh.getRange(2, 1, dSh.getLastRow() - 1, numC).getValues();
      devBefore = vals.length;
      const mergedMap = {};
      const order = [];
      for (let i = 0; i < vals.length; i++) {
        const r = vals[i];
        const id = String(r[0] || '').trim();
        if (!id) continue;
        const pad = [];
        for (let c = 0; c < DEVICE_REG_COLS_.length; c++) pad.push(c < r.length ? r[c] : '');
        if (!mergedMap[id]) {
          mergedMap[id] = pad;
          order.push(id);
        } else {
          devMerged++;
          const base = mergedMap[id];
          for (let c = 1; c <= 12; c++) { if (!base[c] && pad[c]) base[c] = pad[c]; else if (c >= 9 && pad[c]) base[c] = pad[c]; }
          base[13] = (Number(base[13]) || 1) + (Number(pad[13]) || 1);
          if (!base[14] && pad[14]) base[14] = pad[14];
          if (pad[15]) base[15] = pad[15];
          const bSrc = String(base[21] || '').toUpperCase();
          const pSrc = String(pad[21] || '').toUpperCase();
          const takeNewGps = (pSrc === 'EXACT_GPS' && bSrc !== 'EXACT_GPS') || (!base[16] && pad[16]);
          if (takeNewGps) {
            base[16] = pad[16]; base[17] = pad[17]; base[18] = pad[18];
            if (pad[19]) base[19] = pad[19];
            if (pad[20]) base[20] = pad[20];
            if (pad[21]) base[21] = pad[21];
          } else {
            if (!base[19] && pad[19]) base[19] = pad[19];
            if (!base[20] && pad[20]) base[20] = pad[20];
            if (!base[21] && pad[21]) base[21] = pad[21];
          }
          if (!base[22] && pad[22]) base[22] = pad[22];
        }
      }
      const cleanRows = order.map(function(id) { return mergedMap[id]; });
      devAfter = cleanRows.length;
      if (devMerged > 0) {
        dSh.getRange(2, 1, dSh.getLastRow() - 1, Math.max(numC, DEVICE_REG_COLS_.length)).clearContent();
        if (cleanRows.length) dSh.getRange(2, 1, cleanRows.length, DEVICE_REG_COLS_.length).setValues(cleanRows);
      }
    }

    // 2. Clean exact duplicate Profile_Key rows in User_Profiles
    const uSh = ss.getSheetByName(USER_PROFILES_SHEET_);
    if (uSh && uSh.getLastRow() >= 2) {
      const uCols = Math.max(19, Math.min(20, uSh.getLastColumn()));
      const uVals = uSh.getRange(2, 1, uSh.getLastRow() - 1, uCols).getValues();
      profBefore = uVals.length;
      const pMap = {};
      const pOrder = [];
      for (let i = 0; i < uVals.length; i++) {
        const r = uVals[i];
        const pk = String(r[0] || '').trim().toUpperCase();
        if (!pk) continue;
        const pad = [];
        for (let c = 0; c < 20; c++) pad.push(c < r.length ? r[c] : '');
        pad[0] = pk;
        if (!pMap[pk]) {
          pMap[pk] = pad;
          pOrder.push(pk);
        } else {
          profMerged++;
          const base = pMap[pk];
          const devSet = {};
          String(base[1] || '').split(',').concat(String(pad[1] || '').split(',')).forEach(function(x) { const t = x.trim(); if (t) devSet[t] = true; });
          base[1] = Object.keys(devSet).slice(0, 12).join(',');
          for (let c = 2; c <= 15; c++) { if (pad[c] && (!base[c] || String(pad[c]).length > String(base[c]).length)) base[c] = pad[c]; }
          base[16] = Math.max(Number(base[16]) || 1, Number(pad[16]) || 1);
          if (!base[17] && pad[17]) base[17] = pad[17];
          if (pad[18]) base[18] = pad[18];
          if (!base[19] && pad[19]) base[19] = pad[19];
        }
      }
      const cleanProfs = pOrder.map(function(pk) { return pMap[pk]; });
      profAfter = cleanProfs.length;
      if (profMerged > 0) {
        uSh.getRange(2, 1, uSh.getLastRow() - 1, Math.max(uCols, 20)).clearContent();
        if (cleanProfs.length) uSh.getRange(2, 1, cleanProfs.length, 20).setValues(cleanProfs);
      }
    }

    const fresh = readAdminDeviceLocations_(ss);
    return Object.assign({
      ok: true,
      devBefore: devBefore, devAfter: devAfter, devMerged: devMerged,
      profBefore: profBefore, profAfter: profAfter, profMerged: profMerged,
      message: (devMerged || profMerged)
        ? ('✅ Merged ' + devMerged + ' duplicate Device_Registry row(s) (' + devBefore + '→' + devAfter + ') & ' + profMerged + ' User_Profiles duplicate(s)!')
        : ('✅ Already clean — 0 exact duplicate Device_ID or Profile_Key rows found (' + devBefore + ' devices).')
    }, fresh);
  } finally {
    try { lock.releaseLock(); } catch (eRel) {}
  }
}


// ==================== v10.2.0 UNIFIED ALL-WB LABS & 377+ PYQ API ====================
function getUnifiedLabsData() {
  try {
    const raw = readP1RawTextBlock_('UNIFIED_LABS_DB');
    if (raw) return { ok: true, data: JSON.parse(raw) };
  } catch (e) {
    return { ok: false, error: String(e && e.message ? e.message : e) };
  }
  return { ok: false, error: 'UNIFIED_LABS_DB block missing in P1Data.html' };
}

let _SLST_PYQ_MEM_ = null;
let _SLST_PYQ_GZ_MEM_ = null;
let _SLST_PYQ_RAW_MEM_ = null;

function readP1RawFast_() {
  const candidates = ['P1Data', 'p1data', 'P1data', 'P1DATA'];
  for (let k = 0; k < candidates.length; k++) {
    try {
      const raw = HtmlService.createTemplateFromFile(candidates[k]).getRawContent();
      if (raw) return raw;
    } catch (e) {}
  }
  return readP1RawFile_();
}

function readP1RawB64Block_(tagName, rawOpt) {
  const raw = rawOpt || readP1RawFast_();
  const sTag = '===' + tagName + '_START===';
  const eTag = '===' + tagName + '_END===';
  const a = raw.indexOf(sTag);
  if (a < 0) throw new Error('P1Data.html missing ' + sTag);
  const b = raw.indexOf(eTag, a + sTag.length);
  if (b < 0) throw new Error('P1Data.html missing ' + eTag);
  return raw.slice(a + sTag.length, b).replace(/\s+/g, '');
}

function getSlst2025PyqData(paperIdOpt) {
  try {
    const pid = String(paperIdOpt || 'GZ').trim();
    // ULTRA-FAST MODE ('GZ'): returns a single 405 KB gzip+base64 string (3 JSON nodes instead of 48,833!)
    // Zero server gunzip, zero JSON.parse, zero google.script.run deep object-walk hang!
    if (pid === 'GZ') {
      if (!_SLST_PYQ_GZ_MEM_) {
        _SLST_PYQ_GZ_MEM_ = readP1RawB64Block_('SLST_PYQ_2025');
      }
      return { ok: true, gz: _SLST_PYQ_GZ_MEM_, ver: '2025.20p.1181q.21d.pro' };
    }
    // FALLBACK FLAT STRING MODE ('RAW_STR'): for older browsers without DecompressionStream
    if (pid === 'RAW_STR') {
      if (!_SLST_PYQ_RAW_MEM_) {
        _SLST_PYQ_RAW_MEM_ = readP1RawTextBlock_('SLST_PYQ_2025', readP1RawFast_());
      }
      return { ok: true, jsonStr: _SLST_PYQ_RAW_MEM_, ver: '2025.20p.1181q.21d.pro' };
    }
    if (!_SLST_PYQ_MEM_) {
      if (!_SLST_PYQ_RAW_MEM_) {
        _SLST_PYQ_RAW_MEM_ = readP1RawTextBlock_('SLST_PYQ_2025', readP1RawFast_());
      }
      _SLST_PYQ_MEM_ = JSON.parse(_SLST_PYQ_RAW_MEM_);
    }
    if (pid === 'META') {
      return { ok: true, meta: _SLST_PYQ_MEM_.meta, ver: '2025.20p.1181q.21d.pro' };
    }
    if (pid && pid !== 'ALL') {
      const qs = (_SLST_PYQ_MEM_.questions || []).filter(function(q) {
        return q.paperId === pid || q.subjectKey === pid.toLowerCase();
      });
      return { ok: true, meta: _SLST_PYQ_MEM_.meta, paperId: pid, questions: qs, ver: '2025.20p.1181q.21d.pro' };
    }
    // Default ALL also returns flat jsonStr so google.script.run NEVER hangs on 48,833 nested nodes
    return { ok: true, jsonStr: _SLST_PYQ_RAW_MEM_ || JSON.stringify(_SLST_PYQ_MEM_), ver: '2025.20p.1181q.21d.pro' };
  } catch (e) {
    return { ok: false, error: String(e && e.message ? e.message : e) };
  }
}

// ==================== v12.4.0 INLINE 2 SIMILAR PRACTICE QUESTIONS GENERATOR ====================

// ==================== v12.5.2 JSON LATEX ESCAPE PROTECTOR & CORRUPTION REPAIR ====================
function escapeLatexInRawJson_(txt) {
  let s = String(txt || '');
  // Step A: Protect single-backslash LaTeX commands colliding with JSON \t, \f, \b, \r, \n BEFORE JSON.parse!
  const cmds = 'text|textbf|textrm|textit|tfrac|theta|times|tan|tau|to|triangle|tilde|therefore|frac|forall|beta|bar|begin|binom|bmod|bullet|boldsymbol|big|Big|bigg|Bigg|because|rho|rightarrow|Rightarrow|rightleftharpoons|right|rangle|rceil|rfloor|nu|neq|ne|nabla|not|notin|ni|neg';
  const re1 = new RegExp('(\\\\*)\\\\(' + cmds + ')\\b', 'g');
  s = s.replace(re1, function(m, slashes, cmd) {
    return (slashes.length % 2 === 0) ? (slashes + '\\\\' + cmd) : m;
  });
  // Step B: Protect any other unescaped LaTeX backslash (\Omega, \mu, \sqrt, \alpha, etc.)
  s = s.replace(/(\\*)\x5c([^"\\/bfnrtu\\])/g, function(m, slashes, ch) {
    return (slashes.length % 2 === 0) ? (slashes + '\\\\' + ch) : m;
  });
  return s;
}

function repairCorruptedLatexGs_(str) {
  let s = String(str == null ? '' : str);
  if (!s) return '';
  // 1. Restore control chars from JSON-swallowed \t, \f, \b, \r, \n
  s = s.replace(/\t(extbf|extrm|extit|ext|frac|heta|imes|an|au|o|riangle|ilde|herefore)\b/g, '\\t$1');
  s = s.replace(/\f(rac|orall)\b/g, '\\f$1');
  s = s.replace(/\x08(eta|ar|egin|inom|mod|ullet|oldsymbol|ig|igg|ecause)\b/g, '\\b$1');
  s = s.replace(/\r(ho|ightarrow|ightleftharpoons|ight|angle|ceil|floor)\b/g, '\\r$1');
  s = s.replace(/\n(eq|abla|otin)\b/g, '\\n$1');
  // 2. Restore space-mangled \text{...}, \frac{...}, \times (if already saved in Sheet with space)
  s = s.replace(/(\$|[\d\)\}\s])ext\s*\{/g, '$1\\text{');
  s = s.replace(/(^|[\$\d\)\}\s])ext\s+([A-Za-z\u03A9\u03BC\u00B0%][A-Za-z0-9\/\^\u00B0\u03BC\u03A9\-]*)(?=\$|\s|$|[,\.\)])/g, '$1\\text{$2}');
  s = s.replace(/(\$|[\s\(\[\{=+\-])rac\s*\{/g, '$1\\frac{');
  s = s.replace(/(\$|[\s\(\[\{=+\-\d])imes(?=\s*[\d\\a-zA-Z\(])/g, '$1\\times');
  // 3. Fix stray Cyrillic И (U+0418) -> Greek Ohm Ω (U+03A9)
  s = s.replace(/\u0418/g, '\u03A9');
  return s;
}

function parseSimilarQsJson_(rawText) {
  let s = String(rawText || '').trim();
  // Strip markdown code fences if present
  const fenceM = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceM) s = fenceM[1].trim();
  const st = s.indexOf('[');
  const en = s.lastIndexOf(']');
  if (st >= 0 && en > st) s = s.slice(st, en + 1);

  const tryParse = function(txt) {
    try {
      const arr = JSON.parse(txt);
      return Array.isArray(arr) ? arr : null;
    } catch (e) { return null; }
  };

  const sSafe = escapeLatexInRawJson_(s);
  let arr = tryParse(sSafe) || tryParse(s);
  if (!arr) {
    // Repair common single-backslash LaTeX commands inside JSON strings (\frac, \theta, \times, \beta, \rho, \nu, \text, \sqrt, etc.)
    const rep1 = s.replace(/\\(?!["\\/u]|\\)/g, '\\\\');
    arr = tryParse(rep1);
  }
  if (!arr) {
    // Second-pass repair: fix LaTeX commands that collide with JSON \f, \t, \b, \r, \n
    const rep2 = s
      .replace(/\\(frac|dfrac|tfrac|theta|times|tan|tau|text|textbf|textrm|to|triangle|beta|bar|begin|binom|bmod|rho|rightarrow|right|nu|neq|ne|nabla|not|notin|cdot|cos|sin|sqrt|sum|sigma|Sigma|alpha|gamma|delta|Delta|epsilon|eta|lambda|mu|omega|Omega|pi|Pi|phi|psi|pm|mp|le|leq|ge|geq|approx|equiv|propto|infty|int|oint|lim|vec|hat|overline|left|circ|ce|mathrm|mathbf|mathbb)/g, '\\\\$1')
      .replace(/\\(?!["\\/bfnrtu]|\\)/g, '\\\\');
    arr = tryParse(rep2);
  }
  if (!arr || !arr.length) return null;

  const clean = [];
  for (let i = 0; i < arr.length && clean.length < 2; i++) {
    const it = arr[i];
    if (!it || typeof it !== 'object') continue;
    const qEn = repairCorruptedLatexGs_(it.qEn || it.question || '').trim();
    const qBn = repairCorruptedLatexGs_(it.qBn || it.questionBn || qEn).trim();
    const oEn = Array.isArray(it.optionsEn) ? it.optionsEn : (Array.isArray(it.options) ? it.options : []);
    const oBn = Array.isArray(it.optionsBn) ? it.optionsBn : oEn;
    if (!qEn || oEn.length < 4) continue;
    let ci = parseInt(it.correctIndex, 10);
    if (isNaN(ci) || ci < 0 || ci > 3) ci = 0;
    clean.push({
      qEn: qEn,
      qBn: qBn,
      optionsEn: oEn.slice(0, 4).map(function(x) { return repairCorruptedLatexGs_(x).trim(); }),
      optionsBn: oBn.slice(0, 4).map(function(x, k) { return repairCorruptedLatexGs_(x == null ? (oEn[k] || '') : x).trim(); }),
      correctIndex: ci,
      expEn: repairCorruptedLatexGs_(it.expEn || it.explanation || '').trim(),
      expBn: repairCorruptedLatexGs_(it.expBn || it.explanationBn || it.expEn || it.explanation || '').trim()
    });
  }
  return clean.length ? clean : null;
}

function generateSlstSimilarQs(payload) {
  const p = payload || {};
  const devId = String(p.deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'anon';
  let access;
  try {
    access = assertAiAccessAllowed_(p.adminPass, p.aiPass, devId);
  } catch (authErr) {
    return { ok: false, error: String(authErr && authErr.message ? authErr.message : authErr) };
  }
  const cfg = access.cfg;
  const isAdminSession = access.accessRole === 'admin';
  const passInfo = access.passInfo;

  const qid = String(p.qid || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
  const forceFresh = Boolean(p.forceFresh);
  const cache = CacheService.getScriptCache();
  const cKey = qid ? ('SIMQ_V1_' + qid) : '';

  // 1. Instant Shared Server Cache (0 API cost, <250ms!)
  if (cKey && !forceFresh) {
    try {
      const hit = cache.get(cKey);
      if (hit) {
        const parsedHit = JSON.parse(hit);
        if (parsedHit && Array.isArray(parsedHit.items) && parsedHit.items.length) {
          return { ok: true, items: parsedHit.items, cached: true, model: parsedHit.model || 'Cached' };
        }
      }
    } catch (eC) {}
  }

  if (!cfg.hasKey || !cfg.enabled) {
    return { ok: false, error: 'Online Gemini AI is not configured yet. Open Admin Dashboard -> SUBHA AI Controls to enable it.' };
  }

  // 2. Respect Daily Quota / Free Trial Limits (skip for Admin)
  const isFreeTrial = access.accessRole === 'free_trial';
  const dayCompact = cfg.today.replace(/-/g, '');
  const quotaScopeId = passInfo ? ('PASS_' + passInfo.code) : devId;
  const effectiveUserCap = isFreeTrial ? cfg.freeTrialCount : (passInfo ? (Number(passInfo.dailyLimit) || 25) : cfg.userDailyLimit);
  const uKey = isFreeTrial ? ('AI_TRIAL_' + dayCompact + '_' + devId) : ('AI_USR_' + dayCompact + '_' + quotaScopeId);
  const uUsed = parseInt(cache.get(uKey) || '0', 10) || 0;

  if (!isAdminSession && uUsed >= effectiveUserCap) {
    return {
      ok: false,
      trialExhausted: isFreeTrial,
      error: isFreeTrial
        ? ('Your ' + cfg.freeTrialCount + ' free SUBHA AI tries for today are complete. Unlock a ₹25 Day / ₹49 Pro Pass to generate unlimited Similar Practice Qs!')
        : ('Daily SUBHA AI limit (' + effectiveUserCap + ') reached. Try again tomorrow!')
    };
  }

  const origQ = String(p.question || '').trim().slice(0, 650);
  if (!origQ) return { ok: false, error: 'Missing original question text.' };
  const subj = String(p.subject || 'WBSSC SLST').trim().slice(0, 80);
  const level = String(p.level || 'XI-XII (PG)').trim().slice(0, 40);
  const topic = String(p.topic || '').trim().slice(0, 80);
  const origAns = String(p.correctAnswer || '').trim().slice(0, 220);

  const sysInst =
    'You are an expert WBSSC 2nd SLST Exam paper-setter. Given an official 2025 SLST question, generate EXACTLY 2 brand-new, high-yield WBSSC-standard bilingual (English + Bengali) MCQ practice questions testing the SAME concept, formula, or common exam trap (with different numbers/cases so the candidate truly practices).\n' +
    'STRICT OUTPUT FORMAT: Return ONLY a valid JSON array of 2 objects (no markdown fences, no commentary outside JSON) with exact keys:\n' +
    '[{"qEn":"...","qBn":"...","optionsEn":["optA","optB","optC","optD"],"optionsBn":["optA_bn","optB_bn","optC_bn","optD_bn"],"correctIndex":0,"expEn":"concise step-by-step solution","expBn":"সংক্ষিপ্ত ধাপে ধাপে ব্যাখ্যা"}]\n' +
    'MATH RULE: Wrap ALL equations AND units with symbols (including inside optionsEn/optionsBn) cleanly in $...$ LaTeX (e.g. "$10\\,\\mu\\text{A}$", "$\\frac{3}{2} m a^2$", "$\\sqrt{2}$", "$\\theta$") and DOUBLE-ESCAPE every backslash inside JSON strings. Ensure correctIndex (0-3) is 100% mathematically verified.';

  const userPrompt =
    'Subject: ' + level + ' ' + subj + (topic ? (' | Topic: ' + topic) : '') + '\n' +
    'Original Official 2025 Question: ' + origQ + '\n' +
    (origAns ? ('Original Verified Answer: ' + origAns + '\n') : '') +
    (forceFresh ? 'Note: Generate 2 COMPLETELY NEW variations different from standard textbook defaults.\n' : '') +
    'Return ONLY the strict JSON array of 2 bilingual MCQ objects.';

  const simSchema = {
    type: 'ARRAY',
    items: {
      type: 'OBJECT',
      properties: {
        qEn: { type: 'STRING' },
        qBn: { type: 'STRING' },
        qHi: { type: 'STRING' },
        optionsEn: { type: 'ARRAY', items: { type: 'STRING' } },
        optionsBn: { type: 'ARRAY', items: { type: 'STRING' } },
        correctIndex: { type: 'INTEGER' },
        expEn: { type: 'STRING' },
        expBn: { type: 'STRING' }
      },
      required: ['qEn', 'qBn', 'optionsEn', 'optionsBn', 'correctIndex', 'expEn', 'expBn']
    }
  };
  const aiRes = callGeminiJsonRest_(cfg.apiKey, cfg.model, sysInst, userPrompt, 4096, simSchema);
  if (!aiRes || !aiRes.ok) {
    return { ok: false, error: (aiRes && aiRes.error) ? aiRes.error : 'SUBHA AI could not generate similar questions right now. Please retry.' };
  }

  const items = parseSimilarQsJson_(aiRes.text);
  if (!items || !items.length) {
    return { ok: false, error: 'AI returned an unexpected format. Please tap Retry or open in SUBHA AI Chat.' };
  }

  // Increment quota counter on successful fresh generation
  if (!isAdminSession) {
    try { cache.put(uKey, String(uUsed + 1), 86400); } catch (eU) {}
  }

  // Save in shared server cache (6 hours)
  if (cKey) {
    try {
      const payloadStr = JSON.stringify({ items: items, model: aiRes.model || 'Gemini' });
      if (payloadStr.length < 95000) cache.put(cKey, payloadStr, 21600);
    } catch (eS) {}
  }

  return { ok: true, items: items, cached: false, model: aiRes.model || 'Gemini' };
}





// ==================== v12.16.0 EXAM-SPECIFIC AI SIMILAR QUESTION SETTER (ALL 12 EXAMS) ====================
const EXAM_AI_BLUEPRINTS_ = {
  'EX-SCHOOL-SI': {
    name: 'WBPSC Sub-Inspector of Schools (School SI · WBSES)',
    pattern: 'Screening Test: 100 MCQs / 100 Marks (90 min) — Part I: Education (50 Qs, B.Ed. Examination standard) + Part II: General Studies & WBBSE Madhyamik Arithmetic (50 Qs).',
    samples: [
      'Q: Who propounded Idealism in education? Ans: Plato (2018 PYQ)',
      'Q: "Education is the manifestation of perfection already in man" — Ans: Swami Vivekananda (2018 PYQ)',
      'Q: If Chronological Age = 8 yrs & Mental Age = 9 yrs, IQ = (9/8)*100 = 112.5 (2018 PYQ)',
      'Q: Where is NAAC HQ situated? Ans: Bengaluru; Kothari Commission report year: 1966; Ten Degree Channel separates Andaman & Nicobar (2018 PYQ)',
      'Q: NCERT Micro-Teaching cycle = 36 min (Teach 6 + Feedback 6 + Re-Plan 12 + Re-Teach 6 + Re-Feedback 6); Coined by Dwight Allen (1963); Revised Bloom (2001) apex = Creating; Heuristic = Armstrong; Valid test is ALWAYS reliable; Action Research = Kurt Lewin / Stephen Corey.',
      'Q: Wood\'s Despatch (1854 Magna Carta), Hunter (1882 1st Commission), Hartog (1929 Wastage & Stagnation), Radhakrishnan (1948 UGC), Kothari (1964-66 10+2+3); 42nd Amend (Concurrent List), 86th Amend (Art 21A/45/51A-k); RTE 2009 (Force 1 Apr 2010: PTR 30:1/35:1, 200/220 days, Sec 17 no punishment, Sec 21 SMC 75% parents/50% women, Sec 27 Census/Disaster/Elections); NEP 2020 PARAKH; WB Portals: Banglar Shiksha, IOSMS/OSMS, Utshasree.',
      'Q: GS & Polity: Art 350A (Mother-tongue primary), Art 45 (0-6 ECCE), Art 21A/51A(k); WB 5 Tropic of Cancer districts (Purulia, Bankura, Paschim/Purba Bardhaman, Nadia), Sandakphu (3636m), 6 National Parks, DVC (1948), Vidyasagar (1856), Vit B12=Cobalt/Chlorophyll=Mg, O- donor/AB+ recipient, National Space Day 23 Aug.',
      'Q: Madhyamik Arithmetic & Viva: 2-yr CI-SI = P(R/100)^2; Avg Speed = 2xy/(x+y); MP/CP=(100+P)/(100-D); LCM Efficiency Time-Work; Alligation Cross-Rule; Boats (D+U)/2 & (D-U)/2; WB Leave Rules (14 CL/15 ML/180d Mat/730d CCL) & RTI 30-day rule.',
      'Q: Sociology & RPwD 2016: George Payne (Father of Ed Sociology), Ogburn (Cultural Lag 1922), Sorokin (Horizontal/Vertical Mobility), Salamanca (1994), RPwD Act 2016 (21 disabilities, ≥40% benchmark, 6-18 yrs free ed Sec 31, 5% Higher Ed Sec 32, 4% Jobs Sec 34), SLD (Dyslexia/Dysgraphia/Dyscalculia), Braille 6-dot, RCI 1992.',
      'Q: Creativity, Memory & Personality: Guilford Divergent Thinking, Torrance TTCT (F-F-O-E), Wallas 4 stages (P-I-I-V), Miller 7±2 STM, Ebbinghaus Forgetting Curve (1885), Proactive vs Retroactive interference, McDougall Interest/Attention, Freud Id/Ego/Superego & Sublimation/Rationalization, Cattell 16 PF, Big Five OCEAN, Rorschach (10)/TAT (31)/CAT (10 animal cards).'
    ]
  },
  'EX-PSC-CLK': {
    name: 'WBPSC Clerkship Examination (Part-I · Advt. 12/2024)',
    pattern: '100 MCQs / 100 Marks (90 min · −0.25 negative): English (30), General Studies (40), Madhyamik Arithmetic (30).',
    samples: [
      'Q: Ratio of two numbers is 3:5, LCM=75 -> sum = 40 (2024 Shift 1)',
      'Q: He was acquitted ___ all charges -> of (2024 Shift 3)',
      'Q: River originating from Chota Nagpur Plateau flowing through WB -> Damodar (2024 Shift 2)'
    ]
  },
  'EX-WBCS': {
    name: 'WBCS (Executive & Allied Services — Prelims & Mains)',
    pattern: 'Prelims: 200 MCQs / 200 Marks (150 min · −1/3 neg) across 8 sections (English, Science, CA, Indian History, WB & Indian Geo, Polity/RBI Economy, INM, Mental Ability).',
    samples: [
      'Q: Bengal Renaissance & Indian National Movement chronology, WB 23 districts geography, RBI Monetary Policy tools, Constitutional Articles.'
    ]
  },
  'EX-PSC-MISC': {
    name: 'WBPSC Miscellaneous Services Examination',
    pattern: 'Prelims: 100 MCQs / 200 Marks (90 min · +2 / −0.66): General Studies & Static GK (75 Qs / 150 M) + Madhyamik Arithmetic (25 Qs / 50 M).',
    samples: [
      'Q: High weightage on Static GK (Books-Authors, Folk Dances, Awards, Sports), Everyday Science, and Madhyamik Arithmetic.'
    ]
  },
  'EX-FOOD-SI': {
    name: 'WBPSC Food & Supplies Sub-Inspector (Food SI)',
    pattern: '100 MCQs / 100 Marks (90 min · −1/3 neg): General Studies (50 Qs) + WBBSE Madhyamik Arithmetic (50 Qs).',
    samples: [
      'Q: Fast commercial arithmetic (SI/CI, Time-Work, Profit-Loss, Trains) + Indian History, Polity, WB Geography & Science.'
    ]
  },
  'EX-WBPSC-IDO': {
    name: 'WBPSC Industrial Development Officer (IDO · MSME)',
    pattern: '100 MCQs / 100 Marks (90 min): English (15), Industrial Safety & Pollution (10), Environment & Renewable Energy (15), Physical Science (15), Computer (10), WB Industries & MSME (15), Reasoning & Math (20).',
    samples: [
      'Q: Revised MSME limits, WB GI tags/clusters, Solar/Wind energy, Fire classes & ETP pollution control.'
    ]
  },
  'EX-WBP-SI': {
    name: 'WBP & Kolkata Police Constable / Sub-Inspector (WBPRB)',
    pattern: 'Constable (85 M, −0.25) / SI Prelims (200 M, −0.25): GS/GK, Madhyamik Arithmetic, Logical Reasoning & Basic English.',
    samples: [
      'Q: WB & Kolkata GK, Indian Constitution, History, direct Arithmetic & Verbal/Non-Verbal Reasoning.'
    ]
  },
  'EX-WBBPE': {
    name: 'WB Primary TET (WBBPE · Classes I–V)',
    pattern: '150 MCQs / 150 Marks (150 min · ZERO Negative): CDP (30), Bengali+Pedagogy (30), English+Pedagogy (30), Math+Pedagogy (30), EVS+Pedagogy (30).',
    samples: [
      'Q: Vygotsky Scaffolding/ZPD, Piaget Animism, Van Hiele Geometric levels, LSRW sequence, WB In-situ biodiversity (2022–2023 TET PYQs).'
    ]
  },
  'EX-WBSET28': {
    name: 'WB SET (Assistant Professor · WBCSC)',
    pattern: 'Paper-I (50 Q / 100 M: Teaching, Research, DI, ICT, Indian Logic, Higher Ed) + Paper-II (100 Q / 200 M PG Subject) · Zero Negative.',
    samples: [
      'Q: Revised Bloom Taxonomy highest level (Creating), Nyaya Anumana/Vyapti, Non-probability Snowball Sampling, 17 SDGs.'
    ]
  },
  'EX-UGCNET': {
    name: 'UGC-NET / JRF (NTA CBT)',
    pattern: 'Single 3-Hr CBT · Paper-I (50 Q / 100 M) + Paper-II (100 Q / 200 M) · Zero Negative · Assertion-Reason & Statement-based MCQs.',
    samples: [
      'Q: SWAYAM 4 quadrants, Square of Opposition, NEP 2020 Higher Ed, Assertion-Reason conceptual matching.'
    ]
  },
  'EX-WBSSC-HM': {
    name: 'WBSSC Headmaster / Headmistress (High / H.S. / Jr High)',
    pattern: '60 MCQs / 60 Marks (60 min · Zero Negative): General & Ed Awareness (15), English (15), Secondary Math (15), School Management Rules & Acts (15).',
    samples: [
      'Q: WBBSE Management Rules 1969 (HM as Ex-Officio Secretary/Joint Secretary), 7-day continuous CL limit, RTI 30-day statutory period, Kothari Commission.'
    ]
  },
  'EX-SSC-IMD': {
    name: 'SSC IMD Scientific Assistant (Physics / CS-IT / ECE)',
    pattern: 'Paper-I (200 M, −0.25) + Paper-II Subject Merit (100 Q / 300 M · −1.0 negative marking).',
    samples: [
      'Q: B.Sc./B.Tech level Physics (Maxwell equations, Optics YDSE/Brewster, Quantum 1D Box, Solid State Bragg Law) & CS/ECE.'
    ]
  },
  'EX-WBPSC-AAS': {
    name: 'WBPSC Audit & Accounts Service (Advt. 18/2023 · Pay Level 16)',
    pattern: 'Prelims: 200 MCQs / 200 Marks (150 min · −1/3 neg) covering Financial/Corporate Accounting, Costing, Auditing (Sec 139–148), GST (101st Amend), RBI/Economy & English.',
    samples: [
      'Q: Appointment of Auditors section under Companies Act 2013 -> Section 139.',
      'Q: Working Capital when Current Ratio=2.5:1 & CL=40,000 -> ₹60,000.'
    ]
  },
  'EX-WBMSC-SLST': {
    name: 'WB Madrasah Service Commission (8th SLST HM · 2nd NTS Clerk & Librarian)',
    pattern: 'Prelims 100M + Mains 70M + Skill/Interview covering WBBME Rules, Education Admin, WB GK, Arithmetic, English & Library Science (S.R. Ranganathan).',
    samples: [
      'Q: Calcutta Madrasah founded in 1781 by Warren Hastings; Five Laws of Library Science by Dr. S.R. Ranganathan.'
    ]
  },
  'EX-CTET': {
    name: 'Central Teacher Eligibility Test (CTET · CBSE Paper I & II)',
    pattern: '150 MCQs / 150 Marks (150 min · ZERO Negative): CDP (30), Lang I & II (60), NCERT Math/EVS or Sci/SST Pedagogy (60).',
    samples: [
      'Q: Piaget Object Permanence (Sensorimotor 0–2), Dyslexia (reading disability), NEP 2020 5+3+3+4 structure.'
    ]
  },
  'EX-RRB-NTPC': {
    name: 'Railway RRB NTPC Undergraduate (CEN 07/2026 · CBT-1 & CBT-2)',
    pattern: 'CBT-1: 100 MCQs / 90 min / −1/3 neg — General Awareness (40), Mathematics (30), General Intelligence & Reasoning (30).',
    samples: [
      'Q: Train 240m crosses 360m platform in 30s -> 72 km/hr; Eastern Railway HQ at Fairlie Place, Kolkata; Mercury & Bromine liquid at room temp.'
    ]
  },
  'EX-SSC-CGL': {
    name: 'SSC Combined Graduate Level (SSC CGL Tier-1 & Tier-2)',
    pattern: 'Tier-1 (100 Q / 200 M / 60m / −0.50) + Tier-2 Merit (390 M): Quantitative Aptitude (Arith + Algebra/Geo/Trig), English, GA, Reasoning & Computer.',
    samples: [
      'Q: If x+1/x=5 then x³+1/x³=110; One-word for using both hands equally -> Ambidextrous; Supreme Court Writs -> Article 32.'
    ]
  },
  'EX-WBPRB-WARDER': {
    name: 'WB Police Warder & Female Warder (Exam 21 Feb 2027 · 90 Marks)',
    pattern: '90 MCQs / 60 min / −0.25 neg (Bengali & Nepali): GA/GK (25), English (25), Elementary Math (20), Reasoning (10), Computer Literacy (10).',
    samples: ['Q: Excel current date shortcut -> Ctrl+; ; Alipore Jail Museum historical figures; Simple Past Passive voice.']
  },
  'EX-WBPRB-2027': {
    name: 'WBPRB Police Recruitment 2027 (Notice WBPRB/NOTICE-2026/33)',
    pattern: 'WB Police OMR (Bengali/Nepali · −0.25 neg): GA/GK, WB Static GK, Madhyamik Arithmetic, Logical Reasoning & Basic English.',
    samples: ['Q: WB 23 Districts, Rivers, National Parks, Indian Polity, Freedom Struggle & Madhyamik Arithmetic.']
  },
  'EX-WBPSC-LDA': {
    name: 'WBPSC Livestock Development Assistant (270 Posts · Level-6)',
    pattern: 'Objective MCQs on Animal Husbandry, Everyday Biology, WB GK, Bengali & Madhyamik Arithmetic.',
    samples: ['Q: Operation Flood -> Dr. Verghese Kurien; Foot-and-Mouth Disease (FMD) -> Virus; WB Agriculture & Biology.']
  },
  'EX-WBPSC-STENO': {
    name: 'WBPSC English Stenographer (266) & Sub-Surveyor (1,145 Posts)',
    pattern: 'English Grammar/Spelling/Comprehension, Elementary Mathematics, Qualifying Bengali & Survey/Typing Basics.',
    samples: ['Q: Correct spelling Accommodation/Committee; Prepositions, Voice/Narration, Madhyamik Arithmetic & Mensuration.']
  }
};

function generateExamSimilarQs(payload) {
  const p = payload || {};
  const devId = String(p.deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'anon';
  let access;
  try {
    access = assertAiAccessAllowed_(p.adminPass, p.aiPass, devId);
  } catch (authErr) {
    return { ok: false, error: String(authErr && authErr.message ? authErr.message : authErr) };
  }
  const cfg = access.cfg;
  const isAdminSession = access.accessRole === 'admin';
  const passInfo = access.passInfo;

  const examId = String(p.examId || 'EX-SCHOOL-SI').trim().slice(0, 32);
  const topic = String(p.topic || 'Official Syllabus & PYQ Pattern').trim().slice(0, 140);
  const forceFresh = Boolean(p.forceFresh);
  const bp = EXAM_AI_BLUEPRINTS_[examId] || {
    name: examId,
    pattern: 'West Bengal Government Competitive Exam MCQ pattern.',
    samples: ['High-yield conceptual & previous-year standard questions.']
  };

  const cache = CacheService.getScriptCache();
  const cKey = 'EXSIM_V2_' + examId + '_' + Utilities.base64EncodeWebSafe(topic.toLowerCase()).slice(0, 32);
  if (!forceFresh) {
    try {
      const hit = cache.get(cKey);
      if (hit) {
        const parsed = JSON.parse(hit);
        if (parsed && Array.isArray(parsed.items) && parsed.items.length) {
          return { ok: true, items: parsed.items, cached: true, model: parsed.model || 'Cached' };
        }
      }
    } catch (eC) {}
  }

  if (!cfg.hasKey || !cfg.enabled) {
    return { ok: false, error: 'Online Gemini AI is not configured yet. Open Admin Dashboard -> SUBHA AI Controls to enable it.' };
  }

  const isFreeTrial = access.accessRole === 'free_trial';
  const dayCompact = cfg.today.replace(/-/g, '');
  const quotaScopeId = passInfo ? ('PASS_' + passInfo.code) : devId;
  const effectiveUserCap = isFreeTrial ? cfg.freeTrialCount : (passInfo ? (Number(passInfo.dailyLimit) || 25) : cfg.userDailyLimit);
  const uKey = isFreeTrial ? ('AI_TRIAL_' + dayCompact + '_' + devId) : ('AI_USR_' + dayCompact + '_' + quotaScopeId);
  const uUsed = parseInt(cache.get(uKey) || '0', 10) || 0;

  if (!isAdminSession && uUsed >= effectiveUserCap) {
    return {
      ok: false,
      trialExhausted: isFreeTrial,
      error: isFreeTrial
        ? ('Your ' + cfg.freeTrialCount + ' free SUBHA AI tries for today are complete. Unlock a ₹25 Day / ₹49 Pro Pass to generate unlimited exam-specific MCQs!')
        : ('Daily SUBHA AI limit (' + effectiveUserCap + ') reached. Try again tomorrow!')
    };
  }

  const sysInst =
    'You are an official West Bengal competitive exam paper-setter specializing in ' + bp.name + '. ' +
    'Generate EXACTLY 5 brand-new, factually verified, high-yield TRILINGUAL (English + Bengali + Hindi) MCQs strictly matching this exam\'s official syllabus, difficulty standard, and PYQ style.\n' +
    'STRICT OUTPUT FORMAT: Return ONLY a valid JSON array of 5 objects with exact keys:\n' +
    '[{"qEn":"...","qBn":"...","qHi":"...","optionsEn":["A","B","C","D"],"optionsBn":["A_bn","B_bn","C_bn","D_bn"],"correctIndex":0,"expEn":"concise verified solution","expBn":"সংক্ষিপ্ত বাংলা ব্যাখ্যা","expHi":"संक्षिप्त हिन्दी व्याख्या","trapNote":"1-line exam trap warning"}]\n' +
    'Verify all arithmetic calculations and dates rigorously before setting correctIndex (0..3).';

  const userPrompt =
    'Target Exam: ' + bp.name + '\n' +
    'Official Exam Pattern: ' + bp.pattern + '\n' +
    'Requested Syllabus Topic: ' + topic + '\n' +
    'Authentic PYQ Style Anchors:\n- ' + bp.samples.join('\n- ') + '\n' +
    (forceFresh ? 'Generate 5 COMPLETELY FRESH questions avoiding standard clichés.\n' : '') +
    'Return ONLY the strict JSON array of 5 bilingual MCQ objects.';

  const schema = {
    type: 'ARRAY',
    items: {
      type: 'OBJECT',
      properties: {
        qEn: { type: 'STRING' },
        qBn: { type: 'STRING' },
        qHi: { type: 'STRING' },
        optionsEn: { type: 'ARRAY', items: { type: 'STRING' } },
        optionsBn: { type: 'ARRAY', items: { type: 'STRING' } },
        correctIndex: { type: 'INTEGER' },
        expEn: { type: 'STRING' },
        expBn: { type: 'STRING' },
        expHi: { type: 'STRING' },
        trapNote: { type: 'STRING' }
      },
      required: ['qEn', 'qBn', 'qHi', 'optionsEn', 'optionsBn', 'correctIndex', 'expEn', 'expBn', 'expHi', 'trapNote']
    }
  };

  const aiRes = callGeminiJsonRest_(cfg.apiKey, cfg.model, sysInst, userPrompt, 6144, schema);
  if (!aiRes || !aiRes.ok) {
    return { ok: false, error: (aiRes && aiRes.error) ? aiRes.error : 'SUBHA AI could not generate questions right now. Please retry.' };
  }

  let items = null;
  try {
    const cleaned = String(aiRes.text || '').replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed)) {
      items = parsed.filter(function(x) {
        return x && x.qEn && Array.isArray(x.optionsEn) && x.optionsEn.length === 4 && Number.isInteger(Number(x.correctIndex));
      }).map(function(x) {
        return {
          qEn: String(x.qEn || ''),
          qBn: String(x.qBn || ''),
          qHi: String(x.qHi || ''),
          optionsEn: x.optionsEn.map(String),
          optionsBn: Array.isArray(x.optionsBn) && x.optionsBn.length === 4 ? x.optionsBn.map(String) : x.optionsEn.map(String),
          correctIndex: Math.max(0, Math.min(3, parseInt(x.correctIndex, 10) || 0)),
          expEn: String(x.expEn || ''),
          expBn: String(x.expBn || ''),
          expHi: String(x.expHi || ''),
          trapNote: String(x.trapNote || '')
        };
      });
    }
  } catch (eP) {}

  if (!items || !items.length) {
    return { ok: false, error: 'AI returned an unexpected format. Please tap Fresh 5 Qs to retry.' };
  }

  if (!isAdminSession) {
    try { cache.put(uKey, String(uUsed + 1), 86400); } catch (eU) {}
  }
  try {
    const s = JSON.stringify({ items: items, model: aiRes.model || 'Gemini' });
    if (s.length < 95000) cache.put(cKey, s, 21600);
  } catch (eS) {}

  return { ok: true, items: items, cached: false, model: aiRes.model || 'Gemini' };
}




// ==================== v12.18.0 INTERACTIVE AI VOICE MOCK INTERVIEW EVALUATOR ====================
function evaluateVoiceInterviewAI(payload) {
  const p = payload || {};
  const devId = String(p.deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'anon';
  let access;
  try {
    access = assertAiAccessAllowed_(p.adminPass, p.aiPass, devId);
  } catch (authErr) {
    return { ok: false, error: String(authErr && authErr.message ? authErr.message : authErr) };
  }
  const cfg = access.cfg;
  if (!cfg.hasKey || !cfg.enabled) {
    return { ok: false, error: 'Online Gemini AI is not enabled yet.' };
  }
  const isAdminSession = access.accessRole === 'admin';
  const passInfo = access.passInfo;
  const isFreeTrial = access.accessRole === 'free_trial';
  const cache = CacheService.getScriptCache();
  const dayCompact = cfg.today.replace(/-/g, '');
  const quotaScopeId = passInfo ? ('PASS_' + passInfo.code) : devId;
  const effectiveUserCap = isFreeTrial ? cfg.freeTrialCount : (passInfo ? (Number(passInfo.dailyLimit) || 25) : cfg.userDailyLimit);
  const uKey = isFreeTrial ? ('AI_TRIAL_' + dayCompact + '_' + devId) : ('AI_USR_' + dayCompact + '_' + quotaScopeId);
  const uUsed = parseInt(cache.get(uKey) || '0', 10) || 0;
  if (!isAdminSession && uUsed >= effectiveUserCap) {
    return { ok: false, error: 'Daily SUBHA AI limit reached — Offline Rubric evaluation active.' };
  }

  const boardType = String(p.boardType || 'WBPSC Bhavan School SI Personality Test Board (100 Marks)').slice(0, 120);
  const question = String(p.question || '').trim().slice(0, 400);
  const answer = String(p.candidateAnswer || '').trim().slice(0, 1200);
  const idealHint = String(p.idealHint || '').trim().slice(0, 500);
  if (!question || !answer) return { ok: false, error: 'Missing question or candidate answer.' };

  const sysInst =
    'You are a senior Chairperson on the ' + boardType + ' in West Bengal. ' +
    'Evaluate the candidate\'s spoken interview answer strictly yet constructively (English, Bengali or Hindi answers are all valid). ' +
    'Return ONLY a strict JSON object with exact keys:\n' +
    '{"scores":{"rules":8,"empathy":8,"clarity":8,"poise":8},"overall":80,"strengths":"...","improvements":"...","modelAnswer":"concise ideal 3-line officer/teacher response","followUpQuestion":"1 realistic counter-question the board would ask next"}';

  const userPrompt =
    'Board Question: ' + question + '\n' +
    'Candidate Spoken Answer: ' + answer + '\n' +
    (idealHint ? ('Reference Statutory Rubric: ' + idealHint + '\n') : '') +
    'Score honestly (0–10 per dimension, overall 0–100) and return ONLY strict JSON.';

  const schema = {
    type: 'OBJECT',
    properties: {
      scores: {
        type: 'OBJECT',
        properties: {
          rules: { type: 'INTEGER' },
          empathy: { type: 'INTEGER' },
          clarity: { type: 'INTEGER' },
          poise: { type: 'INTEGER' }
        },
        required: ['rules', 'empathy', 'clarity', 'poise']
      },
      overall: { type: 'INTEGER' },
      strengths: { type: 'STRING' },
      improvements: { type: 'STRING' },
      modelAnswer: { type: 'STRING' },
      followUpQuestion: { type: 'STRING' }
    },
    required: ['scores', 'overall', 'strengths', 'improvements', 'modelAnswer', 'followUpQuestion']
  };

  const aiRes = callGeminiJsonRest_(cfg.apiKey, cfg.model, sysInst, userPrompt, 2048, schema);
  if (!aiRes || !aiRes.ok) {
    return { ok: false, error: (aiRes && aiRes.error) ? aiRes.error : 'AI panel busy.' };
  }
  try {
    const cleaned = String(aiRes.text || '').replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    if (!isAdminSession) { try { cache.put(uKey, String(uUsed + 1), 86400); } catch (eU) {} }
    parsed.source = 'SUBHA AI Panel (' + (aiRes.model || 'Gemini') + ')';
    return { ok: true, evaluation: parsed };
  } catch (eP) {
    return { ok: false, error: 'AI response parse error.' };
  }
}


// ==================== v12.5.0 AI FULL QUESTION PAPER GENERATOR + PERMANENT SHEETS DB + SVG DIAGRAMS ====================
const AI_PAPERS_SHEET_ = 'AI_Mock_Papers';
const AI_QUESTIONS_SHEET_ = 'AI_Mock_Questions';
const AI_PAPERS_CACHE_KEY_ = 'SLST_AI_PAPERS_DB_V2';

function ensureAiPaperSheets_(ss) {
  let shP = ss.getSheetByName(AI_PAPERS_SHEET_);
  if (!shP) {
    shP = ss.insertSheet(AI_PAPERS_SHEET_);
    const hdrP = ['Paper_ID', 'Title', 'Subject', 'Subject_BN', 'Level', 'Icon', 'Total_Qs', 'Diagram_Count', 'Difficulty', 'Created_At', 'Created_By', 'Status'];
    shP.getRange(1, 1, 1, hdrP.length).setValues([hdrP]);
    shP.getRange(1, 1, 1, hdrP.length).setFontWeight('bold');
    shP.setFrozenRows(1);
  }
  let shQ = ss.getSheetByName(AI_QUESTIONS_SHEET_);
  if (!shQ) {
    shQ = ss.insertSheet(AI_QUESTIONS_SHEET_);
    const hdrQ = ['Q_ID', 'Paper_ID', 'Q_No', 'Topic', 'Difficulty', 'Question_EN', 'Question_BN', 'Opt_A_EN', 'Opt_B_EN', 'Opt_C_EN', 'Opt_D_EN', 'Opt_A_BN', 'Opt_B_BN', 'Opt_C_BN', 'Opt_D_BN', 'Correct_Index', 'Explanation', 'Diagram_Title', 'Diagram_SVG'];
    shQ.getRange(1, 1, 1, hdrQ.length).setValues([hdrQ]);
    shQ.getRange(1, 1, 1, hdrQ.length).setFontWeight('bold');
    shQ.setFrozenRows(1);
  }
  return { shP: shP, shQ: shQ };
}

function sanitizeAiSvg_(rawSvg) {
  if (!rawSvg) return '';
  let s = String(rawSvg).trim();
  const m = s.match(/<svg[\s\S]*?<\/svg>/i);
  if (!m) return '';
  s = m[0];
  // Strict XSS / external-load sanitization
  s = s.replace(/<script[\s\S]*?<\/script>/gi, '');
  s = s.replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '');
  s = s.replace(/<iframe[\s\S]*?<\/iframe>/gi, '');
  s = s.replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  s = s.replace(/(?:xlink:)?href\s*=\s*(?:"(?:javascript:|https?:|\/\/)[^"]*"|'(?:javascript:|https?:|\/\/)[^']*')/gi, '');
  if (!/xmlns=/i.test(s)) {
    s = s.replace(/<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  if (!/viewBox=/i.test(s)) {
    s = s.replace(/<svg\b/i, '<svg viewBox="0 0 460 220"');
  }
  // Keep well within Google Sheets cell limit (max 24 KB per vector diagram)
  if (s.length > 24000 || s.length < 45) return '';
  return s;
}

function repairJsonStringChars_(txt) {
  let out = '';
  let inStr = false;
  let escNext = false;
  for (let i = 0; i < txt.length; i++) {
    const ch = txt[i];
    if (escNext) { out += ch; escNext = false; continue; }
    if (inStr) {
      if (ch === '\\') { out += ch; escNext = true; continue; }
      if (ch === '"') { inStr = false; out += ch; continue; }
      if (ch === '\n') { out += '\\n'; continue; }
      if (ch === '\r') { continue; }
      if (ch === '\t') { out += ' '; continue; }
      out += ch;
    } else {
      if (ch === '"') { inStr = true; out += ch; continue; }
      out += ch;
    }
  }
  return out.replace(/,\s*([}\]])/g, '$1');
}

function extractCompleteJsonObjects_(txt) {
  const objs = [];
  let inStr = false, escNext = false, depth = 0, start = -1;
  for (let i = 0; i < txt.length; i++) {
    const ch = txt[i];
    if (escNext) { escNext = false; continue; }
    if (inStr) {
      if (ch === '\\') escNext = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') { inStr = true; continue; }
    if (ch === '{') {
      if (depth === 0) start = i;
      depth++;
    } else if (ch === '}') {
      if (depth > 0) {
        depth--;
        if (depth === 0 && start >= 0) {
          const slice = txt.slice(start, i + 1);
          try {
            const o = JSON.parse(slice);
            if (o && typeof o === 'object') objs.push(o);
          } catch (e1) {
            try {
              const o2 = JSON.parse(repairJsonStringChars_(slice.replace(/\\(?!["\\/u]|\\)/g, '\\\\')));
              if (o2 && typeof o2 === 'object') objs.push(o2);
            } catch (e2) {}
          }
          start = -1;
        }
      }
    }
  }
  return objs;
}

function parseAiPaperBatchJson_(rawText, expectedMax) {
  let s = String(rawText || '').trim();
  const fenceM = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceM) s = fenceM[1].trim();

  const tryParse = function(txt) {
    try {
      const parsed = JSON.parse(txt);
      if (Array.isArray(parsed)) return parsed;
      if (parsed && typeof parsed === 'object' && Array.isArray(parsed.questions)) return parsed.questions;
      return null;
    } catch (e) { return null; }
  };

  const sSafe = escapeLatexInRawJson_(s);
  let arr = tryParse(sSafe) || tryParse(s);

  if (!arr) {
    const st = s.indexOf('[');
    const en = s.lastIndexOf(']');
    const sliced = (st >= 0 && en > st) ? s.slice(st, en + 1) : (st >= 0 ? s.slice(st) : s);
    arr = tryParse(sliced);
    if (!arr) arr = tryParse(repairJsonStringChars_(sliced));
    if (!arr) {
      const rep1 = repairJsonStringChars_(sliced.replace(/\\(?!["\\/u]|\\)/g, '\\\\'));
      arr = tryParse(rep1);
    }
    if (!arr) {
      const rep2 = repairJsonStringChars_(
        sliced
          .replace(/\\(frac|dfrac|tfrac|theta|times|tan|tau|text|textbf|textrm|to|triangle|beta|bar|begin|binom|bmod|rho|rightarrow|right|nu|neq|ne|nabla|not|notin|cdot|cos|sin|sqrt|sum|sigma|Sigma|alpha|gamma|delta|Delta|epsilon|eta|lambda|mu|omega|Omega|pi|Pi|phi|psi|pm|mp|le|leq|ge|geq|approx|equiv|propto|infty|int|oint|lim|vec|hat|overline|left|circ|ce|mathrm|mathbf|mathbb|ohm|micro|angstrom)/g, '\\\\$1')
          .replace(/\\(?!["\\/bfnrtu]|\\)/g, '\\\\')
      );
      arr = tryParse(rep2);
    }
    if (!arr) {
      const salvaged = extractCompleteJsonObjects_(sliced);
      if (salvaged.length) arr = salvaged;
    }
  }
  if (!arr || !arr.length) return null;

  const limit = Math.min(20, Math.max(1, Number(expectedMax) || 10));
  const clean = [];
  for (let i = 0; i < arr.length && clean.length < limit; i++) {
    const it = arr[i];
    if (!it || typeof it !== 'object') continue;
    const qEn = repairCorruptedLatexGs_(it.qEn || it.question || '').trim();
    const qBn = repairCorruptedLatexGs_(it.qBn || it.questionBn || qEn).trim();
    const oEn = Array.isArray(it.optionsEn) ? it.optionsEn : (Array.isArray(it.options) ? it.options : []);
    const oBn = Array.isArray(it.optionsBn) ? it.optionsBn : oEn;
    if (!qEn || oEn.length < 4) continue;
    let ci = parseInt(it.correctIndex, 10);
    if (isNaN(ci) || ci < 0 || ci > 3) ci = 0;
    const svgClean = sanitizeAiSvg_(it.diagramSvg || '');
    const diagTitle = svgClean ? repairCorruptedLatexGs_(it.diagramTitle || it.topic || 'Diagram').trim().slice(0, 140) : '';
    const diffRaw = String(it.difficulty || 'Moderate').trim();
    const diff = /hard/i.test(diffRaw) ? 'Hard' : (/easy/i.test(diffRaw) ? 'Easy' : 'Moderate');
    clean.push({
      topic: String(it.topic || 'Core Syllabus').trim().slice(0, 80),
      difficulty: diff,
      qEn: qEn.slice(0, 1400),
      qBn: qBn.slice(0, 1400),
      optionsEn: oEn.slice(0, 4).map(function(x) { return repairCorruptedLatexGs_(x).trim().slice(0, 320); }),
      optionsBn: oBn.slice(0, 4).map(function(x, k) { return repairCorruptedLatexGs_(x == null ? (oEn[k] || '') : x).trim().slice(0, 320); }),
      correctIndex: ci,
      explanation: repairCorruptedLatexGs_(it.explanation || it.expEn || '').trim().slice(0, 1400),
      diagramTitle: diagTitle,
      diagramSvg: svgClean
    });
  }
  return clean.length ? clean : null;
}

const AI_PAPER_RESPONSE_SCHEMA_ = {
  type: 'ARRAY',
  items: {
    type: 'OBJECT',
    properties: {
      topic: { type: 'STRING' },
      difficulty: { type: 'STRING' },
      qEn: { type: 'STRING' },
      qBn: { type: 'STRING' },
      optionsEn: { type: 'ARRAY', items: { type: 'STRING' } },
      optionsBn: { type: 'ARRAY', items: { type: 'STRING' } },
      correctIndex: { type: 'INTEGER' },
      explanation: { type: 'STRING' },
      diagramTitle: { type: 'STRING' },
      diagramSvg: { type: 'STRING' }
    },
    required: ['topic', 'difficulty', 'qEn', 'qBn', 'optionsEn', 'optionsBn', 'correctIndex', 'explanation', 'diagramTitle', 'diagramSvg']
  }
};

function generateSlstAiPaperBatch(payload) {
  const p = payload || {};
  const devId = String(p.deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'anon';
  let access;
  try {
    access = assertAiAccessAllowed_(p.adminPass, p.aiPass, devId);
  } catch (authErr) {
    return { ok: false, error: String(authErr && authErr.message ? authErr.message : authErr) };
  }
  const cfg = access.cfg;
  const isAdminSession = access.accessRole === 'admin';
  const passInfo = access.passInfo;

  if (!cfg.hasKey || !cfg.enabled) {
    return { ok: false, error: 'Online Gemini AI is not configured yet. Open Admin Dashboard -> SUBHA AI Controls to enable it.' };
  }

  const batchIndex = Math.max(1, parseInt(p.batchIndex, 10) || 1);
  const totalBatches = Math.max(1, Math.min(8, parseInt(p.totalBatches, 10) || 6));
  const batchSize = Math.max(5, Math.min(12, parseInt(p.batchSize, 10) || 10));

  const cache = CacheService.getScriptCache();
  const isFreeTrial = access.accessRole === 'free_trial';
  const dayCompact = cfg.today.replace(/-/g, '');
  const quotaScopeId = passInfo ? ('PASS_' + passInfo.code) : devId;
  const effectiveUserCap = isFreeTrial ? cfg.freeTrialCount : (passInfo ? (Number(passInfo.dailyLimit) || 25) : cfg.userDailyLimit);
  const uKey = isFreeTrial ? ('AI_TRIAL_' + dayCompact + '_' + devId) : ('AI_USR_' + dayCompact + '_' + quotaScopeId);
  const uUsed = parseInt(cache.get(uKey) || '0', 10) || 0;
  if (!isAdminSession && batchIndex === 1 && uUsed >= effectiveUserCap) {
    return {
      ok: false,
      trialExhausted: isFreeTrial,
      error: isFreeTrial
        ? ('Your ' + cfg.freeTrialCount + ' free SUBHA AI tries for today are used up. Unlock a Pro Pass to generate full AI Question Papers!')
        : ('Daily SUBHA AI limit (' + effectiveUserCap + ') reached. Try again tomorrow!')
    };
  }

  const level = String(p.level || 'XI-XII (PG)').trim().slice(0, 30);
  const subject = String(p.subject || 'Physics').trim().slice(0, 80);
  const subjectBn = String(p.subjectBn || subject).trim().slice(0, 80);
  const icon = String(p.icon || '🤖').trim().slice(0, 8);
  const difficulty = String(p.difficulty || 'Official WBSSC 2025 Standard').trim().slice(0, 60);
  const focusChapters = String(p.focusChapters || '').trim().slice(0, 240);
  const startQNo = Math.max(1, parseInt(p.startQNo, 10) || ((batchIndex - 1) * batchSize + 1));
  const diagramCount = Math.max(0, Math.min(4, parseInt(p.diagramCount, 10) || 0));
  const prevTopics = Array.isArray(p.prevTopics) ? p.prevTopics.slice(-45) : [];
  const customTitle = String(p.title || '').trim().slice(0, 120);
  const creatorLabel = isAdminSession ? 'Admin' : (passInfo ? ('Pass:' + passInfo.code) : 'User');

  let paperId = String(p.paperId || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
  if (!paperId) {
    const slug = subject.replace(/[^a-zA-Z0-9]+/g, '').toUpperCase().slice(0, 8) || 'SUBJ';
    const lvlTag = level.indexOf('IX') === 0 ? 'IXX' : 'XIXII';
    paperId = 'AI_' + lvlTag + '_' + slug + '_' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyMMddHHmmss');
  }
  const paperTitle = customTitle || ('AI Mock Set: ' + level + ' ' + subject + ' (' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd MMM yyyy') + ')');

  const isLangPaper = /^(bengali|english|hindi|urdu|sanskrit|nepali|telugu|arabic|santhali)$/i.test(subject);
  const langRule = isLangPaper
    ? ('This is a language paper (' + subject + '): write authentic questions matching WBSSC 2nd SLST 2025 medium conventions (Bengali/Sanskrit in Bengali script; English in English; provide helpful Bengali translation in qBn if English).')
    : 'Write EVERY question and ALL 4 options in BOTH accurate English (qEn, optionsEn) AND natural WBSSC exam-standard Bengali (qBn, optionsBn).';

  const diagRule = diagramCount > 0
    ? ('PICTURE-BASED QUESTIONS REQUIREMENT: Exactly ' + diagramCount + ' of the ' + batchSize + ' questions in this batch MUST be genuine PICTURE/DIAGRAM-BASED questions (circuits, P-V/I-V/kinematics graphs, ray optics, organic/chemical structures, geometry figures, biological cells/organs/cycles, landforms, logic gates, or flowcharts). For those ' + diagramCount + ' questions ONLY, set:\n' +
       '  - diagramTitle: short caption\n' +
       '  - diagramSvg: compact inline SVG starting with <svg viewBox=\'0 0 460 210\' xmlns=\'http://www.w3.org/2000/svg\'> using SINGLE QUOTES for all SVG attributes, light card <rect width=\'460\' height=\'210\' rx=\'12\' fill=\'#f8fafc\' stroke=\'#cbd5e1\'/>, crisp dark lines (#1e293b), colored highlights (#0284c7, #dc2626, #059669), readable <text> labels (font-size 11-13), NO scripts, NO external URLs, and keep each SVG compact (under 1800 chars). For all other questions, set diagramTitle="" and diagramSvg="".')
    : 'Set diagramTitle="" and diagramSvg="" for all questions.';

  const sysInst =
    'You are the Chief Paper Setter for WBSSC 2nd SLST (West Bengal Central School Service Commission — 60 Marks, 90 Mins, No Negative Marking).\n' +
    'Generate EXACTLY ' + batchSize + ' brand-new, high-yield, syllabus-accurate MCQ questions (Batch ' + batchIndex + ' of ' + totalBatches + ', Q' + startQNo + ' to Q' + (startQNo + batchSize - 1) + ').\n' +
    langRule + '\n' +
    diagRule + '\n' +
    'MATH RULE: Wrap ALL equations and formulas cleanly in $...$ LaTeX with proper JSON-escaped backslashes (e.g. $\\frac{3}{2}ma^2$, $\\sqrt{2}$, $10\\,\\mu\\text{A}$, $20\\,\\Omega$). Use genuine Unicode/Greek Ohm (Ω) and micro (μ) — NEVER Cyrillic letters like И. Keep explanations concise (1-2 sharp sentences) and verify every correctIndex (0..3) mathematically.';

  const userPrompt =
    'Target Exam: WBSSC 2nd SLST ' + level + ' — Subject: ' + subject + ' (' + subjectBn + ')\n' +
    'Difficulty Style: ' + difficulty + '\n' +
    'Batch: ' + batchIndex + ' of ' + totalBatches + ' (Generate exactly ' + batchSize + ' questions, including ' + diagramCount + ' SVG picture questions).\n' +
    (p.predictorMode ? 'PREDICTOR MODE: Focus on HIGH-PROBABILITY upcoming WBSSC SLST questions — target adjacent laws, cross-level IX-X/XI-XII mirror traps, and syllabus high-weightage concepts that WBSSC frequently tests next!\n' : '') +
    (focusChapters ? ('Priority Chapters: ' + focusChapters + '\n') : 'Cover diverse high-weightage chapters across the official WBSSC syllabus.\n') +
    (prevTopics.length ? ('DO NOT REPEAT these concepts already covered in earlier batches:\n- ' + prevTopics.join('\n- ') + '\n') : '') +
    'Return the JSON array of ' + batchSize + ' question objects.';

  let aiRes = callGeminiJsonRest_(cfg.apiKey, cfg.model, sysInst, userPrompt, 16384, AI_PAPER_RESPONSE_SCHEMA_);
  if (!aiRes || !aiRes.ok) {
    return { ok: false, error: (aiRes && aiRes.error) ? aiRes.error : 'Gemini failed to generate batch ' + batchIndex + '. Please tap Retry Batch.' };
  }

  let items = parseAiPaperBatchJson_(aiRes.text, batchSize);
  if (!items || !items.length) {
    const retryPrompt = userPrompt + '\nIMPORTANT: Keep each explanation brief (under 25 words) and each SVG compact (<1200 chars) using single quotes in SVG attributes.';
    const aiRes2 = callGeminiJsonRest_(cfg.apiKey, cfg.model, sysInst, retryPrompt, 16384, AI_PAPER_RESPONSE_SCHEMA_);
    if (aiRes2 && aiRes2.ok) {
      aiRes = aiRes2;
      items = parseAiPaperBatchJson_(aiRes2.text, batchSize);
    }
  }
  if (!items || !items.length) {
    const sample = String(aiRes.text || '').replace(/\s+/g, ' ').slice(0, 120);
    return { ok: false, error: 'Batch ' + batchIndex + ' could not be parsed cleanly (' + (aiRes.model || 'AI') + ': "' + sample + '…"). Tap Retry Batch.' };
  }

  const tz = Session.getScriptTimeZone();
  const nowStr = Utilities.formatDate(new Date(), tz, 'dd-MMM-yyyy HH:mm');
  const savedQuestions = [];
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const ss = getSpreadsheet_();
    const sheets = ensureAiPaperSheets_(ss);
    const shP = sheets.shP;
    const shQ = sheets.shQ;

    const qRows = [];
    let batchDiagCnt = 0;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const qNo = startQNo + i;
      const qid = paperId + '_Q' + (qNo < 10 ? '0' : '') + qNo;
      if (it.diagramSvg) batchDiagCnt++;
      qRows.push([
        qid, paperId, qNo, it.topic, it.difficulty,
        it.qEn, it.qBn,
        it.optionsEn[0], it.optionsEn[1], it.optionsEn[2], it.optionsEn[3],
        it.optionsBn[0], it.optionsBn[1], it.optionsBn[2], it.optionsBn[3],
        it.correctIndex, it.explanation, it.diagramTitle, it.diagramSvg
      ]);
      const LET = ['A', 'B', 'C', 'D'];
      savedQuestions.push({
        id: qid,
        paperId: paperId,
        subjectKey: subject.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
        exam: 'AI Mock Paper (' + level + ')',
        level: level,
        examCode: 'AI-SLST/2026',
        examDate: nowStr.split(' ')[0],
        year: 2026,
        isMock: true,
        qNo: qNo,
        subject: subject,
        subjectBn: subjectBn,
        icon: icon,
        topic: it.topic,
        difficulty: it.difficulty,
        question: it.qEn,
        questionBn: it.qBn,
        options: it.optionsEn,
        optionsBn: it.optionsBn,
        correctIndex: it.correctIndex,
        correctLetter: LET[it.correctIndex] || 'A',
        correctAnswer: it.optionsEn[it.correctIndex] || '',
        correctAnswerBn: it.optionsBn[it.correctIndex] || it.optionsEn[it.correctIndex] || '',
        explanation: it.explanation,
        scanFlag: '',
        hasDiagram: Boolean(it.diagramSvg),
        diagramKey: it.diagramSvg ? qid.toLowerCase() : null,
        diagramTitle: it.diagramTitle || null,
        diagramTitleBn: it.diagramTitle || null,
        diagramType: it.diagramSvg ? 'ai_vector_svg' : null,
        diagramSvg: it.diagramSvg || null
      });
    }

    if (qRows.length) {
      shQ.getRange(shQ.getLastRow() + 1, 1, qRows.length, qRows[0].length).setValues(qRows);
    }

    const pVals = shP.getDataRange().getValues();
    let foundRow = -1;
    for (let r = 1; r < pVals.length; r++) {
      if (String(pVals[r][0] || '').trim() === paperId) { foundRow = r + 1; break; }
    }
    if (foundRow > 0) {
      const prevTot = Number(pVals[foundRow - 1][6]) || 0;
      const prevDiag = Number(pVals[foundRow - 1][7]) || 0;
      shP.getRange(foundRow, 7, 1, 2).setValues([[prevTot + qRows.length, prevDiag + batchDiagCnt]]);
    } else {
      shP.appendRow([
        paperId, paperTitle, subject, subjectBn, level, icon,
        qRows.length, batchDiagCnt, difficulty, nowStr, creatorLabel, 'LIVE'
      ]);
    }
    try { cache.remove(AI_PAPERS_CACHE_KEY_); } catch (eRm) {}
  } finally {
    try { lock.releaseLock(); } catch (eRel) {}
  }

  if (!isAdminSession && batchIndex === 1) {
    try { cache.put(uKey, String(uUsed + 1), 86400); } catch (eU) {}
  }

  return {
    ok: true,
    paperId: paperId,
    paperTitle: paperTitle,
    batchIndex: batchIndex,
    totalBatches: totalBatches,
    savedCount: savedQuestions.length,
    diagramCount: savedQuestions.filter(function(q) { return q.hasDiagram; }).length,
    questions: savedQuestions,
    model: aiRes.model || 'Gemini'
  };
}

function getSavedAiPapers() {
  const cache = CacheService.getScriptCache();
  try {
    const hit = cache.get(AI_PAPERS_CACHE_KEY_);
    if (hit) return { ok: true, jsonStr: hit, cached: true };
  } catch (eC) {}

  try {
    const ss = getSpreadsheet_();
    const shP = ss.getSheetByName(AI_PAPERS_SHEET_);
    const shQ = ss.getSheetByName(AI_QUESTIONS_SHEET_);
    if (!shP || !shQ || shP.getLastRow() < 2) {
      return { ok: true, jsonStr: JSON.stringify({ papers: [], questions: [] }), cached: false };
    }

    const pVals = shP.getDataRange().getValues();
    const papersMap = {};
    const papers = [];
    const tz = Session.getScriptTimeZone();

    for (let i = 1; i < pVals.length; i++) {
      const r = pVals[i];
      const pid = String(r[0] || '').trim();
      const status = String(r[11] || 'LIVE').trim().toUpperCase();
      if (!pid || status !== 'LIVE') continue;
      const dtRaw = r[9];
      const dtStr = dtRaw instanceof Date ? Utilities.formatDate(dtRaw, tz, 'dd-MMM-yyyy') : String(dtRaw || '').trim();
      const obj = {
        paperId: pid,
        title: String(r[1] || pid).trim(),
        subjectKey: String(r[2] || '').toLowerCase().replace(/[^a-z0-9]+/g, '_'),
        subject: String(r[2] || 'General').trim(),
        subjectBn: String(r[3] || r[2] || '').trim(),
        level: String(r[4] || 'XI-XII (PG)').trim(),
        icon: String(r[5] || '🤖').trim(),
        examCode: 'AI-SLST/2026',
        examDate: dtStr.split(' ')[0] || 'Saved DB',
        extractedCount: 0,
        expectedCount: Number(r[6]) || 0,
        diagramCount: 0,
        difficulty: String(r[8] || 'Official Standard').trim(),
        createdAt: dtStr,
        createdBy: String(r[10] || 'AI').trim(),
        isAiPaper: true
      };
      papersMap[pid] = obj;
      papers.push(obj);
    }

    const LET = ['A', 'B', 'C', 'D'];
    const questions = [];
    const qVals = shQ.getDataRange().getValues();
    for (let j = 1; j < qVals.length; j++) {
      const qr = qVals[j];
      const pid = String(qr[1] || '').trim();
      const pm = papersMap[pid];
      if (!pm) continue;
      const ci = Math.max(0, Math.min(3, parseInt(qr[15], 10) || 0));
      const oEn = [repairCorruptedLatexGs_(qr[7]), repairCorruptedLatexGs_(qr[8]), repairCorruptedLatexGs_(qr[9]), repairCorruptedLatexGs_(qr[10])];
      const oBn = [repairCorruptedLatexGs_(qr[11] || oEn[0]), repairCorruptedLatexGs_(qr[12] || oEn[1]), repairCorruptedLatexGs_(qr[13] || oEn[2]), repairCorruptedLatexGs_(qr[14] || oEn[3])];
      const svg = sanitizeAiSvg_(qr[18] || '');
      const hasD = Boolean(svg);
      pm.extractedCount++;
      if (hasD) pm.diagramCount++;
      questions.push({
        id: String(qr[0] || (pid + '_Q' + j)).trim(),
        paperId: pid,
        subjectKey: pm.subjectKey,
        exam: 'AI Mock Paper (' + pm.level + ')',
        level: pm.level,
        examCode: 'AI-SLST/2026',
        examDate: pm.examDate,
        year: 2026,
        isMock: true,
        qNo: Number(qr[2]) || pm.extractedCount,
        subject: pm.subject,
        subjectBn: pm.subjectBn,
        icon: pm.icon,
        topic: String(qr[3] || 'Core Syllabus').trim(),
        difficulty: String(qr[4] || 'Moderate').trim(),
        question: repairCorruptedLatexGs_(qr[5]).trim(),
        questionBn: repairCorruptedLatexGs_(qr[6] || qr[5]).trim(),
        options: oEn,
        optionsBn: oBn,
        correctIndex: ci,
        correctLetter: LET[ci] || 'A',
        correctAnswer: oEn[ci] || '',
        correctAnswerBn: oBn[ci] || oEn[ci] || '',
        explanation: repairCorruptedLatexGs_(qr[16]).trim(),
        scanFlag: '',
        hasDiagram: hasD,
        diagramKey: hasD ? String(qr[0] || '').toLowerCase() : null,
        diagramTitle: hasD ? String(qr[17] || qr[3] || 'AI Diagram').trim() : null,
        diagramTitleBn: hasD ? String(qr[17] || qr[3] || 'AI Diagram').trim() : null,
        diagramType: hasD ? 'ai_vector_svg' : null,
        diagramSvg: svg || null
      });
    }

    // Newest saved AI papers first
    const nonEmptyPapers = papers.filter(function(p) { return p.extractedCount > 0; }).reverse();
    const outStr = JSON.stringify({ papers: nonEmptyPapers, questions: questions });
    try {
      if (outStr.length < 95000) cache.put(AI_PAPERS_CACHE_KEY_, outStr, 600);
    } catch (ePut) {}
    return { ok: true, jsonStr: outStr, cached: false };
  } catch (e) {
    return { ok: false, error: String(e && e.message ? e.message : e) };
  }
}

function deleteSavedAiPaper(payload) {
  const p = payload || {};
  verifyAdminPasscode_(p.adminPass);
  const pid = String(p.paperId || '').trim();
  if (!pid) return { ok: false, error: 'Missing paperId' };
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const ss = getSpreadsheet_();
    const shP = ss.getSheetByName(AI_PAPERS_SHEET_);
    const shQ = ss.getSheetByName(AI_QUESTIONS_SHEET_);
    if (shP && shP.getLastRow() >= 2) {
      const pv = shP.getDataRange().getValues();
      for (let i = pv.length - 1; i >= 1; i--) {
        if (String(pv[i][0] || '').trim() === pid) shP.deleteRow(i + 1);
      }
    }
    if (shQ && shQ.getLastRow() >= 2) {
      const qv = shQ.getDataRange().getValues();
      const keep = [qv[0]];
      for (let j = 1; j < qv.length; j++) {
        if (String(qv[j][1] || '').trim() !== pid) keep.push(qv[j]);
      }
      shQ.clearContents();
      shQ.getRange(1, 1, keep.length, keep[0].length).setValues(keep);
      shQ.getRange(1, 1, 1, keep[0].length).setFontWeight('bold');
    }
    try { CacheService.getScriptCache().remove(AI_PAPERS_CACHE_KEY_); } catch (eC) {}
    return { ok: true, deletedPaperId: pid };
  } finally {
    try { lock.releaseLock(); } catch (eRel) {}
  }
}



// ==================== v12.6.0 PRO USER LOGIN, ACTIVITY CLOUD, VISION SCRATCHPAD, SOCRATIC TUTOR & SELF-HEALING AUDITS ====================
const PRO_ACCOUNTS_SHEET_ = 'Pro_User_Accounts';
const PRO_ACTIVITY_SHEET_ = 'Pro_Activity_Log';
const AI_AUDIT_SHEET_     = 'AI_Question_Audits';

const PRO_ACT_POLICY_PROP_ = 'PRO_ACT_POLICY_V1';

function getProActivityPolicy_() {
  const def = { showStudy: true, showAi: true, showNotes: true, showSecurity: false, allowCsv: true };
  try {
    const raw = PropertiesService.getScriptProperties().getProperty(PRO_ACT_POLICY_PROP_);
    if (!raw) return def;
    const obj = JSON.parse(raw);
    return {
      showStudy: obj.showStudy !== false,
      showAi: obj.showAi !== false,
      showNotes: obj.showNotes !== false,
      showSecurity: Boolean(obj.showSecurity),
      allowCsv: obj.allowCsv !== false
    };
  } catch (e) { return def; }
}

function filterActivityForPro_(logs, policy, isAdmin) {
  if (isAdmin) return logs || [];
  const pol = policy || getProActivityPolicy_();
  return (logs || []).filter(function(ev) {
    const t = String(ev && ev.eventType || '').toUpperCase();
    if (/ADMIN_/.test(t)) return false;
    if (/PRO_LOGIN|PRO_LOGOUT|PRO_REGISTER|CLOUD_SYNC|SPLIT_PANE|ZEN_MODE|MISSION_SWITCH/.test(t)) {
      return Boolean(pol.showSecurity);
    }
    if (/CBT|QUIZ|DRILL|VOICE|ADAPTIVE/.test(t)) return Boolean(pol.showStudy);
    if (/AI_|SIMILAR|SCRATCHPAD|SOCRATIC|AUDIO/.test(t)) return Boolean(pol.showAi);
    if (/NOTE|BOOKMARK|CONCEPT/.test(t)) return Boolean(pol.showNotes);
    return Boolean(pol.showStudy);
  });
}

function adminSaveActivityPolicy(payload) {
  const p = payload || {};
  verifyAdminPasscode_(p.adminPass);
  const pol = {
    showStudy: p.showStudy !== false,
    showAi: p.showAi !== false,
    showNotes: p.showNotes !== false,
    showSecurity: Boolean(p.showSecurity),
    allowCsv: p.allowCsv !== false
  };
  PropertiesService.getScriptProperties().setProperty(PRO_ACT_POLICY_PROP_, JSON.stringify(pol));
  return { ok: true, policy: pol, message: '✅ Pro Activity Visibility Policy saved!' };
}

function adminResetProUserPin(payload) {
  const p = payload || {};
  verifyAdminPasscode_(p.adminPass);
  const targetCode = String(p.targetPassCode || '').trim().toUpperCase();
  const newPin = String(p.newPin || '').trim();
  if (!targetCode) return { ok: false, error: 'Missing target Pass Code.' };
  if (newPin && !/^\d{4}$/.test(newPin)) {
    return { ok: false, error: 'Temporary PIN must be exactly 4 digits (or leave blank to let the user pick a fresh PIN).' };
  }

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const ss = getSpreadsheet_();
    const sheets = ensureProOsSheets_(ss);
    const vals = sheets.shAcc.getDataRange().getValues();
    let foundRow = -1, userName = 'Pro Member';
    for (let i = 1; i < vals.length; i++) {
      if (String(vals[i][0] || '').trim().toUpperCase() === targetCode) {
        foundRow = i + 1;
        userName = String(vals[i][1] || 'Pro Member').trim();
        break;
      }
    }
    if (foundRow < 0) return { ok: false, error: 'Pro account "' + targetCode + '" not found in Pro_User_Accounts.' };

    const newHash = newPin ? hashProPin_(targetCode, newPin) : '';
    sheets.shAcc.getRange(foundRow, 5).setValue(newHash);
    appendActivityRowInternal_(
      sheets.shAct, targetCode, userName, 'Admin', 'ADMIN_PIN_RESET', targetCode,
      newPin ? 'Temp PIN Set' : 'PIN Cleared', 0,
      newPin ? 'Admin set temporary 4-digit PIN' : 'Admin cleared PIN — user will set new PIN on next login'
    );
    return {
      ok: true,
      targetPassCode: targetCode,
      mode: newPin ? 'temp' : 'cleared',
      message: newPin
        ? ('🔑 Temporary PIN (' + newPin + ') set for ' + userName + ' (' + targetCode + ').')
        : ('🔓 PIN cleared for ' + userName + ' (' + targetCode + ') — they can set any new 4-digit PIN on next login!')
    };
  } finally {
    try { lock.releaseLock(); } catch (eRel) {}
  }
}


function hashProPin_(passCode, rawPin) {
  const s = 'WBSSC_PRO_PIN_V1|' + String(passCode || '').trim().toUpperCase() + '|' + String(rawPin || '').trim();
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8);
  return bytes.map(function(b) { const h = (b < 0 ? b + 256 : b).toString(16); return h.length < 2 ? '0' + h : h; }).join('').slice(0, 32);
}

function ensureProOsSheets_(ss) {
  let shAcc = ss.getSheetByName(PRO_ACCOUNTS_SHEET_);
  if (!shAcc) {
    shAcc = ss.insertSheet(PRO_ACCOUNTS_SHEET_);
    const hA = ['Pass_Code', 'Display_Name', 'Roll_No', 'Contact', 'PIN_Hash', 'Mission_Role', 'Focus_Subject', 'Plan', 'Expires_On', 'Created_At', 'Last_Login', 'Last_Device', 'Total_Logins', 'Total_Qs_Solved', 'Total_CBTs', 'Best_CBT_Pct', 'Streak_Days', 'Study_Mins', 'Cloud_Progress_JSON'];
    shAcc.getRange(1, 1, 1, hA.length).setValues([hA]);
    shAcc.getRange(1, 1, 1, hA.length).setFontWeight('bold');
    shAcc.setFrozenRows(1);
  }
  let shAct = ss.getSheetByName(PRO_ACTIVITY_SHEET_);
  if (!shAct) {
    shAct = ss.insertSheet(PRO_ACTIVITY_SHEET_);
    const hL = ['Log_ID', 'Timestamp', 'Pass_Code', 'User_Name', 'Platform', 'Event_Type', 'Subject_Or_Paper', 'Score_Or_Val', 'Duration_Sec', 'Details'];
    shAct.getRange(1, 1, 1, hL.length).setValues([hL]);
    shAct.getRange(1, 1, 1, hL.length).setFontWeight('bold');
    shAct.setFrozenRows(1);
  }
  let shAud = ss.getSheetByName(AI_AUDIT_SHEET_);
  if (!shAud) {
    shAud = ss.insertSheet(AI_AUDIT_SHEET_);
    const hU = ['Audit_ID', 'Timestamp', 'Q_ID', 'Paper_ID', 'Action_Type', 'Reported_By', 'User_Note', 'AI_Verdict', 'AI_Suggested_Fix_JSON', 'Status'];
    shAud.getRange(1, 1, 1, hU.length).setValues([hU]);
    shAud.getRange(1, 1, 1, hU.length).setFontWeight('bold');
    shAud.setFrozenRows(1);
  }
  return { shAcc: shAcc, shAct: shAct, shAud: shAud };
}

function appendActivityRowInternal_(shAct, passCode, userName, platform, eventType, subject, scoreVal, durSec, details) {
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const ts = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');
  const logId = 'ACT_' + Date.now().toString(36).toUpperCase() + '_' + Math.floor(Math.random() * 900 + 100);
  shAct.appendRow([
    logId, ts,
    String(passCode || 'GUEST').trim().toUpperCase().slice(0, 32),
    String(userName || 'Candidate').trim().slice(0, 60),
    String(platform || 'Web').trim().slice(0, 24),
    String(eventType || 'ACTIVITY').trim().toUpperCase().slice(0, 36),
    String(subject || '').trim().slice(0, 80),
    String(scoreVal == null ? '' : scoreVal).trim().slice(0, 48),
    Math.max(0, parseInt(durSec, 10) || 0),
    String(details || '').trim().slice(0, 320)
  ]);
  return { logId: logId, ts: ts };
}

function proUserAuthLogin(payload) {
  const p = payload || {};
  const rawCode = String(p.passCode || '').trim();
  const pin = String(p.pin || '').trim();
  const devId = String(p.deviceId || 'web').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'web';
  const platform = String(p.platform || (devId.indexOf('mob_') === 0 ? 'Android App' : 'Website')).slice(0, 24);
  const reqName = String(p.displayName || '').trim().slice(0, 60);
  const reqRoll = String(p.rollNo || '').trim().slice(0, 24);
  const reqContact = String(p.contact || '').trim().slice(0, 60);
  const reqMission = String(p.missionRole || 'slst_prep').trim().slice(0, 24);

  if (!rawCode) return { ok: false, error: 'Please enter your Pro Pass Code (e.g. SUBHA-XXXX-XXX) or Admin Passcode.' };
  if (!/^\d{4}$/.test(pin)) return { ok: false, error: 'Please enter a valid 4-digit PIN (e.g. 2025).' };

  // Validate either Admin Master Passcode OR active Pro Pass Code in AI_PASS_SHEET
  const expAdmin = getAdminPasscode_();
  let isAdminLogin = false;
  let normCode = '';
  let planName = 'Pro Pass';
  let expiresOn = 'Lifetime';
  let defaultName = 'Pro Member';

  if (expAdmin && rawCode === expAdmin) {
    isAdminLogin = true;
    normCode = 'ADMIN-MASTER';
    planName = 'Admin Super-Pro';
    expiresOn = 'Unlimited';
    defaultName = 'Subhajit Das (Admin)';
  } else {
    const pv = validateAiPassInternal_(rawCode, devId, true);
    if (!pv || !pv.ok) {
      return { ok: false, error: (pv && (pv.reason || pv.error)) || 'Invalid or expired Pro Pass Code.', pending: Boolean(pv && pv.pending) };
    }
    normCode = pv.code;
    planName = pv.plan || 'Pro Pass';
    expiresOn = pv.expiresOn || 'Active';
    defaultName = pv.userName || 'Pro Member';
  }

  const pinHash = hashProPin_(normCode, pin);
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const nowStr = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const ss = getSpreadsheet_();
    const sheets = ensureProOsSheets_(ss);
    const shAcc = sheets.shAcc;
    const shAct = sheets.shAct;

    const vals = shAcc.getDataRange().getValues();
    let rowIdx = -1;
    for (let i = 1; i < vals.length; i++) {
      if (String(vals[i][0] || '').trim().toUpperCase() === normCode) { rowIdx = i; break; }
    }

    let profile = null;
    let cloudProgress = null;
    let isFirstLogin = false;

    if (rowIdx === -1) {
      // First-time Pro Member Registration!
      isFirstLogin = true;
      const dName = reqName || defaultName;
      shAcc.appendRow([
        normCode, dName, reqRoll, reqContact, pinHash, reqMission, 'XI-XII_PHY',
        planName, expiresOn, nowStr, nowStr, platform + ' (' + devId.slice(0, 12) + ')',
        1, 0, 0, 0, 1, 0, ''
      ]);
      profile = {
        passCode: normCode, displayName: dName, rollNo: reqRoll, contact: reqContact,
        missionRole: reqMission, focusSubject: 'XI-XII_PHY', plan: planName,
        expiresOn: expiresOn, isAdmin: isAdminLogin, totalLogins: 1,
        totalQsSolved: 0, totalCbts: 0, bestCbtPct: 0, streakDays: 1, studyMins: 0, lastLogin: nowStr
      };
      appendActivityRowInternal_(shAct, normCode, dName, platform, 'PRO_REGISTER', reqMission, planName, 0, 'First-time Pro account created & PIN bound');
    } else {
      const r = vals[rowIdx];
      const storedHash = String(r[4] || '').trim();
      if (storedHash && storedHash !== pinHash) {
        return { ok: false, wrongPin: true, error: 'Incorrect 4-digit PIN for ' + normCode + '. Please try again or contact Admin to reset PIN.' };
      }
      const dName = reqName || String(r[1] || defaultName).trim();
      const rollV = reqRoll || String(r[2] || '').trim();
      const contV = reqContact || String(r[3] || '').trim();
      const missV = String(r[5] || reqMission || 'slst_prep').trim();
      const focV  = String(r[6] || 'XI-XII_PHY').trim();
      const logins = (Number(r[12]) || 0) + 1;
      const shRow = rowIdx + 1;

      // Update PIN if blank, plus Last_Login, Last_Device, Total_Logins, Plan/Expiry
      shAcc.getRange(shRow, 2, 1, 4).setValues([[dName, rollV, contV, storedHash || pinHash]]);
      shAcc.getRange(shRow, 8, 1, 2).setValues([[planName, expiresOn]]);
      shAcc.getRange(shRow, 11, 1, 3).setValues([[nowStr, platform + ' (' + devId.slice(0, 12) + ')', logins]]);

      try {
        const rawJson = String(r[18] || '').trim();
        if (rawJson) cloudProgress = JSON.parse(rawJson);
      } catch (eP) {}

      profile = {
        passCode: normCode, displayName: dName, rollNo: rollV, contact: contV,
        missionRole: missV, focusSubject: focV, plan: planName, expiresOn: expiresOn,
        isAdmin: isAdminLogin, totalLogins: logins,
        totalQsSolved: Number(r[13]) || 0, totalCbts: Number(r[14]) || 0,
        bestCbtPct: Number(r[15]) || 0, streakDays: Number(r[16]) || 1,
        studyMins: Number(r[17]) || 0, lastLogin: nowStr
      };
      appendActivityRowInternal_(shAct, normCode, dName, platform, 'PRO_LOGIN', focV, 'Login #' + logins, 0, 'Authenticated via ' + platform);
    }

    const actPolicy = getProActivityPolicy_();
    const rawLogs = readUserActivityRows_(shAct, normCode, 80);
    const recentLogs = filterActivityForPro_(rawLogs, actPolicy, isAdminLogin).slice(0, 50);
    return {
      ok: true,
      isFirstLogin: isFirstLogin,
      profile: profile,
      cloudProgress: cloudProgress,
      recentLogs: recentLogs,
      activityPolicy: actPolicy,
      aiStatus: getAiPublicStatus_()
    };
  } finally {
    try { lock.releaseLock(); } catch (eRel) {}
  }
}

function readUserActivityRows_(shAct, passCodeOpt, maxRows) {
  if (!shAct || shAct.getLastRow() < 2) return [];
  const vals = shAct.getDataRange().getValues();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const target = passCodeOpt ? String(passCodeOpt).trim().toUpperCase() : '';
  const lim = Math.min(200, Math.max(10, Number(maxRows) || 50));
  const out = [];
  for (let i = vals.length - 1; i >= 1 && out.length < lim; i--) {
    const r = vals[i];
    const rc = String(r[2] || '').trim().toUpperCase();
    if (target && rc !== target) continue;
    const tsRaw = r[1];
    const tsStr = tsRaw instanceof Date ? Utilities.formatDate(tsRaw, tz, 'dd-MMM HH:mm') : String(tsRaw || '').slice(0, 19);
    out.push({
      id: String(r[0] || ''),
      ts: tsStr,
      passCode: rc,
      userName: String(r[3] || ''),
      platform: String(r[4] || ''),
      eventType: String(r[5] || ''),
      subject: String(r[6] || ''),
      val: String(r[7] || ''),
      durSec: Number(r[8]) || 0,
      details: String(r[9] || '')
    });
  }
  return out;
}

function proUserSyncProgress(payload) {
  const p = payload || {};
  const normCode = String(p.passCode || '').trim().toUpperCase();
  const pin = String(p.pin || '').trim();
  if (!normCode || !/^\d{4}$/.test(pin)) return { ok: false, error: 'Pro login credentials required for Cloud Sync.' };

  const pinHash = hashProPin_(normCode, pin);
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(12000);
    const ss = getSpreadsheet_();
    const sheets = ensureProOsSheets_(ss);
    const shAcc = sheets.shAcc;
    const shAct = sheets.shAct;
    const vals = shAcc.getDataRange().getValues();
    let rowIdx = -1;
    for (let i = 1; i < vals.length; i++) {
      if (String(vals[i][0] || '').trim().toUpperCase() === normCode) { rowIdx = i; break; }
    }
    if (rowIdx < 0) return { ok: false, error: 'Pro account not found. Please sign in first.' };
    if (String(vals[rowIdx][4] || '').trim() !== pinHash) return { ok: false, error: 'PIN verification failed.' };

    const shRow = rowIdx + 1;
    const stats = p.stats || {};
    const progStr = JSON.stringify(p.progress || {});
    if (progStr.length > 46000) return { ok: false, error: 'Progress payload exceeds 46 KB cell cap.' };

    const mission = String(p.missionRole || vals[rowIdx][5] || 'slst_prep').slice(0, 24);
    const focus = String(p.focusSubject || vals[rowIdx][6] || 'XI-XII_PHY').slice(0, 40);
    const dName = String(p.displayName || vals[rowIdx][1] || 'Pro Member').slice(0, 60);
    const rollNo = String(p.rollNo !== undefined ? p.rollNo : (vals[rowIdx][2] || '')).slice(0, 24);

    shAcc.getRange(shRow, 2, 1, 2).setValues([[dName, rollNo]]);
    shAcc.getRange(shRow, 6, 1, 2).setValues([[mission, focus]]);
    shAcc.getRange(shRow, 14, 1, 6).setValues([[
      Math.max(Number(vals[rowIdx][13]) || 0, Number(stats.totalQsSolved) || 0),
      Math.max(Number(vals[rowIdx][14]) || 0, Number(stats.totalCbts) || 0),
      Math.max(Number(vals[rowIdx][15]) || 0, Number(stats.bestCbtPct) || 0),
      Math.max(Number(vals[rowIdx][16]) || 0, Number(stats.streakDays) || 0),
      Math.max(Number(vals[rowIdx][17]) || 0, Number(stats.studyMins) || 0),
      progStr
    ]]);

    if (p.logSync) {
      appendActivityRowInternal_(shAct, normCode, dName, p.platform || 'Web', 'CLOUD_SYNC', focus, (stats.totalQsSolved || 0) + ' Qs', 0, 'Synced progress across devices');
    }
    const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
    return { ok: true, syncedAt: Utilities.formatDate(new Date(), tz, 'dd-MMM HH:mm:ss') };
  } finally {
    try { lock.releaseLock(); } catch (eRel) {}
  }
}

function logProUserActivity(payload) {
  const p = payload || {};
  const events = Array.isArray(p.events) ? p.events.slice(0, 20) : [p];
  const passCode = String(p.passCode || 'GUEST').trim().toUpperCase().slice(0, 32) || 'GUEST';
  const userName = String(p.userName || 'Guest').trim().slice(0, 60);
  const platform = String(p.platform || 'Web').trim().slice(0, 24);

  const lock = LockService.getScriptLock();
  try {
    if (!lock.tryLock(8000)) return { ok: false, error: 'Busy' };
    const ss = getSpreadsheet_();
    const sheets = ensureProOsSheets_(ss);
    const shAct = sheets.shAct;
    const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
    const ts = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');

    const rows = [];
    for (let i = 0; i < events.length; i++) {
      const ev = events[i];
      if (!ev || !ev.eventType) continue;
      rows.push([
        'ACT_' + (Date.now() + i).toString(36).toUpperCase(),
        ev.ts || ts,
        passCode,
        userName,
        platform,
        String(ev.eventType || 'ACTION').toUpperCase().slice(0, 36),
        String(ev.subject || '').slice(0, 80),
        String(ev.val == null ? '' : ev.val).slice(0, 48),
        Math.max(0, parseInt(ev.durSec, 10) || 0),
        String(ev.details || '').slice(0, 320)
      ]);
    }
    if (rows.length) {
      shAct.getRange(shAct.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
    }
    return { ok: true, logged: rows.length };
  } catch (e) {
    return { ok: false, error: String(e && e.message ? e.message : e) };
  } finally {
    try { lock.releaseLock(); } catch (eRel) {}
  }
}

function getProUserActivity(payload) {
  const p = payload || {};
  const passCode = String(p.passCode || '').trim().toUpperCase();
  if (!passCode) return { ok: false, error: 'Sign in with your Pro Pass to view cloud activity.' };
  const isAdmin = Boolean(p.adminPass && String(p.adminPass).trim() === getAdminPasscode_()) || passCode === 'ADMIN-MASTER';
  const ss = getSpreadsheet_();
  const shAct = ss.getSheetByName(PRO_ACTIVITY_SHEET_);
  const pol = getProActivityPolicy_();
  const rawLogs = readUserActivityRows_(shAct, passCode, 120);
  const logs = filterActivityForPro_(rawLogs, pol, isAdmin).slice(0, 80);
  return { ok: true, logs: logs, policy: pol };
}

function adminGetAllProActivity(payload) {
  const p = payload || {};
  verifyAdminPasscode_(p.adminPass);
  const ss = getSpreadsheet_();
  const sheets = ensureProOsSheets_(ss);
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';

  // 1. All Pro Accounts
  const accVals = sheets.shAcc.getDataRange().getValues();
  const accounts = [];
  for (let i = 1; i < accVals.length; i++) {
    const r = accVals[i];
    if (!r[0]) continue;
    const ll = r[10] instanceof Date ? Utilities.formatDate(r[10], tz, 'dd-MMM HH:mm') : String(r[10] || '').slice(0, 16);
    accounts.push({
      passCode: String(r[0]), displayName: String(r[1] || ''), rollNo: String(r[2] || ''),
      mission: String(r[5] || ''), focus: String(r[6] || ''), plan: String(r[7] || ''),
      expiresOn: String(r[8] || ''), lastLogin: ll, lastDevice: String(r[11] || ''),
      logins: Number(r[12]) || 0, qsSolved: Number(r[13]) || 0, cbts: Number(r[14]) || 0,
      bestPct: Number(r[15]) || 0, streak: Number(r[16]) || 0, studyMins: Number(r[17]) || 0
    });
  }

  // 2. Latest 120 Activity Logs across ALL users
  const recentAll = readUserActivityRows_(sheets.shAct, '', 120);

  // 3. Pending AI Question Audits
  const audVals = sheets.shAud.getDataRange().getValues();
  const audits = [];
  for (let j = audVals.length - 1; j >= 1 && audits.length < 40; j--) {
    const a = audVals[j];
    const st = String(a[9] || 'PENDING').trim().toUpperCase();
    if (st === 'DISMISSED') continue;
    audits.push({
      auditId: String(a[0] || ''),
      ts: a[1] instanceof Date ? Utilities.formatDate(a[1], tz, 'dd-MMM HH:mm') : String(a[1] || '').slice(0, 16),
      qid: String(a[2] || ''), paperId: String(a[3] || ''), action: String(a[4] || ''),
      by: String(a[5] || ''), note: String(a[6] || ''), aiVerdict: String(a[7] || ''),
      fixJson: String(a[8] || ''), status: st
    });
  }

  return { ok: true, accounts: accounts.reverse(), recentAll: recentAll, audits: audits, policy: getProActivityPolicy_() };
}

// ==================== GEMINI MULTIMODAL VISION HELPER (FOR SCRATCHPAD STEP-ERROR CHECKER) ====================
function callGeminiVisionRest_(apiKey, primaryModel, systemInstruction, userPrompt, imgBase64, mimeType, maxTokens) {
  const cache = CacheService.getScriptCache();
  const cachedWorking = cache.get('AI_WORKING_MODEL');
  const preferred = (cachedWorking && ALLOWED_GEMINI_MODELS.indexOf(cachedWorking) >= 0) ? cachedWorking : primaryModel;
  const chain = [preferred].concat(ALLOWED_GEMINI_MODELS.filter(function(m) { return m !== preferred; }));
  let lastErr = 'Gemini Vision API request failed.';

  for (let i = 0; i < chain.length; i++) {
    const model = chain[i];
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
    const genCfg = { temperature: 0.25, maxOutputTokens: Math.max(512, Number(maxTokens) || 1400) };
    if (/gemini-3\.8|gemini-4/i.test(model)) genCfg.thinkingConfig = { thinkingLevel: 'LOW' };
    else if (/gemini-3\.[156]|gemini-3-flash/i.test(model)) genCfg.thinkingConfig = { thinkingLevel: 'MINIMAL' };

    const partsPayload = [
      { inlineData: { mimeType: mimeType || 'image/png', data: imgBase64 } },
      { text: userPrompt }
    ];
    const doFetch = function(cfgObj) {
      return UrlFetchApp.fetch(url, {
        method: 'post', contentType: 'application/json',
        headers: { 'x-goog-api-key': apiKey },
        payload: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: partsPayload }],
          generationConfig: cfgObj
        }),
        muteHttpExceptions: true
      });
    };

    let resp = doFetch(genCfg);
    let rCode = resp.getResponseCode();
    let rawText = resp.getContentText() || '';
    if (rCode === 400 && genCfg.thinkingConfig) {
      delete genCfg.thinkingConfig;
      resp = doFetch(genCfg); rCode = resp.getResponseCode(); rawText = resp.getContentText() || '';
    }
    if (rCode >= 200 && rCode < 300) {
      const json = JSON.parse(rawText);
      const parts = json && json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts;
      const out = (parts || []).filter(function(p) { return !p.thought; }).map(function(p) { return p.text || ''; }).join('').trim();
      if (out) return { ok: true, model: model, text: out };
    }
    lastErr = model + ' HTTP ' + rCode;
  }
  return { ok: false, error: lastErr };
}

function checkSlstScratchpadWorking(payload) {
  const p = payload || {};
  const devId = String(p.deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'anon';
  let access;
  try { access = assertAiAccessAllowed_(p.adminPass, p.aiPass, devId); }
  catch (authErr) { return { ok: false, error: String(authErr && authErr.message ? authErr.message : authErr) }; }
  const cfg = access.cfg;
  if (!cfg.hasKey || !cfg.enabled) return { ok: false, error: 'Online Gemini AI is not configured yet.' };

  const b64Raw = String(p.imageBase64 || '').replace(/^data:image\/[a-z]+;base64,/i, '').trim();
  if (!b64Raw || b64Raw.length < 150) return { ok: false, error: 'Your scratchpad is empty! Write your steps on the canvas first.' };
  if (b64Raw.length > 900000) return { ok: false, error: 'Scratchpad image too large. Please clear and write concisely.' };

  const sysInst =
    'You are SUBHA AI, a warm, razor-sharp WBSSC SLST examiner inspecting a candidate\'s handwritten digital rough work.\n' +
    'Look carefully at the student\'s handwritten steps on the image:\n' +
    '1. First say what the student got RIGHT.\n' +
    '2. Pinpoint the EXACT line/step where a formula, sign, substitution, or unit conversion went wrong (or confirm if their method is completely correct!).\n' +
    '3. Show the clean corrected calculation in English + a brief বাংলা tip.\n' +
    'Use clean $...$ LaTeX for equations (never Cyrillic letters). Keep response crisp (under 180 words).';

  const userPrompt =
    'Subject: ' + String(p.subject || 'Physics') + ' | Question: ' + String(p.question || '').slice(0, 600) + '\n' +
    'Verified Final Answer: ' + String(p.correctAnswer || '').slice(0, 200) + '\n' +
    'Inspect my handwritten steps in the image above and tell me where I went right or wrong.';

  const res = callGeminiVisionRest_(cfg.apiKey, cfg.model, sysInst, userPrompt, b64Raw, 'image/png', 1200);
  if (!res || !res.ok) return { ok: false, error: (res && res.error) || 'Vision check failed. Please retry.' };

  return { ok: true, feedback: repairCorruptedLatexGs_(res.text), model: res.model };
}

function askSlstSocraticStep(payload) {
  const p = payload || {};
  const devId = String(p.deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'anon';
  let access;
  try { access = assertAiAccessAllowed_(p.adminPass, p.aiPass, devId); }
  catch (authErr) { return { ok: false, error: String(authErr && authErr.message ? authErr.message : authErr) }; }
  const cfg = access.cfg;
  if (!cfg.hasKey || !cfg.enabled) return { ok: false, error: 'Online Gemini AI is not configured yet.' };

  const stepNum = Math.max(1, Math.min(4, parseInt(p.stepNum, 10) || 1));
  const studentReply = String(p.studentReply || '').trim().slice(0, 300);
  const sysInst =
    'You are SUBHA AI in Socratic Tutor Mode ("Guide Me, Don\'t Spoil It") for WBSSC SLST candidates.\n' +
    'Rules:\n' +
    '- On Steps 1–3: NEVER reveal the final answer letter or final numeric result! Praise/gently correct the student\'s last thought, give ONE crisp conceptual nudge or governing formula in $...$ LaTeX, and end with ONE short guiding question (English + বাংলা).\n' +
    '- On Step 4 (or if student already derived the right answer): Confirm enthusiastically and show the crisp 2-line final wrap-up.\n' +
    'Keep each turn very concise (under 90 words).';

  const userPrompt =
    'Subject: ' + String(p.subject || '') + ' | Topic: ' + String(p.topic || '') + '\n' +
    'Question: ' + String(p.question || '').slice(0, 600) + '\n' +
    'Hidden Verified Answer (DO NOT SPOIL before Step 4 unless student got it): ' + String(p.correctAnswer || '').slice(0, 200) + '\n' +
    'Current Socratic Step: ' + stepNum + ' of 4.\n' +
    (studentReply ? ('Student\'s thought/attempt: "' + studentReply + '"') : 'Student just clicked "Guide Me" to start Step 1.');

  const res = callGeminiRest_(cfg.apiKey, cfg.model, sysInst, userPrompt, 600);
  if (!res || !res.ok) return { ok: false, error: (res && res.error) || 'Socratic tutor unavailable right now.' };
  return { ok: true, stepNum: stepNum, reply: repairCorruptedLatexGs_(res.text), model: res.model };
}

function generateChapterAudioScript(payload) {
  const p = payload || {};
  const devId = String(p.deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'anon';
  const subject = String(p.subject || 'Physics').trim().slice(0, 60);
  const topic = String(p.topic || 'Core Revision').trim().slice(0, 80);
  const cKey = 'AUDIO_POD_V1_' + (subject + '_' + topic).toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 70);

  const cache = CacheService.getScriptCache();
  try {
    const hit = cache.get(cKey);
    if (hit) return { ok: true, script: hit, cached: true };
  } catch (eC) {}

  let access;
  try { access = assertAiAccessAllowed_(p.adminPass, p.aiPass, devId); }
  catch (authErr) { return { ok: false, error: String(authErr && authErr.message ? authErr.message : authErr) }; }
  const cfg = access.cfg;
  if (!cfg.hasKey || !cfg.enabled) return { ok: false, error: 'Online Gemini AI is not configured yet.' };

  const samples = Array.isArray(p.sampleQs) ? p.sampleQs.slice(0, 8) : [];
  const sysInst =
    'You are an energetic Bengali + English WBSSC SLST Audio Revision Host.\n' +
    'Write a natural, spoken 2-minute revision podcast script (220–280 words) for commuting candidates listening on headphones.\n' +
    'CRITICAL AUDIO RULE: Write ONLY smooth spoken Bengali & simple English words — NO LaTeX ($ or \\), NO markdown bullets/asterisks/hashes, NO URLs! Speak formulas naturally (e.g. "I equals 3 by 2 m a squared"). Cover the chapter\'s top formulas, facts, and 1 WBSSC exam trap.';

  const userPrompt =
    'Subject: ' + subject + ' | Chapter: ' + topic + '\n' +
    'Key Official Questions & Answers in this chapter:\n' + samples.join('\n') + '\n' +
    'Write the engaging Bengali+English spoken audio revision script now.';

  const res = callGeminiRest_(cfg.apiKey, cfg.model, sysInst, userPrompt, 900);
  if (!res || !res.ok) return { ok: false, error: (res && res.error) || 'Could not generate audio briefing.' };

  const cleanScript = String(res.text || '').replace(/[#*_`$\\]/g, ' ').replace(/\s+/g, ' ').trim();
  try { if (cleanScript.length < 20000) cache.put(cKey, cleanScript, 21600); } catch (eS) {}
  return { ok: true, script: cleanScript, cached: false };
}

function auditSlstAiQuestion(payload) {
  const p = payload || {};
  const qid = String(p.qid || '').trim().slice(0, 60);
  const paperId = String(p.paperId || '').trim().slice(0, 60);
  const action = String(p.action || 'verify').toLowerCase() === 'flag' ? 'FLAG' : 'VERIFY';
  const note = String(p.note || '').trim().slice(0, 260);
  const by = String(p.reportedBy || 'Candidate').trim().slice(0, 60);
  if (!qid) return { ok: false, error: 'Missing qid' };

  let aiVerdict = action === 'VERIFY' ? 'User upvoted as verified' : 'Pending AI verification';
  let suggestedFixJson = '';

  if (action === 'FLAG') {
    const cfg = getAiConfigInternal_();
    if (cfg.hasKey && cfg.enabled && p.question) {
      const sysInst =
        'You are a strict WBSSC SLST quality auditor. Re-solve the flagged MCQ independently.\n' +
        'Return ONLY JSON: {"hasDefect":true/false,"verdict":"1-sentence audit verdict","fixedCorrectIndex":0,"fixedExplanation":"clean corrected explanation","fixedQEn":"optional corrected stem or empty"}';
      const uPrompt =
        'Question: ' + String(p.question).slice(0, 500) + '\nOptions: ' + JSON.stringify(p.options || []) +
        '\nMarked Correct Index: ' + p.correctIndex + '\nUser Flag Note: ' + (note || 'Possible error in answer/calculation');
      const vSchema = {
        type: 'OBJECT',
        properties: {
          hasDefect: { type: 'BOOLEAN' },
          verdict: { type: 'STRING' },
          fixedCorrectIndex: { type: 'INTEGER' },
          fixedExplanation: { type: 'STRING' },
          fixedQEn: { type: 'STRING' }
        },
        required: ['hasDefect', 'verdict', 'fixedCorrectIndex', 'fixedExplanation']
      };
      const aiRes = callGeminiJsonRest_(cfg.apiKey, cfg.model, sysInst, uPrompt, 1200, vSchema);
      if (aiRes && aiRes.ok) {
        try {
          const obj = JSON.parse(escapeLatexInRawJson_(aiRes.text));
          aiVerdict = (obj.hasDefect ? '⚠️ DEFECT CONFIRMED: ' : '✅ LOOKS VALID: ') + repairCorruptedLatexGs_(obj.verdict || '');
          if (obj.hasDefect) suggestedFixJson = JSON.stringify(obj);
        } catch (eJ) {
          aiVerdict = String(aiRes.text || '').slice(0, 200);
        }
      }
    }
  }

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(12000);
    const ss = getSpreadsheet_();
    const sheets = ensureProOsSheets_(ss);
    const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
    const ts = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');
    const aid = 'AUD_' + Date.now().toString(36).toUpperCase();
    sheets.shAud.appendRow([
      aid, ts, qid, paperId, action, by, note, aiVerdict, suggestedFixJson,
      action === 'FLAG' ? 'PENDING' : 'VERIFIED'
    ]);
    return { ok: true, auditId: aid, action: action, aiVerdict: aiVerdict };
  } finally {
    try { lock.releaseLock(); } catch (eRel) {}
  }
}

function adminApproveAiAudit(payload) {
  const p = payload || {};
  verifyAdminPasscode_(p.adminPass);
  const auditId = String(p.auditId || '').trim();
  const mode = String(p.mode || 'apply'); // 'apply' | 'dismiss'
  if (!auditId) return { ok: false, error: 'Missing auditId' };

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const ss = getSpreadsheet_();
    const sheets = ensureProOsSheets_(ss);
    const aVals = sheets.shAud.getDataRange().getValues();
    let aRow = -1, qid = '', fixStr = '';
    for (let i = 1; i < aVals.length; i++) {
      if (String(aVals[i][0] || '').trim() === auditId) {
        aRow = i + 1;
        qid = String(aVals[i][2] || '').trim();
        fixStr = String(aVals[i][8] || '').trim();
        break;
      }
    }
    if (aRow < 0) return { ok: false, error: 'Audit record not found.' };

    if (mode === 'dismiss') {
      sheets.shAud.getRange(aRow, 10).setValue('DISMISSED');
      return { ok: true, message: 'Flag dismissed.' };
    }

    let applied = false;
    if (fixStr && qid) {
      const fix = JSON.parse(fixStr);
      const shQ = ss.getSheetByName(AI_QUESTIONS_SHEET_);
      if (shQ && shQ.getLastRow() >= 2) {
        const qVals = shQ.getDataRange().getValues();
        for (let r = 1; r < qVals.length; r++) {
          if (String(qVals[r][0] || '').trim() === qid) {
            if (fix.fixedQEn && String(fix.fixedQEn).trim().length > 8) {
              shQ.getRange(r + 1, 6).setValue(repairCorruptedLatexGs_(fix.fixedQEn));
            }
            const ci = parseInt(fix.fixedCorrectIndex, 10);
            if (!isNaN(ci) && ci >= 0 && ci <= 3) shQ.getRange(r + 1, 16).setValue(ci);
            if (fix.fixedExplanation) shQ.getRange(r + 1, 17).setValue(repairCorruptedLatexGs_(fix.fixedExplanation));
            applied = true;
            break;
          }
        }
      }
    }
    sheets.shAud.getRange(aRow, 10).setValue(applied ? 'APPLIED' : 'REVIEWED');
    try { CacheService.getScriptCache().remove(AI_PAPERS_CACHE_KEY_); } catch (eC) {}
    return { ok: true, applied: applied, message: applied ? '✅ AI Fix applied to AI_Mock_Questions & cache refreshed!' : 'Marked reviewed.' };
  } finally {
    try { lock.releaseLock(); } catch (eRel) {}
  }
}


// ==================== v10.0.0 SMART CANDIDATE BRIEF & AUTO-INTELLIGENCE API ====================
function getSmartCandidateBrief(req) {
  const r = req || {};
  const roll = String(r.rollNo || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 24);
  const name = String(r.fullName || r.name || '').trim().slice(0, 80);
  const pin  = String(r.homePin || r.pin || '').replace(/\D/g, '').slice(0, 6);
  const dist = String(r.homeDistrict || r.district || '').trim().slice(0, 48);
  const zIn  = String(r.zone || '').replace(/[^1-5]/g, '').charAt(0);
  const zCode = (/^[1-5]/.test(roll)) ? roll.charAt(0) : zIn;
  const zNames = {
    '1': 'Zone 1 · Eastern (Burdwan)',
    '2': 'Zone 2 · Northern (Malda)',
    '3': 'Zone 3 · Southern (Kolkata)',
    '4': 'Zone 4 · Western (Bankura)',
    '5': 'Zone 5 · South-Eastern (Barasat)'
  };

  const sc = CacheService.getScriptCache();
  const cKey = 'SCB_V2_' + (roll || name.toUpperCase().replace(/\s+/g, '_').slice(0, 24) || 'ANON') + '_' + (pin || '0');
  try {
    const hit = sc.get(cKey);
    if (hit) return JSON.parse(hit);
  } catch (e) {}

  const out = {
    ok: true,
    rollNo: roll,
    fullName: name,
    zoneCode: zCode,
    zoneName: zCode ? (zNames[zCode] || ('Zone ' + zCode)) : '',
    primaryTrack: 'GENERAL',
    subject: String(r.subject || '').trim(),
    medium: String(r.medium || '').trim(),
    category: String(r.category || '').trim(),
    selections: [],
    isMultiSelected: false,
    nearbyP1Count: 0,
    nearbyP1Schools: [],
    advisoryEn: '',
    advisoryBn: ''
  };

  try {
    const ss = getSpreadsheet_();
    const rSet = {}, nSet = {};
    if (roll) rSet[roll] = true;
    else if (name && name.length >= 4) {
      const nk = name.toUpperCase().replace(/[^A-Z\s]/g, ' ').replace(/\s+/g, ' ');
      if (nk.split(' ').length >= 2) nSet[nk] = true;
    }
    if (Object.keys(rSet).length || Object.keys(nSet).length) {
      const idxM = batchLookupCandidatesForAdmin_(ss, rSet, nSet);
      const nk2 = name.toUpperCase().replace(/[^A-Z\s]/g, ' ').replace(/\s+/g, ' ');
      const rec = (roll && idxM.byRoll[roll]) ? idxM.byRoll[roll] : ((nk2 && idxM.byName[nk2]) ? idxM.byName[nk2] : null);
      if (rec) {
        if (!out.fullName && rec.name) out.fullName = rec.name;
        if (!out.rollNo && rec.roll) out.rollNo = rec.roll;
        if (!out.subject && rec.subject) out.subject = rec.subject;
        if (!out.medium && rec.medium) out.medium = rec.medium;
        if (!out.category && rec.category) out.category = rec.category;
        out.selections = (rec.selections || []).slice().sort(function(a, b) { return (a.tier - b.tier) || (b.score - a.score); });
      }
    }
    if (!out.selections.length && roll && /^[1-5](08|24)\d{7,11}$/.test(roll)) {
      const isC = roll.slice(1, 3) === '08';
      out.selections.push({
        section: isC ? 'Group C (Clerk)' : 'Group D (NTS)',
        level: 'NTS', subject: isC ? 'Group C (Clerk)' : 'Group D (NTS)',
        score: 0, maxScore: isC ? 75 : 45, rank: 'Roll Pattern', tier: isC ? 4 : 5
      });
    }

    const secSet = {};
    out.selections.forEach(function(s) { secSet[s.section] = true; });
    out.isMultiSelected = Object.keys(secSet).length >= 2;
    if (out.selections.length) {
      const top = out.selections[0];
      if (/XI–XII/i.test(top.section)) out.primaryTrack = 'XI-XII';
      else if (/IX–X/i.test(top.section)) out.primaryTrack = 'IX-X';
      else out.primaryTrack = 'NTS';
      const zShort = { '1': 'Eastern', '2': 'Northern', '3': 'Southern', '4': 'Western', '5': 'South Eastern' };
      out.pinnedCard = {
        Name: out.fullName || 'Candidate',
        Roll_No: top.roll || out.rollNo,
        DOB: top.dob || '',
        Medium: top.medium || out.medium || 'Bengali',
        Candidate_Category: top.candidateCategory || top.category || out.category || 'GEN',
        Vacancy_Category: top.vacancyCategory || top.category || out.category || 'GEN',
        Vacancy_Gender: top.vacancyGender || top.gender || 'MALE/FEMALE',
        Zone_Name: zShort[zCode] || (out.zoneName || 'West Bengal'),
        OMR: top.omr,
        Academic: top.academic,
        Experience: top.experience,
        Interview: top.interview,
        Total: (top.score !== undefined && top.score !== null && top.score > 0) ? top.score : '—',
        Official_Rank: top.rank || '',
        Selection_Status: out.isMultiSelected ? ('🏆 Multi-Selected (' + Object.keys(secSet).length + ') · ' + top.section) : top.section,
        PDF_Page: top.pdfPage || '',
        _subName: top.subject || out.subject || 'SLST 2025',
        _subKey: top.subjectKey || '',
        _sec: top.level || (out.primaryTrack === 'XI-XII' ? 'XI–XII' : (out.primaryTrack === 'IX-X' ? 'IX–X' : 'NTS')),
        _maxScore: top.maxScore || 100,
        _selections: out.selections
      };
    }

    // Nearby Phase-1 schools count around user's PIN (fast in-memory P1Data check)
    if (pin && /^7\d{5}$/.test(pin)) {
      try {
        const p1V = getP1VacData_();
        const p1G = getP1GeoData_();
        if (p1V && p1G && p1G.PIN && p1G.PIN[pin]) {
          const la = Number(p1G.PIN[pin][0]) || 0, lo = Number(p1G.PIN[pin][1]) || 0;
          const baseCnt = Math.min(Number(p1V.p1BaseCount || p1V.rows.length), p1G.G.length);
          const near = [];
          for (let i = 0; i < baseCnt; i++) {
            const gr = p1G.G[i];
            if (!gr || !gr[0] || !gr[1]) continue;
            if (Math.abs(gr[0] - la) > 0.35 || Math.abs(gr[1] - lo) > 0.35) continue;
            const km = p1HaversineKmGs_(la, lo, gr[0], gr[1]);
            if (km <= 25) {
              out.nearbyP1Count++;
              if (near.length < 4 || km < near[near.length - 1].km) {
                const row = p1V.rows[i];
                near.push({ code: String(row[0] || ''), school: String(row[4] || '').slice(0, 48), subj: String((p1V.S && p1V.S[row[1]]) || ''), km: Math.round(km * 10) / 10 });
                near.sort(function(a, b) { return a.km - b.km; });
                if (near.length > 4) near.length = 4;
              }
            }
          }
          out.nearbyP1Schools = near;
        }
      } catch (eGeo) {}
    }

    if (out.primaryTrack === 'XI-XII') {
      out.advisoryEn = '⏸️ XI–XII counselling is stayed till 01 Feb 2027 (SC 78751/2026 & Memo 2406). Use this window to finalize your Top-15 schools, check 14-Flag Discrepancy Shield & run Commute/Salary Compare.';
      out.advisoryBn = '⏸️ SC অর্ডার 78751/2026 ও Memo 2406-এ XI–XII কাউন্সেলিং ০১ ফেব্রু ২০২৭ অব্দি স্থগিত। এই সময়ে Top-15 স্কুল লক, ১৪-ফ্ল্যাগ অডিট ও বেতন-কমিউট তুলনা সেরে নিন।';
    } else if (out.primaryTrack === 'IX-X') {
      out.advisoryEn = '✅ Your IX–X Interviews are LIVE as scheduled (NO stay!). Rehearse 4-min WhiteBoard Demo, listen to the 5-Ch Studio Audio & simulate your /20 final merit target.';
      out.advisoryBn = '✅ আপনার IX–X ইন্টারভিউ যথারীতি চলছে! ৪-মিনিট হোয়াইটবোর্ড ডেমো, ৫-অধ্যায় স্টুডিও অডিও ও /২০ মেরিট সিমুলেটর দিয়ে ফাইনাল প্রস্তুতি নিন।';
    } else if (out.primaryTrack === 'NTS') {
      out.advisoryEn = '💼 1:2 NTS Selection Active! Focus on hitting 20+ Net WPM in Group C Typing Lab, verify your pool among 244 Cutoffs & revise 23-District Bengali Office Q&As.';
      out.advisoryBn = '💼 ১:২ NTS প্রস্তুতি চালু! গ্রুপ C টাইপিং ল্যাবে ২০+ WPM, ২৪৪ কাট-অফ ও ২৩-জেলা অফিস ভাইভা প্রতিদিন অনুশীলন করুন।';
    } else {
      out.advisoryEn = '✨ Save your Roll No or PIN above to auto-unlock personalized selection matching, nearby school counts & smart career recommendations.';
      out.advisoryBn = '✨ আপনার রোল নম্বর বা পিনকোড সেভ করলে পোর্টাল স্বয়ংক্রিয়ভাবে আপনার সিলেকশন, নিকটবর্তী স্কুল ও ব্যক্তিগত পরামর্শ দেখাবে।';
    }

    try { sc.put(cKey, JSON.stringify(out), 600); } catch (eC) {}
  } catch (e) {}
  return out;
}

const USER_PROFILES_SHEET_ = 'User_Profiles';
const TUITION_BANK_SHEET_  = 'Tuition_PYQ_Bank';

function getOrCreateUserProfilesSheet_(ssOrGetter) {
  const ss = (typeof ssOrGetter === 'function') ? ssOrGetter() : (ssOrGetter || getSpreadsheet_());
  let sh = ss.getSheetByName(USER_PROFILES_SHEET_);
  if (!sh) {
    sh = ss.insertSheet(USER_PROFILES_SHEET_);
    const hdr = [['Profile_Key', 'Device_IDs', 'Pass_Code', 'Full_Name', 'Roll_No', 'Exam_Level', 'Subject', 'Medium', 'Category', 'Gender', 'Home_District', 'Home_Pin', 'Target_Exam', 'Platform_Info', 'Top15_Json', 'Progress_Json', 'Visit_Count', 'Created_At', 'Updated_At', 'Zone']];
    sh.getRange(1, 1, 1, hdr[0].length).setValues(hdr);
    sh.getRange(1, 1, 1, hdr[0].length).setFontWeight('bold');
    try { sh.setFrozenRows(1); } catch (e) {}
  }
  return sh;
}

function readUserProfileByAuth_(ssOrGetter, authOpt) {
  const a = authOpt || {};
  const devClean = String(a.deviceId || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
  const passClean = a.aiPass ? normalizePassCode_(a.aiPass) : '';
  const rollClean = String(a.rollNo || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 24);
  if (!devClean && !passClean && !rollClean) return null;

  const sc = CacheService.getScriptCache();
  const cKey = 'UPROF_V1_' + (passClean || rollClean || devClean);
  try {
    const hit = sc.get(cKey);
    if (hit === '__NONE__') return null;
    if (hit) return JSON.parse(hit);
  } catch (e) {}

  try {
    const ss = (typeof ssOrGetter === 'function') ? ssOrGetter() : (ssOrGetter || getSpreadsheet_());
    const sh = ss.getSheetByName(USER_PROFILES_SHEET_);
    let bestRow = null;
    if (sh && sh.getLastRow() >= 2) {
      const numC = Math.max(19, Math.min(20, sh.getLastColumn()));
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, numC).getValues();
      for (let i = vals.length - 1; i >= 0; i--) {
        const rKey  = String(vals[i][0] || '').trim().toUpperCase();
        const rDevs = String(vals[i][1] || '').split(',').map(function(x) { return x.trim(); }).filter(Boolean);
        const rPass = normalizePassCode_(vals[i][2] || '');
        const rRoll = String(vals[i][4] || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
        if ((passClean && rPass && rPass === passClean) ||
            (rollClean && rRoll && rRoll === rollClean) ||
            (devClean && (rDevs.indexOf(devClean) >= 0 || rKey === devClean.toUpperCase()))) {
          bestRow = vals[i];
          break;
        }
      }
    }
    if (!bestRow) {
      if (devClean) {
        try {
          const dSh = ss.getSheetByName(DEVICE_REGISTRY_SHEET_);
          if (dSh && dSh.getLastRow() >= 2) {
            const dCols = Math.min(16, dSh.getLastColumn());
            if (dCols >= 13) {
              const dVals = dSh.getRange(2, 1, dSh.getLastRow() - 1, dCols).getValues();
              for (let j = dVals.length - 1; j >= 0; j--) {
                if (String(dVals[j][0] || '').trim() === devClean && (dVals[j][9] || dVals[j][10] || dVals[j][11] || dVals[j][12])) {
                  const devProf = {
                    profileKey: devClean.toUpperCase(),
                    deviceIds: devClean,
                    passCode: String(dVals[j][12] || '').trim(),
                    fullName: String(dVals[j][9] || '').trim(),
                    rollNo: String(dVals[j][10] || '').trim(),
                    zone: String(dVals[j][11] || '').trim(),
                    examLevel: 'XI–XII',
                    subject: '',
                    medium: 'Bengali',
                    category: 'GEN',
                    gender: 'MALE/FEMALE',
                    homeDistrict: '',
                    homePin: '',
                    targetExam: 'EX-SCHOOL-SI',
                    platformInfo: String(dVals[j][1] || '') + ' · ' + String(dVals[j][2] || ''),
                    top15: [],
                    progress: {},
                    visitCount: Number(dVals[j][13]) || 1,
                    updatedAt: dCols >= 16 ? String(dVals[j][15] || '').trim() : ''
                  };
                  try { sc.put(cKey, JSON.stringify(devProf), 180); } catch (eCp) {}
                  return devProf;
                }
              }
            }
          }
        } catch (eD) {}
      }
      try { sc.put(cKey, '__NONE__', 120); } catch (eCn) {}
      return null;
    }
    let t15 = [], prog = {};
    try { t15 = bestRow[14] ? JSON.parse(String(bestRow[14])) : []; } catch (e1) {}
    try { prog = bestRow[15] ? JSON.parse(String(bestRow[15])) : {}; } catch (e2) {}
    const out = {
      profileKey: String(bestRow[0] || '').trim(),
      deviceIds: String(bestRow[1] || '').trim(),
      passCode: String(bestRow[2] || '').trim(),
      fullName: String(bestRow[3] || '').trim(),
      rollNo: String(bestRow[4] || '').trim(),
      examLevel: String(bestRow[5] || 'XI–XII').trim(),
      subject: String(bestRow[6] || '').trim(),
      medium: String(bestRow[7] || 'Bengali').trim(),
      category: String(bestRow[8] || 'GEN').trim(),
      gender: String(bestRow[9] || 'MALE/FEMALE').trim(),
      homeDistrict: String(bestRow[10] || '').trim(),
      homePin: String(bestRow[11] || '').trim(),
      targetExam: String(bestRow[12] || 'EX-SCHOOL-SI').trim(),
      platformInfo: String(bestRow[13] || '').trim(),
      top15: Array.isArray(t15) ? t15 : [],
      progress: (prog && typeof prog === 'object') ? prog : {},
      visitCount: Number(bestRow[16]) || 1,
      updatedAt: String(bestRow[18] || '').trim(),
      zone: String(bestRow[19] || '').trim()
    };
    try {
      const s = JSON.stringify(out);
      if (s.length < 70000) sc.put(cKey, s, 180);
    } catch (e3) {}
    return out;
  } catch (e) {
    return null;
  }
}

function saveOrSyncUserProfile(payload) {
  const p = payload || {};
  const auth = p.auth || p;
  const prof = p.profile || p;
  const devClean  = String(auth.deviceId || p.deviceId || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
  const passClean = (auth.aiPass || prof.passCode) ? normalizePassCode_(auth.aiPass || prof.passCode) : '';
  const rollClean = String(prof.rollNo || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 24);
  const fullName  = String(prof.fullName || prof.name || '').trim().slice(0, 80);
  const platInfo  = String(prof.platformInfo || p.platformInfo || '').trim().slice(0, 80);

  if (!devClean && !passClean && !rollClean) {
    return { ok: false, error: 'Device ID, Roll Number, or Pass Code required.' };
  }

  const ss = getSpreadsheet_();
  const sh = getOrCreateUserProfilesSheet_(ss);
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const nowStr = Utilities.formatDate(new Date(), tz, 'dd MMM yyyy, hh:mm a');

  const lastRow = sh.getLastRow();
  let matchRowIdx = -1;
  let existing = null;
  if (lastRow >= 2) {
    const numC = Math.max(19, Math.min(20, sh.getLastColumn()));
    const vals = sh.getRange(2, 1, lastRow - 1, numC).getValues();
    for (let i = vals.length - 1; i >= 0; i--) {
      const rKey  = String(vals[i][0] || '').trim().toUpperCase();
      const rDevs = String(vals[i][1] || '').split(',').map(function(x) { return x.trim(); }).filter(Boolean);
      const rPass = normalizePassCode_(vals[i][2] || '');
      const rRoll = String(vals[i][4] || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
      if ((passClean && rPass && rPass === passClean) ||
          (rollClean && rRoll && rRoll === rollClean) ||
          (devClean && (rDevs.indexOf(devClean) >= 0 || rKey === devClean.toUpperCase()))) {
        matchRowIdx = i + 2;
        existing = vals[i];
        break;
      }
    }
  }

  const prevDevs = existing ? String(existing[1] || '').split(',').map(function(x) { return x.trim(); }).filter(Boolean) : [];
  if (devClean && prevDevs.indexOf(devClean) < 0) prevDevs.push(devClean);
  const mergedDevs = prevDevs.slice(-8).join(',');

  const canonicalKey = passClean || (rollClean ? ('ROLL_' + rollClean) : (devClean ? devClean.toUpperCase() : ('USR_' + Date.now())));
  const mergedPass = passClean || (existing ? normalizePassCode_(existing[2] || '') : '');
  const mergedName = fullName || (existing ? String(existing[3] || '').trim() : '');
  const mergedRoll = rollClean || (existing ? String(existing[4] || '').trim() : '');
  const mergedLvl  = String(prof.examLevel || (existing ? existing[5] : 'XI–XII') || 'XI–XII').trim().slice(0, 24);
  const mergedSubj = String(prof.subject || (existing ? existing[6] : '') || '').trim().slice(0, 50);
  const mergedMed  = String(prof.medium || (existing ? existing[7] : 'Bengali') || 'Bengali').trim().slice(0, 24);
  const mergedCat  = String(prof.category || (existing ? existing[8] : 'GEN') || 'GEN').trim().slice(0, 20);
  const mergedGen  = String(prof.gender || (existing ? existing[9] : 'MALE/FEMALE') || 'MALE/FEMALE').trim().slice(0, 20);
  const mergedDist = String(prof.homeDistrict || (existing ? existing[10] : '') || '').trim().slice(0, 40);
  const mergedPin  = String(prof.homePin || (existing ? existing[11] : '') || '').trim().slice(0, 10);
  const mergedTgt  = String(prof.targetExam || (existing ? existing[12] : 'EX-SCHOOL-SI') || 'EX-SCHOOL-SI').trim().slice(0, 30);
  const mergedPlat = platInfo || (existing ? String(existing[13] || '').trim() : '');

  let t15Json = existing ? String(existing[14] || '[]') : '[]';
  if (Array.isArray(prof.top15)) {
    try { t15Json = JSON.stringify(prof.top15.slice(0, 15)).slice(0, 35000); } catch (e1) {}
  }
  let progJson = existing ? String(existing[15] || '{}') : '{}';
  if (prof.progress && typeof prof.progress === 'object') {
    try { progJson = JSON.stringify(prof.progress).slice(0, 12000); } catch (e2) {}
  }

  const vCnt = (existing ? (Number(existing[16]) || 1) : 0) + (p.silentBg ? 1 : 0);
  const createdStr = existing && existing[17] ? String(existing[17]) : nowStr;

  const _rollZ = (/^[1-5]/.test(mergedRoll)) ? mergedRoll.charAt(0) : '';
  const mergedZone = String(_rollZ || prof.zone || (existing && existing.length >= 20 ? existing[19] : '') || '').trim().slice(0, 32);
  if (sh.getLastColumn() < 20) { try { sh.getRange(1, 20).setValue('Zone').setFontWeight('bold'); } catch (eZ) {} }
  const rowArr = [canonicalKey, mergedDevs, mergedPass, mergedName, mergedRoll, mergedLvl, mergedSubj, mergedMed, mergedCat, mergedGen, mergedDist, mergedPin, mergedTgt, mergedPlat, t15Json, progJson, Math.max(1, vCnt), createdStr, nowStr, mergedZone];
  if (matchRowIdx >= 2) {
    sh.getRange(matchRowIdx, 1, 1, 20).setValues([rowArr]);
  } else {
    sh.appendRow(rowArr);
  }
  try {
    recordBackgroundDevice_(ss, {
      deviceId: devClean,
      deviceInfo: p.deviceInfo || prof.deviceInfo || {},
      location: p.location || prof.location || {},
      fullName: mergedName,
      rollNo: mergedRoll,
      zone: mergedZone,
      passCode: mergedPass,
      skipCountBump: !p.silentBg
    });
  } catch (eDr) {}

  const sc = CacheService.getScriptCache();
  try {
    if (devClean) sc.remove('UPROF_V1_' + devClean);
    if (mergedPass) sc.remove('UPROF_V1_' + mergedPass);
    if (mergedRoll) sc.remove('UPROF_V1_' + mergedRoll);
  } catch (eC) {}

  return {
    ok: true,
    updatedAt: nowStr,
    profile: readUserProfileByAuth_(ss, { deviceId: devClean, aiPass: mergedPass, rollNo: mergedRoll })
  };
}

function lookupUserProfile(queryObj) {
  const q = (typeof queryObj === 'string') ? { rollNo: queryObj } : (queryObj || {});
  const ss = getSpreadsheet_();
  const prof = readUserProfileByAuth_(ss, q);
  if (!prof) return { ok: false, error: 'No saved profile found for that Roll Number / Pass Code yet.' };
  return { ok: true, profile: prof };
}

function getOrCreateTuitionBankSheet_(ssOrGetter) {
  const ss = (typeof ssOrGetter === 'function') ? ssOrGetter() : (ssOrGetter || getSpreadsheet_());
  let sh = ss.getSheetByName(TUITION_BANK_SHEET_);
  if (!sh) {
    sh = ss.insertSheet(TUITION_BANK_SHEET_);
    const hdr = [['ID', 'Exam_ID', 'Year_Tag', 'Bn_Mode', 'Question_EN', 'Question_BN', 'Options_EN_Pipe', 'Options_BN_Pipe', 'Correct_Idx_0_to_3', 'Solution_EN', 'Solution_BN', 'Active']];
    sh.getRange(1, 1, 1, hdr[0].length).setValues(hdr);
    sh.getRange(1, 1, 1, hdr[0].length).setFontWeight('bold');
    try { sh.setFrozenRows(1); } catch (e) {}
  }
  return sh;
}

function readDynamicTuitionBank_(ssOrGetter) {
  const sc = CacheService.getScriptCache();
  try {
    const hit = sc.get('TUITION_PYQ_V1');
    if (hit) return JSON.parse(hit);
  } catch (e) {}
  const list = [];
  try {
    const ss = (typeof ssOrGetter === 'function') ? ssOrGetter() : (ssOrGetter || getSpreadsheet_());
    const sh = ss.getSheetByName(TUITION_BANK_SHEET_);
    if (sh && sh.getLastRow() >= 2) {
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, 12).getValues();
      for (let i = 0; i < vals.length; i++) {
        const id = String(vals[i][0] || '').trim();
        const act = String(vals[i][11] || 'YES').trim().toUpperCase();
        if (!id || act === 'NO' || act === 'DELETED') continue;
        const optsEn = String(vals[i][6] || '').split('|').map(function(s) { return s.trim(); }).filter(Boolean);
        const optsBn = String(vals[i][7] || '').split('|').map(function(s) { return s.trim(); }).filter(Boolean);
        if (optsEn.length < 2 && optsBn.length < 2) continue;
        list.push({
          id: id,
          ex: String(vals[i][1] || 'EX-SCHOOL-SI').trim(),
          yr: String(vals[i][2] || 'Live Sheet PYQ').trim(),
          bnMode: String(vals[i][3] || 'YES').trim().toUpperCase() !== 'NO',
          qEn: String(vals[i][4] || vals[i][5] || '').trim(),
          qBn: String(vals[i][5] || vals[i][4] || '').trim(),
          optsEn: optsEn.length >= 2 ? optsEn : optsBn,
          optsBn: optsBn.length >= 2 ? optsBn : optsEn,
          ans: Math.max(0, Math.min(3, parseInt(vals[i][8] || '0', 10) || 0)),
          expEn: String(vals[i][9] || vals[i][10] || '').trim(),
          expBn: String(vals[i][10] || vals[i][9] || '').trim()
        });
      }
    }
  } catch (e) {}
  try {
    const s = JSON.stringify(list);
    if (s.length < 70000) sc.put('TUITION_PYQ_V1', s, 180);
  } catch (e) {}
  return list;
}

function getDynamicTuitionBank() {
  return { ok: true, pyqs: readDynamicTuitionBank_(getSpreadsheet_) };
}

function adminSaveTuitionQuestion(passcode, req) {
  verifyAdminPasscode_(passcode);
  const r = req || {};
  const qBn = String(r.qBn || r.qEn || '').trim();
  const qEn = String(r.qEn || r.qBn || '').trim();
  const optsBn = Array.isArray(r.optsBn) ? r.optsBn : String(r.optsBn || r.optsEn || '').split('|');
  const optsEn = Array.isArray(r.optsEn) ? r.optsEn : String(r.optsEn || r.optsBn || '').split('|');
  if (!qBn || optsBn.length < 2) throw new Error('Question text and at least 2 pipe-separated options (A|B|C|D) are required.');

  const sh = getOrCreateTuitionBankSheet_(getSpreadsheet_);
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const id = 'DYN-Q-' + Utilities.formatDate(new Date(), tz, 'MMddHHmmss');
  const exId = String(r.ex || 'EX-SCHOOL-SI').trim();
  const yrTag = String(r.yr || 'Admin Added PYQ').trim();
  const bnMode = r.bnMode === false ? 'NO' : 'YES';
  const ansIdx = Math.max(0, Math.min(3, parseInt(r.ans || '0', 10) || 0));
  const expBn = String(r.expBn || r.expEn || '').trim();
  const expEn = String(r.expEn || r.expBn || '').trim();

  sh.appendRow([id, exId, yrTag, bnMode, qEn, qBn, optsEn.join(' | '), optsBn.join(' | '), ansIdx, expEn, expBn, 'YES']);
  try { CacheService.getScriptCache().remove('TUITION_PYQ_V1'); } catch (e) {}
  return { ok: true, id: id, pyqs: readDynamicTuitionBank_(getSpreadsheet_), message: '✅ Question added live to Tuition PYQ Bank (no link change needed)!' };
}


function handleApkJsonRpc_(body) {
  const fnName = String(body.rpc || '').trim();
  const ALLOW = {
    'adminAnswerCandidateQuery': adminAnswerCandidateQuery,
    'adminBroadcastScheduleAlert': adminBroadcastScheduleAlert,
    'adminClusterQueriesFaqAI': adminClusterQueriesFaqAI,
    'adminDigestFeedbackAI': adminDigestFeedbackAI,
    'adminDraftQueryAnswerAI': adminDraftQueryAnswerAI,
    'adminExportPaidUsers': adminExportPaidUsers,
    'adminGenerateDailyPromoPostAI': adminGenerateDailyPromoPostAI,
    'adminGenerateInterviewAudioBriefing': adminGenerateInterviewAudioBriefing,
    'adminGeocodeP1Batch': adminGeocodeP1Batch,
    'adminInitCounsellingSheets': adminInitCounsellingSheets,
    'adminInitInterviewSheet': adminInitInterviewSheet,
    'adminInitNtsSheets': adminInitNtsSheets,
    'adminInitPart2Tabs': adminInitPart2Tabs,
    'adminInitSubjectRegistry': adminInitSubjectRegistry,
    'adminIssueAiPass': adminIssueAiPass,
    'adminManageP1Taken': adminManageP1Taken,
    'adminParseRawInterviewAI': adminParseRawInterviewAI,
    'adminPreGenerateMockCue': adminPreGenerateMockCue,
    'adminPublishFaqNotice': adminPublishFaqNotice,
    'adminReviewUpiRequest': adminReviewUpiRequest,
    'adminSaveAiConfig': adminSaveAiConfig,
    'adminSaveAudioChapterScript': adminSaveAudioChapterScript,
    'adminSaveCustomInterviewAudio': adminSaveCustomInterviewAudio,
    'adminSaveParsedInterview': adminSaveParsedInterview,
    'adminSaveUpiConfig': adminSaveUpiConfig,
    'adminSaveMapsEmbedKey': adminSaveMapsEmbedKey,
    'adminSavePlacesServerKey': adminSavePlacesServerKey,
    'adminSeedP1PartToMaster': adminSeedP1PartToMaster,
    'adminSyncIxXSection': adminSyncIxXSection,
    'adminSyncOfficialVacancies': adminSyncOfficialVacancies,
    'adminTestAiConnection': adminTestAiConnection,
    'adminToggleAiPassStatus': adminToggleAiPassStatus,
    'adminResetAiPassDevices': adminResetAiPassDevices,
    'adminUpdateFeedbackStatus': adminUpdateFeedbackStatus,
    'adminUpdateInterviewStatus': adminUpdateInterviewStatus,
    'adminWriteMeritRanks': adminWriteMeritRanks,
    'analyzeDocumentPhotoAI': analyzeDocumentPhotoAI,
    'askHybridAI': askHybridAI,
    'adminClearSubjectCache': adminClearSubjectCache,
    'adminConfigureAutoAgent': adminConfigureAutoAgent,
    'adminGetAutoAgentStatus': adminGetAutoAgentStatus,
    'adminPublishAgentDraft': adminPublishAgentDraft,
    'adminRunAutoAgentNow': adminRunAutoAgentNow,
    'adminGetRegistry2016Health': adminGetRegistry2016Health,
    'clearPortalServerCache': clearPortalServerCache,
    'get2016SubjectData': get2016SubjectData,
    'generatePersonalVivaCheatSheetAI': generatePersonalVivaCheatSheetAI,
    'generateSubhaNeuralVoice': generateSubhaNeuralVoice,
    'getAdminDashboardData': getMobileAdminFastData,
    'getAdminDashboardDataFull': getAdminDashboardData,
    'getMobileAdminFastData': getMobileAdminFastData,
    'getCartoonMockBundle': getCartoonMockBundle,
    'getCartoonMockCueVoice': getCartoonMockCueVoice,
    'getCartoonMockDrivePreloadBatch': getCartoonMockDrivePreloadBatch,
    'getCartoonMockDriveStatus': getCartoonMockDriveStatus,
    'getCrossSubjectOverlaps': getCrossSubjectOverlaps,
    'adminPrewarmIxXOverlapCache': adminPrewarmIxXOverlapCache,
    'getInitialData': getInitialData,
    'getIxXXiXiiOverlap': getIxXXiXiiOverlap,
    'getInterviewAudioStream': getInterviewAudioStream,
    'getCardBengaliVoice': getCardBengaliVoice,
    'adminUploadHumanVoiceNote': adminUploadHumanVoiceNote,
    'adminGenerateNewRuleVoice': adminGenerateNewRuleVoice,
    'getIxXDropoutRelief': getIxXDropoutRelief,
    'getMockStudioData': getMockStudioData,
    'getNtsOverview': getNtsOverview,
    'getMockStudioEngineJs': getMockStudioEngineJs,
    'getP1CommunityBoard': getP1CommunityBoard,
    'getP1OverviewAndTaken': getP1OverviewAndTaken,
    'getP1PinTeaserCounts': getP1PinTeaserCounts,
    'getP1SchoolsForSubject': getP1SchoolsForSubject,
    'resolveP1SchoolStreetView': resolveP1SchoolStreetView,
    'getP1SchoolPhotos': getP1SchoolPhotos,
    'getPaidCounsellingData': getPaidCounsellingData,
    'getProUserProfile': getProUserProfile,
    'getSubhaCloudChats': getSubhaCloudChats,
    'getSubjectData': getSubjectData,
    'getTutorialVideoEngineJs': getTutorialVideoEngineJs,
    'lookupP1CandidateCard': lookupP1CandidateCard,
    'pingLivePresence': pingLivePresence,
    'reportP1HallEvent': reportP1HallEvent,
    'reportP1SchoolTaken': reportP1SchoolTaken,
    'saveProUserProfile': saveProUserProfile,
    'saveSubhaCloudChats': saveSubhaCloudChats,
    'compareNtsCandidates': compareNtsCandidates,
    'getHallPulseFeed': getHallPulseFeed,
    'getNtsWpmLeaderboard': getNtsWpmLeaderboard,
    'getP1SchoolPinMapData': getP1SchoolPinMapData,
    'submitHallPulsePost': submitHallPulsePost,
    'submitNtsWpmScore': submitNtsWpmScore,
    'universalSearchAllExams': universalSearchAllExams,
    'upvoteHallPulsePost': upvoteHallPulsePost,
    'searchNtsCandidate': searchNtsCandidate,
    'submitAiInterestPoll': submitAiInterestPoll,
    'submitCandidateQuery': submitCandidateQuery,
    'submitInterviewExperience': submitInterviewExperience,
    'submitP1CommunityPost': submitP1CommunityPost,
    'submitP1SchoolNote': submitP1SchoolNote,
    'submitP1VacancyCheck': submitP1VacancyCheck,
    'adminManageP1VacCheck': adminManageP1VacCheck,
    'getAppLivePulse': getAppLivePulse,
    'submitP1QueueTick': submitP1QueueTick,
    'adminPublishBroadcast': adminPublishBroadcast,
    'adminDeleteBroadcast': adminDeleteBroadcast,
    'getUpcomingExams': getUpcomingExams,
    'adminSaveUpcomingExam': adminSaveUpcomingExam,
    'adminDeleteUpcomingExam': adminDeleteUpcomingExam,
    'submitUpiPaymentRequest': submitUpiPaymentRequest,
    'submitUserFeedback': submitUserFeedback,
    'subscribeScheduleAlert': subscribeScheduleAlert,
    'syncVisitorCountersFromSheet': syncVisitorCountersFromSheet,
    'verifySubhaAiPass': verifySubhaAiPass,
    'saveOrSyncUserProfile': saveOrSyncUserProfile,
    'logDeviceVisit': logDeviceVisit,
    'adminGetDeviceLocations': adminGetDeviceLocations,
    'lookupUserProfile': lookupUserProfile,
    'getDynamicTuitionBank': getDynamicTuitionBank,
    'adminSaveTuitionQuestion': adminSaveTuitionQuestion,
    'warmSubhaAiServer': warmSubhaAiServer,
    'getOtherExamsMasterCatalog': getOtherExamsMasterCatalog,
    'getOtherExamDeepPack': getOtherExamDeepPack,
    'adminSeedOtherExamsSheets': adminSeedOtherExamsSheets,
    'adminSaveOtherExamPracticeMcq': adminSaveOtherExamPracticeMcq,
    'adminDeduplicateDeviceRegistry': adminDeduplicateDeviceRegistry,
    'getSmartCandidateBrief': getSmartCandidateBrief,
    'getUnifiedLabsData': getUnifiedLabsData,
    'getSlst2025PyqData': getSlst2025PyqData,
    'generateSlstSimilarQs': generateSlstSimilarQs,
    'generateExamSimilarQs': generateExamSimilarQs,
    'evaluateVoiceInterviewAI': evaluateVoiceInterviewAI,
    'generateSlstAiPaperBatch': generateSlstAiPaperBatch,
    'getSavedAiPapers': getSavedAiPapers,
    'deleteSavedAiPaper': deleteSavedAiPaper,
    'proUserAuthLogin': proUserAuthLogin,
    'proUserSyncProgress': proUserSyncProgress,
    'logProUserActivity': logProUserActivity,
    'getProUserActivity': getProUserActivity,
    'adminGetAllProActivity': adminGetAllProActivity,
    'checkSlstScratchpadWorking': checkSlstScratchpadWorking,
    'askSlstSocraticStep': askSlstSocraticStep,
    'generateChapterAudioScript': generateChapterAudioScript,
    'auditSlstAiQuestion': auditSlstAiQuestion,
    'adminApproveAiAudit': adminApproveAiAudit,
    'adminResetProUserPin': adminResetProUserPin,
    'adminSaveActivityPolicy': adminSaveActivityPolicy,
    'adminGenerateExecutiveDigest': adminGenerateExecutiveDigest,
    'adminGetPushConfig': adminGetPushConfig,
    'adminSavePushConfig': adminSavePushConfig,
    'adminSendTestPush': adminSendTestPush,
    'adminSendCustomPush': adminSendCustomPush,
    'registerDevicePushToken': registerDevicePushToken,
    'analyzeCrossPanelCombinations': analyzeCrossPanelCombinations,
    'getSubjectCrossSelections': getSubjectCrossSelections,
    'getCandidateAllSelections': getCandidateAllSelections
  };
  const fn = ALLOW[fnName];
  if (typeof fn !== 'function') {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'Unknown or disallowed RPC: ' + fnName })).setMimeType(ContentService.MimeType.JSON);
  }
  const args = Array.isArray(body.args) ? body.args : [];
  try {
    const result = fn.apply(null, args);
    return ContentService.createTextOutput(JSON.stringify({ ok: true, result: result })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: (err && err.message) ? err.message : String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? String(e.postData.contents) : '';
    if (!raw) return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'Empty body' })).setMimeType(ContentService.MimeType.JSON);
    const body = JSON.parse(raw);
    if (body && body.rpc) {
      return handleApkJsonRpc_(body);
    }
    const ev = String(body.event || '');
    if (ev !== 'payment.captured' && ev !== 'payment_link.paid') {
      return ContentService.createTextOutput(JSON.stringify({ ok: true, ignored: ev })).setMimeType(ContentService.MimeType.JSON);
    }
    const payEntity = (body.payload && body.payload.payment && body.payload.payment.entity) ? body.payload.payment.entity : {};
    const payId = String(payEntity.id || '');
    const email = String(payEntity.email || '').trim();
    const contact = String(payEntity.contact || '').trim();
    const notes = payEntity.notes || {};
    const name = String(notes.name || notes.candidate_name || email.split('@')[0] || 'Candidate').trim();
    const amtRs = Math.round((Number(payEntity.amount) || 4900) / 100);

    const ss = getSpreadsheet_();
    const sh = ensureAiPassSheet_(ss);
    const existing = sh.getDataRange().getValues();
    for (let i = 1; i < existing.length; i++) {
      if (payId && String(existing[i][9] || '') === payId) {
        return ContentService.createTextOutput(JSON.stringify({ ok: true, duplicate: true })).setMimeType(ContentService.MimeType.JSON);
      }
    }

    const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
    const newCode = generateRandomPassCode_();
    const days = amtRs >= 79 ? 60 : 30;
    const dailyLim = amtRs >= 79 ? 40 : 25;
    const expStr = Utilities.formatDate(new Date(Date.now() + days * 86400000), tz, 'yyyy-MM-dd');
    const createdStr = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm');
    sh.appendRow([newCode, name, contact || email, '₹' + amtRs + ' Auto-Pass (' + days + 'd)', dailyLim, 2, '', expStr, 'ACTIVE', payId || 'RZP', createdStr]);

    if (email && email.indexOf('@') > 0) {
      try {
        MailApp.sendEmail({
          to: email,
          subject: 'Your SUBHA AI Pro Pass Code — WBSSC 2nd SLST 2025 Portal',
          body: 'Hello ' + name + ',\n\nThank you for supporting the WBSSC 2nd SLST 2025 Result Intelligence Portal!\n\nYour personal SUBHA AI Pass Code: ' + newCode + '\nValid until: ' + expStr + ' (' + dailyLim + ' queries/day, up to 2 devices)\n\nHow to activate:\n1. Open the portal: ' + getWebAppUrl_() + '\n2. Click "Unlock SUBHA AI Pass" in Menu / Tools.\n3. Enter your Pass Code: ' + newCode + '\n\nBest wishes for your Interview & Counselling!\n— Subhajit Das (PGT Physics)'
        });
      } catch (mailErr) {}
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true, code: newCode })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}


// ==================== v7.8 DIRECT UPI QR PAYMENT & INSTANT UTR APPROVAL ENGINE ====================
const DEFAULT_UPI_PLANS_ = [
  { id: 'day25',     price: 25, days: 1,  dailyLimit: 35, label: '₹25 · 24-Hour Day Pass',     badge: 'Quick Prep' },
  { id: 'sprint49',  price: 49, days: 15, dailyLimit: 25, label: '₹49 · 15-Day Interview Pass', badge: 'Most Popular' },
  { id: 'season99',  price: 99, days: 90, dailyLimit: 40, label: '₹99 · Full Season Pro Pass',  badge: 'Best Value' }
];

function normalizeQrImageUrl_(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) {
    const dm = s.match(/\/d\/([a-zA-Z0-9_-]{15,})/) || s.match(/[?&]id=([a-zA-Z0-9_-]{15,})/);
    if (dm && dm[1]) return 'https://lh3.googleusercontent.com/d/' + dm[1] + '=s600';
    return s;
  }
  if (/^[a-zA-Z0-9_-]{15,}$/.test(s)) {
    return 'https://lh3.googleusercontent.com/d/' + s + '=s600';
  }
  return '';
}


function adminExportPaidUsers(passcode, scopeOpt) {
  verifyAdminPasscode_(passcode);
  const scope = String(scopeOpt || 'active').trim().toLowerCase();
  const ss = getSpreadsheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const todayIso = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const todayMs = new Date(todayIso + 'T00:00:00Z').getTime();

  const profMap = {};
  try {
    const pSh = ss.getSheetByName(PRO_PROFILE_SHEET_);
    if (pSh && pSh.getLastRow() >= 2) {
      const pVals = pSh.getDataRange().getValues();
      for (let i = 1; i < pVals.length; i++) {
        const pk = normalizePassCode_(pVals[i][0] || '');
        if (!pk) continue;
        let pA = 0, pB = 0, pC = 0, jDone = 0;
        try {
          const pl = JSON.parse(String(pVals[i][18] || '{}'));
          if (pl && Array.isArray(pl.A)) pA = pl.A.length;
          if (pl && Array.isArray(pl.B)) pB = pl.B.length;
          if (pl && Array.isArray(pl.C)) pC = pl.C.length;
        } catch (ePl) {}
        try {
          const pr = JSON.parse(String(pVals[i][19] || '{}'));
          if (pr && typeof pr === 'object') {
            jDone = Object.keys(pr).filter(function(k) { return Boolean(pr[k]); }).length;
          }
        } catch (ePr) {}
        profMap[pk] = {
          fullName: String(pVals[i][1] || '').trim(),
          rollNo: String(pVals[i][2] || '').trim(),
          subject: String(pVals[i][3] || '').trim(),
          medium: String(pVals[i][4] || '').trim(),
          category: String(pVals[i][5] || '').trim(),
          gender: String(pVals[i][6] || '').trim(),
          homeDistrict: String(pVals[i][7] || '').trim(),
          homePin: String(pVals[i][8] || '').trim(),
          spouseLabel: String(pVals[i][11] || '').trim(),
          specialPaper: String(pVals[i][14] || '').trim(),
          passingYear: String(pVals[i][15] || '').trim(),
          expType: String(pVals[i][16] || '').trim(),
          activePlan: String(pVals[i][17] || 'A').trim(),
          planACount: pA,
          planBCount: pB,
          planCCount: pC,
          shortlistSummary: 'A:' + pA + ' · B:' + pB + ' · C:' + pC,
          joiningDone: jDone,
          updatedAt: String(pVals[i][20] || '').trim()
        };
      }
    }
  } catch (eProf) {}

  const uSh = ss.getSheetByName(AI_PASS_SHEET);
  const allRows = [];
  let activeCount = 0, paidCount = 0, expiredCount = 0, revokedCount = 0, pendingCount = 0;
  let totalRevenueRs = 0, activeRevenueRs = 0, syncedProfilesCount = 0;

  if (uSh && uSh.getLastRow() >= 2) {
    const vals = uSh.getDataRange().getValues();
    for (let i = vals.length - 1; i >= 1; i--) {
      const code = String(vals[i][0] || '').trim();
      if (!code) continue;
      const normCode = normalizePassCode_(code);
      const sheetStatus = String(vals[i][8] || 'ACTIVE').trim().toUpperCase();
      const expIso = normalizeIsoDate_(vals[i][7], tz);
      let daysLeft = 0;
      let isExpired = false;
      if (expIso) {
        const expMs = new Date(expIso + 'T00:00:00Z').getTime();
        if (!isNaN(expMs)) {
          const diffDays = Math.ceil((expMs - todayMs) / 86400000);
          daysLeft = Math.max(0, diffDays);
          isExpired = expIso < todayIso;
        }
      }
      const effStatus = (sheetStatus === 'ACTIVE' && isExpired) ? 'EXPIRED' : sheetStatus;
      const planStr = String(vals[i][3] || '').trim();
      const amtMatch = planStr.match(/(?:₹|Rs\.?\s*|INR\s*)(\d{2,5})/i);
      const amountRs = amtMatch ? Number(amtMatch[1]) : 0;
      const boundRaw = String(vals[i][6] || '').trim();
      const boundList = boundRaw ? boundRaw.split(',').map(function(s) { return s.trim(); }).filter(Boolean) : [];
      const prof = profMap[normCode] || null;

      if (effStatus === 'ACTIVE') { activeCount++; activeRevenueRs += amountRs; }
      else if (effStatus === 'EXPIRED') { expiredCount++; }
      else if (effStatus === 'REVOKED') { revokedCount++; }
      else if (effStatus === 'PENDING') { pendingCount++; }
      if (sheetStatus !== 'PENDING') {
        paidCount++;
        totalRevenueRs += amountRs;
      }
      if (prof) syncedProfilesCount++;

      const rowObj = {
        code: code,
        effectiveStatus: effStatus,
        sheetStatus: sheetStatus,
        name: String(vals[i][1] || '').trim(),
        profileFullName: prof ? prof.fullName : '',
        rollOrPhone: String(vals[i][2] || '').trim(),
        rollNo: prof ? prof.rollNo : '',
        plan: planStr,
        amountRs: amountRs,
        payRef: String(vals[i][9] || '').trim(),
        dailyLimit: Number(vals[i][4]) || 25,
        devicesBound: boundList.length,
        maxDevices: Number(vals[i][5]) || 2,
        createdAt: String(vals[i][10] || '').trim(),
        expiresOn: expIso || '',
        daysLeft: effStatus === 'ACTIVE' ? daysLeft : 0,
        subject: prof ? prof.subject : '',
        medium: prof ? prof.medium : '',
        category: prof ? prof.category : '',
        gender: prof ? prof.gender : '',
        homeDistrict: prof ? prof.homeDistrict : '',
        homePin: prof ? prof.homePin : '',
        spouseLabel: prof ? prof.spouseLabel : '',
        specialPaper: prof ? prof.specialPaper : '',
        passingYear: prof ? prof.passingYear : '',
        expType: prof ? prof.expType : '',
        shortlistSummary: prof ? prof.shortlistSummary : '',
        joiningDone: prof ? prof.joiningDone : 0,
        profileSynced: Boolean(prof),
        profileUpdatedAt: prof ? prof.updatedAt : ''
      };

      const include =
        (scope === 'all') ||
        (scope === 'active' && effStatus === 'ACTIVE') ||
        (scope === 'paid' && sheetStatus !== 'PENDING') ||
        (scope === 'pending' && sheetStatus === 'PENDING');
      if (include) allRows.push(rowObj);
    }
  }

  return {
    ok: true,
    scope: scope,
    generatedAt: Utilities.formatDate(new Date(), tz, 'dd MMM yyyy, hh:mm:ss a'),
    generatedIso: Utilities.formatDate(new Date(), tz, 'yyyyMMdd_HHmm'),
    summary: {
      totalRows: activeCount + expiredCount + revokedCount + pendingCount,
      matchedCount: allRows.length,
      activeCount: activeCount,
      paidCount: paidCount,
      expiredCount: expiredCount,
      revokedCount: revokedCount,
      pendingCount: pendingCount,
      syncedProfilesCount: syncedProfilesCount,
      totalRevenueRs: totalRevenueRs,
      activeRevenueRs: activeRevenueRs
    },
    rows: allRows
  };
}

function getUpiConfigInternal_() {
  const props = PropertiesService.getScriptProperties();
  const vpa = String(props.getProperty('UPI_VPA') || '').trim();
  const payeeName = String(props.getProperty('UPI_PAYEE_NAME') || CREATOR_PROFILE.creatorName || 'Subhajit Das').trim();
  const qrImgUrl = normalizeQrImageUrl_(props.getProperty('UPI_QR_IMG_URL') || '');
  const enabled = String(props.getProperty('UPI_ENABLED') || '0') === '1' && Boolean(vpa || qrImgUrl);
  return {
    enabled: enabled,
    hasVpa: Boolean(vpa),
    vpa: vpa,
    payeeName: payeeName,
    qrImgUrl: qrImgUrl,
    whatsapp: CREATOR_PROFILE.whatsapp || '+91 8293425307',
    plans: DEFAULT_UPI_PLANS_
  };
}

function adminSaveUpiConfig(passcode, cfgIn) {
  verifyAdminPasscode_(passcode);
  const c = cfgIn || {};
  const props = PropertiesService.getScriptProperties();
  const vpa = String(c.vpa || '').trim().replace(/\s+/g, '');
  const payeeName = String(c.payeeName || 'Subhajit Das').trim().slice(0, 60);
  const qrRaw = String(c.qrImgUrl || '').trim().slice(0, 300);
  const enabled = Boolean(c.enabled);

  if (vpa && vpa.indexOf('@') < 1) {
    throw new Error('Invalid UPI ID format. Example: yourname@okaxis or 98300xxxxx@ybl');
  }
  if (enabled && !vpa && !qrRaw) {
    throw new Error('Please enter your UPI ID (or a Custom QR Image URL) before enabling Direct UPI Payment.');
  }

  props.setProperty('UPI_VPA', vpa);
  props.setProperty('UPI_PAYEE_NAME', payeeName || 'Subhajit Das');
  props.setProperty('UPI_QR_IMG_URL', qrRaw);
  props.setProperty('UPI_ENABLED', enabled ? '1' : '0');
  if (typeof c.counsellingPaywall === 'boolean') {
    props.setProperty('COUNSELLING_PAYWALL', c.counsellingPaywall ? '1' : '0');
  }

  return {
    ok: true,
    upi: getUpiConfigInternal_(),
    aiStatus: getAiPublicStatus_(),
    message: enabled
      ? ('Direct UPI QR Payment ENABLED (' + (vpa || 'Custom QR') + ') ✅')
      : 'Direct UPI QR settings saved (currently hidden from public).'
  };
}

function submitUpiPaymentRequest(payload) {
  const p = payload || {};
  const upi = getUpiConfigInternal_();
  if (!upi.enabled && !upi.hasVpa && !upi.qrImgUrl) {
    throw new Error('Direct UPI payment is not configured yet. Please contact Admin on WhatsApp.');
  }

  const name = String(p.name || '').trim().slice(0, 60);
  const contact = String(p.contact || '').trim().slice(0, 60);
  const utrRaw = String(p.utr || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  const planId = String(p.planId || 'day25').trim();
  const devId = String(p.deviceId || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);

  if (name.length < 2) throw new Error('Please enter your full name.');
  if (contact.length < 6) throw new Error('Please enter your WhatsApp number or Email so we can confirm activation.');
  if (utrRaw.length < 8 || utrRaw.length > 26) {
    throw new Error('Please enter a valid 12-digit UPI UTR / Transaction Reference Number.');
  }

  const plan = DEFAULT_UPI_PLANS_.find(function(x) { return x.id === planId; }) || DEFAULT_UPI_PLANS_[0];
  const ss = getSpreadsheet_();
  const sh = ensureAiPassSheet_(ss);

  // Strict Anti-Fraud Duplicate UTR Check!
  const vals = sh.getDataRange().getValues();
  for (let i = 1; i < vals.length; i++) {
    const existingRef = String(vals[i][9] || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (existingRef && existingRef === utrRaw) {
      const exCode = normalizePassCode_(vals[i][0]);
      const exSt = String(vals[i][8] || '').trim().toUpperCase();
      if (exSt === 'PENDING') {
        return {
          ok: true,
          duplicatePending: true,
          code: exCode,
          plan: String(vals[i][3] || plan.label),
          utr: utrRaw,
          message: 'Your UTR was already submitted and is awaiting Admin verification.'
        };
      }
      throw new Error('This UPI UTR (' + utrRaw + ') has already been submitted. Contact Admin on WhatsApp if you need help.');
    }
  }

  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const now = new Date();
  const newCode = generateRandomPassCode_();
  const estExp = Utilities.formatDate(new Date(now.getTime() + plan.days * 86400000), tz, 'yyyy-MM-dd');
  const createdStr = Utilities.formatDate(now, tz, 'yyyy-MM-dd HH:mm');

  // Save as PENDING (cannot be used until Admin clicks Approve!)
  sh.appendRow([newCode, name, contact, plan.label, plan.dailyLimit, 3, devId, estExp, 'PENDING', utrRaw, createdStr]);

  return {
    ok: true,
    code: newCode,
    plan: plan.label,
    amount: plan.price,
    utr: utrRaw,
    status: 'PENDING',
    message: 'Payment submitted! Once Admin verifies your UTR, your Pass Code (' + newCode + ') activates automatically.'
  };
}

function adminReviewUpiRequest(passcode, targetCode, action) {
  verifyAdminPasscode_(passcode);
  const codeClean = normalizePassCode_(targetCode);
  const act = String(action || '').trim().toUpperCase();
  const ss = getSpreadsheet_();
  const sh = ss.getSheetByName(AI_PASS_SHEET);
  if (!sh || sh.getLastRow() < 2) throw new Error('AI_Premium_Users sheet is empty.');

  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const vals = sh.getDataRange().getValues();
  for (let r = 1; r < vals.length; r++) {
    if (normalizePassCode_(vals[r][0]) !== codeClean) continue;

    const userName = String(vals[r][1] || 'Candidate').trim();
    const contact = String(vals[r][2] || '').trim();
    const planLbl = String(vals[r][3] || '₹25 · 24-Hour Day Pass').trim();
    const dailyLim = Number(vals[r][4]) || 25;
    const maxDev = Number(vals[r][5]) || 2;

    if (act === 'REJECT') {
      sh.getRange(r + 1, 9).setValue('REJECTED');
      return {
        ok: true, code: codeClean, status: 'REJECTED',
        monetization: readAiPollAndPassStats_(ss)
      };
    }

    // APPROVE: Compute fresh expiry from exact approval timestamp!
    let days = 1;
    if (/90[\s-]*day|season|₹99/i.test(planLbl)) days = 90;
    else if (/30[\s-]*day/i.test(planLbl)) days = 30;
    else if (/15[\s-]*day|sprint|₹49/i.test(planLbl)) days = 15;
    else if (/24[\s-]*hour|1[\s-]*day|₹25/i.test(planLbl)) days = 1;

    const expStr = Utilities.formatDate(new Date(Date.now() + days * 86400000), tz, 'yyyy-MM-dd');
    sh.getRange(r + 1, 8).setValue(expStr);
    sh.getRange(r + 1, 9).setValue('ACTIVE');

    const portalUrl = getWebAppUrl_();
    const waMsg =
      '✅ *SUBHA AI Pro Pass Activated!*\n' +
      'Hello ' + userName + ',\n' +
      'Your UPI payment is verified! Your personal SUBHA AI Pass is now ACTIVE:\n\n' +
      '🔑 *Pass Code:* `' + codeClean + '`\n' +
      '📦 *Plan:* ' + planLbl + ' (' + dailyLim + ' Online AI queries/day)\n' +
      '📅 *Valid Until:* ' + expStr + ' (Up to ' + maxDev + ' devices)\n\n' +
      '👉 *How to Open:* Open Portal' + (portalUrl ? (' (' + portalUrl + ')') : '') + ' -> tap *🔑 SUBHA AI Pass* -> click *Check Approval Status* or enter `' + codeClean + '`!\n' +
      '_— Subhajit Das (PGT Physics)_';

    // Auto-email if user entered an email address!
    let emailed = false;
    if (contact.indexOf('@') > 0 && contact.indexOf('.') > 0) {
      try {
        MailApp.sendEmail({
          to: contact,
          subject: 'SUBHA AI Pro Pass Activated — ' + codeClean,
          body: waMsg.replace(/\*/g, '').replace(/`/g, '')
        });
        emailed = true;
      } catch (e) {}
    }

    // Build direct WhatsApp link if user provided a 10-digit Indian phone number
    const digits = contact.replace(/[^0-9]/g, '');
    const waPhone = digits.length === 10 ? ('91' + digits) : (digits.length === 12 && digits.indexOf('91') === 0 ? digits : '');
    const waDirectUrl = waPhone ? ('https://wa.me/' + waPhone + '?text=' + encodeURIComponent(waMsg)) : '';

    return {
      ok: true,
      code: codeClean,
      status: 'ACTIVE',
      expiresOn: expStr,
      emailed: emailed,
      whatsappMessage: waMsg,
      waDirectUrl: waDirectUrl,
      monetization: readAiPollAndPassStats_(ss)
    };
  }
  throw new Error('Pass Code not found: ' + codeClean);
}


// ==================== v8.0 SERVER-ENFORCED PAID COUNSELLING PRO GATE ====================
function isCounsellingProAllowed_(adminPassOpt, aiPassOpt, deviceIdOpt) {
  const cfg = getAiConfigInternal_();
  if (!cfg.counsellingPaywall) return true;
  const expAdmin = getAdminPasscode_();
  if (expAdmin && adminPassOpt && String(adminPassOpt).trim() === expAdmin) return true;
  if (aiPassOpt && String(aiPassOpt).trim()) {
    const pv = validateAiPassInternal_(aiPassOpt, deviceIdOpt, false);
    if (pv && pv.ok) return true;
  }
  return false;
}

function getPaidCounsellingData(subjectKey, adminPassOpt, aiPassOpt, deviceIdOpt) {
  if (!isCounsellingProAllowed_(adminPassOpt, aiPassOpt, deviceIdOpt)) {
    return {
      ok: false,
      locked: true,
      reason: 'An active Pro Pass is required to access School-Wise Vacancies & Deep Counselling Intelligence.'
    };
  }
  const masterSs = getSpreadsheet_();
  const registry = readSubjectRegistry_(masterSs);
  const activeSubj = resolveLiveSubject_(registry, subjectKey);
  const bundle = loadSubjectBundle_(masterSs, activeSubj);
  return {
    ok: true,
    subjectKey: activeSubj.key,
    schoolVacancies: bundle.schoolVacancies || { headers: [], rows: [] },
    schoolVacanciesCount: (bundle.schoolVacancies && bundle.schoolVacancies.rows) ? bundle.schoolVacancies.rows.length : 0
  };
}


// ==================== v8.1 LIVE TRENDING SUBJECTS & PHASE-2 SCHEDULE ALERT SUBSCRIBERS ====================
function getTrendingSubjects_(registry) {
  const props = PropertiesService.getScriptProperties();
  let hits = {};
  try { hits = JSON.parse(props.getProperty('SUBJ_VIEWS_JSON') || '{}'); } catch (e) {}
  const live = (registry || []).filter(function(s) { return s.status === 'LIVE'; });
  const ranked = live.map(function(s) {
    return {
      key: s.key,
      name: s.name,
      icon: s.icon || '📘',
      level: s.level || 'XI–XII',
      hits: Number(hits[s.key] || 0)
    };
  }).sort(function(a, b) { return (b.hits - a.hits); });

  const hasTraffic = ranked.some(function(x) { return x.hits > 0; });
  if (hasTraffic) {
    return ranked.slice(0, 4);
  }
  const priority = ['education_pg', 'bengali_pg', 'physical_sci_910', 'life_sci_910', 'physics_pg'];
  const picked = [];
  priority.forEach(function(pk) {
    const f = ranked.find(function(x) { return x.key === pk; });
    if (f && picked.length < 4) picked.push(f);
  });
  return picked.length ? picked : ranked.slice(0, 4);
}

function ensureSubscribersSheet_(ss) {
  let sh = ss.getSheetByName(SUBSCRIBERS_SHEET);
  if (!sh) {
    sh = ss.insertSheet(SUBSCRIBERS_SHEET);
    const hdr = [['Timestamp', 'Email', 'Subject_Key', 'Subject_Name', 'Level', 'Roll_No', 'Status']];
    sh.getRange(1, 1, 1, hdr[0].length).setValues(hdr);
    sh.getRange(1, 1, 1, hdr[0].length).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function subscribeScheduleAlert(payload) {
  const p = payload || {};
  const email = String(p.email || '').trim().toLowerCase().slice(0, 90);
  const subjKey = String(p.subjectKey || '').trim().toLowerCase().slice(0, 40);
  const subjName = String(p.subjectName || subjKey || 'All Subjects').trim().slice(0, 80);
  const level = String(p.level || 'XI–XII').trim().slice(0, 16);
  const roll = String(p.roll || '').trim().replace(/[^0-9]/g, '').slice(0, 16);

  if (!email || email.indexOf('@') < 1 || email.indexOf('.') < 3) {
    throw new Error('Please enter a valid email address.');
  }

  const ss = getSpreadsheet_();
  const sh = ensureSubscribersSheet_(ss);
  const vals = sh.getDataRange().getValues();
  for (let i = 1; i < vals.length; i++) {
    if (String(vals[i][1] || '').trim().toLowerCase() === email && String(vals[i][2] || '').trim().toLowerCase() === subjKey) {
      return { ok: true, alreadySubscribed: true, message: 'You are already subscribed for ' + subjName + ' alerts!' };
    }
  }

  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const ts = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm');
  sh.appendRow([ts, email, subjKey, subjName, level, roll, 'ACTIVE']);
  return { ok: true, message: 'Subscribed! We will email you at ' + email + ' as soon as ' + subjName + ' schedule drops.' };
}

function readNoticeSubscribersStats_(ss) {
  const out = { total: 0, bySubject: {} };
  try {
    const sh = ss.getSheetByName(SUBSCRIBERS_SHEET);
    if (!sh || sh.getLastRow() < 2) return out;
    const vals = sh.getDataRange().getValues();
    for (let i = 1; i < vals.length; i++) {
      if (String(vals[i][6] || 'ACTIVE').toUpperCase() !== 'ACTIVE') continue;
      const sk = String(vals[i][2] || 'all').trim();
      const sn = String(vals[i][3] || sk).trim();
      out.total++;
      if (!out.bySubject[sk]) out.bySubject[sk] = { key: sk, name: sn, count: 0 };
      out.bySubject[sk].count++;
    }
  } catch (e) {}
  return out;
}

function adminBroadcastScheduleAlert(passcode, req) {
  verifyAdminPasscode_(passcode);
  const r = req || {};
  const targetSubjKey = String(r.subjectKey || 'ALL').trim().toLowerCase();
  const title = String(r.title || 'WBSSC 2nd SLST 2025 Schedule Update').trim().slice(0, 120);
  const bodyMsg = String(r.message || '').trim().slice(0, 1500);
  if (!bodyMsg) throw new Error('Please enter an alert message to send.');

  const ss = getSpreadsheet_();
  const sh = ss.getSheetByName(SUBSCRIBERS_SHEET);
  if (!sh || sh.getLastRow() < 2) throw new Error('No subscribers in Notice_Subscribers yet.');

  const vals = sh.getDataRange().getValues();
  const recipients = [];
  const seen = {};
  for (let i = 1; i < vals.length; i++) {
    if (String(vals[i][6] || 'ACTIVE').toUpperCase() !== 'ACTIVE') continue;
    const em = String(vals[i][1] || '').trim().toLowerCase();
    const sk = String(vals[i][2] || '').trim().toLowerCase();
    if (!em || seen[em]) continue;
    if (targetSubjKey !== 'all' && sk !== targetSubjKey && sk !== 'all') continue;
    seen[em] = true;
    recipients.push(em);
  }
  if (!recipients.length) throw new Error('No active subscribers matched that subject.');

  const quota = MailApp.getRemainingDailyQuota();
  const portalUrl = getWebAppUrl_();
  const batch = recipients.slice(0, Math.min(recipients.length, Math.max(0, quota - 2)));
  let sent = 0;
  const fullBody = bodyMsg + '\n\nOpen Portal: ' + (portalUrl || 'WBSSC 2nd SLST 2025 Portal') + '\n— Subhajit Das (WBSSC SLST 2025 Result Intelligence Portal)';
  batch.forEach(function(toEm) {
    try {
      MailApp.sendEmail({ to: toEm, subject: '[WBSSC SLST 2025] ' + title, body: fullBody });
      sent++;
    } catch (e) {}
  });
  return {
    ok: true,
    sent: sent,
    matched: recipients.length,
    remainingQuota: MailApp.getRemainingDailyQuota(),
    message: 'Sent alert to ' + sent + ' of ' + recipients.length + ' subscriber(s).'
  };
}


// ==================== v8.2 SHEET-POWERED IX-X LIVE INTERVIEW & VERIFICATION EXPERIENCE TRACKER ====================
const INTERVIEW_EXP_HEADERS_ = [
  'ID', 'Date', 'Level', 'Subject', 'Zone', 'Board_Info', 'Demo_Topic',
  'Own_Demo_Allowed', 'Demo_Duration', 'Total_Duration', 'Verification_Notes',
  'Questions_Asked', 'Board_Behavior', 'Source_Title', 'Source_URL', 'Status'
];

const DEFAULT_INTERVIEW_EXP_SEED_ = [["IX-001", "2026-12-08", "IX-X", "Bengali", "Southern Zone (Kolkata)", "দ্বিতীয়ার্ধ · ভেরিফিকেশন টেবিল নং ৫ · আন্তরিক প্যানেল", "অভিষেক (মেঘনাদবধ কাব্য — সরাসরি পাঠদান)", "Yes", "৪–৫ মিনিট (প্রথমে ২ মি. বলেও পুরো সময় দেন)", "১৩–১৪ মিনিট", "টেবিল নং ৫-এ কর্মীরা অত্যন্ত সহযোগিতাপূর্ণ। প্রার্থীরা বাইরে সারিবদ্ধ হয়ে টেবিল অনুযায়ী ভেতরে ঢুকেছেন। একবার লাইনে ঢুকলে জেরক্সের জন্য বাইরে বেরোনো যায় না — অভিভাবক বাইরে থেকে কপি দিতে পারেন অথবা একা এলে ইন্টারভিউ শেষে জমা দেওয়া যায়।", "পরিচিতি: নাম, এম.এ পাসের বছর, বিশ্ববিদ্যালয়, বর্তমান কাজ, স্পেশাল পেপার (মধ্যযুগ) | ডেমো (অভিষেক): ধাত্রী/ধাত্রীমাতার অর্থ কী; 'ছদ্মবেশে অম্বুরাশিসুতা'-য় দেবী লক্ষ্মী ছদ্মবেশ নিলেন কেন; মেঘনাদবধ কাব্যের নায়ক কে | ছন্দ ও বোর্ড-ওয়ার্ক: কবিতাটির ছন্দের নাম ও বৈশিষ্ট্য, বোর্ডে ২ লাইন লিখে হাতে-কলমে মাত্রা ও পর্বভাগ করে দেখানো; সনেটের বৈশিষ্ট্য ও বাংলা সনেট রচয়িতা | স্পেশাল পেপার (মধ্যযুগ): মধ্যযুগের প্রধান ছন্দ; মধ্যযুগের সময়সীমা; ভারতচন্দ্রের মৃত্যু (১৭৬০) দিয়েই কি মধ্যযুগের শেষ — সরাসরি 'হ্যাঁ বা না' বলে যুক্তি দিন; অষ্টাদশ শতকের সাহিত্যিক গুরুত্ব ও রচনা | বিশেষ প্রশ্ন: শাক্ত পদাবলী ও মঙ্গলকাব্য রচয়িতা মুসলিম কবিদের নাম | ব্যাকরণ: কোনো প্রশ্ন হয়নি।", "ভদ্র ও মনোযোগী — আনুষ্ঠানিক B.Ed. ভূমিকা বাদ দিয়ে সরাসরি বিষয়ে ঢোকার পরামর্শ দিয়েছেন", "BNGSAHITYA SIR (দক্ষিণ জোন কলকাতা — ৮ ডিসে বাস্তব অডিও)", "http://www.youtube.com/watch?v=sBMjgaWHu1k", "LIVE"], ["IX-002", "2026-12-08", "IX-X", "Bengali", "Western Zone (Bankura)", "৩ জন সদস্য · বোর্ড নং ৬ (শেষ প্রার্থী)", "কারক (নিজ পছন্দের ডেমো)", "Yes", "১.৫–২ মিনিট", "~৬–৮ মিনিট", "ইন্টিমেশন লেটার, আধার কার্ড, মাধ্যমিক অ্যাডমিট ও স্নাতকের তিন বছরের মার্কশিট-সার্টিফিকেট খুঁটিয়ে পুনঃযাচাইয়ের পর বোর্ড রুমের বাইরে বসানো হয়েছে।", "পরিচিতি: সংক্ষিপ্ত পরিচয় — স্নাতক ও স্নাতকোত্তর প্রতিষ্ঠান এবং বর্তমানে কী করছেন (কোনো জেলা প্রশ্ন হয়নি) | ব্যাকরণ: অধিকরণ কারক ও অপাদান কারকের পার্থক্য; কর্তৃ-কর্ম বাচ্য কী | মধ্যযুগের সাহিত্য: বৈষ্ণব পদাবলী কাকে বলে, প্রাক্-চৈতন্য ও উত্তর-চৈতন্য কবিদের নাম; শাক্ত পদাবলীর উদ্ভব কেন হলো | আধুনিক ও পাঠ্যবই-বহির্ভূত উপন্যাস: 'নীলকণ্ঠ পাখির খোঁজে' কার লেখা (অতীন বন্দ্যোপাধ্যায়); 'সেই সময়' উপন্যাসের লেখক কে (সুনীল গঙ্গোপাধ্যায়); রবীন্দ্রনাথের ৩টি উপন্যাসের নাম (গোরা, চতুরঙ্গ, ঘরে বাইরে) ও তাদের শ্রেণিবিভাগ (সামাজিক বনাম রাজনৈতিক) | সহপাঠী প্রশ্ন: পাঠ্যসূচির বাইরে কোনো উপন্যাস পড়েছেন কি?", "সহযোগিতাপূর্ণ ও বন্ধুত্বপূর্ণ, তবে উপস্থিত বুদ্ধি ও স্থিরতা যাচাইয়ে একাধিক সদস্য দ্রুত ফলো-আপ প্রশ্ন করেছেন", "BNGSAHITYA SIR (পশ্চিম জোন বাঁকুড়া বোর্ড ৬ — ৮ ডিসে)", "http://www.youtube.com/watch?v=ZZcJDrMXEQc", "LIVE"], ["IX-003", "2026-12-08", "IX-X", "Bengali & Life Science", "Northern & Western Zones", "৪–৫ জন সদস্য (উত্তর জোনে ৫ জন · মাঝখানের সদস্য বিষয় বিশেষজ্ঞ)", "সমাস, সন্ধি, সাহিত্য ও জীববিজ্ঞানের মূল অধ্যায়", "Yes", "৩–৪ মিনিট (কখনো ২–৩টি শব্দ লেখার পর থামিয়ে প্রশ্ন)", "৫–৬ মি. থেকে ১২–১৩ মি.", "OBC-NCL ও EWS সার্টিফিকেটের বৈধ বছর এবং B.Ed.-এর পাসের বছরের NCTE অনুমোদন (বিশেষত ভিনরাজ্যের কলেজের ক্ষেত্রে) কড়াভাবে যাচাই হয়েছে। কাগজ না থাকলেও রিজেক্ট করা হয়নি — জমা দেওয়ার জন্য নির্দিষ্ট দিন সময় মিলেছে।", "ডেমোর বাইরেও মূল বিষয়ের গভীর প্রশ্ন: সমাস পড়ালে কারক বা সন্ধি থেকে এবং জীবনবিজ্ঞানে একটি অধ্যায় পড়ালে সিলেবাসের অন্য মূল অধ্যায় থেকে কনসেপচুয়াল ক্রস-প্রশ্ন | নিজ জেলা পরিচিতি (বিশেষত উত্তর জোন/মুর্শিদাবাদ ও উত্তরবঙ্গ): জেলার ঐতিহাসিক/ভৌগোলিক স্থান, জেলার ২টি প্রধান নদীর নাম, বিজ্ঞান প্রার্থীদের জেলার খ্যাতনামা বিজ্ঞানী ও বাংলা প্রার্থীদের জেলার সাহিত্যিকদের নাম | সাম্প্রতিক ঘটনাবলি ও সরকারি শিক্ষামূলক প্রকল্প থেকেও মাঝেমধ্যে প্রশ্ন।", "চমকের চেয়ে স্বাভাবিক বোঝানোর দক্ষতাকেই গুরুত্ব দিচ্ছেন; ১–২টি উত্তর না পারলেও বোর্ড বিরক্ত হয় না", "SD BIO ও Pran Sir (উত্তর ও পশ্চিম জোন — ৮–৯ ডিসে সংকলন)", "http://www.youtube.com/watch?v=bD2J5AU6fiE", "LIVE"], ["IX-004", "2026-12-08", "IX-X", "Bengali", "Multi-Zone (incl. Eastern Zone)", "৪ জন সদস্য · ৪–৫ জন প্রথম দিনের প্রার্থীর প্রত্যক্ষ অভিজ্ঞতা", "আয় আরো বেঁধে বেঁধে থাকি / সমাস / কারক (পূর্ব জোনে ব্যাকরণ)", "Yes", "২–৫ মিনিট", "~৬–১২ মিনিট", "বোর্ড ভেদে ডেমো রীতি ভিন্ন: কোথাও শ্রেণি/তারিখ না লিখে সরাসরি কবিতা পড়াতে বলা হয়েছে, আবার কোথাও B.Ed. ফরম্যাটে বোর্ড এন্ট্রি দেখে 'আজকের পাঠ' লেখার পরই থামিয়ে প্রশ্ন শুরু হয়েছে।", "বন্দে মাতরম্: ৪ লাইন আবৃত্তি, কোন উপন্যাসের অন্তর্ভুক্ত (আনন্দমঠ) এবং গানটি আগে না উপন্যাসটি আগে লেখা | রবীন্দ্রসাহিত্য (স্পেশাল পেপার): রবীন্দ্রনাথের কোন উপন্যাস পড়েছেন, 'গোরা'-য় গোরার ধর্ম ও সংক্ষিপ্ত কাহিনি; কোন ছোটগল্প পড়েছেন; প্রথম প্রকাশিত কাব্যগ্রন্থ কী; গীতাঞ্জলির নোবেল, প্রকাশকাল ও গান/কবিতা সংখ্যা; প্রথম সার্থক ছোটগল্প কী ('ভিখারিণী' উত্তরে আত্মবিশ্বাস যাচাইয়ে পাল্টা প্রশ্ন); 'রবীন্দ্রজীবনী' কার লেখা | আধুনিক ও সমসাময়িক: 'সেই সময়' কার লেখা; বর্তমান সময়ের বাংলা সাহিত্যিক, সমসাময়িক নাট্যকার ও তাঁদের নাটক এবং বর্তমানে প্রকাশিত সাহিত্য পত্রিকার নাম; শরৎচন্দ্রের 'বড়দিদি' কোন ধরনের উপন্যাস ও বৈশিষ্ট্য | জেলা জিকে: নিজ জেলার বিখ্যাত নদী ও স্থান এবং তা কেন্দ্র করে রচিত সাহিত্য/উপন্যাস | ডেমো ও ব্যাকরণ ফলো-আপ: 'আয় আরো বেঁধে বেঁধে থাকি'-র প্রেক্ষাপট ও গভীর অর্থ; সমাস কয় প্রকার ও কারা শ্রেণিবিভাগ করেছেন; 'মৌমাছি' কোন সমাস ও কেন; অপাদান বনাম অধিকরণ কারক; প্রযোজক বনাম প্রযোজ্য কর্তা; মুখ্য বনাম গৌণ কর্ম।", "বন্ধুত্বপূর্ণ পরিবেশ — তবে ৪ জন সদস্য পালা করে দ্রুত প্রশ্ন করে মানসিক স্থিরতা যাচাই করেছেন", "শব্দসোপান – সুমন স্যার (৮ ডিসে মাল্টি-জোন ও পূর্ব জোন অভিজ্ঞতা)", "http://www.youtube.com/watch?v=PqCmIjQniaE", "LIVE"], ["IX-005", "2026-12-08", "IX-X", "Bengali", "Bankura, Malda & South-Eastern Zones", "বিশ্ববিদ্যালয়ের বিভাগীয় প্রধান/অধ্যাপক (CU, BU, গৌড়বঙ্গ, SKBU) ও কলেজ শিক্ষক", "বেশিরভাগই নিজ পছন্দ (খুব বিরল ক্ষেত্রে স্পেশাল পেপার অনুযায়ী পরিবর্তন)", "Mostly Yes", "~৩ মিনিট (বাঁকুড়ায় স্পষ্ট ৩ মি. বলা হয়েছে)", "~৭–১২ মিনিট", "টোকেন/রোল অনুযায়ী ধীরে ও নিখুঁত ভেরিফিকেশন। OBC-NCL ও EWS তারিখ মিলিয়ে দেখা হয়েছে। বাঁকুড়া, মালদা ও বারাসাতে পাসের বছরের B.Ed. অ্যাফিলিয়েশন/বোনাফাইড চাওয়া হয়েছে; বাকি থাকলে ৭–৮ দিন সময় মিলেছে। ইন্টিমেশন লেটারের ৩–৪ কপি জেরক্স অবশ্যই রাখুন।", "বিরল টপিক পরিবর্তন: রবীন্দ্রসাহিত্য/কথাসাহিত্য স্পেশাল পেপার নিয়ে সমাস ডেমো দিতে গেলে গল্প বা কবিতা পড়াতে বলা হয়েছে | ডেমো ক্রস-প্রশ্ন: কারক পড়াতে গিয়ে 'কৃ+অক' বলায় প্রত্যয়, নামপদ, ক্রিয়াপদ; কবিতা ডেমোতে নির্দিষ্ট শব্দের ব্যুৎপত্তি ('আবহমান'-এ উঠোনে ও মাচা; 'আফ্রিকা' ব্যাখ্যা; বিভূতিভূষণ বলতেই 'পথের পাঁচালী') | ব্যক্তিগত: প্রার্থীর নিজের নামের অর্থ (প্রায়ই জিজ্ঞাসা করা হচ্ছে), নিজ জেলা এবং কর্মরত শিক্ষকদের তুলনামূলক গভীর ব্যাখ্যামূলক প্রশ্ন।", "অভিভাবকসুলভ ও আন্তরিক অধ্যাপক প্যানেল — মুখস্থের চেয়ে ব্যাখ্যামূলক গভীরতা দেখেন", "Success Sutra Bangla (৮ ডিসে আন্তঃঅঞ্চল পর্যালোচনা)", "http://www.youtube.com/watch?v=52eKTvE3bRs", "LIVE"], ["IX-006", "2026-12-08", "IX-X", "Bengali", "Eastern (Burdwan), Western & Northern Zones", "আন্তঃঅঞ্চল রিপোর্ট (পশ্চিমাঞ্চলে প্রথম দিন রাত পর্যন্ত ইন্টারভিউ; উত্তরাঞ্চল মসৃণ)", "বিষয়ভিত্তিক ডেমো + সরকারি প্রকল্প ও সাম্প্রতিক প্রশ্ন", "Yes", "বোর্ড অনুযায়ী ২–৫ মিনিট", "গড় ৫–৭ মি. (কোথাও ১৭–২০ মি.)", "পূর্ব জোন (বর্ধমান)-এ B.Ed. মার্কশিট/সার্টিফিকেট, বোনাফাইড ও NCTE কপির পাশাপাশি University Affiliation Continuation Letter-ও গৃহীত হয়েছে। বেসরকারি/ভিনরাজ্যের B.Ed. ও PG-তে কড়া নজর থাকলেও কাউকে বাতিল করা হয়নি — ১৬/১৮/২০ ডিসেম্বর পর্যন্ত সময় দেওয়া হয়েছে।", "সময়কাল: বেশিরভাগ বোর্ডে ৫–৭ মিনিট, তবে কিছু বোর্ডে ১৭–২০ মিনিট দীর্ঘ প্রশ্নোত্তর চলেছে | পাঠ্যবইয়ের বাইরে ও সাম্প্রতিক: পশ্চিমবঙ্গ ও কেন্দ্রীয় সরকারি প্রকল্প (সারথি, কন্যারত্ন, অন্নপূর্ণা যোজনা, ভগিনী নিবেদিতা, ভরসা) ও সাম্প্রতিক ঘটনাবলি থেকে একাধিক প্রশ্ন | বর্ধমানে অ্যাফিলিয়েশন প্রমাণে ইউনিভার্সিটির কন্টিনিউয়েশন লেটার গ্রহণযোগ্য হয়েছে।", "ন্যায্য ও ইতিবাচক — নথি বাকি থাকার কারণে ইন্টারভিউ বা ডেমোতে কোনো বিরূপ প্রভাব পড়েনি", "Pran Sir (বর্ধমান, পশ্চিম ও উত্তর জোন — ভেরিফিকেশন ও ইন্টারভিউ আপডেট)", "http://www.youtube.com/watch?v=QIJFryZoTDY", "LIVE"], ["IX-007", "2026-12-08", "IX-X", "Bengali", "Northern Zone (Malda)", "৫ জন সদস্য · প্রথমার্ধ (সিরিয়াল নং ৩ · মাঝখানের চেয়ারম্যান মূল প্রশ্ন করেন)", "সমাস (B.Ed. লেসন ফরম্যাট অনুযায়ী)", "Yes", "ভূমিকা ও বোর্ড উদাহরণের পরই থামানো (~১.৫–২ মি.)", "৩–৪ মি. (আগের প্রার্থীর ~১৫ মি.)", "বাইরে অত্যন্ত কড়া ভেরিফিকেশন (OBC-NCL ও EWS খুঁটিয়ে দেখা হয়েছে)। বোর্ড রুমের ভেতরে কোনো নথি দেখতে চাওয়া হয়নি।", "পরিচিতি: নিজের পরিচয়, বাড়ি (তুফানগঞ্জ, কোচবিহার) ও বর্তমান কাজ | ডেমো (B.Ed. ফরম্যাট): ভূমিকা → আজকের পাঠ → বোর্ডে সমাসের উদাহরণ দেখেই থামানো হয়েছে | ব্যাকরণ: ডেমো থেকে মাত্র ১টি প্রশ্ন ('রাজর্ষি' কোন সমাস), এরপর ধ্বনিপরিবর্তন থেকে অপিনিহিতি বনাম অভিশ্রুতি | জেলা জিকে ও ঐতিহ্য: কোচবিহারের রাজসভার সাহিত্য/সাহিত্যিক ও কোচবিহারের বৃহত্তম নদী | পাঠাভ্যাস ও কাউন্টার প্রশ্ন: প্রিয় ধারা (নাটক ও ছোটগল্প) → রবীন্দ্রনাথ ও শরৎচন্দ্রের গল্প বলতেই রবীন্দ্র-ছোটগল্পের সমালোচনামূলক গ্রন্থের লেখকদের নাম জিজ্ঞাসা।", "অত্যন্ত মিষ্টভাষী ও স্নেহশীল — ৩–৪ মিনিটেই চেয়ারম্যান বলেছেন 'আপনার পড়ানোর মান আমরা বুঝে গেছি'; বিনীতভাবে 'জানা নেই স্যার' বলায় ইতিবাচক সাড়া মিলেছে", "BNGSAHITYA SIR (উত্তর জোন মালদা — ফ্রেশার প্রার্থীর অডিও)", "http://www.youtube.com/watch?v=_FgZeWKLg7k", "LIVE"], ["IX-008", "2026-12-11", "IX-X", "Life Science", "All 5 Regional Zones", "৩–৫ জন সদস্য · জীবনবিজ্ঞান প্রথম রাউন্ড শুরু (১১–২৩ ডিসেম্বর)", "সালোকসংশ্লেষ / মাইটোসিস / ব্যাপন-অভিস্রবণ / নিউরন", "Yes", "২–৫ মিনিট (হোয়াইটবোর্ড ও মার্কার পেন)", "৭–১২ মিনিট", "ইন্টিমেশন, আধার, মাধ্যমিক অ্যাডমিট, স্নাতকের ৩ বছরের মার্কশিট, ০৪ ডিসেম্বরের নাগরিকত্ব হলফনামা, EWS (০১.০৪–১২.০৮.২০২৫), OBC-NCL (১৮.০৫.২০২৬+) এবং পাসের বছরের B.Ed. NCTE ও বোনাফাইড যাচাই চলছে।", "মূল জীববিজ্ঞান ও চিত্র: হোয়াইটবোর্ডে পরিষ্কার চিহ্নিত চিত্র (ক্লোরোপ্লাস্ট/মাইটোসিস/নিউরন); ফোটোলাইসিস ও হিল বিক্রিয়া; উদ্ভিদ ও প্রাণী সাইটোকাইনেসিস; ব্যাপন বনাম অভিস্রবণ; ফুসফুসীয় শিরার ব্যতিক্রম; উজ্জ্বল আলো থেকে অন্ধকারে চোখে না দেখার কারণ (আইরিস ও রোডোপসিন); কচুরিপানার অঙ্গজ জনন (অফসেট); মেসেলসন-স্টাল 5'→3' DNA প্রতিলিপিকরণ | ডিসেম্বর ২০২৬ সরকারি প্রকল্প ও গ্রামীণ ছাত্রছাত্রীদের পড়ানোর কৌশল।", "কনসেপ্ট-কেন্দ্রিক ও আন্তরিক — ৪৫° কোণে দাঁড়িয়ে নীরবে বোর্ডে এঁকে তারপর সহজ উদাহরণে বোঝানোয় ভালো নম্বর মিলছে", "WBSSC SLST ১২ ডিসে মাল্টি-জোন জীবনবিজ্ঞান সংকলন", "https://westbengalssc.com", "LIVE"], ["IX-009", "2026-12-09", "IX-X", "Bengali", "Western Zone (2nd Shift)", "৪ জন সদস্য · অত্যন্ত ঘরোয়া ও আন্তরিক পরিবেশ · ভেরিফিকেশন টেবিল নং ৭", "সমাস (সরাসরি হোয়াইটবোর্ডে)", "Yes", "৪–৪.৫ মিনিট", "~৮–১০ মিনিট", "ভেরিফিকেশন টেবিল নং ৭-এ পাসের বছরের B.Ed. NCTE ও অ্যাফিলিয়েশন প্রমাণ না থাকায় কোনো বাধা দেওয়া হয়নি — ২০শে ডিসেম্বরের মধ্যে জমা দেওয়ার শর্তে লিখিত মুচলেকা (Undertaking) নিয়ে নিশ্চিন্তে ইন্টারভিউ দেওয়ার সুযোগ দেওয়া হয়েছে।", "পরিচিতি: বাড়ি কোথায় (মেদিনীপুর নিয়ে ঘরোয়া আলাপ ও প্রার্থীর নামের অর্থ সংক্রান্ত প্রশ্ন) | স্পেশাল পেপার (মধ্যযুগ): পূর্বরাগের কয়টি পর্যায় ও আনুষঙ্গিক প্রশ্ন; মঙ্গলকাব্যের নামকরণ-রীতি বহনকারী আধুনিক কাব্য কী ('সারদামঙ্গল'); ভাবসম্মেলনের ১০টি দশা; মাথুর কী; প্রেমবৈচিত্র্য ও আক্ষেপানুরাগের পার্থক্য | সমাস ডেমো ফলো-আপ: বোর্ডে সমাসের অর্থ 'সংক্ষেপ' লেখায় তার সঠিক বানান জিজ্ঞাসা | রবীন্দ্র-নাটক ও উপন্যাস: রবীন্দ্রনাথের কোন কোন নাটক পড়েছেন ('রক্তকরবী', 'মুক্তধারা'); 'রক্তকরবী'-র ২টি অপ্রধান চরিত্রের নাম; রবীন্দ্রনাথের আরও কয়েকটি নাটকের নাম; 'তুঙ্গভদ্রার তীরে' উপন্যাসের লেখক কে (শরদিন্দু বন্দ্যোপাধ্যায়)।", "খুবই উষ্ণ ও ঘরোয়া — সরাসরি হোয়াইটবোর্ডে সহজভাবে বোঝানোকেই প্রশংসা করেছেন", "BNGSAHITYA SIR (পশ্চিম জোন ২য় শিফট — ৮–৯ ডিসে)", "https://westbengalssc.com", "LIVE"], ["IX-010", "2026-12-09", "IX-X", "Bengali", "South-Eastern Zone (Barasat)", "৩ জন সদস্য (২ পুরুষ, ১ মহিলা) · বোর্ড নং ২ (প্রথমার্ধ)", "অভিষেক (বোর্ডে হেডার ছাড়াই সরাসরি পাঠদান)", "Yes", "~১.৫ মিনিট", "৬–৭ মিনিট", "বারাসাত জোনে ভেরিফিকেশনে পাসের বছরের B.Ed. NCTE অনুমোদনের পাশাপাশি B.Ed. College Leaving / Bonafide Certificate-ও কড়াভাবে চাওয়া হয়েছে।", "পরিচিতি ও প্রস্তুতি: নাম, কোন কোন ডেমো টপিক তৈরি করেছেন ('অভিষেক', 'অস্ত্রের বিরুদ্ধে গান', 'আবহমান' ও ব্যাকরণ); কোন কলেজ থেকে B.Ed. করেছেন; বাড়ি কোথায় ও রেগুলার ছাত্র হিসেবে M.A. করেছেন কিনা | B.Ed. মেথড ও শিক্ষাবিজ্ঞান: মাধ্যমিক থেকে স্নাতক পর্যন্ত যা পড়েননি, B.Ed. মেথড পেপার থেকে নতুন কী শিখেছেন (আরোহী, অবরোহী ও সূত্র পদ্ধতি); ব্যাকরণের উদাহরণসহ আরোহী পদ্ধতি (Inductive Method) ব্যাখ্যা; স্কিমা (Schema) কী; বৌদ্ধিক বিকাশ (Cognitive Development) বলতে কী বোঝেন | অভিষেক / মেঘনাদবধ ফলো-আপ: মেঘনাদবধ কাব্যের একই বছরে (১৮৬১) প্রকাশিত মধুসূদনের বিখ্যাত নাটক কী ('কৃষ্ণকুমারী'); তাঁর শেষ/অসম্পূর্ণ নাটক ('মায়াকানন'); দুটি প্রহসন ('বুড়ো শালিকের ঘাড়ে রোঁ' ও 'একেই কি বলে সভ্যতা') এবং এগুলি অন্যান্য বাংলা প্রহসনের চেয়ে শ্রেষ্ঠ কেন — স্বতন্ত্র বৈশিষ্ট্য ব্যাখ্যা।", "পেশাদার ও মার্জিত — অল্প সময়ে B.Ed. প্রয়োগজ্ঞান ও সাহিত্য-বিশ্লেষণ ক্ষমতা যাচাই করেছেন", "BNGSAHITYA SIR (দক্ষিণ-পূর্ব জোন বারাসাত বোর্ড ২ — ৯ ডিসে)", "https://westbengalssc.com", "LIVE"], ["IX-011", "2026-12-11", "IX-X", "Life Science", "Southern Zone (Kolkata)", "৩ জন মহিলা সদস্য · হোয়াইটবোর্ড ও মার্কার · ৪-মিনিটের কড়া অ্যালার্ম টাইমার", "সালোকসংশ্লেষের আলোক দশা (সহপাঠী: চলন-গমন, নিউরন, জীববৈচিত্র্য)", "Yes", "২–৫ মিনিট (৪-মি. অ্যালার্ম টাইমার)", "<১০ মিনিট", "কলকাতা সাউদার্ন জোনে লাইফ সায়েন্স ১ম দিনের (১১ ডিসে) ভেরিফিকেশন মসৃণ। প্রতিটি কেন্দ্রে চকের বদলে হোয়াইটবোর্ড ও মার্কার পেন। এক সদস্য বোটানি ডিগ্রি দেখে সালোকসংশ্লেষ বললেও আরেকজন নিজস্ব প্রস্তুত টপিক ('আলোক দশা') পড়াতে দেন। দু-একটি বোর্ডে 'জীববৈচিত্র্য' (Biodiversity)-এর মতো অধ্যায়ও নির্ধারণ করে দেওয়া হয়েছে।", "মৌমিতা (M.Sc. বোটানি, B.Ed., শিক্ষিকা): কোনো দীর্ঘ ভূমিকা নয় — সংক্ষেপে নাম, শিক্ষাগত যোগ্যতা ও বর্তমান কাজ | আলোক দশা ডেমো ফলো-আপ: 'রান্নাঘর' উপমায় সালোকসংশ্লেষকে ছাত্রদের কাছে কীভাবে আকর্ষণীয় করবেন; জলের আলোক-বিশ্লেষণে (Photolysis) কোন মৌল যুক্ত (Mn–Cl কমপ্লেক্স); লাল ও নীল আলোয় রঞ্জকের শোষণ বর্ণালি; এমারসন প্রভাব (Emerson Effect); সব সবুজ গাছে ক্লোরোফিল থাকা সত্ত্বেও কলা পাতা ও গাঢ় সবুজ পাতার রঙের পার্থক্য হয় কেন | শারীরবিদ্যা: অ্যান্টিবডির গঠন; ADH হরমোনের উৎস, কাজ ও অপর নাম (ভ্যাসোপ্রেসিন) | একই দিনের সহপাঠীদের প্রশ্ন: চলন-গমন ডেমোতে গমনশীল উচ্চতর উদ্ভিদের উদাহরণ (আমাজনের 'ওয়াকিং পাম' / Socratea exorrhiza); নিউরন ডেমোতে সল্টেটরি কন্ডাকশন, একমেরু/দ্বিমেরু/বহুমেরু নিউরনের পার্থক্য ও মানব স্মৃতি/মেমোরি সেল কীভাবে কাজ করে।", "সময়নিষ্ঠ ও কনসেপ্ট-কেন্দ্রিক — চিত্র আঁকার মাঝপথেও থামিয়ে গভীর কনসেপচুয়াল প্রশ্ন করেছেন", "PREPARATIONSP (দক্ষিণ জোন কলকাতা — ১১ ডিসে লাইফ সায়েন্স ১ম দিন)", "https://westbengalssc.com", "LIVE"], ["IX-012", "2026-12-11", "IX-X", "Bengali", "Western Zone (Bankura)", "সহযোগিতাপূর্ণ প্যানেল · রিপোর্টিং সকাল ১০টা, ভেরিফিকেশন ১১টা", "আয় আরো বেঁধে বেঁধে থাকি (সতর্কতা: অতিরিক্ত ব্যবহৃত বলে কিছু বোর্ড বদলেছে)", "Mostly Yes (৪–৫টি ব্যাকআপ রাখুন)", "৩–৪ মিনিট", "১০–১২ মিনিট", "B.Ed. কলেজের একটি নথি বাকি থাকায় ১০ দিনের লিখিত মুচলেকা (Undertaking) নিয়ে ইন্টারভিউ নেওয়া হয়েছে।", "সংক্ষিপ্ত পরিচিতি | কবিতা ডেমো ফলো-আপ: কবি শঙ্খ ঘোষের পেশা কী ছিল ও কোন বিষয় পড়াতেন; কবিরা ছাড়া আর কারা সামাজিক প্রতিবাদ করেন; শঙ্খ ঘোষের কাব্যতত্ত্ব/কবিতা-বিষয়ক গ্রন্থের নাম; 'কবিতার মুহূর্ত' কার লেখা (শঙ্খ ঘোষ) | স্পেশাল পেপার (লোকসাহিত্য): বিষয় বিশেষজ্ঞ ও মহিলা সদস্য মিলে লোকসাহিত্য থেকে ৪–৫টি গভীর প্রশ্ন | সাম্প্রতিক বিষয় থেকে ১টি প্রশ্ন | বাঁকুড়ার সহপাঠীদের জরুরি সতর্কতা: কিছু বোর্ড নাটকীয় B.Ed. অভিনয় ('আমরা কি আপনার ছাত্র?') অপছন্দ করেছে এবং অনেকেই একই কবিতা বলায় 'আয় আরো বেঁধে বেঁধে থাকি' বদলে অন্য টপিক দিতে বলেছে।", "অত্যন্ত মনোযোগী ও সহায়ক — প্রার্থী একটু থেমে গেলে নিজেরাই ক্লু দিয়ে সাহায্য করেছেন, তবে স্বাভাবিক বাচনভঙ্গি পছন্দ করেন", "শব্দসোপান – সুমন স্যার (পশ্চিম জোন বাঁকুড়া — ১১ ডিসে)", "https://westbengalssc.com", "LIVE"], ["IX-013", "2026-12-12", "IX-X", "Life Science", "Southern Zone (Kolkata) & South-Eastern Zone (Barasat)", "৪ জন সদস্য (সাউদার্ন বোর্ড ১: ১ পুরুষ, ৩ মহিলা) ও বারাসাত দ্বিতীয়ার্ধ · ৪-মিনিট কড়া টাইমার", "কোষচক্র / অসম্পূর্ণ প্রকটতা / প্রতিবর্ত পথ / মানব হৃৎপিণ্ড (আগের প্রার্থীর আঁকা ছবি থেকে!)", "Mostly Yes (বারাসাতে আগের প্রার্থীর বোর্ড-চিত্র)", "৪ মিনিট (কড়া অ্যালার্ম টাইমার · হেডার ছাড়া সরাসরি পাঠদান)", "~৭–১৫ মিনিট", "১২ ডিসেম্বরে সাউদার্ন (সাউদার্ন অ্যাভিনিউ, কলকাতা) ও বারাসাত জোনে ইন্টিমেশন লেটারের ২ কপি (১টি এন্ট্রি/ভেরিফিকেশনে জমা), নির্দিষ্ট ক্রমে স্ব-প্রত্যয়িত নথির সেট এবং প্রযোজ্য ক্ষেত্রে পুরোনো ও নতুন পুনর্নবীকৃত (Revalidated) সব OBC সার্টিফিকেট চাওয়া হয়েছে। বারাসাতে B.Ed. NCTE কপি কোনো বাড়তি বোনাফাইড/অ্যাফিলিয়েশন জটিলতা ছাড়াই মসৃণভাবে গৃহীত হয়েছে।", "সাউদার্ন বোর্ড ১ (প্রার্থী ১ · ডেমো: কোষচক্র): G0 দশা কী; মেটাফেজ ও মাইটোসিস ব্যাখ্যা; সিলেবাসের বাইরে থেকে অন্ধবিন্দু (Blind Spot) প্রশ্ন | প্রার্থী ২ (ডেমো: অসম্পূর্ণ প্রকটতা): মেন্ডেলের পৃথকীভবন সূত্র ও স্বাধীন বিন্যাস সূত্র; ৮–৯টি দ্রুত ক্রস-প্রশ্ন — ইমাস্কুলেশন (Emasculation), যকৃতের ফ্যাগোসাইটিক কোষের নাম (কুফার কোষ / Kupffer cells) ও তার কাজ | সহপাঠী (ডেমো: প্রতিবর্ত পথ): ৫ম করোটিক স্নায়ুর নাম (ট্রাইজেমিনাল স্নায়ু); কেন্দ্রীয় বনাম প্রান্তীয় স্নায়ুতন্ত্র, সমবেদী বনাম পরাসমবেদী স্নায়ু এবং প্রতিবর্ত ক্রিয়া বনাম প্রতিবর্ত পথের পার্থক্য | ১২ ডিসে একাধিক প্রার্থীকে পুনরাবৃত্তি প্রশ্ন: ভিটামিনের শ্রেণিবিভাগ ও প্রতিটি ভিটামিনের রাসায়নিক নাম | বারাসাত ২য় অর্ধ (গুরুত্বপূর্ণ অভিজ্ঞতা): নিজস্ব প্রস্তুত টপিক (জীববৈচিত্র্য/পরাগযোগ)-এর বদলে আগের প্রার্থীর হোয়াইটবোর্ডে এঁকে যাওয়া মানব হৃৎপিণ্ডের ছবি দেখিয়ে সংবহন তন্ত্র পড়াতে বলা হয় (তাই উদ্ভিদবিদ্যা, প্রাণিবিদ্যা ও শারীরবিদ্যা — তিন শাখা থেকেই অন্তত ১টি করে ব্যাকআপ রাখুন)।", "সহযোগিতাপূর্ণ ও সরাসরি — আনুষ্ঠানিক আত্মপরিচয় বাদ দিয়ে শুধু PG/B.Ed. পাসের বছর জেনে সরাসরি ডেমোতে গেছেন", "PREPARATIONSP (দক্ষিণ জোন কলকাতা ও বারাসাত — ১২ ডিসে লাইফ সায়েন্স)", "https://westbengalssc.com", "LIVE"], ["IX-014", "2026-12-12", "IX-X", "Life Science", "Southern Zone (Kolkata)", "৪ জন সদস্য (৩ মহিলা, ১ পুরুষ) · টেবিলে পাঠ্যবই · সকাল ৯টায় এন্ট্রি, দুপুর ১২টায় ইন্টারভিউ", "রেচন তন্ত্র ও নেফ্রন (বৃক্ক, গবিনী, মূত্রাশয়, মূত্রনালী, বোম্যানস ক্যাপসুল, গ্লোমেরুলাস)", "Yes", "৪ মিনিট (কড়া অ্যালার্ম টাইমার)", "৭–৮ মিনিট (আগের প্রার্থীদের ১৫–২০ মি.)", "সকাল ৯টায় প্রবেশ এবং দুপুর ১২টার দিকে ইন্টারভিউ। কোনো পেডাগজি বা শর্তসাপেক্ষ (Conditional) প্রশ্ন করা হয়নি; শুধুমাত্র ৭টি সুনির্দিষ্ট বিষয়ভিত্তিক প্রশ্নের নির্ভুল উত্তর দেওয়ায় ৭–৮ মিনিটেই বোর্ড সন্তুষ্ট হয়ে ইন্টারভিউ শেষ করে।", "পরিচিতি: সংক্ষিপ্ত আত্মপরিচয়, শিক্ষাগত যোগ্যতা এবং বর্তমান কাজ (প্রাইভেট টিউশন) | নেফ্রন ডেমো ফলো-আপ: (১) পোডোসাইট (Podocyte) কী; (২) JGA-এর কথা শুনেছেন কি — এর পূর্ণরূপ (Juxtaglomerular Apparatus) ও বিস্তারিত ব্যাখ্যা | মূল জীববিজ্ঞান থেকে ৫টি দ্রুত প্রশ্ন: (৩) ইন-সিটু (In-situ) ও এক্স-সিটু (Ex-situ) সংরক্ষণের পার্থক্য; (৪) সাইন্যাপস (Synapse) ও সাইন্যাপসিস (Synapsis)-এর পার্থক্য; (৫) রেনিন (Renin) ও রেন্নিন (Rennin)-এর পার্থক্য; (৬) ভ্যাসোপ্রেসিন (ADH) হরমোনের কাজ কী; (৭) রেচন প্রক্রিয়ায় অ্যালডোস্টেরন (Aldosterone)-এর কোনো ভূমিকা আছে কি (বৃক্কীয় নালিকা থেকে সোডিয়াম আয়ন পুনঃশোষণ)।", "পেশাদার, সুনির্দিষ্ট ও বিষয়-কেন্দ্রিক — ৭টি প্রশ্নের স্পষ্ট ও নির্ভুল উত্তরে দ্রুত ইন্টারভিউ সমাপ্ত (সময় কম মানেই খারাপ নয়)", "JOYDEEP'S BIOLOGY (দক্ষিণ জোন কলকাতা — ১২ ডিসে প্রত্যক্ষ অভিজ্ঞতা)", "https://westbengalssc.com", "LIVE"], ["IX-015", "2026-12-14", "IX-X", "Life Science", "Multi-Zone (Southern, Western, Barasat & Eastern)", "৫টি বোর্ড (প্রতি বোর্ডে ~২০–২২ জন) · রোল নয়, ভেরিফিকেশন টোকেন নম্বর অনুযায়ী ডাক", "ম্যালেরিয়া / অ্যাড্রিনাল গ্রন্থি / DNA গঠন / মাইটোকন্ড্রিয়া / ইকোলজি", "Yes", "২–৪ মিনিট (কখনো শুরুতেই থামিয়ে ভাইভা)", "কর্মরত ৫–৭ মি. · ফ্রেশার ১০–১৫ মি. (সর্বোচ্চ ২০ মি.)", "পশ্চিমাঞ্চলে দু-দিন ২য় শিফট রাত ৮টা পর্যন্ত চলেছে। টোকেন নম্বর অনুযায়ী ডাক পড়ছে। জরুরি সতর্কতা: বারাসাতে প্রাণিবিদ্যা (Zoology) স্নাতকদের সম্পূর্ণ উদ্ভিদবিদ্যা (Botany) এবং পূর্ব জোনে বোটানি স্নাতকদের জুলজি থেকে প্রশ্ন করা হয়েছে!", "সাউদার্ন জোন: অস্থির গঠন, অস্থিসন্ধি, পেশি সংকোচন, T-tubule, DNA কেন অ্যান্টিপ্যারালাল, গ্লাইকোলাইসিসের বিকল্প পথ | ওয়েস্টার্ন জোন (ম্যালেরিয়া): শুধু স্ত্রী অ্যানোফিলিস মশা নয় — মানবদেহে জীবাণুর দশা ও কোন দশায় মানুষ থেকে মশায় সংক্রমণ হয় | বারাসাত বোর্ড ৩ (অ্যাড্রিনাল গ্রন্থি): অ্যাড্রিনালিন/নর-অ্যাড্রিনালিন থেকে সরাসরি এনজাইম কাইনেটিক্স ও মাইকেলিস-মেন্টেন সমীকরণ (Michaelis–Menten equation) | বারাসাত (DNA গঠন): ডাবল-হেলিক্সের গভীর প্রশ্ন | অন্যান্য: স্ফ্যাগনাম (Sphagnum)-এর অর্থনৈতিক গুরুত্ব ও বিশেষ নাম; জগদীশচন্দ্র বসুর আবিষ্কৃত যন্ত্র; ব্রায়োফাইটা ও টেরিডোফাইটার পার্থক্য এবং 'Bryo' ও 'Pterido' শব্দের ব্যুৎপত্তি।", "ক্রস-ব্রাঞ্চ কনসেপ্ট যাচাইয়ে জোর — ফিজিক্যাল সায়েন্স প্রার্থীরাও পদার্থবিদ্যা ও রসায়ন দুই শাখাই সমানভাবে তৈরি রাখুন", "Subhayan Chandraa (১৪ ডিসে মাল্টি-জোন লাইফ সায়েন্স)", "https://westbengalssc.com", "LIVE"], ["IX-016", "2026-12-17", "IX-X", "Physical Science", "Southern Zone (Kolkata, 2nd Half)", "৪ জন সদস্য · বোর্ড নং ৪ (১:৩০ শিফট · কিউ নং ১৪) · রসায়ন ও পদার্থবিদ্যা বিশেষজ্ঞ", "সমাবয়বতা (Isomerism — শ্রেণি X · নির্বিঘ্ন পাঠদান)", "Yes", "~৩ মিনিট", "~৫–৭ মি. (আগের প্রার্থীদের ১৫–২০ মি.)", "ইন্টিমেশন লেটারের ২ কপি ও ১ সেট নথি চাওয়া হয়েছে; পাসের বছরের B.Ed. NCTE অনুমোদন মসৃণভাবে গৃহীত হয়েছে।", "পরিচিতি: B.Sc. ও M.Sc. কোথা থেকে করেছেন | সমাবয়বতা ফলো-আপ: স্টেরিও-আইসোমেরিজমে D-ল্যাকটিক অ্যাসিড ও L-ল্যাকটিক অ্যাসিডের ভৌত/রাসায়নিক পার্থক্য (সমতল সমবর্তিত আলোর ঘূর্ণন); এনানশিওমার (Enantiomer) ও ডায়াস্টেরিওমার (Diastereomer)-এর সংজ্ঞা | অজৈব রসায়ন: পর্যায় সারণিতে বাঁ থেকে ডানে গেলে নাইট্রোজেন ও অক্সিজেনের মধ্যে কার ইলেকট্রন আসক্তি (Electron Affinity) বেশি ও কেন (অর্ধপূর্ণ p-অরবিটাল) | পদার্থবিদ্যা: আদর্শ গ্যাস সমীকরণ PV = nRT থেকে বাস্তব গ্যাস সমীকরণ (ভ্যান ডার ওয়ালস সমীকরণ — চাপ ও আয়তন সংশোধনসহ); একটি পাথর খাড়া উপরের দিকে ছুড়লে তার স্থিতিশক্তির (Potential Energy) কী পরিবর্তন হয় | ১৮ ডিসে সহপাঠীদের প্রশ্ন: আলোর প্রতিসরণে লম্ব আপতন (স্নেলের সূত্র ছাড়া আলোর ধর্ম দিয়ে ব্যাখ্যা); হেবার পদ্ধতিতে (Haber Process) উষ্ণতা ও অনুঘটক।", "অত্যন্ত সহযোগিতাপূর্ণ — কম সময়ে মূল কনসেপ্ট যাচাই করেছেন", "PB CHEMISTRY Class (দক্ষিণ জোন কলকাতা বোর্ড ৪ — ১৭ ডিসে)", "https://westbengalssc.com", "LIVE"], ["IX-017", "2026-12-18", "IX-X", "Physical Science", "Southern Zone (Ballygunge, Kolkata, 1st Half)", "৪ জন সদস্য · বোর্ড নং ১ (সকাল ৯:৩০ · ৫ বোর্ড, ~২০ জন/বোর্ড)", "কার্য, ক্ষমতা ও শক্তি (Work — আরোহী পদ্ধতিতে পাঠদান)", "Yes", "~৩ মিনিট", "~১০–১২ মিনিট", "বালিগঞ্জে ইন্টিমেশন লেটারের ২ কপি, পূরণ করা অ্যাপ্লিকেশন ফর্মের ১ কপি, B.Ed.-এর ৪টি সেমিস্টারের মার্কশিট এবং অফলাইন স্বাক্ষরিত B.Ed. বোনাফাইড + পাসের বছরের NCTE কপি চাওয়া হয়েছে (রামকৃষ্ণ মিশন B.Ed. প্রার্থীদের বাড়তি যাচাই লাগেনি)।", "সংক্ষিপ্ত পরিচিতি (~৩০–৪০ সে.): গ্র্যাজুয়েশন, বিষয় (ফিজিক্স) ও বর্তমান কাজ | কার্য ও বল: কোনো বস্তুকে ঠেলা (Pushing) না টানা (Pulling) কোনটি সহজ ও কেন (বোর্ডে বলের উপাংশ বিশ্লেষণ) | সাম্প্রতিক ঘটনা থেকে জৈব রসায়ন: সম্প্রতি আসানসোলে ভয়াবহ গ্যাস দুর্ঘটনায় কোন গ্যাস ছিল (মিথেন, CH₄)? মিথেনের গঠন আঁকুন, প্রকৃতি ও বন্ধন কোণ (109°28') বলুন | জল (H₂O, ~104.5°) ও অ্যামোনিয়ার (NH₃) বন্ধন কোণ কত এবং ৯০° হয় না কেন (নিঃসঙ্গ ইলেকট্রন জোড় বিকর্ষণ / Lone-pair repulsion)? মিথেন, জল ও অ্যামোনিয়ার মধ্যে কারা হাইড্রোজেন বন্ধন গঠন করে | আলোকবিজ্ঞান ও তড়িৎ: LED-এর পূর্ণরূপ; আকাশ হলুদ বা সবুজ না হয়ে নীল দেখায় কেন; বাড়ির ইলেকট্রিক বাল্ব কেনার সময় কী কী রেটিং দেখি (ওয়াট/ক্ষমতা, বিভবপ্রভেদ) | ইলেকট্রনিক্স: ট্রানজিস্টারে ব্যবহৃত জার্মেনিয়াম ও সিলিকন পরিবাহী না অর্ধপরিবাহী এবং অর্ধপরিবাহীর সংজ্ঞা (উষ্ণতা বাড়লে পরিবাহিতা বাড়ে) | শেষে: লিখিত পরীক্ষায় কত নম্বর পেয়েছেন।", "সময়নিষ্ঠ ও প্র্যাকটিক্যাল — সাম্প্রতিক খবর (আসানসোল মিথেন) থেকে সরাসরি রসায়নে ঢুকেছেন", "PB CHEMISTRY Class (দক্ষিণ জোন বালিগঞ্জ বোর্ড ১ — ১৮ ডিসে)", "https://westbengalssc.com", "LIVE"], ["IX-018", "2026-12-18", "IX-X", "Physical Science", "South-Eastern Zone (Barasat, 2nd Half)", "৪ জন সদস্য · বোর্ড নং ৪ (১:৩০ শিফট · কিউ নং ~১০) · আন্তরিক পরিবেশ", "শব্দ তরঙ্গ (Sound Waves — উৎপত্তি ও বিস্তার · নির্বিঘ্ন পাঠদান)", "Yes", "~৬.৫ মিনিট (নির্বিঘ্ন)", "~১২–১৫ মিনিট", "বারাসাত জোনে B.Ed. বোনাফাইড যাচাইয়ের পাশাপাশি SDO ইস্যু করা OBC সার্টিফিকেটের প্রি- ও পোস্ট-রিভ্যালিডেশন তারিখ খুব খুঁটিয়ে মিলিয়ে দেখে তবেই ক্লিয়ার করা হয়েছে।", "পরিচিতি: B.Sc. ফিজিক্স (বাঁকুড়া খ্রিস্টান কলেজ) ও নিজ জেলা (হৃদ্যতাপূর্ণ আলাপ) | শব্দ তরঙ্গ ফলো-আপ (৯–১০টি ফিজিক্স প্রশ্ন): শব্দ কী ধরনের তরঙ্গ; আলো ও শব্দ দুটোই তরঙ্গ — এদের মূল পার্থক্য কী; অনুনাদ (Resonance) সংক্রান্ত প্রশ্ন ও সৈন্যদের সেতুর উপর মার্চপাস্ট করতে নিষেধ করা হয় কেন; শ্রুতি নির্বন্ধন (Persistence of Hearing) কী ও কতক্ষণ স্থায়ী হয় (সবার ক্ষেত্রে এক কিনা); পশু-পাখিদের শ্রাব্যতার সীমা ও বাদুড় কীভাবে শব্দের সাহায্যে পথ চেনে (প্রতিধ্বনি / Echolocation) | রসায়ন (প্রার্থী কোন অধ্যায় পড়েছেন জেনে IX–X স্তর থেকেই): অ্যাসিড-ক্ষার বিক্রিয়ার উদাহরণ, একটি যুগ্ম লবণ (Double Salt)-এর নাম, একটি ধাতুকল্প (Metalloid)-এর নাম এবং দ্বি-প্রতিস্থাপন (Double Displacement) বিক্রিয়া ব্যাখ্যা।", "অত্যন্ত উষ্ণ ও সহযোগিতাপূর্ণ — দীর্ঘ ৬.৫ মিনিট নির্বিঘ্নে ডেমো শোনার পর সুন্দর কনসেপচুয়াল ক্রস-প্রশ্ন করেছেন", "PB CHEMISTRY Class (দক্ষিণ-পূর্ব জোন বারাসাত বোর্ড ৪ — ১৮ ডিসে)", "https://westbengalssc.com", "LIVE"], ["IX-019", "2026-12-20", "IX-X", "Physical Science", "Southern Zone (Kolkata · Urdu Medium)", "বোর্ড নং ৫ (সম্পূর্ণ বাংলাভাষী প্যানেল · উর্দু মাধ্যমের প্রার্থী অনুমতি নিয়ে দিয়েছেন)", "তেজস্ক্রিয়তা ও নিউক্লীয় বিভাজন (Radioactivity / Nuclear Fission)", "Yes", "~৪ মি. (মাঝে ২ বার থামিয়ে ক্রস-প্রশ্ন)", "~১২–১৫ মিনিট", "বোর্ডে তারিখ/শ্রেণি লেখার হেডার বাদ দিয়ে সরাসরি পাঠদানে ঢুকতে বলা হয়। বিস্তারিত পরিচিতি (স্কুল, কলেজ, M.Sc. জৈব রসায়ন স্পেশালাইজেশন, B.Ed. ও বর্তমান কাজ) নেওয়া হয়।", "ডেমোর মাঝে ২ বার থামিয়ে নিউক্লীয় ফিজিক্স প্রশ্ন: হিরোশিমা ও নাগাসাকিতে ফেলা দুটি পরমাণু বোমার নাম; প্রকল্পের নাম (ম্যানহাটন প্রজেক্ট / ট্রিনিটি) ও প্রধান বিজ্ঞানী (জে. রবার্ট ওপেনহাইমার); নিউক্লীয় বিভাজনে শক্তি নির্গত হয় কেন (ভরত্রুটি / Mass defect) ও সমীকরণ (E = mc²); আইনস্টাইন কোন কাজের জন্য নোবেল পান (আলোকতড়িৎ ক্রিয়া / Photoelectric Effect); পরমাণু বোমা মাটির বদলে উচ্চতায় বিস্ফোরণ ঘটানো হয় কেন; তেজস্ক্রিয়তার কারণ ও বিটা কণা নির্গমনের শর্ত (n/p অনুপাত); PET (Positron Emission Tomography) কী ও কলকাতায় কোথায় PET সেন্টার আছে; সোডিয়াম-২২ (Na-22, পারমাণবিক সংখ্যা ১১) তেজস্ক্রিয় কেন; মিরর নিউক্লিয়াই (Mirror Nuclei) কী ও উদাহরণ | M.Sc. জৈব রসায়ন: বেনজোয়িক অ্যাসিডের গঠন, বেনজিন থেকে বেনজোয়িক অ্যাসিড প্রস্তুতি (ফ্রিডেল-ক্রাফ্টস অ্যালকাইলেশন → টলুইন → জারণ) ও শনাক্তকরণ পরীক্ষা (NaHCO₃-এর সাথে বুদবুদ)।", "কনসেপ্ট ও PG স্পেশালাইজেশনে গভীর নজর — উর্দু মাধ্যমের প্রার্থীকেও সহযোগিতাপূর্ণ পরিবেশে যাচাই করেছেন", "PB CHEMISTRY Class (দক্ষিণ জোন কলকাতা বোর্ড ৫ — ২০ ডিসে রিপোর্ট)", "https://westbengalssc.com", "LIVE"], ["IX-020", "2026-12-21", "IX-X", "Physical Science", "Southern Zone (Kolkata)", "টেবিল/বোর্ড নং ২ (৩–৪ জন · কিউ নং ১২–১৫) · স্পটে লিখিত ফর্মুলা ওয়ার্কশিট!", "রাসায়নিক বন্ধন (Chemical Bonding — CaO, অষ্টক ও দ্বৈত সূত্র)", "Yes", "~১.৫–২ মি. (৩ মি. লিমিট)", "~১২–১৫ মিনিট", "সংক্ষিপ্ত পরিচিতি (কলকাতা বিশ্ববিদ্যালয় থেকে স্নাতক ও M.Sc.)। গুরুত্বপূর্ণ নতুন ট্রেন্ড: টেবিল ২-এ প্যানেল প্রার্থীকে কাগজ-কলম (লিখিত ওয়ার্কশিট) দিয়ে স্পটে ১২–১৪টি যৌগের সংকেত লিখতে দিয়েছেন!", "লিখিত ওয়ার্কশিট পরীক্ষা: ১২–১৪টি অজৈব, জৈব ও ২–৩টি জটিল যৌগের সংকেত/গঠন লেখা (অ্যালুমিনিয়াম কার্বাইড Al₄C₃ সহ) এবং কোনগুলি আয়নীয় ও কোনগুলি সমযোজী তা চিহ্নিত করা | কো-অর্ডিনেশন রসায়ন (CFT): ক্রিস্টাল ফিল্ড তত্ত্বে t₂g ও eg অরবিটালের শক্তির মান এবং CFSE গণনা | M.Sc. জৈব রসায়ন: মিশ্র অ্যালডল কনডেনসেশনে (Mixed Aldol Condensation) ন্যূনতম কয়টি উৎপাদ তৈরি হয় (৪টি) ও মুখ্য/গৌণ উৎপাদ কীভাবে নির্ধারিত হয়; সিস-ট্রান্স (cis-trans) সমাবয়বতা ও E-Z নামকরণের সম্পর্ক | পদার্থবিদ্যা (দাঁড়িয়ে উত্তর): লীন তাপ (Latent Heat)-এর সংজ্ঞা; ৪°C-এ জলের ব্যতিক্রান্ত প্রসারণ পদার্থবিদ্যা নয় বরং শুধুমাত্র রসায়নের (হাইড্রোজেন বন্ধন ও আণবিক গঠন) দৃষ্টিভঙ্গিতে ব্যাখ্যা; নিউটনের দ্বিতীয় গতিসূত্র (গাণিতিক প্রমাণ কাগজে লিখে ও বিবৃতি); বায়ো-সাভার্ট সূত্র (Biot-Savart Law)।", "অত্যন্ত তীক্ষ্ণ ও বাস্তবসম্মত — ফিজিক্যাল সায়েন্স প্রার্থীরা ২০–২৫টি গুরুত্বপূর্ণ রাসায়নিক সংকেত লেখার ও ফিজিক্স-কেমিস্ট্রি ক্রস-প্রশ্নের অভ্যাস অবশ্যই করুন", "PB CHEMISTRY Class (দক্ষিণ জোন কলকাতা টেবিল ২ — ২১ ডিসে রিপোর্ট)", "https://westbengalssc.com", "LIVE"], ["IX-021", "2026-12-21", "IX-X", "Geography", "Southern Zone (Kolkata · 1st Half)", "একাধিক বোর্ড (বোর্ড নং ৩ সহ) · হেডার ছাড়া সরাসরি পাঠদান", "নিয়ত বায়ু / সম্পদ / নদীর ক্ষয়কার্য / শৈলোৎক্ষেপ বৃষ্টিপাত / মানচিত্র স্কেল", "Yes", "৩–৫ মিনিট (কখনো ১ মিনিটেই থামিয়ে ক্রস-প্রশ্ন)", "~৮–১২ মিনিট", "তারিখ/শ্রেণি লেখার হেডার বাদ দিয়ে সরাসরি বিষয়ে ঢুকতে বলা হয়েছে; কোনো জোরপূর্বক টপিক পরিবর্তন হয়নি। প্রথমার্ধে কোনো B.Ed. মেথড থিওরি বা সরকারি প্রকল্প প্রশ্ন হয়নি।", "ডেমোর মাঝে প্রশ্ন (নিয়ত বায়ু): ডোলড্রামস (Doldrums) কী | বোর্ড ৩ (PG স্পেশাল পেপার: Urban/Planning): কলকাতা মিউনিসিপ্যাল কর্পোরেশন ও মেট্রোপলিটন রিজিয়ন প্ল্যানিং | জলবায়ুবিদ্যা: শুষ্ক ও আর্দ্র রুদ্ধতাপ হ্রাসের হার (DALR, WALR) এবং স্বাভাবিক উষ্ণতা হ্রাসের হার (Normal Lapse Rate)-এর কারণ; নিয়ত বায়ু ও শৈলোৎক্ষেপ বৃষ্টিপাত | ভূমিরূপবিদ্যা: শিলার শ্রেণিবিভাগ ও পাললিক শিলা; নদীর ক্ষয়কার্য ও বহির্জাত প্রক্রিয়া; বদ্বীপ ও অশ্বখুরাকৃতি হ্রদ সৃষ্টি; পৃথিবীর অভ্যন্তর | ব্যবহারিক ভূগোল: মানচিত্র স্কেল; টপোশিট সূচক নম্বর (যেমন 66 J/...) দেখে ভারতের কোন অঞ্চল তা শনাক্তকরণ | পেডাগজি: শ্রেণিকক্ষে ছাত্রদের Remote Sensing কীভাবে পড়াবেন।", "সরাসরি কনসেপ্ট ও স্পেশাল পেপার কেন্দ্রিক — ১ মিনিটের মধ্যে মূল বিষয়ে ঢোকার অভ্যাস রাখুন", "GeoVersity বাংলা (দক্ষিণ জোন কলকাতা — ২১ ডিসে ১ম অর্ধ ভূগোল)", "https://westbengalssc.com", "LIVE"], ["IX-022", "2026-12-21", "IX-X", "Geography", "Southern Zone (Kolkata · 2nd Half)", "প্রতি টেবিলে ~২২ জন প্রার্থী · বিকেল ৪:৩০ শিফট · ৩ মিনিট কড়া ডেমো", "নিজ পছন্দের ভূগোল টপিক (হেডার ছাড়া সরাসরি পাঠদান)", "Yes", "৩ মিনিট (নির্ধারিত)", "~৭–১০ মিনিট", "ইন্টিমেশন লেটার (মূল + ১ সেট জেরক্স) ও পাসের বছরের B.Ed. NCTE অনুমোদন (বা B.Ed. বোনাফাইড — না থাকলে ১০ দিন সময়) যাচাই হয়েছে; ভিনরাজ্যের MA/M.Sc.-এর জন্য আলাদা UGC অ্যাফিলিয়েশন লাগেনি।", "কোন ডেমো টপিক তৈরি করেছেন (তারিখ/সময় না লিখেই সরাসরি ৩ মি. পাঠদান) | স্নাতক ও স্নাতকোত্তর কলেজ ও বিশ্ববিদ্যালয়ের নাম | স্পেশাল পেপার কী ছিল — সেখান থেকে ২–৩টি প্রশ্ন | নিজ জেলার ভূগোল সংক্রান্ত প্রশ্ন | ডেমো টপিক থেকে ৩–৪টি কনসেপচুয়াল ফলো-আপ প্রশ্ন।", "সময়নিষ্ঠ ও সহযোগিতাপূর্ণ — স্পেশাল পেপার ও নিজ জেলার ভূগোলে জোর দিয়েছেন", "Study Geography with PP SIR (দক্ষিণ জোন কলকাতা — ২১ ডিসে ২য় অর্ধ ভূগোল)", "https://westbengalssc.com", "LIVE"], ["IX-023", "2026-12-22", "IX-X", "Geography", "Southern Zone (Kolkata · 1st Half)", "২ জন প্রার্থীর প্রত্যক্ষ রিপোর্ট · পূর্বজ্ঞান যাচাই ছাড়া সরাসরি পাঠদান", "নিজ পছন্দের টপিক ও জলবায়ুবিদ্যা (Climatology)", "Yes", "~৪ মিনিট", "~৭–৮ মিনিট", "ফাইনাল ইয়ার মার্কশিট/সার্টিফিকেট, NCTE অনুমোদন ও বোনাফাইড মসৃণভাবে যাচাই হয়েছে। উভয় প্রার্থীর কাউকেই প্র্যাকটিক্যাল ভূগোল (Practical Geography) থেকে প্রশ্ন করা হয়নি।", "প্রার্থী ১ (~৪ মি. ডেমো): ডেমো থেকে ২টি সহজ প্রশ্ন, ডেমো-সংলগ্ন অধ্যায় থেকে ১টি প্রশ্ন এবং জনসংখ্যা ভূগোলের (Population Geography) পরিব্রাজন (Migration) থেকে ২টি প্রশ্ন | প্রার্থী ২ (৭–৮ মি. · জলবায়ুবিদ্যা ডেমো): ডেমো থেকে ১টি প্রশ্ন, PG স্পেশাল পেপার থেকে ৩–৪টি প্রশ্ন এবং সাধারণ ভূগোল থেকে আরও ১–২টি প্রশ্ন।", "শান্ত ও সুশৃঙ্খল — সরাসরি ডেমো ও স্পেশাল পেপারে ফোকাস করেছেন", "Study Geography with PP SIR (দক্ষিণ জোন কলকাতা — ২২ ডিসে ১ম অর্ধ ভূগোল)", "https://westbengalssc.com", "LIVE"], ["IX-024", "2026-12-22", "IX-X", "Geography", "Southern Zone (Kolkata · Afternoon)", "অত্যন্ত ভদ্র ও সহায়ক প্যানেল (উত্তম খাটুয়া · পাথরপ্রতিমা, দঃ ২৪ পরগনা)", "উষ্ণতার তারতম্যের ভিত্তিতে বায়ুমণ্ডলের স্তরবিন্যাস (চিত্রসহ)", "Yes", "~৪ মিনিট (ধাপে ধাপে বোর্ডের উৎসাহে)", "~৮–১০ মিনিট", "দুপুর ১২টার পরের শিফট। হোয়াইটবোর্ডে লেখার সময় হাত কাঁপায় প্যানেল প্রার্থীকে জল খেতে দেন। আনুষ্ঠানিক পরিচয় বাদ দিয়ে সরাসরি ডেমো এবং ~৮টি ভাইভা প্রশ্ন (প্র্যাকটিক্যাল ভূগোল হয়নি)।", "ট্রপোস্ফিয়ার ডেমো ফলো-আপ: উচ্চতা বাড়ার সাথে ট্রপোস্ফিয়ারে উষ্ণতা কত হারে কমে (প্রতি ১ কিমিতে ৬.৫°C); এই হ্রাসের ভৌগোলিক পরিভাষা কী (স্বাভাবিক উষ্ণতা হ্রাসের হার / Normal Lapse Rate) | স্ট্র্যাটোস্ফিয়ার ফলো-আপ: এই স্তরে কী চলে ও কেন (জেট বিমান, কারণ এটি শান্তমণ্ডল / turbulence-free) | ডেমোর বাইরে জলবায়ুবিদ্যা: ফেরেলের সূত্র (Ferrel's Law) বলুন; ডোলড্রামস (Doldrums) কী (২১ ডিসে-ও একই প্রশ্ন হয়েছে)।", "অত্যন্ত স্নেহশীল ও উৎসাহদায়ক — ৮টির মধ্যে ৬টি উত্তর দিয়ে ২টিতে বিনীতভাবে 'জানা নেই' বলায় ইতিবাচক সাড়া মিলেছে", "GeoVersity বাংলা (দক্ষিণ জোন কলকাতা — ২২ ডিসে উত্তম খাটুয়া ভূগোল)", "https://westbengalssc.com", "LIVE"], ["IX-025", "2026-12-23", "IX-X", "Geography", "South-Eastern Zone (Barasat)", "বারাসাত জোনে ভূগোল ১ম দিন · পূর্ণ ৫ মিনিট ডেমো + প্র্যাকটিক্যাল ভূগোল প্রশ্ন!", "বায়ুমণ্ডলের স্তরবিন্যাস (Layers of Atmosphere — পূর্ণ চিত্রসহ)", "Yes", "~৫ মিনিট", "~৮–১০ মিনিট", "ভেরিফিকেশন মসৃণ (পাসের বছরের NCTE না থাকলে B.Ed. বোনাফাইড গৃহীত হয়েছে)। গুরুত্বপূর্ণ পার্থক্য: কলকাতা সাউদার্ন জোনে প্র্যাকটিক্যাল না ধরলেও বারাসাতে প্র্যাকটিক্যাল ভূগোল ধরা হয়েছে!", "ডেমো ফলো-আপ (বায়ুমণ্ডল): ট্রপোস্ফিয়ারে উচ্চতার সাথে উষ্ণতা কমে, স্ট্র্যাটোস্ফিয়ারে বাড়ে এবং মেসোস্ফিয়ারে আবার কমে কেন | ব্যবহারিক ভূগোল (Practical): কার্টোগ্রাফ (Cartograph) ও কার্টোগ্রাম (Cartogram)-এর পার্থক্য; বয়স-লিঙ্গ পিরামিড (Age–Sex Pyramid) কী এবং দেশের অর্থনীতির সাথে এর সম্পর্ক কী | জলবায়ুবিদ্যা ও মৌসুমি বায়ু: ভারতীয় মৌসুমি বায়ুর সাথে এল নিনো (El Niño) ও লা নিনা (La Niña)-র সম্পর্ক ব্যাখ্যা করুন।", "ভারসাম্যপূর্ণ ও প্র্যাকটিক্যাল-মুখী — বারাসাত জোনের ভূগোল প্রার্থীরা ব্যবহারিক ভূগোল অবশ্যই রিভিশন দিন", "Study Geography with PP SIR (দক্ষিণ-পূর্ব জোন বারাসাত — ২৩ ডিসে ভূগোল)", "https://westbengalssc.com", "LIVE"], ["IX-026", "2026-12-23", "IX-X", "Geography", "Southern Zone (Kolkata)", "বোর্ড নং ১ · ৩ জন সদস্য (১ মহিলা, ২ পুরুষ · নবকুমার দলুই, কাকদ্বীপ)", "স্তূপ পর্বত (Block Mountain — শ্রেণি IX অধ্যায় ৪)", "Yes", "~৩–৪ মিনিট (ঢোকার সাথে সাথেই ডেমো · মাঝে ২ বার প্রশ্ন)", "~১০–১২ মিনিট", "রুমে ঢোকার সাথে সাথে বসার আগেই মহিলা সদস্য সরাসরি ডেমো শুরু করতে বলেন। ডেমোর মাঝে ২ বার থামিয়ে প্রশ্ন এবং শেষে বসে ৮–১০টি প্রাকৃতিক ও ভারতের ভূগোল প্রশ্ন।", "ডেমোর মাঝে ও ফলো-আপ (স্তূপ পর্বত): চ্যুতি (Fault) কাকে বলে; স্তূপ পর্বত (Block Mountain) ও হর্স্ট (Horst)-এর পার্থক্য কী; ভারতে স্তূপ পর্বত কোথায় দেখা যায় ও সাতপুরা পর্বতের সর্বোচ্চ শৃঙ্গ কী (ধূপগড়); ওই অঞ্চলের কাছে একটি বিখ্যাত গুহার নাম ও সেখানে কোন ভূমিরূপ প্রক্রিয়া কাজ করে | ডেমোর বাইরে প্রাকৃতিক ভূগোল: অ্যালবেডো (Albedo) কী; সিঙ্কহোল (Sinkhole) কী; দ্রবণ (Solution) ও জলযোজন/আর্দ্রবিশ্লেষণ (Hydrolysis)-এর পার্থক্য।", "দ্রুত ও কনসেপ্ট-কেন্দ্রিক — প্রবেশ করেই বসার আগে সরাসরি ডেমো দেওয়ার মানসিক প্রস্তুতি রাখুন", "GeoVersity বাংলা (দক্ষিণ জোন বোর্ড ১ — ২৩ ডিসে নবকুমার দলুই ভূগোল)", "https://westbengalssc.com", "LIVE"], ["IX-027", "2026-12-23", "IX-X", "Geography", "Southern Zone (Kolkata · Hindi Medium)", "৩ জন সদস্য (২ পুরুষ, ১ মহিলা · আমন গর্গ, দিল্লি · হিন্দি মাধ্যম)", "ভূমিরূপ প্রক্রিয়া (Geomorphic Processes — প্যানেলকে ছাত্র ধরে পাঠদান)", "Yes", "~২–২.৫ মিনিট", "~৪–৫ মিনিট", "হিন্দি মাধ্যম প্রার্থী (B.A. দিল্লি বিশ্ববিদ্যালয়, M.A. কোটা বিশ্ববিদ্যালয়)। লক্ষ্যণীয়: ডেমো থেকে একটিও প্রশ্ন না করে প্রার্থীর নিজ অঞ্চল (দিল্লি NCR)-কেন্দ্রিক আঞ্চলিক ভূগোল থেকে গভীর প্রশ্ন করা হয়েছে।", "নাম, শহর ও B.A./M.A. বিশ্ববিদ্যালয় | দিল্লির শিক্ষাক্ষেত্রে (DSSSB) চাকরির অবস্থা কী এবং দিল্লির বেসরকারি চাকরির বদলে পশ্চিমবঙ্গে শিক্ষকতা কেন বেছে নিলেন | আঞ্চলিক ভূগোল (Regional Geography): দিল্লি ও দিল্লি NCR-এর পার্থক্য কী; আঞ্চলিক ভূগোলে দিল্লি NCR কোন ধরনের অঞ্চল (কার্যকরী অঞ্চল / Functional Region); কেন একে Functional Region বলা হয় — দিল্লি, নয়ডা ও গুরুগ্রামের অর্থনৈতিক/যাতায়াত সংযোগসহ উদাহরণ দিন।", "সরাসরি ও বাস্তবধর্মী — নিজ অঞ্চলের ভৌগোলিক শ্রেণিবিভাগ ও সংযোগ স্পষ্টভাবে জেনে যান", "GeoVersity বাংলা (দক্ষিণ জোন — ২৩ ডিসে হিন্দি মাধ্যম ভূগোল · আমন গর্গ)", "https://westbengalssc.com", "LIVE"], ["IX-028", "2026-12-23", "IX-X", "Geography", "Southern Zone (Kolkata · Hindi Medium)", "৪ জন সদস্য · সম্পূর্ণ দাঁড়িয়ে ~৩ মিনিটের সেশন (বসতে বলা হয়নি)", "ভারতের নদনদী ব্যবস্থা (Drainage System of India / भारत का अपवाह तंत्र)", "Yes", "~৩ মিনিট (দাঁড়িয়েই ডেমো ও ক্রস-প্রশ্ন)", "~৩ মিনিট", "উত্তরপ্রদেশের হিন্দি মাধ্যম প্রার্থী। নাম জিজ্ঞাসা করেই সরাসরি হোয়াইটবোর্ডে পাঠানো হয় এবং দাঁড়িয়ে থাকা অবস্থাতেই ডেমোর মাঝে ক্রস-প্রশ্ন করে মাত্র ৩ মিনিটে ইন্টারভিউ সমাপ্ত হয়।", "সংক্ষিপ্ত নাম যাচাইয়ের পর সরাসরি হোয়াইটবোর্ডে 'ভারতের নদনদী ব্যবস্থা' (भारत का अपवाह तंत्र) ডেমো চলাকালীন বোর্ডের সদস্যদের তাৎক্ষণিক কনসেপচুয়াল ক্রস-প্রশ্ন।", "সংক্ষিপ্ত ও তাৎক্ষণিক — বসতে না বললেও বা ৩ মিনিটে শেষ হলেও আতঙ্কিত হবেন না", "GeoVersity বাংলা (দক্ষিণ জোন — ২৩ ডিসে হিন্দি মাধ্যম ভূগোল · UP প্রার্থী)", "https://westbengalssc.com", "LIVE"], ["IX-029", "2026-12-23", "IX-X", "History", "Southern Zone (Kolkata)", "৪ জন সদস্য · দ্রুতগতির র‍্যাপিড-ফায়ার প্রশ্ন (সুমন হালদার) · প্রথম টপিক বাতিল!", "১৮৫৭-র মহাবিদ্রোহের কারণ (১ম পছন্দ 'ভিয়েনা সম্মেলন' বাতিল করে ব্যাকআপ!)", "No (১ম পছন্দ বাতিল → ব্যাকআপ অনুমোদিত)", "~১ মিনিট", "~৬–৮ মিনিট", "গুরুত্বপূর্ণ ইতিহাস সতর্কতা: প্যানেল প্রথম পছন্দের ইউরোপীয় টপিক ('ভিয়েনা সম্মেলন') বাতিল করে বিকল্প প্রস্তুত টপিক চেয়েছে! তাই ইতিহাস প্রার্থীদের ভারতীয় ও ইউরোপীয় উভয় অংশ থেকেই ৩–৪টি ব্যাকআপ রাখা বাধ্যতামূলক।", "বাড়ি কোথায় ও কী ডেমো তৈরি করেছেন (ভিয়েনা সম্মেলন বাতিল → ১৮৫৭-র মহাবিদ্রোহের কারণ ১ মি. ডেমো) | মহাবিদ্রোহ ডেমো থেকে ১টি প্রশ্ন | মধ্যযুগের ইতিহাস থেকে ১টি প্রশ্ন এবং আধুনিক ইতিহাস থেকে ৩–৪টি দ্রুত র‍্যাপিড-ফায়ার প্রশ্ন।", "দ্রুতগতির ও চটপটে — একের পর এক প্রশ্ন এলেও মাথা ঠান্ডা রাখাই মূল চাবিকাঠি", "GeoVersity বাংলা (দক্ষিণ জোন — ২৩ ডিসে ইতিহাস · সুমন হালদার)", "https://westbengalssc.com", "LIVE"], ["IX-030", "2026-12-23", "IX-X", "History", "Southern Zone (Kolkata)", "গঙ্গাধরপুর (জয়পুরিয়া কলেজ · RBU M.A.) · ১ম ইউরোপীয় টপিক বাতিল করে ভারতীয় টপিক!", "দেশভাগ-পরবর্তী উদ্বাস্তু সমস্যা (১ম পছন্দ 'রুশ বিপ্লব' বাতিল!)", "No (রুশ বিপ্লব বাতিল → ভারতীয় ব্যাকআপ)", "~২–৩ মিনিট (শুধু শিরোনাম লিখে সরাসরি পাঠদান)", "~৮ মিনিট", "কোনো দীর্ঘ ভূমিকা নয়। বোর্ডে তারিখ/শ্রেণি বা নাটকীয় অভিনয় বাদ দিয়ে শুধু শিরোনাম লিখে পড়াতে বলা হয়েছে। উদ্বাস্তু সমস্যায় 'সংখ্যালঘু' শব্দের বদলে সরাসরি হিন্দু, মুসলিম ও শিখ নাম বলার পরামর্শ দেন প্যানেল।", "নাম, বাড়ি, অনার্স কলেজ ও M.A. বিশ্ববিদ্যালয় | প্রাইভেট টিউশন বলায় 'Tuition' শব্দটির বানান জিজ্ঞাসা | ডেমো পরিবর্তন: রুশ বিপ্লব বাদ দিয়ে ভারতীয় ইতিহাসের 'উদ্বাস্তু সমস্যা' | ইউরোপীয় ইতিহাস: ফরাসি বিপ্লবে দার্শনিকদের ভূমিকা; মেটারনিখ তন্ত্র (Metternich System) কী | দেশভাগ ও উত্তর-স্বাধীনতা: ১৯৪৭-এর পর বাংলার উদ্বাস্তু সমস্যা ও পাঞ্জাবের উদ্বাস্তু সমস্যার মূল পার্থক্য কী; সুন্দরবনের মরিচঝাঁপি ঘটনার জন্য কারা দায়ী; বিশ্লেষণমূলক প্রশ্ন — পশ্চিম ও পূর্ব পাকিস্তানের মধ্যে স্থল-করিডোর তৈরি হলে ভারতের কী সুবিধা ও অসুবিধা হতো।", "তীক্ষ্ণ বিশ্লেষণধর্মী — বানান, নির্ভুল পরিভাষা ও ঐতিহাসিক বিশ্লেষণ ক্ষমতা যাচাই করেছেন", "GeoVersity বাংলা (দক্ষিণ জোন — ২৩ ডিসে ইতিহাস · টপিক পরিবর্তন রিপোর্ট)", "https://westbengalssc.com", "LIVE"], ["IX-031", "2026-12-24", "IX-X", "History", "Southern Zone (Kolkata)", "কর্মরত প্রার্থী (মুকুল হালদার · বেহালা সরশুনা) · ঢুকেই সরাসরি ডেমো", "বিপ্লব-পূর্ব ফ্রান্সের কর ব্যবস্থা (Taxation in Pre-Revolutionary France — শ্রেণি IX)", "Yes", "~৩–৪ মিনিট (হেডার ছাড়াই সরাসরি)", "~৮–১০ মিনিট", "নাম ও ইন-সার্ভিস তথ্য জেনেই সরাসরি ডেমো। প্রত্যক্ষ করের অংশ পড়ানোর পর বোর্ড মুছে বসতে বলে ডেমো, শ্রেণি X সিলেবাস ও শ্রেণিকক্ষের শিক্ষণ কৌশল (Pedagogy) নিয়ে প্রশ্ন করা হয়েছে।", "নাম ও কর্মরত (In-service) কি না | ফরাসি কর ব্যবস্থা ফলো-আপ: আপনি কর্ভি (Corvée / বেগার শ্রম কর)-এর কথা বললেন — এটি কি শুধু ফ্রান্সেই ছিল, নাকি এর আগে ইউরোপের অন্যত্র ছিল (উত্তর: মধ্যযুগীয় ইউরোপের ম্যানর ব্যবস্থায় / Manorial System আগেই ছিল) | শ্রেণি X পাঠ্যসূচি: অর্থনৈতিক জাতীয়তাবাদ (Economic Nationalism) কাকে বলে (একটু থমকালে বোর্ড নরম ক্লু দিয়েছে) | পেডাগজি: নবম শ্রেণির ইতিহাস ছাত্রদের কাছে কিছুটা নীরস মনে হতে পারে — কীভাবে তা আকর্ষণীয় করে তুলবেন (চার্ট ও মডেলের মাধ্যমে সামাজিক স্তরবিন্যাস দেখানো)।", "অত্যন্ত ভদ্র ও সহায়ক — দ্বিধা করলে ক্লু দিয়েছেন এবং ক্লাসরুম পেডাগজিতে গুরুত্ব দিয়েছেন", "GeoVersity বাংলা (দক্ষিণ জোন — ২৪ ডিসে ইতিহাস · মুকুল হালদার)", "https://westbengalssc.com", "LIVE"], ["IX-032", "2026-12-24", "IX-X", "History", "Southern Zone (Kolkata)", "সহযোগিতাপূর্ণ প্যানেল (সাধনা) · পরপর ২টি ইউরোপীয় টপিক বাতিল → ৩য় পছন্দ অনুমোদিত!", "সাঁওতাল বিদ্রোহ (১ম 'ক্যাভুর' ও ২য় 'মেটারনিখ তন্ত্র' বাতিল করে ৩য় পছন্দ!)", "No (২টি বাতিল → ৩য় টপিক অনুমোদিত)", "~৩ মিনিট", "~৮–১০ মিনিট", "ইতিহাস প্রার্থীদের জন্য সবচেয়ে বড় সতর্কতা: এই বোর্ডে পরপর ২টি ইউরোপীয় টপিক (ইতালির ঐক্য আন্দোলনে ক্যাভুর ও মেটারনিখ তন্ত্র) বাতিল করার পর ৩য় পছন্দ সাঁওতাল বিদ্রোহে অনুমতি মেলে! তাই অন্তত ৪টি শক্তিশালী টপিক (২টি ভারত + ২টি ইউরোপ) তৈরি রাখুন।", "সংক্ষিপ্ত আত্মপরিচয়ের পর পরপর ডেমো টপিক যাচাই (ক্যাভুর → বাতিল; মেটারনিখ তন্ত্র → বাতিল; সাঁওতাল বিদ্রোহ → অনুমোদিত) | সাঁওতাল বিদ্রোহ ও তার বাইরে আধুনিক ভারত এবং আধুনিক বাংলার ইতিহাস থেকে সরাসরি প্রশ্নোত্তর (কোনো বোর্ড-এটিকেট বা শর্তসাপেক্ষ প্রশ্ন হয়নি)।", "সহযোগিতাপূর্ণ হলেও টপিক নির্বাচনে কড়া — পুনরাবৃত্তি এড়াতে একাধিক ব্যাকআপ টপিক যাচাই করছেন", "GeoVersity বাংলা (দক্ষিণ জোন — ২৪ ডিসে ইতিহাস · সাধনা)", "https://westbengalssc.com", "LIVE"], ["IX-033", "2026-12-24", "IX-X", "History", "Southern Zone (Kolkata)", "সহায়ক প্যানেল (সোনারপুর প্রার্থী · প্রথমবার) · ১ম ভারতীয় টপিক বাতিল → ইউরোপীয় টপিক!", "জুলাই বিপ্লব (১ম পছন্দ 'সাঁওতাল বিদ্রোহ' বাতিল করে ২য় পছন্দ অনুমোদিত!)", "No (সাঁওতাল বিদ্রোহ বাতিল → জুলাই বিপ্লব)", "~২.৫–৩ মিনিট (কোনো বাধা ছাড়া, মাঝপথে সমাপ্ত)", "~৮–১০ মিনিট", "অন্য বোর্ডের ঠিক উল্টো ধারা: এখানে ১ম পছন্দ ভারতীয় ইতিহাস ('সাঁওতাল বিদ্রোহ') বাতিল করে ২য় পছন্দ ইউরোপীয় ইতিহাস ('জুলাই বিপ্লব') পড়াতে বলা হয়েছে। তাই ভারত ও ইউরোপ — দুই দিক থেকেই সমান প্রস্তুতি জরুরি।", "আত্মপরিচয় ছাড়াই সরাসরি ডেমো টপিক পরিবর্তন (সাঁওতাল বিদ্রোহ বাতিল → জুলাই বিপ্লব) | ডেমো শেষে বসে জুলাই বিপ্লবের ফলো-আপসহ প্রাচীন, মধ্যযুগ, আধুনিক ভারত ও ইউরোপীয় ইতিহাস — চারটি যুগ থেকেই সুষম প্রশ্নোত্তর।", "সহায়ক ও ভারসাম্যপূর্ণ — প্রাচীন থেকে ইউরোপীয় সব যুগের মৌলিক ধারণায় জোর দিয়েছেন", "GeoVersity বাংলা (দক্ষিণ জোন — ২৪ ডিসে ইতিহাস · সোনারপুর প্রার্থী)", "https://westbengalssc.com", "LIVE"], ["IX-034", "2026-12-25", "IX-X", "History", "Southern Zone (Kolkata)", "শুভঙ্কর সর্দার · ~১০–১২ মিনিট (অন্যদের ৫–৭ মি.) · বোর্ডে কারণ না লিখে মৌখিক পাঠদান!", "সাঁওতাল বিদ্রোহের কারণ (শুধু শিরোনাম লিখে মৌখিক ব্যাখ্যা)", "Yes", "~৩ মিনিট (মাঝে সরাসরি ক্রস-প্রশ্ন)", "~১০–১২ মিনিট", "প্যানেল স্পষ্ট নির্দেশ দেন: বোর্ডে শ্রেণি, বিষয় বা এমনকি বিদ্রোহের কারণগুলিও লিখতে হবে না — শুধু শিরোনাম লিখে মুখে বুঝিয়ে বলুন। ডেমোর মাঝেই ক্রস-প্রশ্ন শুরু হয়।", "ডেমোর মাঝে সাঁওতাল বিদ্রোহের কারণ সংক্রান্ত ক্রস-প্রশ্ন | অবশিল্পায়ন (De-industrialization) কাকে বলে | তেভাগা আন্দোলনের (Tebhaga Movement) একটি স্লোগান বলুন | আপনার অঞ্চলের মরিচঝাঁপি (Marichjhapi) ঘটনা সম্পর্কে বলুন | কলেজ ও শিক্ষাগত পটভূমি | ভারতের একজন প্রিয় ঐতিহাসিক নেতার নাম ও সাধারণ ইতিহাস প্রশ্ন।", "মনোযোগী ও গভীর — নির্দেশ মেনে মৌখিকভাবে স্পষ্ট ব্যাখ্যা ও বাংলার গণ-আন্দোলন জ্ঞানে গুরুত্ব দিয়েছেন", "GeoVersity বাংলা (দক্ষিণ জোন — ২৪–২৫ ডিসে ইতিহাস · শুভঙ্কর সর্দার)", "https://westbengalssc.com", "LIVE"], ["IX-035", "2026-12-24", "IX-X", "Geography", "South-Eastern Zone (Barasat)", "বারাসাত জোন ভূগোল · কড়া ৩-মিনিট ডেমো টাইম লিমিট + ৬টি সুনির্দিষ্ট প্রশ্ন (৩+৩)", "বায়ুমণ্ডল উত্তপ্ত হওয়ার পদ্ধতি (Methods of Heating of the Atmosphere)", "Yes", "কড়া ৩ মিনিট (শেষ হওয়ার আগেই থামানো)", "~৭–৯ মিনিট", "বারাসাতে ২৪ ডিসে ভেরিফিকেশন স্বাভাবিক নিয়মেই সম্পন্ন হয়েছে। ৩ মিনিট পূর্ণ হতেই ডেমো শেষ হওয়ার আগেই প্রার্থীকে বসতে বলা হয় এবং ৩টি ডেমো + ৩টি সিলেবাস থেকে মোট ৬টি প্রশ্ন করা হয়।", "নাম, কলেজ ও বিশ্ববিদ্যালয় | ডেমো থেকে ৩টি প্রশ্ন: লীন তাপ (Latent Heat) কাকে বলে; ক্যাটাবেটিক ও অ্যানাবেটিক বায়ু (Katabatic & Anabatic Winds) ব্যাখ্যা; হিট ব্যালেন্স (Heat Balance) কী | ডেমোর বাইরে ৩টি প্রশ্ন: ভন থুনেনের মডেল (Von Thünen's Model — কয়টি বলয়/জোন আছে ও তাদের নাম); প্যানজিয়া (Pangaea) ও প্যানথালাসা (Panthalassa) কী; SEZ ও EEZ (Special Economic Zone ও Exclusive Economic Zone)-এর ব্যাখ্যা।", "অত্যন্ত গোছানো ও সময়নিষ্ঠ — ৩ মিনিটের ডেমো টাইম ও বিশ্ব-অর্থনৈতিক/ভৌগোলিক পরিভাষা (Von Thünen, SEZ/EEZ) ভালো করে তৈরি রাখুন", "Study Geography with PP SIR (দক্ষিণ-পূর্ব জোন বারাসাত — ২৪ ডিসে ভূগোল)", "https://westbengalssc.com", "LIVE"], ["IX-036", "2026-12-26", "IX-X", "Mathematics", "Southern Zone (Kolkata)", "বোর্ড নং ২ · তিয়াসা মণ্ডল (শ্যামপুর, হাওড়া · M.Sc. Advanced Topology) · বসা অবস্থায় ৩০ সেকেন্ড ডেমো + তীব্র UG/PG Pure Math ভাইভা", "লম্ববৃত্তাকার চোঙ (Right Circular Cylinder — হোয়াইটবোর্ড/মার্কার ছাড়া বসেই ~৩০ সেকেন্ডের ডেমো)", "No", "~৩০ সেকেন্ড (বোর্ডে যেতে বা পেন ধরতে দেওয়া হয়নি)", "১৫+ মিনিট (অন্যান্যদের ৮–১০ মি.)", "কোনো আনুষ্ঠানিক সম্ভাষণ বা স্বপরিচয় ছাড়া শুরুতেই মাধ্যমিক, উচ্চমাধ্যমিক, স্নাতক, M.Sc., B.Ed. কলেজ-সাল-শতকরা নম্বর ও SLST লিখিত স্কোর যাচাই করা হয়। সিলিং-এর টিউবলাইট দেখিয়ে ও জেনারেটরের ধারণা দিয়ে বসেই ডেমো দেওয়ায় প্যানেল সন্তুষ্ট হন।", "শাখা ও স্পেশাল পেপার: Pure না Applied Math-এ বেশি দক্ষ? স্পেশাল পেপার (Advanced Topology) শুনে সরাসরি Abstract ও Linear Algebra-তে প্রবেশ | Abstract Algebra: Lagrange's Theorem (চক্রাকার গ্রুপ, কখন বিপরীত উপপাদ্য সত্য বা মিথ্যা হয়), Finite Field-এর সম্ভাব্য ক্রম (মৌলিক সংখ্যা হতে পারে কি না) এবং Ring ও Field নিয়ে দ্রুত পাল্টা প্রশ্ন | Linear Algebra: Matrix-এর Rank-এর সংজ্ঞা এবং সাথে সাথেই মহিলা সদস্যের প্রশ্ন — Matrix ব্যবহার না করে Linear Transformation-এর Rank সংজ্ঞায়িত করুন | বসা অবস্থায় ডেমো (লম্ববৃত্তাকার চোঙ): চোঙের তলসমূহ, Generator (জেনারেটর) দিয়ে চোঙের ব্যাখ্যা, Guiding Curve-এর মাত্রা (2D না 3D?), এবং আত্মবিশ্বাস যাচাইয়ের পাল্টা ফাঁদ — 'Generator মানে একটি সমতল (plane), তাই তো?' (প্রার্থী দৃঢ়ভাবে উত্তর দেন: না, এটি একটি সরলরেখা)।", "কঠোর ও বিশ্লেষণাত্মক — UG/PG Pure Math ও আত্মবিশ্বাসের চূড়ান্ত পরীক্ষা; বিভ্রান্তিকর পাল্টা প্রশ্নে স্থির থাকুন", "GeoVersity বাংলা (দক্ষিণ জোন বোর্ড ২ — ২৬ ডিসে গণিত · তিয়াসা মণ্ডল)", "https://westbengalssc.com", "LIVE"], ["IX-037", "2026-12-26", "IX-X", "Mathematics", "Southern Zone (Kolkata)", "বোর্ড নং ৫ · ৩ জন সহযোগিতাপূর্ণ সদস্য (১ মহিলা, ২ পুরুষ) · চন্দন ব্যানার্জি (পাঁচলা, হাওড়া)", "বৃত্তের ক্ষেত্রফল (Area of a Circle — সম্পূর্ণ নিজ পছন্দের ৪ মিনিটের ডেমো)", "Yes", "৪ মিনিট (কোনো টপিক পরিবর্তন ছাড়া)", "~৮–১০ মিনিট", "খোলা স্বপরিচয়ের বদলে নাম, বাড়ি (পাঁচলা, হাওড়া) ও B.Ed. কলেজের নাম জিজ্ঞাসা করে সরাসরি ৪ মিনিটের নিজ পছন্দের ডেমো দেওয়ার সুযোগ দেওয়া হয়। ডেমোর পর প্রার্থীকে নিজের পছন্দে ডেমো-ভিত্তিক বা বাইরের প্রশ্ন বেছে নেওয়ার সুযোগ দেয় বোর্ড।", "নির্দেশিত ভূমিকা: নাম, ঠিকানা ও B.Ed. কলেজ | নিজ পছন্দের ৪ মিনিটের ডেমো: বৃত্তের ক্ষেত্রফল (Area of a Circle) | ডেমোর পর প্যানেল প্রার্থীকে প্রশ্ন করেন তিনি ডেমো থেকে না বাইরে থেকে প্রশ্ন চান — প্রার্থী ডেমো বেছে নিলে সেই সংক্রান্ত মৌলিক Class IX–X ও স্নাতক স্তরের গণিতের ধারণাগত প্রশ্ন করা হয় (বিষয়ের বাইরে বা GK-র কোনো প্রশ্ন হয়নি)।", "অত্যন্ত আন্তরিক ও সহযোগিতাপূর্ণ — বোর্ড ২-এর তুলনায় বোর্ড ৫ ছিল অনেক বেশি প্রার্থী-বান্ধব", "GeoVersity বাংলা (দক্ষিণ জোন বোর্ড ৫ — ২৬ ডিসে গণিত · চন্দন ব্যানার্জি)", "https://westbengalssc.com", "LIVE"], ["IX-038", "2026-12-27", "IX-X", "Mathematics", "Southern Zone (Kolkata)", "মাল্টি-বোর্ড ডিব্রিফ (২৬ ডিসে প্রথম দিন · ৫টি বোর্ড · গণিত চলবে ২৬–৩০ ডিসে) — ৫টি ডেমো থেকে বাছাই ও Higher Math ব্রিজ", "দ্বিঘাত সমীকরণ / সিলিন্ডার / বৃত্ত (প্রার্থীর ৫টি প্রস্তুত টপিক থেকে বোর্ড ১টি বেছে নিচ্ছে)", "Conditional", "২–৪ মিনিট (বোর্ডভেদে ভিন্ন; কিছু বোর্ডে আগে M.Sc. ভাইভা)", "~৮–১৫ মিনিট", "দক্ষিণ জোনের ৫টি গণিত বোর্ডে (২৬–৩০ ডিসে) বোর্ডভেদে তীব্র পার্থক্য দেখা গেছে: কিছু বোর্ড ৫টি প্রস্তুত ডেমো টপিকের নাম শুনে নিজেরা একটি বেছে দিচ্ছেন, আবার কিছু বোর্ড ডেমোর আগেই M.Sc. স্পেশাল পেপার থেকে ভাইভা শুরু করছেন। প্রতিটি বোর্ডেই Class IX–X টপিক থেকে সরাসরি স্নাতক/স্নাতকোত্তর উচ্চতর গণিতে চলে যাওয়া হচ্ছে।", "M.Sc. স্পেশাল পেপার ব্রিজ: Advanced বা Algebraic Topology হলেই সরাসরি Ring, Field, Group Theory ও Vector Space-এ মৌলিক প্রশ্ন | দ্বিঘাত সমীকরণ (Quadratic Equations) ডেমো থেকে সরাসরি Theory of Equations, Polynomials, Rings & Fields এবং Vector Spaces-এ প্রশ্ন | Linear Algebra: Linear Transformation-এর সংজ্ঞা, এর Kernel ও Dimension কীভাবে নির্ণয় করবেন? | জ্যামিতি ডেমো (চোঙ/বৃত্ত): ১–২টি IX–X প্রশ্নের পরই স্নাতক স্তরের 3D Geometry থেকে Generating Line-এর সমীকরণ, Cylindrical Surface-এর সমীকরণ (এবং বৃত্ত বেছে নিলে Sphere ও 3D Geometry-র সমীকরণ) জিজ্ঞাসা করা হচ্ছে।", "বোর্ডভেদে মিশ্র (বোর্ড ২ কঠোর, বোর্ড ৫ সহজ) — ৫টি আলাদা ডেমো ও প্রতিটি IX–X টপিকের স্নাতক/PG উচ্চতর সংস্করণ তৈরি রাখুন", "Science Stairs (দক্ষিণ জোন মাল্টি-বোর্ড — ২৬–২৭ ডিসে গণিত ডিব্রিফ)", "https://westbengalssc.com", "LIVE"], ["IX-039", "2026-12-24", "IX-X", "Physical Science", "Western (Bankura), Eastern (Purba Bardhaman) & Northern (Malda)", "মাল্টি-জোন ফিজিক্যাল সায়েন্স ট্র্যাকার (২৩–২৪ ডিসে): বাঁকুড়া টেবিল ৬ · পূর্ব বর্ধমান টেবিল ৪ · মালদা (উত্তর জোন)", "পদার্থবিদ্যা ও রসায়ন ক্রস-ব্রাঞ্চ ডেমো ও স্নাতক স্তরের প্রশ্ন (জোনভিত্তিক ভেরিফায়েড ডিব্রিফ)", "Yes", "৩–৫ মিনিট (জোনভেদে)", "~৭–১২ মিনিট", "২৩–২৪ ডিসেম্বর বাঁকুড়া (পশ্চিম জোন, টেবিল ৬), পূর্ব বর্ধমান (পূর্ব জোন, টেবিল ৪) ও মালদা (উত্তর জোন)-এ রাউন্ড-২ ফিজিক্যাল সায়েন্স ভেরিফিকেশন ও ইন্টারভিউ নির্ধারিত সূচিতেই সম্পন্ন হয়েছে।", "যাচাইকৃত জোনভিত্তিক প্যাটার্ন: (১) বাঁকুড়া টেবিল ৬ ও পূর্ব বর্ধমান টেবিল ৪ (PB CHEMISTRY Class, ২৩ ডিসে) এবং মালদা জোন (২৪ ডিসে) — প্রতিটি বোর্ডেই পদার্থবিদ্যা ও রসায়ন উভয় শাখার প্রশ্ন, স্নাতক স্তরের ধারণাগত ফলো-আপ ও ট্রিকি ক্রস-প্রশ্ন করা হয়েছে। (২) ভেরিফিকেশনে Intimation Letter (২ কপি), B.Ed. NCTE ও Bonafide/Affiliation নথি যাচাই অব্যাহত রয়েছে। আগামী প্রার্থীদের Physics + Chemistry দুই শাখাই সমানভাবে তৈরি রাখার পরামর্শ।", "পেশাদার ও বিষয়ভিত্তিক — পদার্থবিদ্যা ও রসায়ন দুই শাখার মৌলিক ও স্নাতক স্তরের ধারণায় জোর", "PB CHEMISTRY Class (বাঁকুড়া টেবিল ৬ ও পূর্ব বর্ধমান টেবিল ৪, ২৩ ডিসে) + মালদা জোন (২৪ ডিসে)", "https://www.youtube.com/watch?v=-yxkCvC1wl4", "LIVE"]];

function rowToInterviewExpObj_(row, tz) {
  return {
    ID: String(row[0] || '').trim(),
    Date: normalizeIsoDate_(row[1], tz) || String(row[1] || '').trim(),
    Level: String(row[2] || 'IX-X').trim(),
    Subject: String(row[3] || '').trim(),
    Zone: String(row[4] || '').trim(),
    Board_Info: String(row[5] || '').trim(),
    Demo_Topic: String(row[6] || '').trim(),
    Own_Demo_Allowed: String(row[7] || 'Yes').trim(),
    Demo_Duration: String(row[8] || '').trim(),
    Total_Duration: String(row[9] || '').trim(),
    Verification_Notes: String(row[10] || '').trim(),
    Questions_Asked: String(row[11] || '').trim(),
    Board_Behavior: String(row[12] || '').trim(),
    Source_Title: String(row[13] || '').trim(),
    Source_URL: String(row[14] || '').trim(),
    Status: String(row[15] || 'PENDING').trim().toUpperCase()
  };
}

function initializeInterviewExperiencesSheet_(ssOpt) {
  const ss = ssOpt || getSpreadsheet_();
  let sh = ss.getSheetByName(INTERVIEW_EXP_SHEET);
  let created = false;
  let appendedCount = 0;
  if (!sh || sh.getLastRow() === 0) {
    if (!sh) sh = ss.insertSheet(INTERVIEW_EXP_SHEET);
    const allRows = [INTERVIEW_EXP_HEADERS_].concat(DEFAULT_INTERVIEW_EXP_SEED_);
    sh.getRange(1, 1, allRows.length, INTERVIEW_EXP_HEADERS_.length).setValues(allRows);
    sh.getRange(1, 1, 1, INTERVIEW_EXP_HEADERS_.length).setFontWeight('bold');
    sh.setFrozenRows(1);
    created = true;
    appendedCount = DEFAULT_INTERVIEW_EXP_SEED_.length;
  } else {
    const lastR = sh.getLastRow();
    const existingIds = {};
    if (lastR > 1) {
      sh.getRange(2, 1, lastR - 1, 1).getValues().forEach(function(r) {
        const id = String(r[0] || '').trim();
        if (id) existingIds[id] = true;
      });
    }
    const missingRows = DEFAULT_INTERVIEW_EXP_SEED_.filter(function(sr) {
      return !existingIds[String(sr[0] || '').trim()];
    });
    if (missingRows.length) {
      sh.getRange(lastR + 1, 1, missingRows.length, INTERVIEW_EXP_HEADERS_.length).setValues(missingRows);
      appendedCount = missingRows.length;
    }
  }
  return { sheet: sh, created: created, appendedCount: appendedCount };
}

function adminInitInterviewSheet(passcode) {
  verifyAdminPasscode_(passcode);
  const ss = getSpreadsheet_();
  const res = initializeInterviewExperiencesSheet_(ss);
  bumpAuxCacheEpoch_();
  const msg = res.created
    ? 'Created Interview_Experiences sheet & pre-seeded ' + res.appendedCount + ' verified Day-1 (08-Dec-2026) reports! 🎙️'
    : (res.appendedCount > 0
      ? 'Synced ' + res.appendedCount + ' new verified report(s) into Interview_Experiences & refreshed cache! 🎙️'
      : 'Interview_Experiences sheet is already up to date (refreshed stats & cleared cache).');
  return {
    ok: true,
    created: res.created,
    appendedCount: res.appendedCount,
    interviewExpStats: readAdminInterviewExpStats_(ss),
    liveExperiences: readInterviewExperiences_(ss, true),
    message: msg
  };
}

function sortInterviewExpNewestFirst_(list) {
  return list.sort(function(a, b) {
    const dCmp = String(b.Date || '').localeCompare(String(a.Date || ''));
    if (dCmp !== 0) return dCmp;
    return String(b.ID || '').localeCompare(String(a.ID || ''));
  });
}

function readInterviewExperiences_(ssOpt, liveOnly) {
  const ss = ssOpt || getSpreadsheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const sh = ss.getSheetByName(INTERVIEW_EXP_SHEET);
  if (!sh || sh.getLastRow() < 2) {
    const defaults = DEFAULT_INTERVIEW_EXP_SEED_.map(function(r) { return rowToInterviewExpObj_(r, tz); });
    return sortInterviewExpNewestFirst_(liveOnly ? defaults.filter(function(x) { return x.Status === 'LIVE'; }) : defaults);
  }
  const seedMap = {};
  DEFAULT_INTERVIEW_EXP_SEED_.forEach(function(sr) { seedMap[String(sr[0] || '').trim()] = sr; });
  const vals = sh.getDataRange().getValues();
  const out = [];
  const seenIds = {};
  for (let i = 1; i < vals.length; i++) {
    const id = String(vals[i][0] || '').trim();
    if (!id) continue;
    seenIds[id] = true;
    // Upgrade built-in IX-001..IX-014 rows to latest realistic Bengali edition while preserving all user-submitted rows!
    const rowUse = seedMap[id] ? seedMap[id] : vals[i];
    const obj = rowToInterviewExpObj_(rowUse, tz);
    if (liveOnly && obj.Status !== 'LIVE') continue;
    out.push(obj);
  }
  DEFAULT_INTERVIEW_EXP_SEED_.forEach(function(sr) {
    const sid = String(sr[0] || '').trim();
    if (sid && !seenIds[sid]) {
      const sObj = rowToInterviewExpObj_(sr, tz);
      if (!liveOnly || sObj.Status === 'LIVE') out.push(sObj);
    }
  });
  return sortInterviewExpNewestFirst_(out);
}

function readAdminInterviewExpStats_(ssOpt) {
  const ss = ssOpt || getSpreadsheet_();
  const sheetExists = Boolean(ss.getSheetByName(INTERVIEW_EXP_SHEET));
  const items = readInterviewExperiences_(ss, false);
  let liveCount = 0, pendingCount = 0, hiddenCount = 0;
  items.forEach(function(it) {
    if (it.Status === 'LIVE') liveCount++;
    else if (it.Status === 'PENDING') pendingCount++;
    else hiddenCount++;
  });
  return {
    sheetExists: sheetExists,
    total: items.length,
    liveCount: liveCount,
    pendingCount: pendingCount,
    hiddenCount: hiddenCount,
    items: items.slice(0, 80)
  };
}

function submitInterviewExperience(payload) {
  const p = payload || {};
  if (String(p.website || '').trim()) {
    return { ok: true, id: 'IX-OK', message: 'Thank you! Your interview experience has been submitted for quick verification.' };
  }

  const subject = String(p.subject || '').trim().slice(0, 60);
  const zone = String(p.zone || '').trim().slice(0, 70);
  const questions = String(p.questions || '').trim().slice(0, 2200);
  if (!subject) throw new Error('Please select your Subject.');
  if (!zone) throw new Error('Please select your Regional SSC Zone.');
  if (questions.length < 10) throw new Error('Please enter at least 10 characters describing the questions asked.');

  const devId = String(p.deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'anon';
  const cache = CacheService.getScriptCache();
  const coolKey = 'IXEXP_COOL_' + devId;
  if (cache.get(coolKey)) {
    throw new Error('Please wait a moment before submitting another report.');
  }
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const todayCompact = Utilities.formatDate(new Date(), tz, 'yyyyMMdd');
  const dayKey = 'IXEXP_DAY_' + todayCompact + '_' + devId;
  const dayCnt = parseInt(cache.get(dayKey) || '0', 10) || 0;
  if (dayCnt >= 5) {
    throw new Error('Daily submission limit reached for this device. Thank you for contributing!');
  }

  const rawDate = String(p.date || '').trim();
  const cleanDate = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate : Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const level = String(p.level || 'IX-X').trim().slice(0, 16) || 'IX-X';
  const boardInfo = String(p.boardInfo || '').trim().slice(0, 140);
  const demoTopic = String(p.demoTopic || '').trim().slice(0, 180);
  const ownDemoRaw = String(p.ownDemo || 'Yes').trim();
  const ownDemo = ['Yes', 'Mostly Yes', 'No'].indexOf(ownDemoRaw) >= 0 ? ownDemoRaw : 'Yes';
  const demoDur = String(p.demoDuration || '').trim().slice(0, 60);
  const totalDur = String(p.totalDuration || '').trim().slice(0, 60);
  const verNotes = String(p.verificationNotes || '').trim().slice(0, 900);
  const behavior = String(p.boardBehavior || '').trim().slice(0, 260);
  const srcTitle = String(p.sourceTitle || 'Candidate Direct Report').trim().slice(0, 120) || 'Candidate Direct Report';
  const rawUrl = String(p.sourceUrl || '').trim().slice(0, 260);
  const srcUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : '';

  const lock = LockService.getScriptLock();
  lock.waitLock(12000);
  let newId = '';
  try {
    const ss = getSpreadsheet_();
    const initRes = initializeInterviewExperiencesSheet_(ss);
    const sh = initRes.sheet;
    const nextNum = Math.max(6, sh.getLastRow());
    newId = 'IX-' + ('000' + nextNum).slice(-3) + '-' + Utilities.formatDate(new Date(), tz, 'HHmm');
    sh.appendRow([
      newId, cleanDate, level, subject, zone, boardInfo, demoTopic,
      ownDemo, demoDur, totalDur, verNotes, questions, behavior,
      srcTitle, srcUrl, 'PENDING'
    ]);
  } finally {
    lock.releaseLock();
  }

  cache.put(coolKey, '1', 90);
  cache.put(dayKey, String(dayCnt + 1), 86400);

  return {
    ok: true,
    id: newId,
    status: 'PENDING',
    message: 'Thank you! Report ' + newId + ' submitted for quick Admin verification before going LIVE.'
  };
}

function adminUpdateInterviewStatus(passcode, rowId, newStatus) {
  verifyAdminPasscode_(passcode);
  const targetId = String(rowId || '').trim();
  if (!targetId) throw new Error('Missing Interview Experience row ID.');
  const stClean = String(newStatus || 'LIVE').trim().toUpperCase();
  const finalSt = ['LIVE', 'PENDING', 'HIDDEN'].indexOf(stClean) >= 0 ? stClean : 'LIVE';

  const lock = LockService.getScriptLock();
  lock.waitLock(12000);
  let found = false;
  let ss;
  try {
    ss = getSpreadsheet_();
    const initRes = initializeInterviewExperiencesSheet_(ss);
    const sh = initRes.sheet;
    const last = sh.getLastRow();
    if (last > 1) {
      const ids = sh.getRange(2, 1, last - 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) {
        if (String(ids[i][0] || '').trim() === targetId) {
          sh.getRange(i + 2, 16).setValue(finalSt);
          found = true;
          break;
        }
      }
    }
  } finally {
    lock.releaseLock();
  }
  if (!found) throw new Error('Interview Experience ID not found: ' + targetId);

  bumpAuxCacheEpoch_();
  return {
    ok: true,
    id: targetId,
    status: finalSt,
    interviewExpStats: readAdminInterviewExpStats_(ss),
    liveExperiences: readInterviewExperiences_(ss, true),
    message: 'Report ' + targetId + ' updated to ' + finalSt + ' (cache refreshed).'
  };
}


// ==================== v8.3 CANDIDATE QUERY HELPDESK (MANUAL + AI ADMIN ANSWER ENGINE) ====================
const CANDIDATE_QUERY_HEADERS_ = [
  'ID', 'Timestamp', 'Name', 'Level', 'Subject', 'Zone',
  'Contact_Email', 'Question', 'Answer', 'Answered_By', 'Status', 'Answered_At'
];

function ensureCandidateQueriesSheet_(ssOpt) {
  const ss = ssOpt || getSpreadsheet_();
  let sh = ss.getSheetByName(CANDIDATE_QUERIES_SHEET);
  if (!sh) {
    sh = ss.insertSheet(CANDIDATE_QUERIES_SHEET);
    sh.getRange(1, 1, 1, CANDIDATE_QUERY_HEADERS_.length).setValues([CANDIDATE_QUERY_HEADERS_]);
    sh.getRange(1, 1, 1, CANDIDATE_QUERY_HEADERS_.length).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function rowToCandidateQueryObj_(row, tz) {
  return {
    id: String(row[0] || '').trim(),
    ts: String(row[1] || '').trim(),
    name: String(row[2] || 'Candidate').trim(),
    level: String(row[3] || 'IX-X').trim(),
    subject: String(row[4] || '').trim(),
    zone: String(row[5] || '').trim(),
    contact: String(row[6] || '').trim(),
    question: String(row[7] || '').trim(),
    answer: String(row[8] || '').trim(),
    answeredBy: String(row[9] || '').trim(),
    status: String(row[10] || 'PENDING').trim().toUpperCase(),
    answeredAt: String(row[11] || '').trim()
  };
}

function readCandidateQueries_(ssOpt, publishedOnly) {
  const ss = ssOpt || getSpreadsheet_();
  const sh = ss.getSheetByName(CANDIDATE_QUERIES_SHEET);
  if (!sh || sh.getLastRow() < 2) return [];
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const vals = sh.getDataRange().getValues();
  const out = [];
  for (let i = vals.length - 1; i >= 1; i--) {
    const id = String(vals[i][0] || '').trim();
    if (!id) continue;
    const obj = rowToCandidateQueryObj_(vals[i], tz);
    if (publishedOnly) {
      if (obj.status !== 'PUBLISHED' || !obj.answer) continue;
      out.push({
        id: obj.id, ts: obj.ts, name: obj.name, level: obj.level,
        subject: obj.subject, zone: obj.zone,
        question: obj.question, answer: obj.answer,
        answeredBy: obj.answeredBy || 'Admin (Subhajit Das)',
        answeredAt: obj.answeredAt
      });
      if (out.length >= 40) break;
    } else {
      out.push(obj);
      if (out.length >= 80) break;
    }
  }
  return out;
}

function readAdminCandidateQueryStats_(ssOpt) {
  const ss = ssOpt || getSpreadsheet_();
  const items = readCandidateQueries_(ss, false);
  let pendingCount = 0, publishedCount = 0, archivedCount = 0;
  items.forEach(function(it) {
    if (it.status === 'PUBLISHED') publishedCount++;
    else if (it.status === 'PENDING') pendingCount++;
    else archivedCount++;
  });
  return {
    total: items.length,
    pendingCount: pendingCount,
    publishedCount: publishedCount,
    archivedCount: archivedCount,
    items: items
  };
}

function submitCandidateQuery(payload) {
  const p = payload || {};
  if (String(p.website || '').trim()) {
    return { ok: true, id: 'Q-OK', message: 'আপনার প্রশ্ন জমা হয়েছে! অ্যাডমিন উত্তর দিলে এখানে প্রকাশিত হবে।' };
  }
  const question = String(p.question || '').trim().slice(0, 1000);
  if (question.length < 6) {
    throw new Error('অনুগ্রহ করে আপনার প্রশ্নটি কমপক্ষে ৬ অক্ষরে স্পষ্টভাবে লিখুন।');
  }
  const name = String(p.name || 'Candidate').trim().slice(0, 60) || 'Candidate';
  const level = String(p.level || 'IX-X').trim().slice(0, 16) || 'IX-X';
  const subject = String(p.subject || '').trim().slice(0, 60);
  const zone = String(p.zone || '').trim().slice(0, 60);
  const contact = String(p.contact || '').trim().slice(0, 90);

  const devId = String(p.deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'anon';
  const cache = CacheService.getScriptCache();
  const coolKey = 'CQ_COOL_' + devId;
  if (cache.get(coolKey)) {
    throw new Error('অনুগ্রহ করে ১ মিনিট পর আবার প্রশ্ন পাঠান।');
  }
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const dayKey = 'CQ_DAY_' + Utilities.formatDate(new Date(), tz, 'yyyyMMdd') + '_' + devId;
  const dayCnt = parseInt(cache.get(dayKey) || '0', 10) || 0;
  if (dayCnt >= 6) {
    throw new Error('আজকের সর্বোচ্চ প্রশ্ন পাঠানোর সীমা পূর্ণ হয়েছে।');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(12000);
  let newId = '';
  try {
    const ss = getSpreadsheet_();
    const sh = ensureCandidateQueriesSheet_(ss);
    const nextNum = Math.max(1, sh.getLastRow());
    newId = 'Q-' + ('000' + nextNum).slice(-3) + '-' + Utilities.formatDate(new Date(), tz, 'HHmm');
    const ts = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm');
    sh.appendRow([newId, ts, name, level, subject, zone, contact, question, '', '', 'PENDING', '']);
  } finally {
    lock.releaseLock();
  }

  cache.put(coolKey, '1', 60);
  cache.put(dayKey, String(dayCnt + 1), 86400);

  return {
    ok: true,
    id: newId,
    message: 'আপনার প্রশ্ন (' + newId + ') অ্যাডমিনের কাছে পৌঁছেছে! উত্তর দিলে এখানে প্রকাশিত হবে (ইমেল দিলে ইমেলেও উত্তর পাবেন)।'
  };
}

function adminDraftQueryAnswerAI(passcode, queryId) {
  verifyAdminPasscode_(passcode);
  const targetId = String(queryId || '').trim();
  if (!targetId) throw new Error('Missing query ID.');

  const ss = getSpreadsheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const todayHuman = Utilities.formatDate(new Date(), tz, 'dd MMM yyyy');
  const allQ = readCandidateQueries_(ss, false);
  const qObj = allQ.find(function(x) { return x.id === targetId; });
  if (!qObj) throw new Error('Query not found: ' + targetId);

  // 1. LIVE PORTAL DATA LOOKUP FOR THIS CANDIDATE (Just like the Website Candidate Card!)
  const toolState = { clientCtx: {}, toolsUsed: [], sheetsConsulted: [], structuredCards: [], seenCardRolls: {} };
  let liveCandLookup = null;
  let liveSchoolLookup = null;
  try {
    const rollMatch = String((qObj.question || '') + ' ' + (qObj.contact || '') + ' ' + (qObj.name || '')).match(/\b(\d{12})\b/);
    const cleanName = String(qObj.name || '').replace(/[^a-zA-Z\s]/g, ' ').trim();
    const isGenericName = !cleanName || cleanName.length < 3 || /^(candidate|user|guest|anonymous|student|aspirant|teacher)$/i.test(cleanName);
    const searchQ = rollMatch ? rollMatch[1] : (!isGenericName ? cleanName : '');
    if (searchQ) {
      liveCandLookup = executeSubhaAiTool_('search_candidate_across_sheets', {
        query: searchQ,
        subject_hint: qObj.subject || '',
        level_hint: qObj.level || 'ALL'
      }, toolState);
      // Fallback: if level_hint was wrong (e.g. XI-XII candidate submitted under default IX-X), retry across ALL levels!
      if ((!liveCandLookup || !liveCandLookup.matchesCount) && qObj.level && qObj.level !== 'ALL') {
        liveCandLookup = executeSubhaAiTool_('search_candidate_across_sheets', {
          query: searchQ,
          subject_hint: qObj.subject || '',
          level_hint: 'ALL'
        }, toolState);
      }
      // Fallback 2: if subject_hint typo missed, retry across all sheets with name/roll alone!
      if ((!liveCandLookup || !liveCandLookup.matchesCount) && qObj.subject) {
        liveCandLookup = executeSubhaAiTool_('search_candidate_across_sheets', {
          query: searchQ,
          subject_hint: '',
          level_hint: 'ALL'
        }, toolState);
      }
    }
  } catch (eLookup) {}

  // Also fetch live Phase-1 Schools / ROPA Salary if the query mentions schools, vacancies, salary, or schemes!
  try {
    if (/school|vacanc|district|salary|ropa|scheme|স্কুল|শূন্যপদ|ভ্যাক্যান্সি|বেতন|প্রকল্প/i.test(qObj.question || '')) {
      liveSchoolLookup = executeSubhaAiTool_('analyze_phase1_schools_and_salary', {
        subject: qObj.subject || '',
        zone: qObj.zone || ''
      }, toolState);
    }
  } catch (eSch) {}

  const liveExp = readInterviewExperiences_(ss, true).slice(0, 10);
  const expDigest = liveExp.map(function(e) {
    return '[' + e.ID + ' ' + e.Zone + ' ' + e.Subject + '] Demo: ' + e.Demo_Topic + ' (' + e.Demo_Duration + ') | Verif: ' + e.Verification_Notes.slice(0, 200);
  }).join('\n');

  const candDataBlock = (liveCandLookup && liveCandLookup.matches && liveCandLookup.matches.length)
    ? JSON.stringify(liveCandLookup.matches.slice(0, 4)).slice(0, 6200)
    : 'NO_DIRECT_CANDIDATE_MATCH_FOUND (Searched: ' + String(qObj.name || '') + ' / ' + String(qObj.subject || 'ALL') + ')';
  const schoolDataBlock = liveSchoolLookup ? JSON.stringify(liveSchoolLookup).slice(0, 2200) : '';

  const groundedFacts =
    'TODAY DATE: ' + todayHuman + ' (Note: 10 Dec 2026 intimation/vacancy publication date has ALREADY passed — do NOT say "upcoming 10 Dec"!)\n' +
    'OFFICIAL WBSSC 2nd SLST 2025 RULES (FROM INTIMATION LETTER & NOTICES):\n' +
    '- Notification 764-SE dt 29.05.2025 & Office Memo 2098 dt 13.11.2026.\n' +
    '- General docs cutoff: 21.07.2025. EWS (2025-26): 01.04.2025–12.08.2025. OBC (945/1037-BCW): on/after 18.05.2026.\n' +
    '- B.Ed. NCTE: Same-year approval + Barasat asks College Leaving/Bonafide; Eastern (Burdwan) accepts University Affiliation Continuation Letter; Western (Bankura) takes 10-day written undertaking (মুচলেকা) till 20 Dec without cancelling interview.\n' +
    '- 04.12.2026 WBSSC Advisory: Indian Citizenship & No Court Conviction Affidavit.\n' +
    '- IX-X Schedules: Round 1 Memo 2177 (Bengali 08–15 Dec, Life Sci 11–23 Dec); Round 2 Memo 2342 (Phy Sci, Geo, Hist, Math, Eng, Hindi, Nepali: 16 Dec 2026 – 06 Feb 2027).\n' +
    '- XI-XII Phase-1 Counselling: Memo 2337 (14 PG subjects, 16–28 Dec 2026 at DK-7/2 Saltlake).\n' +
    '- ZONE IDENTIFICATION IN OUR PORTAL: Digit 1 of every WBSSC 12-digit Roll Number identifies the Regional SSC Zone (1=Eastern/Burdwan, 2=Northern/Malda, 3=Southern/Kolkata, 4=Western/Bankura, 5=South-Eastern/Barasat). Our website ALREADY calculates exact Overall Zone Panel Rank AND Category-Roster Same-Zone Ahead counts!\n\n' +
    'LIVE CANDIDATE PORTAL DATA (EXACT WEBSITE CANDIDATE CARD CALCULATION):\n' + candDataBlock + '\n' +
    (schoolDataBlock ? ('\nLIVE PHASE-1 SCHOOLS & ROPA 2019 DATA:\n' + schoolDataBlock + '\n') : '') +
    '\nVERIFIED LIVE INTERVIEW REPORTS (8–12 DEC):\n' + expDigest;

  const cfg = getAiConfigInternal_();
  if (cfg.hasKey && cfg.enabled) {
    const sysPrompt =
      'You are SUBHA AI (v8.0) assisting Subhajit Das (Admin, WBSSC 2nd SLST 2025 Portal) to draft an accurate, data-backed, empathetic reply to a candidate query.\n' +
      'CRITICAL DATA-FIRST RULES:\n' +
      '1. ALWAYS CHECK `LIVE CANDIDATE PORTAL DATA` FIRST! If the candidate is found there, NEVER give a generic refusal like "zone-wise rank is not published by WBSSC" — quote the EXACT live portal numbers!\n' +
      '2. If the candidate asks how many candidates are ahead of them in their Zone (or any specific zone like Western/Southern/Northern/Eastern/Barasat), clearly quote BOTH:\n' +
      '   - **Overall Zone Panel Rank (All Categories in Medium Panel):** from `overallZoneStanding` (e.g., Western Panel #103 / 199 → **102 জন** আপনার আগে ওয়েস্টার্ন জোনে আছেন — or the exact count for any requested zone from `overallZoneStanding.mediumAheadByAll5Zones`).\n' +
      '   - **Own Category Roster Same-Zone Ahead:** from `competitionAhead` (e.g., আপনার নিজস্ব SC ক্যাটাগরি রোস্টারে #16-এর আগে মোট 15 জনের মধ্যে **X জন** ওয়েস্টার্ন জোনের আছেন)।\n' +
      '   - Also briefly mention their Score, Master CMR, Medium Panel Rank, and a 1-line note that official counselling proceeds by overall merit/category rank while this portal zone count helps estimate local school competition.\n' +
      '3. If an IX-X candidate asks how many marks out of 20 they need in the interview, quote their exact `candidateCardPrediction` (Safe 1.0x score /80 + Moderate 16.0, Realistic WBSSC 17.5, and High-Scoring 18.5 board targets out of 20).\n' +
      '4. If multiple candidates share the same name in `LIVE CANDIDATE PORTAL DATA`, distinguish them by Roll No / Subject / Category / DOB or match the candidate\'s stated Subject & Zone.\n' +
      '5. Respond in clear, polite, natural Bengali (বাংলা) unless the candidate asked purely in English. Keep it structured, crisp (6–10 lines), and reassuring.\n\n' +
      groundedFacts;

    const userPrompt =
      'Candidate Name: ' + qObj.name + '\n' +
      'Level: ' + qObj.level + ' | Subject: ' + (qObj.subject || 'Not specified') + ' | Zone: ' + (qObj.zone || 'Not specified') + '\n' +
      'Question: ' + qObj.question;

    const res = callGeminiRest_(cfg.apiKey, cfg.model, sysPrompt, userPrompt, 1100);
    if (res && res.ok && res.text) {
      return {
        ok: true,
        source: 'gemini',
        model: res.model,
        matchedCount: (liveCandLookup && liveCandLookup.matchesCount) || 0,
        sheetsConsulted: toolState.sheetsConsulted,
        draft: String(res.text).trim()
      };
    }
  }

  // Smart Data-Backed Local Fallback if Gemini key is off!
  const qLow = qObj.question.toLowerCase();
  if (liveCandLookup && liveCandLookup.matches && liveCandLookup.matches.length) {
    const m0 = liveCandLookup.matches[0];
    const oz = m0.overallZoneStanding || {};
    const ca = m0.competitionAhead || {};
    const cp = m0.candidateCardPrediction || {};
    let dTxt = 'নমস্কার ' + m0.name + ' (' + m0.subject + ' · ' + m0.medium + ' · Roll: ' + m0.roll + ' · স্কোর: ' + m0.total + ')।\n\n' +
      'আমাদের পোর্টালের লাইভ ডেটা অনুযায়ী আপনার অবস্থান:\n' +
      '• সামগ্রিক মেধা তালিকা: Master CMR #' + (oz.masterCmr || '—') + '/' + (oz.masterTotal || '—') + ' | ' + m0.medium + ' Panel #' + (oz.mediumPanelRank || '—') + '/' + (oz.mediumPanelTotal || '—') + '\n' +
      (oz.zonePanelRank ? ('• ' + oz.zoneName + ' (সব ক্যাটাগরি মিলিয়ে প্যানেলে): আপনার র‍্যাঙ্ক #' + oz.zonePanelRank + ' / ' + oz.zonePanelTotal + ' — অর্থাৎ আপনার আগে মোট ' + oz.zonePanelAhead + ' জন ' + oz.zoneName + '-এ আছেন।\n') : '') +
      (ca.poolLabel ? ('• আপনার নিজস্ব ক্যাটাগরি (' + ca.poolLabel + ' · পজিশন #' + ca.officialPos + '): আপনার আগে মোট ' + ca.totalAhead + ' জনের মধ্যে ' + ca.sameZoneAhead + ' জন ' + ca.sameZoneName + '-এর প্রার্থী আছেন (Effective Rank: #' + ca.effectiveRank + ')।\n') : '');
    if (cp.type === 'IX_X_INTERVIEW_TARGET' && cp.realisticWbsscBoard_17_5) {
      dTxt += '• সম্ভাব্য ইন্টারভিউ টার্গেট (/২০): সাধারণ বোর্ড (১৭.৫ গড়) অনুযায়ী প্রায় ' + cp.realisticWbsscBoard_17_5.marksNeededOutOf20.toFixed(1) + '/২০ প্রয়োজন (' + cp.zoneTier + ')।\n';
    }
    dTxt += '\nআপনার কাউন্সেলিং/ইন্টারভিউয়ের জন্য অনেক শুভকামনা রইল!';
    return { ok: true, source: 'local_live_data', matchedCount: liveCandLookup.matches.length, draft: dTxt };
  }

  let localDraft = 'নমস্কার ' + qObj.name + ', আপনার প্রশ্নের জন্য ধন্যবাদ। ';
  if (/b\.?ed|ncte|affiliat|bonafide|বিএড|এনসিটিই/i.test(qLow)) {
    localDraft += 'WBSSC-এর ইন্টিমেশন লেটার অনুযায়ী পাসের বছরের B.Ed. কলেজের NCTE স্বীকৃতির প্রমাণ ও বোনাফাইড সঙ্গে রাখা জরুরি। কাগজ বাকি থাকলেও ইন্টারভিউ বাতিল হচ্ছে না — লিখিত মুচলেকা নিয়ে ১০ দিন (২০ ডিসেম্বর পর্যন্ত) সময় দেওয়া হচ্ছে।';
  } else if (/obc|ncl|ews|ওবিসি|ইডব্লিউএস/i.test(qLow)) {
    localDraft += 'অফিশিয়াল ইন্টিমেশন লেটারের নির্দেশ অনুযায়ী EWS সার্টিফিকেট (২০২৫-২৬) ০১.০৪.২০২৫ থেকে ১২.০৮.২০২৫-এর মধ্যে এবং OBC সার্টিফিকেট (945/1037-BCW) ১৮.০৫.২০২৬ বা তার পরে ইস্যু হওয়া বাধ্যতামূলক।';
  } else if (/affidavit|citizen|অ্যাফিডেভিট|নাগরিকত্ব/i.test(qLow)) {
    localDraft += '০৪.১২.২০২৬-এর WBSSC অ্যাডভাইজরি অনুযায়ী ভারতীয় নাগরিকত্ব ও কোনো আদালতে দোষী সাব্যস্ত না হওয়ার সপক্ষে অ্যাফিডেভিট সঙ্গে রাখা নিরাপদ।';
  } else if (/date|time|board|intimation|তারিখ|বোর্ড|ইন্টিমেশন/i.test(qLow)) {
    localDraft += 'আপনার নির্দিষ্ট Reporting Date, Time ও Board No. জানতে westbengalssc.com থেকে আপনার ব্যক্তিগত ইন্টিমেশন লেটার ডাউনলোড করুন।';
  } else {
    localDraft += 'আপনার সঠিক জোনভিত্তিক র‍্যাঙ্ক ও সামনে কতজন আছেন জানতে অনুগ্রহ করে আপনার ১২-সংখ্যার Roll No. ও Subject উল্লেখ করে প্রশ্ন করুন অথবা পোর্টালে নিজের নাম সার্চ করে Candidate Card দেখুন — শুভকামনা রইল!';
  }
  return { ok: true, source: 'local', matchedCount: 0, draft: localDraft };
}
function adminAnswerCandidateQuery(passcode, req) {
  verifyAdminPasscode_(passcode);
  const r = req || {};
  const targetId = String(r.id || '').trim();
  const action = String(r.action || 'SAVE').trim().toUpperCase();
  const answerText = String(r.answer || '').trim().slice(0, 2200);
  const answeredBy = String(r.answeredBy || 'Subhajit Das (Admin)').trim().slice(0, 60);
  const publishPublic = r.publishPublic !== false;
  const sendEmail = Boolean(r.sendEmail);

  if (!targetId) throw new Error('Missing Query ID.');
  if (action !== 'ARCHIVE' && answerText.length < 3) {
    throw new Error('Please write or generate an answer before saving.');
  }

  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const nowStr = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm');

  const lock = LockService.getScriptLock();
  lock.waitLock(12000);
  let found = false;
  let qRowData = null;
  let ss;
  try {
    ss = getSpreadsheet_();
    const sh = ensureCandidateQueriesSheet_(ss);
    const last = sh.getLastRow();
    if (last > 1) {
      const vals = sh.getRange(2, 1, last - 1, CANDIDATE_QUERY_HEADERS_.length).getValues();
      for (let i = 0; i < vals.length; i++) {
        if (String(vals[i][0] || '').trim() === targetId) {
          qRowData = rowToCandidateQueryObj_(vals[i], tz);
          if (action === 'ARCHIVE') {
            sh.getRange(i + 2, 11).setValue('ARCHIVED');
          } else {
            const nextSt = publishPublic ? 'PUBLISHED' : 'ANSWERED_PRIVATE';
            sh.getRange(i + 2, 9, 1, 4).setValues([[answerText, answeredBy, nextSt, nowStr]]);
          }
          found = true;
          break;
        }
      }
    }
  } finally {
    lock.releaseLock();
  }
  if (!found) throw new Error('Query ID not found: ' + targetId);

  let emailed = false;
  if (action !== 'ARCHIVE' && sendEmail && qRowData && qRowData.contact && qRowData.contact.indexOf('@') > 0) {
    try {
      const portalUrl = getWebAppUrl_();
      MailApp.sendEmail({
        to: qRowData.contact,
        subject: 'WBSSC 2nd SLST 2025 — আপনার প্রশ্নের উত্তর (' + targetId + ')',
        body: 'নমস্কার ' + qRowData.name + ',\n\nআপনার প্রশ্ন:\n' + qRowData.question + '\n\nউত্তর (' + answeredBy + '):\n' + answerText + '\n\nপোর্টাল লিঙ্ক: ' + (portalUrl || '') + '\n— Subhajit Das (WBSSC 2nd SLST 2025 Result Intelligence Portal)'
      });
      emailed = true;
    } catch (mailErr) {}
  }

  bumpAuxCacheEpoch_();

  return {
    ok: true,
    id: targetId,
    emailed: emailed,
    queryStats: readAdminCandidateQueryStats_(ss),
    publishedQueries: readCandidateQueries_(ss, true),
    message: action === 'ARCHIVE'
      ? ('Query ' + targetId + ' archived.')
      : ('Answer saved & ' + (publishPublic ? 'published LIVE' : 'saved privately') + (emailed ? ' + emailed to candidate' : '') + ' ✅')
  };
}


// ==================== v8.4.2 GEMINI 3.8 FREE HUMAN BENGALI AUDIO (RIFF-SAFE + DRIVE & CACHE RESILIENT) ====================
const INTERVIEW_AUDIO_CHAPTERS_BN_ = [{"id": "ch1", "num": "১", "short": "১. ৮–১৩ ডিসে চিত্র", "title": "অধ্যায় ১: ৮–১৩ ডিসেম্বর সার্বিক চিত্র ও ১৬ ডিসেম্বরের রাউন্ড-২ প্রস্তুতি", "text": "নমস্কার, WBSSC দ্বিতীয় SLST ২০২৫ নবম-দশম স্তরের ১৩ই ডিসেম্বর পর্যন্ত সম্পূর্ণ আপডেটেড বাংলা অডিও স্টোরিতে আপনাকে স্বাগত। ৮ই ডিসেম্বর থেকে বাংলা এবং ১১ ও ১২ই ডিসেম্বর থেকে জীবনবিজ্ঞানের প্রথম রাউন্ড ভেরিফিকেশন ও ইন্টারভিউ রাজ্যের পাঁচটি আঞ্চলিক কমিশনে পুরোদমে চলছে। আর ১৬ই ডিসেম্বর থেকে ৬ই ফেব্রুয়ারি ২০২৭ পর্যন্ত হিন্দি, ভৌতবিজ্ঞান, ভূগোল, ইতিহাস, গণিত, ইংরেজি ও নেপালি — এই বাকি সাতটি বিষয়ের দ্বিতীয় রাউন্ড শুরু হচ্ছে। এখনও পর্যন্ত সংকলিত চোদ্দোটি যাচাইকৃত অভিজ্ঞতা অনুযায়ী প্রতিটি বোর্ডে তিন থেকে পাঁচজন সদস্য থাকছেন, যাঁদের মাঝখানে বিষয় বিশেষজ্ঞ মূল প্রশ্ন করছেন। বোর্ডের সামগ্রিক পরিবেশ অত্যন্ত আন্তরিক ও সহযোগিতাপূর্ণ। গড় ইন্টারভিউ চলছে ছয় থেকে আট মিনিট, যদিও কোনো কোনো বোর্ডে পনেরো থেকে কুড়ি মিনিটও লাগছে। মনে রাখবেন, ইন্টারভিউয়ের সময় কম মানেই খারাপ নম্বর নয় — ১২ই ডিসেম্বর কলকাতা সাউদার্ন জোনে এক প্রার্থী সাতটি প্রশ্নের নির্ভুল উত্তর দেওয়ায় বোর্ড মাত্র সাত-আট মিনিটেই সন্তুষ্ট হয়ে সেশন শেষ করেছে।"}, {"id": "ch2", "num": "২", "short": "২. ভেরিফিকেশন ও মুচলেকা", "title": "অধ্যায় ২: ১২ ডিসেম্বরের নতুন ভেরিফিকেশন নিয়ম, OBC, B.Ed. NCTE ও মুচলেকা", "text": "এবার ভেরিফিকেশন টেবিলের সবচেয়ে গুরুত্বপূর্ণ নিয়মগুলো মন দিয়ে শুনুন। ১২ই ডিসেম্বর কলকাতা ও বারাসাত জোনে প্রবেশ ও যাচাইয়ের জন্য ইন্টিমেশন লেটারের অন্তত দুটি কপি এবং নির্দিষ্ট ক্রমে সাজানো স্ব-প্রত্যয়িত ফটোকপির সেট চাওয়া হয়েছে — তাই সবসময় তিন-চার কপি ইন্টিমেশন লেটার সঙ্গে রাখুন। আধার কার্ড, মাধ্যমিক অ্যাডমিট ও স্নাতকের তিন বছরের মার্কশিট-সার্টিফিকেট খুঁটিয়ে মিলিয়ে দেখা হচ্ছে। ২০২৫-২৬ অর্থবর্ষের EWS সার্টিফিকেট ১লা এপ্রিল থেকে ১২ই আগস্ট ২০২৫-এর মধ্যে ইস্যু হতে হবে; আর OBC-NCL প্রার্থীদের ক্ষেত্রে ১৮ই মে ২০২৬ বা তার পরের পুনর্নবীকৃত সার্টিফিকেটের পাশাপাশি আগের সমস্ত পুরোনো OBC সার্টিফিকেটও সঙ্গে নিয়ে যাওয়া নিরাপদ। ৪ঠা ডিসেম্বরের নির্দেশিকা অনুযায়ী নাগরিকত্ব হলফনামাও রাখুন। ভিনরাজ্য ও বেসরকারি কলেজের B.Ed. প্রার্থীদের পাসের বছরের NCTE অনুমোদন চাওয়া হচ্ছে। পূর্ব জোন বর্ধমানে বিশ্ববিদ্যালয়ের অ্যাফিলিয়েশন কন্টিনিউয়েশন লেটার গৃহীত হয়েছে, আর ১২ই ডিসেম্বর বারাসাত জোনে কোনো বাড়তি ঝামেলা ছাড়াই NCTE কপি মসৃণভাবে মেনে নেওয়া হয়েছে। সবচেয়ে বড় আশ্বাসের কথা হলো, কোনো নথি বাকি থাকলেও কাউকে বাদ দেওয়া হচ্ছে না — পশ্চিমাঞ্চল বাঁকুড়ায় দশ দিন বা কুড়িই ডিসেম্বর পর্যন্ত সময় দিয়ে লিখিত মুচলেকা নিয়ে নিশ্চিন্তে ইন্টারভিউ দেওয়ার সুযোগ মিলছে।"}, {"id": "ch3", "num": "৩", "short": "৩. ৪-মি. টাইমার ও ব্যাকআপ", "title": "অধ্যায় ৩: হোয়াইটবোর্ড, ৪-মিনিটের কড়া টাইমার ও ব্যাকআপ টপিকের জরুরি সতর্কতা", "text": "ডেমো ক্লাস বা লেকচার ডেমোনস্ট্রেশনের ক্ষেত্রে গত কয়েকদিনে দারুণ কিছু বাস্তব ট্রেন্ড দেখা গেছে। প্রথমত, রাজ্যের প্রতিটি কেন্দ্রে চক-ডাস্টারের বদলে হোয়াইটবোর্ড ও মার্কার পেন ব্যবহার করা হচ্ছে। কলকাতা সাউদার্ন জোনের একাধিক জীবনবিজ্ঞান বোর্ডে ১১ ও ১২ই ডিসেম্বর ঠিক চার মিনিটের অ্যালার্ম টাইমার চালু ছিল — সময় শেষ হলেই চিত্র আঁকার মাঝপথেও থামিয়ে সরাসরি ভাইভায় চলে যাচ্ছেন। দ্বিতীয়ত, বেশিরভাগ বোর্ড তারিখ, শ্রেণি বা কবির নাম লেখার আনুষ্ঠানিকতা বাদ দিয়ে এক মিনিটের মধ্যে সরাসরি মূল পাঠদানে ঢুকতে বলছেন। বাঁকুড়ার একাধিক বোর্ড প্যানেল সদস্যদের ছাত্র ভেবে নাটকীয় B.Ed. অভিনয় করা অপছন্দ করেছে এবং অনেকেই একই কবিতা 'আয় আরো বেঁধে বেঁধে থাকি' বলার ফলে টপিক বদলাতে বলেছে। আর ১২ই ডিসেম্বর বারাসাত জোনে এক চমকপ্রদ ঘটনা ঘটেছে — এক জীবনবিজ্ঞান প্রার্থীকে তাঁর প্রস্তুত জীববৈচিত্র্য টপিকের বদলে আগের প্রার্থীর হোয়াইটবোর্ডে এঁকে যাওয়া মানব হৃৎপিণ্ডের ছবি দেখিয়ে সংবহন তন্ত্র পড়াতে বলা হয়। তাই সবার জন্য সেরা কৌশল হলো আলাদা অধ্যায় থেকে অন্তত চার-পাঁচটি ব্যাকআপ টপিক — বিশেষত জীবনবিজ্ঞানে উদ্ভিদবিদ্যা, প্রাণিবিদ্যা ও শারীরবিদ্যা তিন শাখা থেকেই একটি করে — ভালোভাবে তৈরি রাখা।"}, {"id": "ch4", "num": "৪", "short": "৪. বাংলা ও B.Ed. প্রশ্ন", "title": "অধ্যায় ৪: বাংলা (সব জোন) ও B.Ed. মেথড পেপারের হুবহু প্রশ্নোত্তর", "text": "বাংলা বিষয়ের পাঁচটি জোনের অভিজ্ঞতায় দেখা গেছে, ডেমোর পাশাপাশি ব্যাকরণ, স্পেশাল পেপার ও পাঠ্যবইয়ের বাইরের সাহিত্য থেকে দ্রুত ক্রস-প্রশ্ন করা হচ্ছে। ব্যাকরণ থেকে ধরা হয়েছে অধিকরণ ও অপাদান কারকের পার্থক্য, কর্তৃ-কর্ম বাচ্য, প্রযোজক ও প্রযোজ্য কর্তা, মুখ্য ও গৌণ কর্ম, অপিনিহিতি বনাম অভিশ্রুতি, 'মৌমাছি' ও 'রাজর্ষি'-র সমাস এবং 'সংক্ষেপ' শব্দের সঠিক বানান। মধ্যযুগ ও আধুনিক সাহিত্য থেকে এসেছে বৈষ্ণব ও শাক্ত পদাবলী, পূর্বরাগের পর্যায়, ভাবসম্মেলনের দশটি দশা, মাথুর, প্রেমবৈচিত্র্য ও আক্ষেপানুরাগ এবং মঙ্গলকাব্যের ধাঁচে লেখা 'সারদামঙ্গল'। রবীন্দ্রসাহিত্য থেকে গোরার ধর্ম, গীতাঞ্জলির প্রকাশকাল ও গান সংখ্যা, প্রথম সার্থক ছোটগল্প 'ভিখারিণী', 'রক্তকরবী'-র অপ্রধান চরিত্র ও 'রবীন্দ্রজীবনী' জিজ্ঞাসা করা হয়েছে। বারাসাত জোনে 'অভিষেক' ডেমো থেকে মধুসূদনের 'কৃষ্ণকুমারী', 'বুড়ো শালিকের ঘাড়ে রোঁ' ও 'একেই কি বলে সভ্যতা' প্রহসনের শ্রেষ্ঠত্ব, আর B.Ed. মেথড থেকে আরোহী পদ্ধতি, স্কিমা ও বৌদ্ধিক বিকাশ ধরা হয়েছে। এছাড়াও 'বন্দে মাতরম্', 'নীলকণ্ঠ পাখির খোঁজে', 'সেই সময়', 'তুঙ্গভদ্রার তীরে', শঙ্খ ঘোষের 'কবিতার মুহূর্ত', লোকসাহিত্য এবং সমসাময়িক সাহিত্য পত্রিকার নাম জানতে চাওয়া হয়েছে।"}, {"id": "ch5", "num": "৫", "short": "৫. জীবনবিজ্ঞান (১১–১২ ডিসে)", "title": "অধ্যায় ৫: ১১–১২ ডিসেম্বর জীবনবিজ্ঞান (কলকাতা-বারাসাত) আসল প্রশ্ন ও শেষ টিপস", "text": "১১ ও ১২ই ডিসেম্বর কলকাতা সাউদার্ন ও বারাসাত জোনের জীবনবিজ্ঞান বোর্ডগুলোতে ছিল গভীর কনসেপচুয়াল প্রশ্নের ছড়াছড়ি। সালোকসংশ্লেষের আলোক দশা ডেমো থেকে ধরা হয়েছে জলের আলোক-বিশ্লেষণে ম্যাঙ্গানিজ-ক্লোরাইড কমপ্লেক্স, লাল ও নীল আলোয় শোষণ বর্ণালি, এমারসন প্রভাব, কলা পাতা ও গাঢ় সবুজ পাতার রঙের পার্থক্য, অ্যান্টিবডির গঠন, চলন-গমনে আমাজনের ওয়াকিং পাম গাছ এবং নিউরনের সল্টেটরি কন্ডাকশন ও মেমোরি সেল। ১২ই ডিসেম্বর কলকাতা বোর্ড ওয়ানে কোষচক্র থেকে G0 দশা, মেটাফেজ ও চোখের অন্ধবিন্দু; অসম্পূর্ণ প্রকটতা থেকে মেন্ডেলের সূত্র, ইমাস্কুলেশন ও যকৃতের ফ্যাগোসাইটিক কুফার কোষ; এবং প্রতিবর্ত পথ থেকে পঞ্চম করোটিক স্নায়ু ট্রাইজেমিনাল ও সমবেদী বনাম পরাসমবেদী স্নায়ু জিজ্ঞাসা করা হয়েছে। একাধিক প্রার্থীকে ভিটামিনের শ্রেণিবিভাগ ও প্রতিটি ভিটামিনের রাসায়নিক নাম ধরা হয়েছে। আর রেচন তন্ত্র ও নেফ্রন ডেমো থেকে এসেছে পোডোসাইট, জাক্সটাগ্লোমেরুলার অ্যাপারেটাস বা JGA, ইন-সিটু বনাম এক্স-সিটু সংরক্ষণ, সাইন্যাপস বনাম সাইন্যাপসিস, রেনিন বনাম রেন্নিন, ভ্যাসোপ্রেসিন বা ADH এবং সোডিয়াম পুনঃশোষণে অ্যালডোস্টেরনের ভূমিকা। শেষে সবার জন্য একটাই মূলমন্ত্র — নিজের সিলেবাসের মৌলিক ধারণা, নিজ জেলার নদী-মনীষী-বিজ্ঞানী ও সরকারি প্রকল্পগুলো ঝালিয়ে নিন; কোনো উত্তর না জানলে বিনয়ের সাথে বলুন, স্যার এই মুহূর্তে জানা নেই। ১৬ই ডিসেম্বরের দ্বিতীয় রাউন্ডসহ সকল পরীক্ষার্থীর জন্য রইল অসংখ্য শুভকামনা!"}, {"id": "ch6", "num": "৬", "short": "৬. রাউন্ড-২ ফিজিক্যাল ও ২১ ডিসে রায়", "title": "অধ্যায় ৬: ১৪–২১ ডিসেম্বর লাইফ সায়েন্স, রাউন্ড-২ ফিজিক্যাল সায়েন্স (কলকাতা-বারাসাত) ও ২১ ডিসে EWS রায়", "text": "নমস্কার, ২১শে ডিসেম্বর ২০২৬ রাত পর্যন্ত সর্বশেষ আপডেটেড অধ্যায় ৬-এ আপনাকে স্বাগত। প্রথমেই জরুরি আইনি ও অফিশিয়াল আপডেট — ১৭ থেকে ২১শে ডিসেম্বর পর্যন্ত WBSSC অফিশিয়াল ওয়েবসাইটে কোনো নতুন নোটিশ আসেনি। ১৬ই ডিসেম্বরের নোটিশ নম্বর ২৪০৬ এখনও সর্বশেষ, তাই আগামীকাল ২২শে ডিসেম্বরের ফিলোসফিসহ একাদশ-দ্বাদশ শ্রেণির কাউন্সেলিং স্থগিত থাকছে, কিন্তু নবম-দশম শ্রেণির দ্বিতীয় রাউন্ড ইন্টারভিউ পুরোদমে চলছে। আজ ২১শে ডিসেম্বর কলকাতা হাইকোর্টে বিচারপতি অমৃতা সিনহা সংরক্ষিত রায়ে EWS সংরক্ষণের ১২ই আগস্ট ২০২৫ কাট-অফ তারিখ বহাল রেখেছেন — অর্থাৎ ১২ই আগস্ট ২০২৫-এর পরে ইস্যু হওয়া EWS সার্টিফিকেট গ্রহণযোগ্য হবে না, এমনকি ২১শে জুলাইয়ের আগে আবেদন করে থাকলেও নয়। এবার শুনুন ১৭ থেকে ২১শে ডিসেম্বর কলকাতা সাউদার্ন ও বারাসাত জোনে ফিজিক্যাল সায়েন্স দ্বিতীয় রাউন্ডের পাঁচটি বাস্তব অভিজ্ঞতা। বালিগঞ্জ কেন্দ্রে ইন্টিমেশন লেটারের দুটি কপি, অ্যাপ্লিকেশন ফর্ম, B.Ed.-এর চারটি সেমিস্টারের মার্কশিট ও অফলাইন স্বাক্ষরিত বোনাফাইড চাওয়া হয়েছে, আর বারাসাতে SDO OBC সার্টিফিকেটের পুনর্নবীকরণের তারিখ খুঁটিয়ে দেখা হয়েছে। প্রতিটি ফিজিক্যাল সায়েন্স বোর্ডে পদার্থবিদ্যা ও রসায়ন দুই শাখার বিশেষজ্ঞই থাকছেন — তাই ফিজিক্স অনার্সদেরও জৈব ও অজৈব রসায়ন ধরা হচ্ছে। ১৭ই ডিসেম্বর বোর্ড ৪-এ সমাবয়বতা ডেমো থেকে D ও L ল্যাকটিক অ্যাসিড, এনানশিওমার, নাইট্রোজেন-অক্সিজেনের ইলেকট্রন আসক্তি ও ভ্যান ডার ওয়ালস সমীকরণ ধরা হয়েছে। ১৮ই ডিসেম্বর বালিগঞ্জ বোর্ড ১-এ কার্য-ক্ষমতা-শক্তি ডেমো থেকে ঠেলা বনাম টানা, আসানসোলের সাম্প্রতিক দুর্ঘটনা থেকে মিথেন গ্যাসের গঠন ও বন্ধন কোণ, জল-অ্যামোনিয়ার হাইড্রোজেন বন্ধন, LED, নীল আকাশ ও অর্ধপরিবাহী ধরা হয়েছে। একই দিনে বারাসাত বোর্ড ৪-এ সাড়ে ছয় মিনিটের শব্দ তরঙ্গ ডেমোর পর অনুনাদ, শ্রুতি নির্বন্ধন, বাদুড়ের প্রতিধ্বনি, যুগ্ম লবণ ও ধাতুকল্প জিজ্ঞাসা করা হয়। আর ২১শে ডিসেম্বর সাউদার্ন জোন টেবিল ২-এ রাসায়নিক বন্ধন ডেমোর পর প্রার্থীকে সরাসরি কাগজ-কলম দিয়ে অ্যালুমিনিয়াম কার্বাইডসহ ১২ থেকে ১৪টি রাসায়নিক সংকেত লেখানো হয়েছে এবং ৪ ডিগ্রি সেন্টিগ্রেডে জলের ব্যতিক্রান্ত প্রসারণ রসায়নের হাইড্রোজেন বন্ধন দিয়ে ব্যাখ্যা করতে বলা হয়েছে। আগামী প্রার্থীদের জন্য পরামর্শ — পদার্থবিদ্যা ও রসায়ন দুই শাখার মৌলিক সূত্র, সংকেত লেখা ও ক্রস-প্রশ্ন ভালোভাবে ঝালিয়ে যান!"}, {"id": "ch7", "num": "৭", "short": "৭. ভূগোল-ইতিহাস-গণিত (২১–২৭ ডিসে)", "title": "অধ্যায় ৭: ২১–২৭ ডিসেম্বর রাউন্ড-২ ভূগোল, ইতিহাস ও গণিত (বোর্ড ২ বনাম বোর্ড ৫) এবং ২৭ ডিসে সর্বশেষ আপডেট", "text": "নমস্কার, ২৭শে ডিসেম্বর ২০২৬ পর্যন্ত WBSSC দ্বিতীয় SLST ২০২৫ নবম-দশম রাউন্ড-২ ইন্টারভিউয়ের একদম তাজা অডিও ডিব্রিফে স্বাগত! ২১ থেকে ২৪শে ডিসেম্বর ভূগোল ইন্টারভিউয়ে কলকাতা ও বারাসাত জোনে বোর্ডের হেডার ছাড়াই সরাসরি ৩ থেকে ৫ মিনিটের ডেমো হয়েছে — বিশেষত বায়ুমণ্ডলের স্তরবিন্যাস, স্তূপ পর্বত, ল্যাপস রেট, ফেরেলের সূত্র, ডোলড্রামস, এল নিনো-লা নিনা, ভন থুনেন ও SEZ-EEZ থেকে বারবার প্রশ্ন এসেছে; বারাসাতে প্র্যাকটিক্যাল জিওগ্রাফির কার্টোগ্রাম ও এজ-সেক্স পিরামিডও ধরা হয়েছে। ২৩ থেকে ২৫শে ডিসেম্বর ইতিহাসে বড় সতর্কবার্তা: কলকাতা জোনে একাধিক বোর্ড প্রার্থীর প্রথম ও দ্বিতীয় পছন্দের ইউরোপীয় বা ভারতীয় টপিক বাতিল করে ব্যাকআপ টপিক চাইছে — তাই ভারত ও ইউরোপ মিলিয়ে অন্তত ৪টি মজবুত ডেমো তৈরি রাখুন, আর সাঁওতাল বিদ্রোহ, তেভাগা, মরিচঝাঁপি, অবশিল্পায়ন ও ফরাসি কর ব্যবস্থা ভালো করে ঝালিয়ে নিন। এবার সবচেয়ে নতুন ২৬ ও ২৭শে ডিসেম্বরের গণিত ইন্টারভিউ (দক্ষিণ জোন, ৫টি বোর্ড চলবে ৩০শে ডিসেম্বর পর্যন্ত): এখানে বোর্ডভেদে আকাশ-পাতাল পার্থক্য দেখা গেছে! বোর্ড ২-এ ১৫ মিনিটেরও বেশি সময় ধরে তীব্র স্নাতক ও M.Sc. স্তরের পিওর ম্যাথ ভাইভা হয়েছে — ল্যাগ্রাঞ্জ উপপাদ্য, ফাইনাইট ফিল্ড, রিং, ম্যাট্রিক্স ছাড়া লিনিয়ার ট্রান্সফর্মেশনের র‍্যাঙ্ক — আর হোয়াইটবোর্ডে না তুলেই বসে মাত্র ৩০ সেকেন্ডের লম্ববৃত্তাকার চোঙের ডেমো নেওয়া হয়েছে! অন্যদিকে বোর্ড ৫ ছিল ভীষণ আন্তরিক — পুরো ৪ মিনিটের বৃত্তের ক্ষেত্রফল ডেমো ও প্রার্থীর পছন্দমতো প্রশ্ন ধরা হয়েছে। বহু বোর্ড ৫টি ডেমোর নাম শুনে ১টি বেছে নিচ্ছে এবং দ্বিঘাত সমীকরণ বা চোঙ থেকে সরাসরি 3D জ্যামিতির জেনারেটিং লাইন, কার্নেল ও রিং-ফিল্ডে চলে যাচ্ছে! আর ২৭শে ডিসেম্বর পর্যন্ত অফিশিয়াল স্ট্যাটাস: ১৬ই ডিসেম্বরের Memo 2406-এর পর WBSSC-তে নতুন নোটিশ নেই — একাদশ-দ্বাদশ কাউন্সেলিং স্থগিত, গ্রুপ সি ও ডি-তে কোনো স্থগিতাদেশ নেই, আর নবম-দশম ইন্টারভিউ নির্ধারিত সূচিতেই পুরোদমে চলছে!"}, {"id": "ch8", "num": "৮", "short": "৮. নতুন নিয়ম (১৭%/৭%) ভয়েস গাইড", "title": "অধ্যায় ৮: একাদশ-দ্বাদশ নতুন নিয়ম (১৭% অভিজ্ঞ + ৭% ফ্রেশার) — সম্পূর্ণ বাংলা ভয়েস ব্যাখ্যা", "text": "নমস্কার বন্ধুরা। খুব সহজ ও পরিষ্কার ভাষায় বুঝে নিন, আমরা এই পোর্টালে একাদশ-দ্বাদশ স্তরের নতুন নিয়মটি ঠিক কীভাবে হিসাব করেছি। প্রথমেই আসল প্রেক্ষাপটটা মনে রাখা দরকার। ২০২৫-এর দ্বিতীয় SLST একাদশ-দ্বাদশ স্তরে গত ২১শে জানুয়ারি ২০২৬ যে প্রথম প্যানেলটি বেরিয়েছিল, তাতে পুরনো ১৭ শতাংশ OBC সংরক্ষণ ছিল — অর্থাৎ ১০ শতাংশ OBC-A এবং ৭ শতাংশ OBC-B। কিন্তু ২৮শে সেপ্টেম্বর ২০২৬ সেই প্রথম প্যানেলটি বাতিল হয়ে যায় এবং ৪ঠা ডিসেম্বর ২০২৬ নতুন করে দ্বিতীয় প্যানেল ও ওয়েটিং লিস্ট প্রকাশিত হয় ৭ শতাংশ একত্রিত OBC রোস্টার মেনে। এতে বহু যোগ্য ২০১৬-র OBC শিক্ষক-শিক্ষিকার আসন কমে যাওয়ায় বিষয়টি সুপ্রিম কোর্টে ওঠে এবং ১৬ই ডিসেম্বরের Memo 2406 বিজ্ঞপ্তিতে একাদশ-দ্বাদশ কাউন্সেলিং অনির্দিষ্টকালের জন্য স্থগিত রাখা হয়। এই জটিলতা কাটাতেই ২০০৯ সালের প্রাথমিক নিয়োগের ধাঁচে একটি সমাধানের কথা ব্যাপকভাবে আলোচিত হচ্ছে — যাকে আমরা সহজ ভাষায় নতুন নিয়ম বা ২০০৯ ফর্মুলা বলছি। এবার দেখুন আসন সংখ্যা আমরা কীভাবে ভাগ করেছি, যাতে একটি আসনও কম বা বেশি না হয়। গত ২৫শে সেপ্টেম্বর ২০২৬ প্রকাশিত WBSSC-র সংশোধিত তালিকা অনুযায়ী একাদশ-দ্বাদশ স্তরে মোট আসন সংখ্যা ঠিক ১২,৪৪৫টি — এটিকে আমরা একদম স্থির রেখেছি। সুপ্রিম কোর্টের নির্দেশ অনুযায়ী ২০১৬-র প্রথম SLST-তে একাদশ-দ্বাদশের চূড়ান্ত পদ ছিল ৫,৭১২টি। প্রতিটি বিষয়ের ২০১৬-র শূন্যপদকে সেই ৫,৭১২ অনুপাতে স্কেল করে এবং ২০২৫-এর মোট আসনের সীমার মধ্যে রেখে আমরা পেয়েছি ৫,৬৮৬টি অভিজ্ঞ বা ইন-সার্ভিস আসন। আর ১২,৪৪৫ থেকে এই ৫,৬৮৬ বাদ দিয়ে বাকি ঠিক ৬,৭৫৯টি আসন সম্পূর্ণভাবে সংরক্ষিত রাখা হয়েছে ফ্রেশার প্রার্থীদের জন্য। প্রতিটি বিষয় ও মাধ্যম অনুযায়ী, অভিজ্ঞ আসন যোগ ফ্রেশার আসন সমান সবসময় ২০২৫-এর মোট আসনই থাকবে। তৃতীয় ধাপটি সবচেয়ে গুরুত্বপূর্ণ — ক্যাটাগরি অনুযায়ী সংরক্ষণ হিসাব। বর্তমান রোস্টারে SC ২২ শতাংশ, ST ৬ শতাংশ, EWS ১০ শতাংশ এবং PH ৩ শতাংশ — এই চারটি ক্যাটাগরির হার আগের ও বর্তমান দুই নিয়মেই এক। তাই প্রতিটি বিষয় ও মাধ্যমে SC, ST, EWS এবং PH-এর মোট আসন সংখ্যা আমরা ২০২৫-এর সরকারি তালিকার সাথে হুবহু সমান রেখে, শুধু অভিজ্ঞ ও ফ্রেশার পুলের অনুপাতে ভাগ করে দিয়েছি। এবার OBC-র ক্ষেত্রে: অভিজ্ঞ বা ২০১৬-র ৫,৬৮৬টি আসনে প্রয়োগ করা হয়েছে ১৭ শতাংশ OBC — যার মধ্যে ১০ শতাংশ OBC-A বা ৫৬৪টি আসন এবং ৭ শতাংশ OBC-B বা ৩৯০টি আসন। আর ফ্রেশারদের ৬,৭৫৯টি আসনে প্রয়োগ করা হয়েছে ৭ শতাংশ একত্রিত OBC — অর্থাৎ ৪৬৮টি আসন। ফলে বর্তমান ৭ শতাংশ প্যানেলের ৮৮৯টি OBC আসনের জায়গায় নতুন নিয়মে মোট OBC আসন বেড়ে দাঁড়াচ্ছে ১,৪২২টি — অর্থাৎ ৫৩৩টি OBC আসন পুনরুদ্ধার হচ্ছে, আর সাধারণ বা GEN আসন ঠিক সেই অনুযায়ী সমন্বিত হচ্ছে। এবার বলছি সবচেয়ে কাজের অংশ — আপনার নিজের নতুন র‍্যাঙ্ক আর আপনার আগে ঠিক কারা আছেন তা আমরা কীভাবে বের করেছি! আমরা ২১শে জানুয়ারির প্রথম প্যানেলের ১,১৭৩ পাতা থেকে ৯,৭৭০ জন এবং ৪ঠা ডিসেম্বরের সংশোধিত ওয়েটিং লিস্টের ১,০৯৮ পাতা থেকে আরও ৯,১৫৭ জন নতুন প্রার্থীকে একত্রিত করে মোট ১৮,৯২৭ জন প্রার্থীর একটি সম্পূর্ণ ডেটাবেস তৈরি করেছি। যে ৬১ জনের পিডিএফে অভিজ্ঞতার নম্বর ছাপা থাকলেও মোট নম্বরে যোগ হয়নি, তাও নিখুঁতভাবে যাচাই করে ঠিক করা হয়েছে। এরপর প্রতিটি বিষয় ও মাধ্যমের মধ্যে যাদের অভিজ্ঞতার নম্বর আছে তাদের রাখা হয়েছে অভিজ্ঞ পুলে, আর যাদের অভিজ্ঞতার নম্বর শূন্য তাদের রাখা হয়েছে ফ্রেশার পুলে। প্রতিটি পুলের ভেতরে মোট নম্বর, তারপর OMR এবং শেষে ইন্টারভিউ নম্বর অনুযায়ী নতুন মেধাক্রম তৈরি করা হয়েছে। তাই এখন আপনি যখনই নিজের রোল নম্বর বা কোনো ক্যান্ডিডেট কার্ড খুলবেন, এক ঝলকেই দেখতে পাবেন ২০১৬, ২০২৫ প্রথম, ২০২৫ দ্বিতীয় এবং নতুন নিয়মে আপনার র‍্যাঙ্ক — আর এক ক্লিকেই দেখতে পাবেন আপনার ঠিক আগে নামসহ কতজন প্রার্থী রয়েছেন! সবশেষে একটি বড় তথ্য ও জরুরি সতর্কতা। আমাদের ১৮,৯২৭ জন প্রার্থীর সম্পূর্ণ বিশ্লেষণে দেখা গেছে, নতুন নিয়ম চালু হলে প্লাস-টেন অভিজ্ঞতার প্রাচীর সরে যাওয়ায় ওয়েটিং লিস্টে থাকা ৪,০৬৭ জন প্রার্থী — যার মধ্যে ৩,৩৪১ জন ফ্রেশার এবং ৭২৬ জন অভিজ্ঞ শিক্ষক — সরাসরি নির্বাচিত প্যানেলে উঠে আসার দারুণ সম্ভাবনা তৈরি হচ্ছে! বিশেষ করে বাংলা, ইংরেজি, ইতিহাস, ভূগোল, রাষ্ট্রবিজ্ঞান, দর্শন, এডুকেশন ও রসায়নে ফ্রেশারদের কাট-অফ অনেকটাই নামছে। আর যদি কোনো বিষয়ে ২০১৬-র সব অভিজ্ঞ আসন পূর্ণ না হয়, তবে স্পিলওভার নিয়মে সেই ফাঁকা আসনও ফ্রেশারদের পুলে চলে আসতে পারে — যা আপনি রিটেনশন স্লাইডার কমিয়ে-বাড়িয়ে নিজেই যাচাই করতে পারবেন। তবে অবশ্যই মনে রাখবেন, এটি সরকারি কোনো WBSSC বিজ্ঞপ্তি নয়; এটি ২১শে জানুয়ারি ও ৪ঠা ডিসেম্বরের সরকারি তথ্যের ওপর ভিত্তি করে তৈরি একটি বিশ্লেষণমূলক হোয়াট-ইফ সিমুলেটর। চূড়ান্ত নিয়ম সম্পূর্ণভাবে ২০২৭ সালের ফেব্রুয়ারিতে সুপ্রিম কোর্টের নির্দেশ এবং WBSSC-র অফিশিয়াল নোটিশের ওপর নির্ভরশীল। ধন্যবাদ এবং আপনাদের সকলের জন্য রইল আন্তরিক শুভেচ্ছা!"}];

function getAudioChapterCacheMap_() {
  try {
    const raw = PropertiesService.getScriptProperties().getProperty('INT_AUDIO_CH_MAP_V2') || '{}';
    const parsed = JSON.parse(raw);
    return (parsed && typeof parsed === 'object') ? parsed : {};
  } catch (e) { return {}; }
}

function saveAudioChapterCacheMap_(m) {
  PropertiesService.getScriptProperties().setProperty('INT_AUDIO_CH_MAP_V2', JSON.stringify(m || {}));
}

// ==================== v12.32.0 REAL HUMAN / STUDIO 24kHz BENGALI VOICE NOTE (NEW RULE 17%/7%) ====================
const NEW_RULE_VOICE_CHAPTERS_BN_ = [{"id":"nr1","num":"১","short":"১. কেন নতুন নিয়ম?","title":"অধ্যায় ১: একাদশ-দ্বাদশ কাউন্সেলিং কেন স্থগিত হলো ও নতুন নিয়মের আলোচনা কেন?","text":"নমস্কার বন্ধুরা। খুব সহজ ও পরিষ্কার ভাষায় বুঝে নিন, আমরা এই পোর্টালে একাদশ-দ্বাদশ স্তরের নতুন নিয়মটি ঠিক কীভাবে হিসাব করেছি। প্রথমেই আসল প্রেক্ষাপটটা মনে রাখা দরকার। ২০২৫-এর দ্বিতীয় SLST একাদশ-দ্বাদশ স্তরে গত ২১শে জানুয়ারি ২০২৬ যে প্রথম প্যানেলটি বেরিয়েছিল, তাতে পুরনো ১৭ শতাংশ OBC সংরক্ষণ ছিল — অর্থাৎ ১০ শতাংশ OBC-A এবং ৭ শতাংশ OBC-B। কিন্তু ২৮শে সেপ্টেম্বর ২০২৬ সেই প্রথম প্যানেলটি বাতিল হয়ে যায় এবং ৪ঠা ডিসেম্বর ২০২৬ নতুন করে দ্বিতীয় প্যানেল ও ওয়েটিং লিস্ট প্রকাশিত হয় ৭ শতাংশ একত্রিত OBC রোস্টার মেনে। এতে বহু যোগ্য ২০১৬-র OBC শিক্ষক-শিক্ষিকার আসন কমে যাওয়ায় বিষয়টি সুপ্রিম কোর্টে ওঠে এবং ১৬ই ডিসেম্বরের Memo 2406 বিজ্ঞপ্তিতে একাদশ-দ্বাদশ কাউন্সেলিং অনির্দিষ্টকালের জন্য স্থগিত রাখা হয়। এই জটিলতা কাটাতেই ২০০৯ সালের প্রাথমিক নিয়োগের ধাঁচে একটি সমাধানের কথা ব্যাপকভাবে আলোচিত হচ্ছে — যাকে আমরা সহজ ভাষায় নতুন নিয়ম বা ২০০৯ ফর্মুলা বলছি।"},{"id":"nr2","num":"২","short":"২. শূন্যপদ বিভাজন","title":"অধ্যায় ২: ১২,৪৪৫টি শূন্যপদ কীভাবে অভিজ্ঞ (২০১৬) ও ফ্রেশার — দুই ভাগে ভাগ হয়েছে?","text":"এবার দেখুন আসন সংখ্যা আমরা কীভাবে ভাগ করেছি, যাতে একটি আসনও কম বা বেশি না হয়। গত ২৫শে সেপ্টেম্বর ২০২৬ প্রকাশিত WBSSC-র সংশোধিত তালিকা অনুযায়ী একাদশ-দ্বাদশ স্তরে মোট আসন সংখ্যা ঠিক ১২,৪৪৫টি — এটিকে আমরা একদম স্থির রেখেছি। সুপ্রিম কোর্টের নির্দেশ অনুযায়ী ২০১৬-র প্রথম SLST-তে একাদশ-দ্বাদশের চূড়ান্ত পদ ছিল ৫,৬১৪টি। প্রতিটি বিষয়ের ২০১৬-র শূন্যপদকে সেই ৫,৬১৪ অনুপাতে স্কেল করে এবং ২০২৫-এর মোট আসনের সীমার মধ্যে রেখে আমরা পেয়েছি ৫,৫৯১টি অভিজ্ঞ বা ইন-সার্ভিস আসন। আর ১২,৪৪৫ থেকে এই ৫,৫৯১ বাদ দিয়ে বাকি ঠিক ৬,৮৫৪টি আসন সম্পূর্ণভাবে সংরক্ষিত রাখা হয়েছে ফ্রেশার প্রার্থীদের জন্য। প্রতিটি বিষয় ও মাধ্যম অনুযায়ী, অভিজ্ঞ আসন যোগ ফ্রেশার আসন সমান সবসময় ২০২৫-এর মোট আসনই থাকবে।"},{"id":"nr3","num":"৩","short":"৩. ১৭% বনাম ৭% রোস্টার","title":"অধ্যায় ৩: বর্তমান রোস্টার বজায় রেখে ১৭% OBC (A+B) ও ৭% OBC কীভাবে হিসাব হয়েছে?","text":"তৃতীয় ধাপটি সবচেয়ে গুরুত্বপূর্ণ — ক্যাটাগরি অনুযায়ী সংরক্ষণ হিসাব। বর্তমান রোস্টারে SC ২২ শতাংশ, ST ৬ শতাংশ, EWS ১০ শতাংশ এবং PH ৩ শতাংশ — এই চারটি ক্যাটাগরির হার আগের ও বর্তমান দুই নিয়মেই এক। তাই প্রতিটি বিষয় ও মাধ্যমে SC, ST, EWS এবং PH-এর মোট আসন সংখ্যা আমরা ২০২৫-এর সরকারি তালিকার সাথে হুবহু সমান রেখে, শুধু অভিজ্ঞ ও ফ্রেশার পুলের অনুপাতে ভাগ করে দিয়েছি। এবার OBC-র ক্ষেত্রে: অভিজ্ঞ বা ২০১৬-র ৫,৫৯১টি আসনে প্রয়োগ করা হয়েছে ১৭ শতাংশ OBC — যার মধ্যে ১০ শতাংশ OBC-A বা ৫৬৪টি আসন এবং ৭ শতাংশ OBC-B বা ৩৯০টি আসন। আর ফ্রেশারদের ৬,৮৫৪টি আসনে প্রয়োগ করা হয়েছে ৭ শতাংশ একত্রিত OBC — অর্থাৎ ৪৬৮টি আসন। ফলে বর্তমান ৭ শতাংশ প্যানেলের ৮৮৯টি OBC আসনের জায়গায় নতুন নিয়মে মোট OBC আসন বেড়ে দাঁড়াচ্ছে ১,৪২২টি — অর্থাৎ ৫৩৩টি OBC আসন পুনরুদ্ধার হচ্ছে, আর সাধারণ বা GEN আসন ঠিক সেই অনুযায়ী সমন্বিত হচ্ছে।"},{"id":"nr4","num":"৪","short":"৪. র‍্যাঙ্ক ও আমার আগে কারা","title":"অধ্যায় ৪: ১৮,৯২৭ জন প্রার্থীর ডেটা থেকে আপনার নতুন র‍্যাঙ্ক ও আপনার আগে কারা আছেন কীভাবে বের হচ্ছে?","text":"এবার বলছি সবচেয়ে কাজের অংশ — আপনার নিজের নতুন র‍্যাঙ্ক আর আপনার আগে ঠিক কারা আছেন তা আমরা কীভাবে বের করেছি! আমরা ২১শে জানুয়ারির প্রথম প্যানেলের ১,১৭৩ পাতা থেকে ৯,৭৭০ জন এবং ৪ঠা ডিসেম্বরের সংশোধিত ওয়েটিং লিস্টের ১,০৯৮ পাতা থেকে আরও ৯,১৫৭ জন নতুন প্রার্থীকে একত্রিত করে মোট ১৮,৯২৭ জন প্রার্থীর একটি সম্পূর্ণ ডেটাবেস তৈরি করেছি। যে ৬১ জনের পিডিএফে অভিজ্ঞতার নম্বর ছাপা থাকলেও মোট নম্বরে যোগ হয়নি, তাও নিখুঁতভাবে যাচাই করে ঠিক করা হয়েছে। এরপর প্রতিটি বিষয় ও মাধ্যমের মধ্যে যাদের অভিজ্ঞতার নম্বর আছে তাদের রাখা হয়েছে অভিজ্ঞ পুলে, আর যাদের অভিজ্ঞতার নম্বর শূন্য তাদের রাখা হয়েছে ফ্রেশার পুলে। প্রতিটি পুলের ভেতরে মোট নম্বর, তারপর OMR এবং শেষে ইন্টারভিউ নম্বর অনুযায়ী নতুন মেধাক্রম তৈরি করা হয়েছে। তাই এখন আপনি যখনই নিজের রোল নম্বর বা কোনো ক্যান্ডিডেট কার্ড খুলবেন, এক ঝলকেই দেখতে পাবেন ২০১৬, ২০২৫ প্রথম, ২০২৫ দ্বিতীয় এবং নতুন নিয়মে আপনার র‍্যাঙ্ক — আর এক ক্লিকেই দেখতে পাবেন আপনার ঠিক আগে নামসহ কতজন প্রার্থী রয়েছেন!"},{"id":"nr5","num":"৫","short":"৫. সুযোগ ও আইনি সতর্কতা","title":"অধ্যায় ৫: ফ্রেশার ও ওয়েটিং প্রার্থীদের বড় সুখবর এবং জরুরি আইনি সতর্কবার্তা","text":"সবশেষে একটি বড় তথ্য ও জরুরি সতর্কতা। আমাদের ১৮,৯২৭ জন প্রার্থীর সম্পূর্ণ বিশ্লেষণে দেখা গেছে, নতুন নিয়ম চালু হলে প্লাস-টেন অভিজ্ঞতার প্রাচীর সরে যাওয়ায় ওয়েটিং লিস্টে থাকা ৪,০৬৭ জন প্রার্থী — যার মধ্যে ৩,৩৪১ জন ফ্রেশার এবং ৭২৬ জন অভিজ্ঞ শিক্ষক — সরাসরি নির্বাচিত প্যানেলে উঠে আসার দারুণ সম্ভাবনা তৈরি হচ্ছে! বিশেষ করে বাংলা, ইংরেজি, ইতিহাস, ভূগোল, রাষ্ট্রবিজ্ঞান, দর্শন, এডুকেশন ও রসায়নে ফ্রেশারদের কাট-অফ অনেকটাই নামছে। আর যদি কোনো বিষয়ে ২০১৬-র সব অভিজ্ঞ আসন পূর্ণ না হয়, তবে স্পিলওভার নিয়মে সেই ফাঁকা আসনও ফ্রেশারদের পুলে চলে আসতে পারে — যা আপনি রিটেনশন স্লাইডার কমিয়ে-বাড়িয়ে নিজেই যাচাই করতে পারবেন। তবে অবশ্যই মনে রাখবেন, এটি সরকারি কোনো WBSSC বিজ্ঞপ্তি নয়; এটি ২১শে জানুয়ারি ও ৪ঠা ডিসেম্বরের সরকারি তথ্যের ওপর ভিত্তি করে তৈরি একটি বিশ্লেষণমূলক হোয়াট-ইফ সিমুলেটর। চূড়ান্ত নিয়ম সম্পূর্ণভাবে ২০২৭ সালের ফেব্রুয়ারিতে সুপ্রিম কোর্টের নির্দেশ এবং WBSSC-র অফিশিয়াল নোটিশের ওপর নির্ভরশীল। ধন্যবাদ এবং আপনাদের সকলের জন্য রইল আন্তরিক শুভেচ্ছা!"}];

function getNewRuleVoiceChapter_(chId) {
  const id = String(chId || '').trim();
  return NEW_RULE_VOICE_CHAPTERS_BN_.find(function(x) { return x.id === id; }) || null;
}

function getActiveAudioChapters_() {
  let overrides = {};
  try {
    const raw = PropertiesService.getScriptProperties().getProperty('INT_AUDIO_SCRIPTS_JSON') || '{}';
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') overrides = parsed;
  } catch (e) {}

  return INTERVIEW_AUDIO_CHAPTERS_BN_.map(function(baseCh) {
    const ov = overrides[baseCh.id];
    if (!ov || typeof ov !== 'object') {
      return { id: baseCh.id, num: baseCh.num, short: baseCh.short, title: baseCh.title, text: baseCh.text, isCustom: false };
    }
    return {
      id: baseCh.id,
      num: baseCh.num,
      short: String(ov.short || baseCh.short).trim().slice(0, 48) || baseCh.short,
      title: String(ov.title || baseCh.title).trim().slice(0, 140) || baseCh.title,
      text: String(ov.text || baseCh.text).trim().slice(0, 1800) || baseCh.text,
      isCustom: true
    };
  });
}

function getOrCreateAudioFolder_() {
  const props = PropertiesService.getScriptProperties();
  const fid = String(props.getProperty('INT_AUDIO_FOLDER_ID') || '').trim();
  if (fid) {
    try {
      const f = DriveApp.getFolderById(fid);
      if (f && !f.isTrashed()) return f;
    } catch (e) {}
  }
  const it = DriveApp.getFoldersByName('WBSSC_SLST_Audio_Cache');
  const folder = it.hasNext() ? it.next() : DriveApp.createFolder('WBSSC_SLST_Audio_Cache');
  props.setProperty('INT_AUDIO_FOLDER_ID', folder.getId());
  return folder;
}

function getInterviewAudioConfig_() {
  const props = PropertiesService.getScriptProperties();
  const driveId = String(props.getProperty('INT_AUDIO_DRIVE_ID') || '').trim();
  const customUrl = String(props.getProperty('INT_AUDIO_CUSTOM_URL') || '').trim();
  const rawVoice = String(props.getProperty('INT_AUDIO_VOICE') || 'Aoede').trim();
  const voiceName = rawVoice.replace(/\s*\([^)]*gemini[^)]*\)/gi, '').trim() || 'Aoede';
  const updatedAt = String(props.getProperty('INT_AUDIO_UPDATED_AT') || '').trim();
  const rawLabel = String(props.getProperty('INT_AUDIO_LABEL') || '').trim();
  const defaultLabel = 'বাংলা অডিও স্টোরি — ৮–১৩ ডিসে ১৪টি রিপোর্ট, বাংলা ও জীবনবিজ্ঞান (৫টি অধ্যায়)';
  const label = (!rawLabel || /gemini/i.test(rawLabel)) ? defaultLabel : rawLabel;

  const chMap = getAudioChapterCacheMap_();
  const savedChapters = [];
  Object.keys(chMap).forEach(function(k) {
    if (chMap[k] && chMap[k].fileId) savedChapters.push(k);
  });
  const aiCfg = getAiConfigInternal_();
  const hasCustom = Boolean(driveId || customUrl);
  const hasStudioAudio = hasCustom || savedChapters.length > 0;
  return {
    hasStudioAudio: hasStudioAudio,
    hasCustomAudio: hasCustom,
    geminiReady: Boolean(aiCfg.hasKey),
    savedChapters: savedChapters.sort(),
    savedCount: savedChapters.length,
    driveFileId: driveId,
    customUrl: customUrl,
    downloadUrl: driveId
      ? ('https://drive.google.com/uc?export=download&id=' + driveId)
      : (customUrl || (chMap.ch1 && chMap.ch1.fileId ? ('https://drive.google.com/uc?export=download&id=' + chMap.ch1.fileId) : '')),
    voiceName: voiceName,
    updatedAt: updatedAt,
    label: label,
    chapters: getActiveAudioChapters_()
  };
}

function extractDriveFileIdFromInput_(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  const m = s.match(/\/d\/([a-zA-Z0-9_-]{15,})/) || s.match(/[?&]id=([a-zA-Z0-9_-]{15,})/);
  if (m && m[1]) return m[1];
  if (/^[a-zA-Z0-9_-]{15,}$/.test(s)) return s;
  return '';
}

function isAlreadyRiffWav_(signedBytes) {
  // 'R'=82, 'I'=73, 'F'=70, 'F'=70 -> Gemini 3.8 TTS returns a complete RIFF WAV by default!
  return signedBytes && signedBytes.length > 44
    && signedBytes[0] === 82 && signedBytes[1] === 73
    && signedBytes[2] === 70 && signedBytes[3] === 70;
}

function isAlreadyAudioContainer_(signedBytes, mimeType) {
  const m = String(mimeType || '').toLowerCase();
  if (isAlreadyRiffWav_(signedBytes)) return true;
  if (m.indexOf('mp3') >= 0 || m.indexOf('mpeg') >= 0 || m.indexOf('ogg') >= 0 || m.indexOf('mp4') >= 0 || m.indexOf('webm') >= 0) return true;
  return false;
}

function buildWavBytesFromPcm_(pcmSignedBytes, sampleRate) {
  // CRITICAL FIX v8.4.2: Never double-wrap if Gemini 3.8 TTS already returned a valid RIFF WAV!
  if (isAlreadyRiffWav_(pcmSignedBytes)) {
    return pcmSignedBytes;
  }
  const dataLen = pcmSignedBytes.length;
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
  const blockAlign = numChannels * (bitsPerSample / 8);
  const hdr = new Array(44);
  const putStr = function(off, str) { for (let i = 0; i < str.length; i++) hdr[off + i] = str.charCodeAt(i); };
  const putU32 = function(off, v) { hdr[off] = v & 0xFF; hdr[off+1] = (v >> 8) & 0xFF; hdr[off+2] = (v >> 16) & 0xFF; hdr[off+3] = (v >> 24) & 0xFF; };
  const putU16 = function(off, v) { hdr[off] = v & 0xFF; hdr[off+1] = (v >> 8) & 0xFF; };
  putStr(0, 'RIFF'); putU32(4, 36 + dataLen); putStr(8, 'WAVE');
  putStr(12, 'fmt '); putU32(16, 16); putU16(20, 1); putU16(22, numChannels);
  putU32(24, sampleRate); putU32(28, byteRate); putU16(32, blockAlign); putU16(34, bitsPerSample);
  putStr(36, 'data'); putU32(40, dataLen);
  return hdr.map(function(b) { return b > 127 ? b - 256 : b; }).concat(pcmSignedBytes);
}

function synthesizeGeminiTtsChunkRaw_(apiKey, voiceName, pureBengaliText, styleOpt) {
  let lastErr = 'Studio Voice unavailable';
  const cleanText = String(pureBengaliText || '').trim();
  const styleDesc = String(styleOpt || 'warm, natural, caring West Bengal Bengali educator').trim();

  for (let i = 0; i < GEMINI_TTS_MODELS.length; i++) {
    const model = GEMINI_TTS_MODELS[i];
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
    const is38 = /gemini-3\.8/i.test(model);

    const attempts = is38
      ? [
          {
            contents: [{ role: 'user', parts: [{ text: cleanText, speechMetadata: { style: styleDesc } }] }],
            generationConfig: {
              temperature: 1.0,
              responseModalities: ['AUDIO'],
              speechConfig: { languageCode: 'bn-IN', voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceName } } }
            }
          },
          {
            contents: [{ role: 'user', parts: [{ text: cleanText }] }],
            generationConfig: {
              temperature: 1.0,
              responseModalities: ['AUDIO'],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceName } } }
            }
          }
        ]
      : [
          {
            contents: [{ role: 'user', parts: [{ text: 'Read aloud naturally in warm West Bengal Bengali:\n\n' + cleanText }] }],
            generationConfig: {
              temperature: 1.0,
              responseModalities: ['AUDIO'],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceName } } }
            }
          }
        ];

    for (let aIdx = 0; aIdx < attempts.length; aIdx++) {
      try {
        const resp = UrlFetchApp.fetch(url, {
          method: 'post', contentType: 'application/json',
          headers: { 'x-goog-api-key': apiKey },
          payload: JSON.stringify(attempts[aIdx]), muteHttpExceptions: true
        });
        const rCode = resp.getResponseCode();
        const rText = resp.getContentText() || '';
        if (rCode >= 200 && rCode < 300) {
          const j = JSON.parse(rText);
          const parts = j && j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts;
          for (let k = 0; k < (parts || []).length; k++) {
            if (parts[k].inlineData && parts[k].inlineData.data) {
              const mime = String(parts[k].inlineData.mimeType || 'audio/wav');
              const rm = mime.match(/rate=(\d+)/i);
              return {
                ok: true,
                model: model,
                mimeType: mime,
                sampleRate: rm ? (parseInt(rm[1], 10) || 24000) : 24000,
                data: parts[k].inlineData.data
              };
            }
          }
          lastErr = 'Empty audio payload (' + model + ')';
          break;
        } else {
          let em = 'HTTP ' + rCode;
          try { const ej = JSON.parse(rText); if (ej && ej.error && ej.error.message) em += ': ' + ej.error.message.slice(0, 110); } catch (e) {}
          lastErr = model + ' -> ' + em;
          if (rCode === 400 && aIdx < attempts.length - 1) continue; // Retry cleanly without extra metadata!
          break;
        }
      } catch (err) {
        lastErr = model + ' -> ' + String(err);
        break;
      }
    }
  }
  return { ok: false, error: lastErr };
}


function splitTextForGeminiTts_(text, maxChars) {
  const limit = maxChars || 480;
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= limit) return [clean];
  const parts = clean.replace(/([।.?!])\s*/g, '$1|SPLIT|').split('|SPLIT|').map(function(s) { return s.trim(); }).filter(Boolean);
  const chunks = [];
  let buf = '';
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if ((buf + (buf ? ' ' : '') + p).length <= limit) {
      buf = buf ? (buf + ' ' + p) : p;
    } else {
      if (buf) chunks.push(buf);
      if (p.length > limit) {
        const subs = p.split(/[,;—–]\s*/).map(function(x) { return x.trim(); }).filter(Boolean);
        let sb = '';
        for (let j = 0; j < subs.length; j++) {
          if ((sb + (sb ? ', ' : '') + subs[j]).length <= limit) {
            sb = sb ? (sb + ', ' + subs[j]) : subs[j];
          } else {
            if (sb) chunks.push(sb);
            sb = subs[j].slice(0, limit);
          }
        }
        buf = sb;
      } else {
        buf = p;
      }
    }
  }
  if (buf) chunks.push(buf);
  return chunks.length ? chunks : [clean.slice(0, limit)];
}

function extractRawPcmAndRate_(signedBytes, fallbackRate) {
  let rate = fallbackRate || 24000;
  if (!signedBytes || !signedBytes.length) return { pcm: [], rate: rate };
  if (isAlreadyRiffWav_(signedBytes)) {
    const u8 = function(idx) { return signedBytes[idx] < 0 ? signedBytes[idx] + 256 : signedBytes[idx]; };
    const hdrRate = u8(24) | (u8(25) << 8) | (u8(26) << 16) | (u8(27) << 24);
    if (hdrRate >= 8000 && hdrRate <= 96000) rate = hdrRate;
    let dataOff = 44;
    for (let i = 12; i < Math.min(signedBytes.length - 8, 256); i++) {
      if (signedBytes[i] === 100 && signedBytes[i+1] === 97 && signedBytes[i+2] === 116 && signedBytes[i+3] === 97) {
        dataOff = i + 8;
        break;
      }
    }
    return { pcm: signedBytes.slice(dataOff), rate: rate };
  }
  return { pcm: signedBytes, rate: rate };
}

function synthesizeGeminiTtsLongWav_(apiKey, voiceName, fullText, styleOpt) {
  const chunks = splitTextForGeminiTts_(fullText, 480);
  if (!chunks.length) return { ok: false, error: 'Empty text' };
  if (chunks.length === 1) {
    const r1 = synthesizeGeminiTtsChunkRaw_(apiKey, voiceName, chunks[0], styleOpt);
    if (!r1.ok) return r1;
    const raw1 = Utilities.base64Decode(r1.data);
    const wav1 = isAlreadyAudioContainer_(raw1, r1.mimeType) ? raw1 : buildWavBytesFromPcm_(raw1, r1.sampleRate || 24000);
    return { ok: true, wavBytes: wav1, mimeType: isAlreadyRiffWav_(wav1) ? 'audio/wav' : (r1.mimeType || 'audio/wav'), model: r1.model, sampleRate: r1.sampleRate || 24000 };
  }
  let combinedPcm = [];
  let sampleRate = 24000;
  let usedModel = 'gemini-tts';
  const gapBytes = new Array(Math.round(24000 * 0.16) * 2);
  for (let g = 0; g < gapBytes.length; g++) gapBytes[g] = 0;

  for (let i = 0; i < chunks.length; i++) {
    const res = synthesizeGeminiTtsChunkRaw_(apiKey, voiceName, chunks[i], styleOpt);
    if (!res.ok) return { ok: false, error: 'Chunk ' + (i + 1) + '/' + chunks.length + ': ' + res.error };
    usedModel = res.model || usedModel;
    const raw = Utilities.base64Decode(res.data);
    const extracted = extractRawPcmAndRate_(raw, res.sampleRate || sampleRate);
    if (i === 0) sampleRate = extracted.rate || 24000;
    if (i > 0 && combinedPcm.length) combinedPcm = combinedPcm.concat(gapBytes);
    combinedPcm = combinedPcm.concat(extracted.pcm);
  }
  const finalWav = buildWavBytesFromPcm_(combinedPcm, sampleRate);
  return { ok: true, wavBytes: finalWav, mimeType: 'audio/wav', model: usedModel, sampleRate: sampleRate };
}

function testGemini38Voice() {
  const cfg = getAiConfigInternal_();
  if (!cfg.hasKey) { Logger.log('NO GEMINI_API_KEY SAVED'); return; }
  const res = synthesizeGeminiTtsChunkRaw_(cfg.apiKey, 'Aoede', 'নমস্কার! আপনার বাংলা অডিও একদম সঠিকভাবে কাজ করছে।');
  if (!res.ok) { Logger.log('FAILED: ' + res.error); return; }
  const raw = Utilities.base64Decode(res.data);
  const alreadyWav = isAlreadyRiffWav_(raw);
  const finalWav = buildWavBytesFromPcm_(raw, res.sampleRate || 24000);
  Logger.log('SUCCESS! model=' + res.model + ' | mime=' + res.mimeType + ' | alreadyRiffWav=' + alreadyWav + ' | finalWavKB=' + Math.round(finalWav.length / 1024));
}

function saveChapterWavToDriveSafe_(chId, wavBytes, model, voiceName) {
  try {
    const folder = getOrCreateAudioFolder_();
    const chMap = getAudioChapterCacheMap_();
    if (chMap[chId] && chMap[chId].fileId) {
      try { DriveApp.getFileById(chMap[chId].fileId).setTrashed(true); } catch (e) {}
    }
    const blob = Utilities.newBlob(wavBytes, 'audio/wav', 'WBSSC_IX_X_' + chId + '_Gemini38_BN.wav');
    const file = folder.createFile(blob);
    try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
    const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
    const ts = Utilities.formatDate(new Date(), tz, 'dd MMM yyyy, hh:mm a');
    const sizeKb = Math.round(wavBytes.length / 1024);
    chMap[chId] = { fileId: file.getId(), sizeKb: sizeKb, model: model, voice: voiceName, ts: ts };
    saveAudioChapterCacheMap_(chMap);

    const props = PropertiesService.getScriptProperties();
    props.deleteProperty('INT_AUDIO_DRIVE_ID');
    props.deleteProperty('INT_AUDIO_CUSTOM_URL');
    props.setProperty('INT_AUDIO_VOICE', voiceName);
    props.setProperty('INT_AUDIO_UPDATED_AT', ts);
    const existingLbl = String(props.getProperty('INT_AUDIO_LABEL') || '').trim();
    if (!existingLbl || /gemini/i.test(existingLbl)) {
      props.setProperty('INT_AUDIO_LABEL', 'বাংলা অডিও ব্রিফিং — IX–X অভিজ্ঞতা ও ভেরিফিকেশন (৫টি অধ্যায়)');
    }
    bumpAuxCacheEpoch_();
    return { ok: true, fileId: file.getId(), sizeKb: sizeKb, downloadUrl: 'https://drive.google.com/uc?export=download&id=' + file.getId() };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

function adminGenerateInterviewAudioBriefing(passcode, voiceNameOpt, chapterIdOpt) {
  verifyAdminPasscode_(passcode);
  const cfg = getAiConfigInternal_();
  if (!cfg.hasKey) {
    throw new Error('Please save your Google AI Studio Gemini API key in SUBHA AI Controls first.');
  }
  const reqV = String(voiceNameOpt || 'Aoede').trim();
  const voiceName = ALLOWED_TTS_VOICES.indexOf(reqV) >= 0 ? reqV : 'Aoede';
  const targetId = String(chapterIdOpt || 'ch1').trim();
  const activeChs = getActiveAudioChapters_();
  const ch = activeChs.find(function(x) { return x.id === targetId; }) || activeChs[0];

  const res = synthesizeGeminiTtsLongWav_(cfg.apiKey, voiceName, ch.text);
  if (!res.ok) {
    throw new Error('Studio Voice generation failed on ' + ch.id + ': ' + res.error);
  }
  const wavBytes = res.wavBytes;
  const saved = saveChapterWavToDriveSafe_(ch.id, wavBytes, res.model, voiceName);
  if (!saved.ok) {
    throw new Error('Generated via ' + res.model + ' but Drive save failed (authorize DriveApp in Apps Script): ' + saved.error);
  }

  return {
    ok: true,
    chapterId: ch.id,
    model: res.model,
    sizeKb: saved.sizeKb,
    interviewAudio: getInterviewAudioConfig_(),
    message: 'Saved ' + ch.id.toUpperCase() + ' (' + saved.sizeKb + ' KB Studio WAV) to Drive ✅'
  };
}



function adminSaveAudioChapterScript(passcode, req) {
  verifyAdminPasscode_(passcode);
  const r = req || {};
  const props = PropertiesService.getScriptProperties();

  // Optional: Update Main Audio Card Title
  if (typeof r.cardLabel === 'string' && r.cardLabel.trim()) {
    props.setProperty('INT_AUDIO_LABEL', r.cardLabel.trim().slice(0, 120));
  }

  let overrides = {};
  try {
    const raw = props.getProperty('INT_AUDIO_SCRIPTS_JSON') || '{}';
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') overrides = parsed;
  } catch (e) {}

  const chId = String(r.chapterId || 'ch1').trim();
  const baseCh = INTERVIEW_AUDIO_CHAPTERS_BN_.find(function(x) { return x.id === chId; });
  if (!baseCh) throw new Error('Invalid chapter ID: ' + chId);

  const prevChapters = getActiveAudioChapters_();
  const prevCh = prevChapters.find(function(x) { return x.id === chId; }) || baseCh;
  let textChanged = false;

  if (r.resetDefault) {
    delete overrides[chId];
    textChanged = (prevCh.text !== baseCh.text);
  } else {
    const newShort = String(r.short || baseCh.short).trim().slice(0, 48) || baseCh.short;
    const newTitle = String(r.title || baseCh.title).trim().slice(0, 140) || baseCh.title;
    const newText  = String(r.text || '').trim().slice(0, 1800);
    if (newText.length < 15) {
      throw new Error('Audio script text must be at least 15 characters.');
    }
    textChanged = (prevCh.text !== newText);
    overrides[chId] = { short: newShort, title: newTitle, text: newText };
  }

  props.setProperty('INT_AUDIO_SCRIPTS_JSON', JSON.stringify(overrides));

  // If the spoken text changed, invalidate ONLY this chapter's old Drive WAV so stale audio isn't played!
  if (textChanged || r.regenNow) {
    const chMap = getAudioChapterCacheMap_();
    if (chMap[chId] && chMap[chId].fileId) {
      try { DriveApp.getFileById(chMap[chId].fileId).setTrashed(true); } catch (e) {}
    }
    delete chMap[chId];
    saveAudioChapterCacheMap_(chMap);
  }

  bumpAuxCacheEpoch_();

  if (r.regenNow) {
    const genRes = adminGenerateInterviewAudioBriefing(passcode, r.voiceName || 'Aoede', chId);
    return {
      ok: true,
      chapterId: chId,
      regenerated: true,
      interviewAudio: genRes.interviewAudio,
      message: 'Script saved & ' + chId.toUpperCase() + ' human audio regenerated (' + genRes.sizeKb + ' KB WAV) ✅'
    };
  }

  return {
    ok: true,
    chapterId: chId,
    regenerated: false,
    interviewAudio: getInterviewAudioConfig_(),
    message: r.resetDefault
      ? (chId.toUpperCase() + ' restored to default Bengali script ✅')
      : ('Saved updated script for ' + chId.toUpperCase() + (textChanged ? ' (old audio cleared — ready to regenerate or auto-generate on play) ✅' : ' ✅'))
  };
}

function adminSaveCustomInterviewAudio(passcode, req) {
  verifyAdminPasscode_(passcode);
  const r = req || {};
  const props = PropertiesService.getScriptProperties();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const ts = Utilities.formatDate(new Date(), tz, 'dd MMM yyyy, hh:mm a');

  if (r.clear) {
    props.deleteProperty('INT_AUDIO_DRIVE_ID');
    props.deleteProperty('INT_AUDIO_CUSTOM_URL');
    props.deleteProperty('INT_AUDIO_UPDATED_AT');
    const oldMap = getAudioChapterCacheMap_();
    Object.keys(oldMap).forEach(function(k) {
      if (oldMap[k] && oldMap[k].fileId) {
        try { DriveApp.getFileById(oldMap[k].fileId).setTrashed(true); } catch (e) {}
      }
    });
    saveAudioChapterCacheMap_({});
    bumpAuxCacheEpoch_();
    return { ok: true, interviewAudio: getInterviewAudioConfig_(), message: 'Saved studio audio cleared.' };
  }

  const rawInput = String(r.audioInput || '').trim();
  const label = String(r.label || 'বাংলা অডিও ব্রিফিং (IX–X অভিজ্ঞতা ও ভেরিফিকেশন)').trim().slice(0, 100);
  if (!rawInput) throw new Error('Please paste a Google Drive File ID, Drive Share Link, or direct MP3/WAV audio URL.');

  const dId = extractDriveFileIdFromInput_(rawInput);
  if (dId) {
    props.setProperty('INT_AUDIO_DRIVE_ID', dId);
    props.deleteProperty('INT_AUDIO_CUSTOM_URL');
    props.setProperty('INT_AUDIO_VOICE', 'Custom Google Drive Audio');
  } else if (/^https?:\/\//i.test(rawInput)) {
    props.deleteProperty('INT_AUDIO_DRIVE_ID');
    props.setProperty('INT_AUDIO_CUSTOM_URL', rawInput.slice(0, 400));
    props.setProperty('INT_AUDIO_VOICE', 'Custom Direct Audio URL');
  } else {
    throw new Error('Invalid Google Drive ID or https:// audio URL.');
  }
  props.setProperty('INT_AUDIO_LABEL', label);
  props.setProperty('INT_AUDIO_UPDATED_AT', ts);
  bumpAuxCacheEpoch_();
  return { ok: true, interviewAudio: getInterviewAudioConfig_(), message: 'Custom Bengali Audio attached! 🎧' };
}


function adminUploadHumanVoiceNote(passcode, req) {
  verifyAdminPasscode_(passcode);
  const r = req || {};
  const chId = String(r.chapterId || 'nr1').trim();
  const validCh = getNewRuleVoiceChapter_(chId) || getActiveAudioChapters_().find(function(x) { return x.id === chId; });
  if (!validCh) throw new Error('Invalid chapter ID: ' + chId);

  const chMap = getAudioChapterCacheMap_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const ts = Utilities.formatDate(new Date(), tz, 'dd MMM yyyy, hh:mm a');

  if (r.clear) {
    if (chMap[chId] && chMap[chId].fileId) {
      try { DriveApp.getFileById(chMap[chId].fileId).setTrashed(true); } catch (e) {}
    }
    delete chMap[chId];
    saveAudioChapterCacheMap_(chMap);
    bumpAuxCacheEpoch_();
    return { ok: true, chapterId: chId, cleared: true, message: chId.toUpperCase() + ' cleared — will regenerate Studio Voice or accept a new recording ✅' };
  }

  // Option A: Paste a Google Drive share URL of your recorded MP3/M4A/WAV
  const driveLink = String(r.driveUrl || '').trim();
  if (driveLink) {
    const fid = extractDriveFileIdFromInput_(driveLink);
    if (!fid) throw new Error('Could not find a valid Google Drive file ID in that link.');
    const f = DriveApp.getFileById(fid);
    try { f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
    const mime = String(f.getMimeType() || 'audio/mpeg');
    const sizeKb = Math.round(Number(f.getSize() || 0) / 1024);
    chMap[chId] = { fileId: fid, sizeKb: sizeKb, model: 'Real Human Recording', voice: String(r.speakerName || 'Real Human Voice').trim(), mimeType: mime, isHuman: true, ts: ts };
    saveAudioChapterCacheMap_(chMap);
    bumpAuxCacheEpoch_();
    return { ok: true, chapterId: chId, isHumanRecording: true, sizeKb: sizeKb, message: 'Linked Real Human Drive Audio for ' + chId.toUpperCase() + ' (' + sizeKb + ' KB) ✅' };
  }

  // Option B: Direct Browser Mic Recording or Uploaded Audio File (base64)
  let b64 = String(r.audioBase64 || '').trim();
  if (!b64) throw new Error('No audio data received. Please record with mic or upload an MP3/M4A/WAV file.');
  if (b64.indexOf(',') >= 0) b64 = b64.split(',').pop();
  const rawBytes = Utilities.base64Decode(b64);
  if (!rawBytes || rawBytes.length < 400) throw new Error('Audio recording is too short or empty.');
  if (rawBytes.length > 9 * 1024 * 1024) throw new Error('Audio file exceeds 9 MB limit per chapter — please upload via Google Drive link instead.');

  const mime = String(r.mimeType || 'audio/webm').split(';')[0].trim() || 'audio/webm';
  const ext = mime.indexOf('mp4') >= 0 || mime.indexOf('m4a') >= 0 ? 'm4a' : (mime.indexOf('mpeg') >= 0 || mime.indexOf('mp3') >= 0 ? 'mp3' : (mime.indexOf('wav') >= 0 ? 'wav' : (mime.indexOf('ogg') >= 0 ? 'ogg' : 'webm')));

  const folder = getOrCreateAudioFolder_();
  if (chMap[chId] && chMap[chId].fileId) {
    try { DriveApp.getFileById(chMap[chId].fileId).setTrashed(true); } catch (e) {}
  }
  const file = folder.createFile(Utilities.newBlob(rawBytes, mime, 'WBSSC_HumanVoice_' + chId + '.' + ext));
  try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
  const sizeKb = Math.round(rawBytes.length / 1024);
  chMap[chId] = { fileId: file.getId(), sizeKb: sizeKb, model: 'Real Human Recording', voice: String(r.speakerName || 'Real Human Voice').trim(), mimeType: mime, isHuman: true, ts: ts };
  saveAudioChapterCacheMap_(chMap);
  bumpAuxCacheEpoch_();
  return {
    ok: true, chapterId: chId, isHumanRecording: true, sizeKb: sizeKb,
    downloadUrl: 'https://drive.google.com/uc?export=download&id=' + file.getId(),
    message: 'Published YOUR Real Human Voice for ' + chId.toUpperCase() + ' (' + sizeKb + ' KB) to Website & Mobile App ✅'
  };
}

function adminGenerateNewRuleVoice(passcode, chapterIdOpt, voiceNameOpt) {
  verifyAdminPasscode_(passcode);
  const cfg = getAiConfigInternal_();
  if (!cfg.hasKey) throw new Error('Please save your Gemini API Key in Admin -> SUBHA AI Controls first.');
  const chId = String(chapterIdOpt || 'nr1').trim();
  const chObj = getNewRuleVoiceChapter_(chId);
  if (!chObj) throw new Error('Invalid New-Rule chapter: ' + chId);
  const reqV = String(voiceNameOpt || 'Aoede').trim();
  const useV = ALLOWED_TTS_VOICES.indexOf(reqV) >= 0 ? reqV : 'Aoede';
  const synth = synthesizeGeminiTtsLongWav_(cfg.apiKey, useV, chObj.text, 'warm, expressive, natural West Bengal Bengali educator explaining clearly to teachers');
  if (!synth.ok) throw new Error('Studio Human Voice failed: ' + synth.error);
  const saved = saveChapterWavToDriveSafe_(chId, synth.wavBytes, synth.model, useV);
  if (!saved.ok) throw new Error('Generated via ' + synth.model + ' but Drive save failed: ' + saved.error);
  return {
    ok: true, chapterId: chId, voiceName: useV, model: synth.model, sizeKb: saved.sizeKb,
    message: 'Generated & cached 24kHz Studio Human Bengali Voice for ' + chId.toUpperCase() + ' (' + useV + ', ' + saved.sizeKb + ' KB WAV) ✅'
  };
}


// ==================== v12.34.0 PUBLIC CACHED 24kHz HUMAN BENGALI CARD AUDIO ====================
function getCardBengaliVoice(rawText, voiceOpt) {
  const cleanText = String(rawText || '').replace(/\s+/g, ' ').trim().slice(0, 460);
  if (!cleanText) return { ok: false, reason: 'Empty Bengali text' };

  const cfg = getAiConfigInternal_();
  if (!cfg.hasKey) {
    return { ok: false, reason: 'Gemini API key not configured yet — using browser Bengali fallback.' };
  }
  const reqV = String(voiceOpt || 'Aoede').trim();
  const useV = ALLOWED_TTS_VOICES.indexOf(reqV) >= 0 ? reqV : 'Aoede';

  const cache = CacheService.getScriptCache();
  const hBytes = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, 'CARD_BN_V1|' + useV + '|' + cleanText);
  const hKey = 'CBV1_' + hBytes.map(function(b) { return ('0' + (b & 0xFF).toString(16)).slice(-2); }).join('');
  try {
    const hit = cache.get(hKey);
    if (hit) {
      const parsed = JSON.parse(hit);
      if (parsed && parsed.audioBase64) {
        return { ok: true, cached: true, voiceName: useV, model: parsed.model || 'gemini-3.8-flash-tts', mimeType: parsed.mimeType || 'audio/wav', audioBase64: parsed.audioBase64 };
      }
    }
  } catch (ce) {}

  const synth = synthesizeGeminiTtsChunkRaw_(cfg.apiKey, useV, cleanText, 'warm, clear, natural West Bengal Bengali educator reading a candidate result summary');
  if (!synth.ok) {
    return { ok: false, reason: 'Studio Voice busy: ' + synth.error };
  }
  const rawBytes = Utilities.base64Decode(synth.data);
  const wavBytes = isAlreadyAudioContainer_(rawBytes, synth.mimeType) ? rawBytes : buildWavBytesFromPcm_(rawBytes, synth.sampleRate || 24000);
  const outMime = isAlreadyRiffWav_(wavBytes) ? 'audio/wav' : (synth.mimeType || 'audio/wav');
  const b64 = Utilities.base64Encode(wavBytes);
  try {
    if (b64.length < 95000) {
      cache.put(hKey, JSON.stringify({ model: synth.model, mimeType: outMime, audioBase64: b64 }), 21600);
    }
  } catch (pe) {}
  return { ok: true, cached: false, voiceName: useV, model: synth.model, mimeType: outMime, audioBase64: b64 };
}

function getInterviewAudioStream(chapterIdOpt, voiceOpt) {
  const cfg = getInterviewAudioConfig_();
  const reqCh = String(chapterIdOpt || '').trim();

  // 1. Serve permanently saved Gemini 3.8 Drive WAV (instant, ₹0 API cost!)
  const chMap = getAudioChapterCacheMap_();
  if (reqCh && chMap[reqCh] && chMap[reqCh].fileId) {
    try {
      const f = DriveApp.getFileById(chMap[reqCh].fileId);
      const b = f.getBlob();
      const rawB = b.getBytes();
      const origMime = String(chMap[reqCh].mimeType || b.getContentType() || 'audio/wav').trim();
      const isHuman = Boolean(chMap[reqCh].isHuman);
      const outBytes = (isHuman || isAlreadyAudioContainer_(rawB, origMime)) ? rawB : buildWavBytesFromPcm_(rawB, 24000);
      const outMime = isHuman ? (origMime || 'audio/mpeg') : (isAlreadyRiffWav_(outBytes) ? 'audio/wav' : (origMime || 'audio/wav'));
      return {
        ok: true, mode: 'base64', cached: true, chapterId: reqCh,
        isHumanRecording: isHuman,
        voiceName: chMap[reqCh].voice || (isHuman ? 'Real Human Voice' : 'Aoede'),
        mimeType: outMime,
        audioBase64: Utilities.base64Encode(outBytes),
        model: chMap[reqCh].model || (isHuman ? 'Real Human Recording' : 'gemini-3.8-flash-tts'),
        sizeKb: Math.round(outBytes.length / 1024),
        downloadUrl: 'https://drive.google.com/uc?export=download&id=' + chMap[reqCh].fileId,
        interviewAudio: cfg
      };
    } catch (e) {}
  }

  // 2. First-Time Auto-Generation via Gemini 3.8 Free TTS -> Return Audio EVEN IF Drive Save Needs Permission!
  if (reqCh) {
    const aiCfg = getAiConfigInternal_();
    const chObj = getActiveAudioChapters_().find(function(x) { return x.id === reqCh; }) || getNewRuleVoiceChapter_(reqCh);
    if (!aiCfg.hasKey) {
      return { ok: false, reason: 'Gemini API key is not saved yet in Admin Dashboard -> SUBHA AI Controls.' };
    }
    if (chObj) {
      const lock = LockService.getScriptLock();
      try {
        lock.waitLock(25000);
        const freshMap = getAudioChapterCacheMap_();
        if (freshMap[reqCh] && freshMap[reqCh].fileId) {
          try {
            const fb = DriveApp.getFileById(freshMap[reqCh].fileId).getBlob();
            return {
              ok: true, mode: 'base64', cached: true, chapterId: reqCh,
              mimeType: 'audio/wav', audioBase64: Utilities.base64Encode(fb.getBytes()),
              model: freshMap[reqCh].model || 'gemini-3.8-flash-tts',
              sizeKb: freshMap[reqCh].sizeKb || 0,
              downloadUrl: 'https://drive.google.com/uc?export=download&id=' + freshMap[reqCh].fileId,
              interviewAudio: getInterviewAudioConfig_()
            };
          } catch (re) {}
        }
        const reqVOpt = String(voiceOpt || '').trim();
        const savedVoice = reqVOpt || String(PropertiesService.getScriptProperties().getProperty('INT_AUDIO_VOICE') || 'Aoede').replace(/\s*\([^)]*\)/g, '').trim() || 'Aoede';
        const useVoice = ALLOWED_TTS_VOICES.indexOf(savedVoice) >= 0 ? savedVoice : 'Aoede';
        const synth = synthesizeGeminiTtsLongWav_(aiCfg.apiKey, useVoice, chObj.text);
        if (!synth.ok) {
          return { ok: false, reason: 'Studio Voice unavailable: ' + synth.error };
        }
        const wavBytes = synth.wavBytes;
        // Save to Drive permanently (non-fatal: even if Drive throws, visitor STILL gets 24kHz Gemini 3.8 Human Audio!)
        const saved = saveChapterWavToDriveSafe_(reqCh, wavBytes, synth.model, useVoice);
        return {
          ok: true, mode: 'base64', cached: false, savedToDrive: saved.ok,
          chapterId: reqCh,
          mimeType: isAlreadyRiffWav_(wavBytes) ? 'audio/wav' : (synth.mimeType || 'audio/wav'),
          audioBase64: Utilities.base64Encode(wavBytes),
          isHumanRecording: false,
          voiceName: useVoice,
          model: synth.model,
          sizeKb: Math.round(wavBytes.length / 1024),
          downloadUrl: saved.ok ? saved.downloadUrl : '',
          driveWarning: saved.ok ? '' : saved.error,
          interviewAudio: getInterviewAudioConfig_()
        };
      } catch (genErr) {
        return { ok: false, reason: 'TTS lock/runtime error: ' + String(genErr) };
      } finally {
        try { lock.releaseLock(); } catch (le) {}
      }
    }
  }

  // 3. Custom single audio URL / Drive file
  if (cfg.customUrl && !cfg.driveFileId) {
    return { ok: true, mode: 'url', url: cfg.customUrl, mimeType: 'audio/mpeg', label: cfg.label };
  }
  if (cfg.driveFileId) {
    try {
      const file = DriveApp.getFileById(cfg.driveFileId);
      const blob = file.getBlob();
      const bytes = blob.getBytes();
      if (bytes.length > 6 * 1024 * 1024) {
        return { ok: true, mode: 'url', url: 'https://drive.google.com/uc?export=download&id=' + cfg.driveFileId, mimeType: blob.getContentType() || 'audio/wav', label: cfg.label };
      }
      return { ok: true, mode: 'base64', mimeType: blob.getContentType() || 'audio/wav', audioBase64: Utilities.base64Encode(bytes), label: cfg.label };
    } catch (err) {
      return { ok: false, reason: 'Could not read audio from Drive: ' + String(err) };
    }
  }
  return { ok: false, reason: 'No studio audio configured.' };
}


// ==================== v8.4-TURBO GZIP MULTI-CHUNK CACHE · FAST VISIT COUNTER · AUTO-WARM TRIGGER ====================
function getBundleCacheEpoch_() {
  try { return String(PropertiesService.getScriptProperties().getProperty('CACHE_EPOCH_BUNDLE') || '1'); } catch (e) { return '1'; }
}
function getAuxCacheEpoch_() {
  try { return String(PropertiesService.getScriptProperties().getProperty('CACHE_EPOCH_AUX') || '1'); } catch (e) { return '1'; }
}
function bumpAuxCacheEpoch_() {
  try {
    const props = PropertiesService.getScriptProperties();
    props.setProperty('CACHE_EPOCH_AUX', String((parseInt(props.getProperty('CACHE_EPOCH_AUX') || '1', 10) || 1) + 1));
  } catch (e) {}
}
function bumpAllCacheEpochs_() {
  try {
    const props = PropertiesService.getScriptProperties();
    const nb = String((parseInt(props.getProperty('CACHE_EPOCH_BUNDLE') || '1', 10) || 1) + 1);
    const na = String((parseInt(props.getProperty('CACHE_EPOCH_AUX') || '1', 10) || 1) + 1);
    props.setProperties({ CACHE_EPOCH_BUNDLE: nb, CACHE_EPOCH_AUX: na });
  } catch (e) {}
}

function cachePutBigJson_(baseKey, obj, ttlSec) {
  try {
    const jsonStr = JSON.stringify(obj);
    const gzBlob = Utilities.gzip(Utilities.newBlob(jsonStr, 'application/json'));
    const b64 = Utilities.base64Encode(gzBlob.getBytes());
    const chunkSize = 84000;
    const count = Math.ceil(b64.length / chunkSize);
    if (count > 24) return false;
    const map = {};
    map[baseKey + '_N'] = String(count);
    for (let i = 0; i < count; i++) map[baseKey + '_' + i] = b64.slice(i * chunkSize, (i + 1) * chunkSize);
    CacheService.getScriptCache().putAll(map, Math.min(21600, Math.max(60, ttlSec || 1200)));
    return true;
  } catch (e) { return false; }
}

function cacheGetBigJson_(baseKey) {
  try {
    const cache = CacheService.getScriptCache();
    const nRaw = cache.get(baseKey + '_N');
    if (!nRaw) return null;
    const count = parseInt(nRaw, 10) || 0;
    if (count < 1 || count > 24) return null;
    const keys = [];
    for (let i = 0; i < count; i++) keys.push(baseKey + '_' + i);
    const got = cache.getAll(keys);
    const parts = new Array(count);
    for (let i = 0; i < count; i++) {
      const part = got[keys[i]];
      if (!part) return null;
      parts[i] = part;
    }
    const gzBytes = Utilities.base64Decode(parts.join(''));
    const rawBlob = Utilities.ungzip(Utilities.newBlob(gzBytes, 'application/x-gzip'));
    return JSON.parse(rawBlob.getDataAsString('UTF-8'));
  } catch (e) { return null; }
}

function logSubjectHitThrottled_(subjectKey) {
  if (!subjectKey) return;
  try {
    const props = PropertiesService.getScriptProperties();
    const map = JSON.parse(props.getProperty('SUBJ_VIEWS_JSON') || '{}');
    map[subjectKey] = (Number(map[subjectKey]) || 0) + 1;
    props.setProperty('SUBJ_VIEWS_JSON', JSON.stringify(map));
  } catch (e) {}
}

function logVisitFast_(ssOrGetter, isNewVisitor, subjectKey) {
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const props = PropertiesService.getScriptProperties();
  let totalViews = Number(props.getProperty('TOTAL_VIEWS') || 0);
  let uniqueVisitors = Number(props.getProperty('UNIQUE_VISITORS') || 0);
  const lastDay0 = String(props.getProperty('TODAY_DATE') || '').replace(/^'+/, '').trim();
  let todayViews = lastDay0 === today ? Number(props.getProperty('TODAY_VIEWS') || 0) : 0;

  // Non-blocking 350ms tryLock (NEVER queues visitors for 15s!) + throttled 60s Sheet write
  const lock = LockService.getScriptLock();
  try {
    if (!lock.tryLock(350)) {
      return { totalViews: totalViews, uniqueVisitors: uniqueVisitors, todayViews: todayViews, today: today };
    }
    const lastDay = String(props.getProperty('TODAY_DATE') || '').replace(/^'+/, '').trim();
    totalViews = Number(props.getProperty('TOTAL_VIEWS') || 0) + 1;
    uniqueVisitors = Number(props.getProperty('UNIQUE_VISITORS') || 0) + (isNewVisitor ? 1 : 0);
    todayViews = (lastDay === today ? Number(props.getProperty('TODAY_VIEWS') || 0) : 0) + 1;
    const todayUnique = (lastDay === today ? Number(props.getProperty('TODAY_UNIQUE') || 0) : 0) + (isNewVisitor ? 1 : 0);

    const upd = {
      TOTAL_VIEWS: String(totalViews),
      UNIQUE_VISITORS: String(uniqueVisitors),
      TODAY_DATE: today,
      TODAY_VIEWS: String(todayViews),
      TODAY_UNIQUE: String(todayUnique)
    };
    if (subjectKey) {
      try {
        const hitMap = JSON.parse(props.getProperty('SUBJ_VIEWS_JSON') || '{}');
        hitMap[subjectKey] = (Number(hitMap[subjectKey]) || 0) + 1;
        upd.SUBJ_VIEWS_JSON = JSON.stringify(hitMap);
      } catch (e) {}
    }
    props.setProperties(upd);

    const cache = CacheService.getScriptCache();
    if (!cache.get('VISITOR_SHEET_FLUSH_LOCK')) {
      cache.put('VISITOR_SHEET_FLUSH_LOCK', '1', 60);
      try {
        const ss = (typeof ssOrGetter === 'function') ? ssOrGetter() : (ssOrGetter || getSpreadsheet_());
        let sh = ss.getSheetByName(VISITOR_SHEET);
        if (!sh) {
          sh = ss.insertSheet(VISITOR_SHEET);
          sh.appendRow(['Date', 'Page_Views', 'Unique_Visitors']);
          sh.getRange('A1:C1').setFontWeight('bold');
        }
        const lastRow = sh.getLastRow();
        const lastCell = lastRow > 1 ? sh.getRange(lastRow, 1).getValue() : '';
        const lastSheetDate = lastCell instanceof Date
          ? Utilities.formatDate(lastCell, tz, 'yyyy-MM-dd')
          : String(lastCell).replace(/^'+/, '').trim();
        if (lastSheetDate === today) {
          sh.getRange(lastRow, 2, 1, 2).setValues([[todayViews, Math.max(1, todayUnique)]]);
        } else {
          sh.appendRow([today, todayViews, Math.max(1, todayUnique)]);
        }
      } catch (sheetErr) {}
    }
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }

  return { totalViews: totalViews, uniqueVisitors: uniqueVisitors, todayViews: todayViews, today: today };
}

// Optional: Attach a 15-minute Time-Driven Trigger to keep your top 5 subjects warm in Gzip RAM 24x7!
function autoWarmPortalCacheTrigger() {
  const ss = getSpreadsheet_();
  const registry = readSubjectRegistry_(ss);
  getCachedAuxData_(ss);
  const t0 = Date.now();
  let hitMap = {};
  try { hitMap = JSON.parse(PropertiesService.getScriptProperties().getProperty('SUBJ_VIEWS_JSON') || '{}'); } catch (e) {}
  const liveList = registry.filter(function(s) { return s.status === 'LIVE'; }).sort(function(a, b) {
    return (Number(hitMap[b.key] || 0) - Number(hitMap[a.key] || 0));
  });
  for (let i = 0; i < Math.min(5, liveList.length); i++) {
    if (Date.now() - t0 > 45000) break;
    try { loadSubjectBundle_(ss, liveList[i]); } catch (e) {}
  }
}

function testTurboSpeed() {
  const t1 = Date.now();
  const r1 = getInitialData('physics_pg', false, {});
  const ms1 = Date.now() - t1;
  const t2 = Date.now();
  const r2 = getInitialData('physics_pg', false, {});
  const ms2 = Date.now() - t2;
  Logger.log('Call 1: ' + ms1 + 'ms (' + r1.unique.rows.length + ' rows) | Call 2 (Gzip Warm Cache): ' + ms2 + 'ms (' + r2.unique.rows.length + ' rows)');
}


// ==================== v8.4.4 ANIMATED INTERVIEW MOCK STUDIO (SCENE-SYNCED MULTI-SPEAKER VOICES + DRIVE CACHE) ====================
function getMockStudioFolder_() {
  const props = PropertiesService.getScriptProperties();
  const fid = String(props.getProperty('CM_AUDIO_FOLDER_ID') || '').trim();
  if (fid) {
    try {
      const f = DriveApp.getFolderById(fid);
      if (f && !f.isTrashed()) return f;
    } catch (e) {}
  }
  const it = DriveApp.getFoldersByName('WBSSC_MockStudio_Audio');
  const folder = it.hasNext() ? it.next() : DriveApp.createFolder('WBSSC_MockStudio_Audio');
  props.setProperty('CM_AUDIO_FOLDER_ID', folder.getId());
  return folder;
}

function resolveMockSpeakerVoice_(speakerRole, avatarGender) {
  const role = String(speakerRole || 'Candidate').trim();
  const isFem = String(avatarGender || 'MALE').toUpperCase() === 'FEMALE';
  if (role === 'Chairman' || role === 'PanelAll') {
    return { voice: 'Charon', style: 'calm, authoritative senior Bengali university professor conducting an interview' };
  }
  if (role === 'Madam') {
    return { voice: 'Aoede', style: 'warm, dignified female Bengali subject expert professor' };
  }
  if (role === 'Member') {
    return { voice: 'Fenrir', style: 'polite, analytical male Bengali college professor asking conceptual questions' };
  }
  if (isFem) {
    return { voice: 'Sulafat', style: 'polite, confident, articulate young female Bengali teacher candidate' };
  }
  return { voice: 'Puck', style: 'polite, confident, articulate young male Bengali teacher candidate' };
}

function getCartoonMockCueVoice(epKey, cueId, speakerRole, avatarGender, dialogueText) {
  const cleanEp = String(epKey || 'biology').toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 24) || 'biology';
  const cleanCue = String(cueId || 'S1_01').replace(/[^A-Za-z0-9_]/g, '').slice(0, 24) || 'S1_01';
  const cleanText = String(dialogueText || '').trim().slice(0, 500);
  if (!cleanText) return { ok: false, reason: 'Empty dialogue text' };

  const spec = resolveMockSpeakerVoice_(speakerRole, avatarGender);
  const cacheKey = cleanEp + '_' + cleanCue + '_' + spec.voice;
  const fileName = 'MOCK_' + cacheKey + '.wav';

  const sc = CacheService.getScriptCache();
  let fileId = sc.get('CM_FID_' + cacheKey) || '';

  if (!fileId) {
    try {
      const folder = getMockStudioFolder_();
      const it = folder.getFilesByName(fileName);
      if (it.hasNext()) {
        fileId = it.next().getId();
        sc.put('CM_FID_' + cacheKey, fileId, 21600);
      }
    } catch (e) {}
  }

  if (fileId) {
    try {
      const fObj = DriveApp.getFileById(fileId);
      const blob = fObj.getBlob();
      const rawB = blob.getBytes();
      if (rawB && rawB.length >= 2048) {
        const validWav = isAlreadyAudioContainer_(rawB, blob.getContentType()) ? rawB : buildWavBytesFromPcm_(rawB, 24000);
        return {
          ok: true,
          cached: true,
          cueId: cleanCue,
          voice: spec.voice,
          mimeType: 'audio/wav',
          audioBase64: Utilities.base64Encode(validWav)
        };
      } else {
        // Corrupt/empty audio stub in Drive -> remove & regenerate cleanly!
        try { fObj.setTrashed(true); } catch (te) {}
        try { sc.remove('CM_FID_' + cacheKey); } catch (ce) {}
        fileId = '';
      }
    } catch (readErr) {
      try { sc.remove('CM_FID_' + cacheKey); } catch (e) {}
      fileId = '';
    }
  }

  const aiCfg = getAiConfigInternal_();
  if (!aiCfg.hasKey) {
    return { ok: false, noKey: true, reason: 'Studio Voice API key not configured — using instant device voice.' };
  }

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    try {
      const folder2 = getMockStudioFolder_();
      const it2 = folder2.getFilesByName(fileName);
      if (it2.hasNext()) {
        const f2 = it2.next();
        const b2 = f2.getBlob().getBytes();
        if (b2 && b2.length >= 2048) {
          sc.put('CM_FID_' + cacheKey, f2.getId(), 21600);
          return {
            ok: true, cached: true, cueId: cleanCue, voice: spec.voice,
            mimeType: 'audio/wav', audioBase64: Utilities.base64Encode(b2)
          };
        } else {
          try { f2.setTrashed(true); } catch (te2) {}
        }
      }
    } catch (e) {}

    const synth = synthesizeGeminiTtsChunkRaw_(aiCfg.apiKey, spec.voice, cleanText, spec.style);
    if (!synth.ok) {
      return { ok: false, reason: synth.error || 'Voice generation unavailable' };
    }
    const rawBytes = Utilities.base64Decode(synth.data);
    if (!rawBytes || rawBytes.length < 2048) {
      return { ok: false, reason: 'Synthesized audio was empty/truncated — falling back to device voice.' };
    }
    const wavBytes = isAlreadyAudioContainer_(rawBytes, synth.mimeType)
      ? rawBytes
      : buildWavBytesFromPcm_(rawBytes, synth.sampleRate || 24000);

    try {
      const folder3 = getMockStudioFolder_();
      const savedFile = folder3.createFile(Utilities.newBlob(wavBytes, 'audio/wav', fileName));
      try { savedFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (se) {}
      sc.put('CM_FID_' + cacheKey, savedFile.getId(), 21600);
    } catch (driveErr) {}

    return {
      ok: true,
      cached: false,
      cueId: cleanCue,
      voice: spec.voice,
      mimeType: isAlreadyRiffWav_(wavBytes) ? 'audio/wav' : (synth.mimeType || 'audio/wav'),
      audioBase64: Utilities.base64Encode(wavBytes)
    };
  } catch (err) {
    return { ok: false, reason: String(err) };
  } finally {
    try { lock.releaseLock(); } catch (le) {}
  }
}

function getCartoonMockBundle(epKey) {
  const key = String(epKey || 'biology').toLowerCase();
  const MAP = {
    biology:   { folder: 'SLST_Biology_Cartoon_Audio', wav: 'SLST_Biology_Cartoon_FULL_STITCHED.wav', cue: 'SLST_Biology_Cartoon_CUE_SHEET.txt' },
    bio_x:     { folder: 'SLST_BioX_Mitosis_Audio', wav: 'SLST_BioX_FULL_STITCHED.wav', cue: 'SLST_BioX_CUE_SHEET.txt' },
    phy_ix:    { folder: 'SLST_PhyIX_Newton_Audio', wav: 'SLST_PhyIX_FULL_STITCHED.wav', cue: 'SLST_PhyIX_CUE_SHEET.txt' },
    physics:   { folder: 'SLST_Physics_OhmsLaw_Cartoon_Audio', wav: 'SLST_Physics_OhmsLaw_FULL_STITCHED.wav', cue: 'SLST_Physics_OhmsLaw_CUE_SHEET.txt' },
    ben_ix:    { folder: 'SLST_BenIX_Karak_Audio', wav: 'SLST_BenIX_FULL_STITCHED.wav', cue: 'SLST_BenIX_CUE_SHEET.txt' },
    bengali:   { folder: 'SLST_Bengali_Mock_Audio', wav: 'SLST_Bengali_FULL_STITCHED.wav', cue: 'SLST_Bengali_CUE_SHEET.txt' },
    math_ix:   { folder: 'SLST_MathIX_Pythagoras_Audio', wav: 'SLST_MathIX_FULL_STITCHED.wav', cue: 'SLST_MathIX_CUE_SHEET.txt' },
    math:      { folder: 'SLST_Math_Mock_Audio', wav: 'SLST_Math_FULL_STITCHED.wav', cue: 'SLST_Math_CUE_SHEET.txt' },
    english:   { folder: 'SLST_English_Mock_Audio', wav: 'SLST_English_FULL_STITCHED.wav', cue: 'SLST_English_CUE_SHEET.txt' },
    eng_x:     { folder: 'SLST_EngX_Narration_Audio', wav: 'SLST_EngX_FULL_STITCHED.wav', cue: 'SLST_EngX_CUE_SHEET.txt' },
    his_ix:    { folder: 'SLST_HisIX_FrenchRev_Audio', wav: 'SLST_HisIX_FULL_STITCHED.wav', cue: 'SLST_HisIX_CUE_SHEET.txt' },
    history:   { folder: 'SLST_History_Mock_Audio', wav: 'SLST_History_FULL_STITCHED.wav', cue: 'SLST_History_CUE_SHEET.txt' },
    geo_ix:    { folder: 'SLST_GeoIX_Weathering_Audio', wav: 'SLST_GeoIX_FULL_STITCHED.wav', cue: 'SLST_GeoIX_CUE_SHEET.txt' },
    geography: { folder: 'SLST_Geography_Mock_Audio', wav: 'SLST_Geography_FULL_STITCHED.wav', cue: 'SLST_Geography_CUE_SHEET.txt' }
  };
  const cfg = MAP[key] || MAP.biology;

  const fIt = DriveApp.getFoldersByName(cfg.folder);
  if (!fIt.hasNext()) {
    return { ok: false, error: 'Master folder "' + cfg.folder + '" not found in Drive. Use Live Studio Voices (auto-synced) or upload a local .WAV.' };
  }
  const folder = fIt.next();
  const wIt = folder.getFilesByName(cfg.wav);
  if (!wIt.hasNext()) {
    return { ok: false, error: 'Master WAV "' + cfg.wav + '" not found in Drive yet.' };
  }
  const wavBlob = wIt.next().getBlob();
  const bytes = wavBlob.getBytes();
  let cueText = '';
  const cIt = folder.getFilesByName(cfg.cue);
  if (cIt.hasNext()) {
    cueText = cIt.next().getBlob().getDataAsString('UTF-8');
  }
  if (bytes.length > 9 * 1024 * 1024) {
    return { ok: false, error: 'Master WAV exceeds 9 MB direct stream limit — use Auto Scene-Synced Studio Voices or upload locally.' };
  }
  return {
    ok: true,
    audioBase64: Utilities.base64Encode(bytes),
    cueText: cueText
  };
}


// ==================== v8.4.5 BACKGROUND DRIVE PRELOADER & ADMIN MOCK STUDIO PRE-GENERATOR ====================
function getCartoonMockDriveStatus(epKey, avatarGender) {
  const cleanEp = String(epKey || 'biology').toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 24) || 'biology';
  const isFem = String(avatarGender || 'MALE').toUpperCase() === 'FEMALE';
  const candVoice = isFem ? 'Sulafat' : 'Puck';
  const prefix = 'MOCK_' + cleanEp + '_';
  const savedCueIds = [];
  const sc = CacheService.getScriptCache();
  try {
    const folder = getMockStudioFolder_();
    const it = folder.getFiles();
    const cacheBatch = {};
    let batchCount = 0;
    while (it.hasNext()) {
      const f = it.next();
      const nm = String(f.getName() || '');
      if (nm.indexOf(prefix) !== 0 || nm.slice(-4).toLowerCase() !== '.wav') continue;
      // Format: MOCK_<ep>_<cueId>_<voice>.wav
      const rest = nm.slice(prefix.length, -4);
      const lastU = rest.lastIndexOf('_');
      if (lastU <= 0) continue;
      const cueId = rest.slice(0, lastU);
      const voice = rest.slice(lastU + 1);
      // Accept panel voices (Charon/Aoede/Fenrir) + active candidate gender voice
      if (voice === candVoice || voice === 'Charon' || voice === 'Aoede' || voice === 'Fenrir') {
        savedCueIds.push(cueId);
        if (batchCount < 60) {
          cacheBatch['CM_FID_' + cleanEp + '_' + cueId + '_' + voice] = f.getId();
          batchCount++;
        }
      }
    }
    if (batchCount > 0) {
      try { sc.putAll(cacheBatch, 21600); } catch (ce) {}
    }
  } catch (e) {}
  return {
    ok: true,
    epKey: cleanEp,
    avatarGender: isFem ? 'FEMALE' : 'MALE',
    savedCueIds: savedCueIds,
    count: savedCueIds.length
  };
}

function getCartoonMockDrivePreloadBatch(epKey, avatarGender, cueItems) {
  const cleanEp = String(epKey || 'biology').toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 24) || 'biology';
  const list = Array.isArray(cueItems) ? cueItems.slice(0, 5) : [];
  if (!list.length) return { ok: true, items: [] };

  const sc = CacheService.getScriptCache();
  let folder = null;
  const out = [];
  let totalBytes = 0;
  const MAX_BATCH_BYTES = 3200000; // ~3.2 MB raw (~4.2 MB base64) -> fast & safe under GAS limits

  for (let i = 0; i < list.length; i++) {
    const it = list[i] || {};
    const cleanCue = String(it.id || '').replace(/[^A-Za-z0-9_]/g, '').slice(0, 24);
    if (!cleanCue) continue;
    const spec = resolveMockSpeakerVoice_(it.speaker || 'Candidate', avatarGender);
    const cacheKey = cleanEp + '_' + cleanCue + '_' + spec.voice;
    let fileId = sc.get('CM_FID_' + cacheKey) || '';

    if (!fileId) {
      try {
        if (!folder) folder = getMockStudioFolder_();
        const fit = folder.getFilesByName('MOCK_' + cacheKey + '.wav');
        if (fit.hasNext()) {
          fileId = fit.next().getId();
          sc.put('CM_FID_' + cacheKey, fileId, 21600);
        }
      } catch (e) {}
    }
    if (!fileId) continue;

    try {
      const blob = DriveApp.getFileById(fileId).getBlob();
      const rawB = blob.getBytes();
      const validWav = isAlreadyAudioContainer_(rawB, blob.getContentType()) ? rawB : buildWavBytesFromPcm_(rawB, 24000);
      if (totalBytes > 0 && (totalBytes + validWav.length) > MAX_BATCH_BYTES) break;
      totalBytes += validWav.length;
      out.push({
        cueId: cleanCue,
        speaker: it.speaker || 'Candidate',
        voice: spec.voice,
        mimeType: 'audio/wav',
        audioBase64: Utilities.base64Encode(validWav)
      });
    } catch (re) {
      try { sc.remove('CM_FID_' + cacheKey); } catch (e) {}
    }
  }

  return { ok: true, epKey: cleanEp, items: out, byteCount: totalBytes };
}

function adminPreGenerateMockCue(passcode, epKey, cueId, speakerRole, avatarGender, dialogueText) {
  verifyAdminPasscode_(passcode);
  const res = getCartoonMockCueVoice(epKey, cueId, speakerRole, avatarGender, dialogueText);
  if (!res || !res.ok) {
    throw new Error((res && res.reason) || ('Failed generating ' + cueId));
  }
  return {
    ok: true,
    cueId: res.cueId,
    cached: Boolean(res.cached),
    voice: res.voice,
    sizeKb: Math.round(((res.audioBase64 || '').length * 0.75) / 1024)
  };
}


// ==================== v8.4.7 ULTRA-FAST PHASE-1 (PART-I) COUNSELLING ENGINE (ZERO STARTUP BLOAT + FULL CACHING) ====================
let _P1_VAC_MEM_ = null;
let _P1_MERIT_MEM_ = null;
let _P1_GEO_MEM_ = null;
let _P1_MOCK_MEM_ = null;

function readP1RawFile_() {
  const candidates = ['P1Data', 'p1data', 'P1data', 'P1DATA'];
  for (let k = 0; k < candidates.length; k++) {
    try {
      const raw = HtmlService.createHtmlOutputFromFile(candidates[k]).getContent();
      if (raw) return raw;
    } catch (e) {}
  }
  throw new Error('P1Data.html not found in Apps Script! Click + -> HTML -> name it "P1Data" and paste P1Data.html from your v8.9.1 ZIP.');
}

function readP1RawTextBlock_(tagName, rawOpt) {
  const raw = rawOpt || readP1RawFile_();
  const pairs = [
    ['===' + tagName + '_START===', '===' + tagName + '_END==='],
    ['<<<' + tagName + '_START>>>', '<<<' + tagName + '_END>>>']
  ];
  let sIdx = -1, eIdx = -1, startLen = 0;
  for (let i = 0; i < pairs.length; i++) {
    const a = raw.indexOf(pairs[i][0]);
    if (a >= 0) {
      const b = raw.indexOf(pairs[i][1], a + pairs[i][0].length);
      if (b > a) { sIdx = a; eIdx = b; startLen = pairs[i][0].length; break; }
    }
  }
  if (sIdx < 0 || eIdx < 0) {
    throw new Error('P1Data.html is missing ===' + tagName + '_START=== / END. Please paste the updated P1Data.html from your v8.9.1 ZIP.');
  }
  const b64 = raw.slice(sIdx + startLen, eIdx).replace(/\s+/g, '');
  const gzBytes = Utilities.base64Decode(b64);
  const blob = Utilities.ungzip(Utilities.newBlob(gzBytes, 'application/x-gzip'));
  return blob.getDataAsString('UTF-8');
}

function readP1DataBlock_(tagName) {
  return JSON.parse(readP1RawTextBlock_(tagName));
}

function getTutorialVideoEngineJs() {
  try {
    const js = readP1RawTextBlock_('TUT_JS');
    return { ok: true, js: js };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

function getMockStudioEngineJs() {
  try {
    const js = readP1RawTextBlock_('MOCK_JS');
    return { ok: true, js: js };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

function getMockStudioData() {
  if (!_P1_MOCK_MEM_) {
    _P1_MOCK_MEM_ = readP1DataBlock_('MOCK');
  }
  return {
    ok: true,
    episodes: _P1_MOCK_MEM_.episodes || {},
    viva: _P1_MOCK_MEM_.viva || [],
    distGk: _P1_MOCK_MEM_.distGk || {},
    plans: _P1_MOCK_MEM_.plans || {}
  };
}

function getP1VacData_() {
  if (_P1_VAC_MEM_) return _P1_VAC_MEM_;
  const v = readP1DataBlock_('VAC');
  v.p1BaseCount = v.rows.length;
  v.upcomingSubjs = {};
  try {
    const ss = getSpreadsheet_();
    const sh = ss.getSheetByName('P1_Part2_Schools');
    if (sh && sh.getLastRow() >= 2) {
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, 9).getValues();
      const idxOf = function(arr, val) {
        const s = String(val || '').trim().toUpperCase();
        let i = arr.indexOf(s);
        if (i < 0) { i = arr.length; arr.push(s); }
        return i;
      };
      for (let i = 0; i < vals.length; i++) {
        const code = String(vals[i][0] || '').trim();
        const subj = String(vals[i][1] || '').trim().toUpperCase();
        if (!code || !subj) continue;
        v.upcomingSubjs[subj] = true;
        v.rows.push([
          code, idxOf(v.S, subj), idxOf(v.M, vals[i][2] || 'BENGALI'),
          idxOf(v.G, vals[i][3] || 'MALE/FEMALE'), String(vals[i][4] || '').trim(),
          String(vals[i][5] || '').trim(), idxOf(v.D, vals[i][6] || 'KOLKATA'),
          String(vals[i][7] || '').trim(), idxOf(v.R, vals[i][8] || 'SOUTHERN REGION')
        ]);
      }
    }
  } catch (e) {}
  _P1_VAC_MEM_ = v;
  return _P1_VAC_MEM_;
}

function getP1MeritData_() {
  if (_P1_MERIT_MEM_) return _P1_MERIT_MEM_;
  const m = readP1DataBlock_('MERIT');
  try {
    const ss = getSpreadsheet_();
    const sh = ss.getSheetByName('P1_Part2_Merit');
    if (sh && sh.getLastRow() >= 2) {
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, 12).getValues();
      const idxOf = function(arr, val) {
        const s = String(val || '').trim().toUpperCase();
        let i = arr.indexOf(s);
        if (i < 0) { i = arr.length; arr.push(s); }
        return i;
      };
      for (let i = 0; i < vals.length; i++) {
        const roll = String(vals[i][1] || '').trim();
        const subj = String(vals[i][3] || '').trim().toUpperCase();
        if (!roll || !subj) continue;
        m.rows.push([
          idxOf(m.S, subj), idxOf(m.M, vals[i][4] || 'BENGALI'),
          idxOf(m.D, vals[i][10] || 'TBA'), idxOf(m.T, vals[i][11] || '10.00 AM'),
          Number(vals[i][0]) || (i + 1), roll, String(vals[i][2] || '').trim(),
          idxOf(m.C, vals[i][5] || 'GEN'), idxOf(m.G, vals[i][6] || 'MALE/FEMALE'),
          String(vals[i][7] || '').trim(), Number(vals[i][8]) || 0, String(vals[i][9] || '').trim()
        ]);
      }
    }
  } catch (e) {}
  _P1_MERIT_MEM_ = m;
  return _P1_MERIT_MEM_;
}

function getP1GeoData_() {
  if (_P1_GEO_MEM_) return _P1_GEO_MEM_;
  try {
    _P1_GEO_MEM_ = readP1DataBlock_('GEO');
  } catch (e) {
    _P1_GEO_MEM_ = { STN: [], HW: [], PIN: {}, PLC: [], G: [] };
  }
  return _P1_GEO_MEM_;
}

function p1RollToRegion_(rollStr) {
  const ch = String(rollStr || '').trim().charAt(0);
  if (ch === '1') return 'EASTERN REGION';
  if (ch === '2') return 'NORTHERN REGION';
  if (ch === '3') return 'SOUTHERN REGION';
  if (ch === '4') return 'WESTERN REGION';
  if (ch === '5') return 'SOUTH-EASTERN REGION';
  return 'OTHER REGION';
}

function invalidateP1Caches_() {
  try {
    const sc = CacheService.getScriptCache();
    sc.removeAll(['P1_TAKEN_V1', 'P1_OVERVIEW_V1', 'P1_OVERVIEW_V2', 'P1_OVERVIEW_V3', 'P1_NOTES_V1', 'P1_PROFILES_V1', 'P1_EVENTS_V1', 'P1_COMM_V1']);
  } catch (e) {}
}

function getOrCreateP1TakenSheet_() {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName('P1_Taken_Schools');
  if (!sh) {
    sh = ss.insertSheet('P1_Taken_Schools');
    sh.appendRow(['Vacancy_Code', 'Subject', 'Medium', 'Gender', 'School_Name', 'District', 'Region', 'Status', 'Slot_Note', 'Reported_At']);
    sh.getRange(1, 1, 1, 10).setFontWeight('bold');
  }
  return sh;
}

function readP1TakenMap_() {
  const sc = CacheService.getScriptCache();
  try {
    const hit = sc.get('P1_TAKEN_V1');
    if (hit) return JSON.parse(hit);
  } catch (e) {}

  const out = { byCode: {}, list: [] };
  try {
    const ss = getSpreadsheet_();
    const sh = ss.getSheetByName('P1_Taken_Schools');
    if (sh && sh.getLastRow() >= 2) {
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, 10).getValues();
      for (let i = 0; i < vals.length; i++) {
        const code = String(vals[i][0] || '').trim();
        if (!code) continue;
        const item = {
          rowNum: i + 2,
          code: code,
          subject: String(vals[i][1] || ''),
          medium: String(vals[i][2] || ''),
          gender: String(vals[i][3] || ''),
          school: String(vals[i][4] || ''),
          district: String(vals[i][5] || ''),
          region: String(vals[i][6] || ''),
          status: String(vals[i][7] || 'PENDING').toUpperCase(),
          note: String(vals[i][8] || ''),
          reportedAt: String(vals[i][9] || '')
        };
        out.byCode[code] = item;
        out.list.push(item);
      }
      out.list.reverse();
    }
  } catch (e) {}

  try {
    const s = JSON.stringify(out);
    if (s.length < 95000) sc.put('P1_TAKEN_V1', s, 120);
  } catch (e) {}
  return out;
}


function getOrCreateP1ProfilesSheet_() {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName('P1_School_Profiles');
  if (!sh) {
    sh = ss.insertSheet('P1_School_Profiles');
    sh.appendRow(['Vacancy_Code', 'School_Name', 'District', 'Exact_Lat', 'Exact_Lng', 'UDISE_Code', 'Total_Students', 'HS_Students', 'PTR', 'Facilities', 'Shift', 'Updated_At']);
    sh.getRange(1, 1, 1, 12).setFontWeight('bold');
  }
  return sh;
}

function readP1ProfilesMap_() {
  const sc = CacheService.getScriptCache();
  try {
    const hit = sc.get('P1_PROFILES_V1');
    if (hit) return JSON.parse(hit);
  } catch (e) {}
  const map = {};
  try {
    const ss = getSpreadsheet_();
    const sh = ss.getSheetByName('P1_School_Profiles');
    if (sh && sh.getLastRow() >= 2) {
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, 12).getValues();
      for (let i = 0; i < vals.length; i++) {
        const code = String(vals[i][0] || '').trim();
        if (!code) continue;
        map[code] = {
          lat: Number(vals[i][3]) || 0,
          lng: Number(vals[i][4]) || 0,
          udise: String(vals[i][5] || '').trim(),
          students: Number(vals[i][6]) || 0,
          hsStudents: Number(vals[i][7]) || 0,
          ptr: String(vals[i][8] || '').trim(),
          facilities: String(vals[i][9] || '').trim(),
          shift: String(vals[i][10] || '').trim()
        };
      }
    }
  } catch (e) {}
  try {
    const s = JSON.stringify(map);
    if (s.length < 95000) sc.put('P1_PROFILES_V1', s, 300);
  } catch (e) {}
  return map;
}

function getOrCreateP1NotesSheet_() {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName('P1_School_Notes');
  if (!sh) {
    sh = ss.insertSheet('P1_School_Notes');
    sh.appendRow(['Vacancy_Code', 'School_Name', 'Tags', 'Note', 'Status', 'Author', 'Created_At']);
    sh.getRange(1, 1, 1, 7).setFontWeight('bold');
  }
  return sh;
}

function readP1NotesMap_() {
  const sc = CacheService.getScriptCache();
  try {
    const hit = sc.get('P1_NOTES_V1');
    if (hit) return JSON.parse(hit);
  } catch (e) {}
  const out = { byCode: {}, count: 0 };
  try {
    const ss = getSpreadsheet_();
    const sh = ss.getSheetByName('P1_School_Notes');
    if (sh && sh.getLastRow() >= 2) {
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, 7).getValues();
      for (let i = 0; i < vals.length; i++) {
        const code = String(vals[i][0] || '').trim();
        if (!code) continue;
        const st = String(vals[i][4] || 'PUBLIC').toUpperCase();
        if (st === 'HIDDEN') continue;
        if (!out.byCode[code]) out.byCode[code] = [];
        out.byCode[code].push({
          tags: String(vals[i][2] || ''),
          note: String(vals[i][3] || ''),
          status: st,
          at: String(vals[i][6] || '')
        });
        out.count++;
      }
    }
  } catch (e) {}
  try {
    const s = JSON.stringify(out);
    if (s.length < 95000) sc.put('P1_NOTES_V1', s, 180);
  } catch (e) {}
  return out;
}

function submitP1SchoolNote(payload) {
  const p = payload || {};
  if (!isCounsellingProAllowed_(p.adminPass, p.aiPass, p.deviceId)) {
    throw new Error('Counselling Pro Pass is required to add Ground-Reality School Tips.');
  }
  const code = String(p.code || '').replace(/\D/g, '').slice(0, 8);
  const tags = String(p.tags || '').trim().slice(0, 120);
  const note = String(p.note || '').trim().slice(0, 220);
  if (code.length !== 8) throw new Error('Invalid 8-digit Vacancy Code.');
  if (!tags && !note) throw new Error('Please choose at least one tag or write a short ground-reality tip.');

  const v = getP1VacData_();
  let schName = '';
  for (let i = 0; i < v.rows.length; i++) {
    if (v.rows[i][0] === code) { schName = v.rows[i][4]; break; }
  }
  if (!schName) throw new Error('Vacancy Code ' + code + ' not found.');

  let status = 'COMMUNITY';
  if (p.adminPass) {
    try { verifyAdminPasscode_(p.adminPass); status = 'VERIFIED'; } catch (e) {}
  }

  const sh = getOrCreateP1NotesSheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const ts = Utilities.formatDate(new Date(), tz, 'dd MMM, hh:mm a');
  sh.appendRow([code, schName, tags, note, status, status === 'VERIFIED' ? 'Admin' : 'Candidate/Local', ts]);
  invalidateP1Caches_();
  return { ok: true, status: status, code: code, noteItem: { tags: tags, note: note, status: status, at: ts }, message: 'Ground-Reality Tip saved for ' + schName + ' ✅' };
}

function adminGeocodeP1Batch(passcode, subjectName, maxCountOpt) {
  verifyAdminPasscode_(passcode);
  const v = getP1VacData_();
  const sIdx = v.S.indexOf(String(subjectName || '').trim());
  const limit = Math.min(45, Math.max(5, Number(maxCountOpt) || 25));
  const sh = getOrCreateP1ProfilesSheet_();
  const existing = readP1ProfilesMap_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const ts = Utilities.formatDate(new Date(), tz, 'dd MMM yyyy');
  const geocoder = Maps.newGeocoder().setRegion('in');

  let done = 0, skipped = 0;
  const rowsToAppend = [];
  for (let i = 0; i < v.rows.length && done < limit; i++) {
    const r = v.rows[i];
    if (sIdx >= 0 && r[1] !== sIdx) continue;
    const code = r[0];
    if (existing[code] && existing[code].lat && existing[code].lng) { skipped++; continue; }
    const dist = v.D[r[6]];
    const query = r[4] + ', ' + dist + ', West Bengal ' + r[7] + ', India';
    try {
      const geo = geocoder.geocode(query);
      if (geo && geo.status === 'OK' && geo.results && geo.results.length) {
        const loc = geo.results[0].geometry.location;
        rowsToAppend.push([code, r[4], dist, Number(loc.lat.toFixed(5)), Number(loc.lng.toFixed(5)), '', '', '', '', '', '', ts]);
        done++;
      }
      Utilities.sleep(120);
    } catch (e) {}
  }

  if (rowsToAppend.length) {
    sh.getRange(sh.getLastRow() + 1, 1, rowsToAppend.length, 12).setValues(rowsToAppend);
    SpreadsheetApp.flush();
    invalidateP1Caches_();
  }
  return {
    ok: true,
    geocoded: done,
    skipped: skipped,
    message: 'Rooftop GPS upgraded for ' + done + ' schools (' + skipped + ' already exact) in P1_School_Profiles ✅'
  };
}


function p1StationToCorridor_(stnIdx) {
  const i = Number(stnIdx);
  if (i === 0 || i === 2 || (i >= 3 && i <= 18) || i === 34 || i === 35) return { line: 'Sealdah Main / Ranaghat', emu: true };
  if (i >= 19 && i <= 24) return { line: 'Sealdah–Lalgola Line', emu: false };
  if (i >= 25 && i <= 33) return { line: 'Sealdah Bongaon / Hasnabad', emu: true };
  if (i >= 36 && i <= 47) return { line: 'Sealdah South / Canning / DH', emu: true };
  if (i === 1 || (i >= 48 && i <= 62)) return { line: 'Howrah–Burdwan / Tarakeswar', emu: true };
  if (i >= 63 && i <= 71) return { line: 'Bandel–Katwa / Farakka', emu: true };
  if (i >= 72 && i <= 80) return { line: 'Burdwan–Rampurhat / Birbhum', emu: false };
  if (i >= 81 && i <= 88) return { line: 'Durgapur–Asansol Main', emu: true };
  if (i >= 89 && i <= 107) return { line: 'Howrah–Kharagpur / Haldia', emu: true };
  if (i >= 108 && i <= 117) return { line: 'Bankura–Adra–Purulia', emu: false };
  if (i >= 118 && i <= 130) return { line: 'Malda–Balurghat–Raiganj', emu: false };
  if (i >= 131 && i <= 149) return { line: 'NJP / Siliguri / Dooars', emu: false };
  return { line: 'WB Regional Rail', emu: false };
}

function p1BuildCommuteSafety_(schoolName, address, district, gender, stnIdx, stnKm, hwKm, area, pfShift, notesArr) {
  const corr = p1StationToCorridor_(stnIdx);
  const sKm = Number(stnKm);
  const hKm = Number(hwKm);
  const ar = Number(area) || 0;
  const hay = (String(schoolName || '') + ' ' + String(address || '') + ' ' + String(district || '')).toUpperCase();
  const ferryKeys = ['GOSABA','SAGAR','PATHARPRATIMA','SANDESHKHALI','HINGALGANJ','SUNDARBAN','KULTALI','NAMKHANA','BASANTI','KAKDWIP','NAYAGRAM','BELPAHARI','BANDWAN','JHALDA','BAGHMUNDI','ARSHA','JAIGAON','KALCHINI','KUMARGRAM','SITAI'];
  let remoteFerry = false;
  for (let i = 0; i < ferryKeys.length; i++) { if (hay.indexOf(ferryKeys[i]) >= 0) { remoteFerry = true; break; } }

  const noteJoined = (notesArr || []).map(function(n) { return String(n.tags || '') + ' ' + String(n.note || ''); }).join(' ').toLowerCase();

  let shiftTag = 'Day Shift';
  if (pfShift) {
    shiftTag = /morn/i.test(String(pfShift)) ? 'Morning Shift' : 'Day Shift';
  } else if (noteJoined.indexOf('morning shift') >= 0 || /\bMORNING\b/.test(String(schoolName || '').toUpperCase())) {
    shiftTag = 'Morning Shift';
  } else if (noteJoined.indexOf('day shift') >= 0) {
    shiftTag = 'Day Shift';
  }

  let commuteType = 'LAST_MILE';
  if (remoteFerry) commuteType = 'FERRY_REMOTE';
  else if (corr.emu && sKm <= 3.0) commuteType = 'EMU_DIRECT';
  else if (corr.emu && sKm <= 7.0) commuteType = 'EMU_AUTO';
  else if (sKm <= 3.5) commuteType = 'MAINLINE_RAIL';
  else if (hKm <= 2.5) commuteType = 'HWY_BUS';

  const lastTrainWarn = Boolean(remoteFerry || (ar === 0 && sKm > 7.0 && hKm > 5.0));
  const mainRoad = Boolean(!remoteFerry && (hKm <= 2.5 || sKm <= 2.5 || ar >= 1));
  const messLikely = Boolean(ar >= 1 || noteJoined.indexOf('mess') >= 0 || noteJoined.indexOf('hostel') >= 0);
  const psHospNear = Boolean(ar === 2 || (ar === 1 && hKm <= 3.5) || noteJoined.indexOf('ps / hosp') >= 0 || noteJoined.indexOf('ps/hosp') >= 0 || noteJoined.indexOf('hospital') >= 0);
  const girlsSafeTag = Boolean(noteJoined.indexOf('girls safe') >= 0 || noteJoined.indexOf("women's mess") >= 0 || noteJoined.indexOf('late-evening safe') >= 0);

  let safetyTier = 'MOD';
  if (remoteFerry || (ar === 0 && sKm > 8 && hKm > 6)) safetyTier = 'CAUTION';
  else if (girlsSafeTag || (mainRoad && messLikely && (ar >= 1 || sKm <= 3.0 || hKm <= 2.0))) safetyTier = 'HIGH';

  return {
    railLine: corr.line,
    isEmu: corr.emu,
    commuteType: commuteType,
    lastTrainWarn: lastTrainWarn,
    shiftTag: shiftTag,
    safetyTier: safetyTier,
    mainRoad: mainRoad,
    messLikely: messLikely,
    psHospNear: psHospNear,
    girlsSafeTag: girlsSafeTag
  };
}

function p1BuildLiveDistTaken_(takenList, subjList, distList) {
  const sMap = {}, dMap = {};
  for (let i = 0; i < subjList.length; i++) sMap[subjList[i]] = i;
  for (let i = 0; i < distList.length; i++) dMap[distList[i]] = i;
  const v = getP1VacData_();
  const genByCode = {};
  for (let i = 0; i < v.rows.length; i++) genByCode[v.rows[i][0]] = v.G[v.rows[i][3]];
  const acc = {};
  for (let i = 0; i < takenList.length; i++) {
    const t = takenList[i];
    const si = sMap[t.subject];
    const di = dMap[t.district];
    if (si === undefined || di === undefined) continue;
    const k = si + '|' + di;
    if (!acc[k]) acc[k] = [si, di, 0, 0, 0, 0];
    const isFem = genByCode[t.code] === 'FEMALE';
    const isVer = t.status === 'VERIFIED';
    if (isFem) { if (isVer) acc[k][4]++; else acc[k][5]++; }
    else       { if (isVer) acc[k][2]++; else acc[k][3]++; }
  }
  return Object.keys(acc).map(function(k) { return acc[k]; });
}



const P1_VACANCY_ANOMALIES = {"22100619": {"code": "22100619", "sev": "CRITICAL", "tag": "Address/Campus Bug", "subj": "EDUCATION (PG)", "school": "RANTUA HIGH SCHOOL (H.S.)", "dist": "PASHCHIM MEDINIPUR", "pin": "721445", "gen": "MALE/FEMALE", "detail": "Real Rantua HS (UDISE 19230902904) is in Jhargram (721517), not PO Purunda, Dantan (721445). 6 rows share this name across 5 POs.", "action": "Confirm exact campus & code at DI / Counselling Table before locking."}, "22100628": {"code": "22100628", "sev": "CRITICAL", "tag": "Address/Campus Bug", "subj": "EDUCATION (PG)", "school": "RANTUA HIGH SCHOOL (H.S.)", "dist": "PASHCHIM MEDINIPUR", "pin": "721445", "gen": "MALE/FEMALE", "detail": "Listed under PO Shabra, PS Belda (721445) — mismatch with real Rantua HS in Jhargram (721517).", "action": "Confirm exact campus & code at DI / Counselling Table before locking."}, "22100629": {"code": "22100629", "sev": "CRITICAL", "tag": "Address/Campus Bug", "subj": "EDUCATION (PG)", "school": "RANTUA HIGH SCHOOL (H.S.)", "dist": "PASHCHIM MEDINIPUR", "pin": "721435", "gen": "MALE/FEMALE", "detail": "Listed under PO Koria, PS Dantan (721435) — PIN 721435 belongs to Koria HS in prior WBSSC records.", "action": "Confirm exact campus & code at DI / Counselling Table before locking."}, "22170019": {"code": "22170019", "sev": "CRITICAL", "tag": "Address/Campus Bug", "subj": "HOME MANAGEMENT & HOME NURSING (PG)", "school": "RANTUA HIGH SCHOOL (H.S.)", "dist": "PASHCHIM MEDINIPUR", "pin": "721445", "gen": "MALE/FEMALE", "detail": "Listed under PO Purunda, PS Dantan (721445) — mismatch with real Rantua HS in Jhargram (721517).", "action": "Confirm exact campus & code at DI / Counselling Table before locking."}, "22170021": {"code": "22170021", "sev": "CRITICAL", "tag": "Address/Campus Bug", "subj": "HOME MANAGEMENT & HOME NURSING (PG)", "school": "RANTUA HIGH SCHOOL (H.S.)", "dist": "PASHCHIM MEDINIPUR", "pin": "721435", "gen": "MALE/FEMALE", "detail": "Listed under PO Jankapur, PS Dantan (721435) — mismatch with real Rantua HS in Jhargram (721517).", "action": "Confirm exact campus & code at DI / Counselling Table before locking."}, "22250711": {"code": "22250711", "sev": "CRITICAL", "tag": "Address/Campus Bug", "subj": "PHILOSOPHY (PG)", "school": "RANTUA HIGH SCHOOL (H.S.)", "dist": "PASHCHIM MEDINIPUR", "pin": "721445", "gen": "MALE/FEMALE", "detail": "Listed under PO Turka Kasba, PS Dantan (721445) — mismatch with real Rantua HS in Jhargram (721517).", "action": "Confirm exact campus & code at DI / Counselling Table before locking."}, "22250548": {"code": "22250548", "sev": "HIGH", "tag": "Girls School in M/F Pool", "subj": "PHILOSOPHY (PG)", "school": "CHRISTOPHER RD. GOVT.SPON. HIGH SCHOOL FOR GIRLS", "dist": "KOLKATA", "pin": "700014", "gen": "MALE/FEMALE", "detail": "Explicitly a Girls' school on Christopher Road, Kolkata (700014), yet listed in the MALE/FEMALE pool.", "action": "Male candidates should avoid this code unless WBSSC clarifies eligibility."}, "22040351": {"code": "22040351", "sev": "HIGH", "tag": "Boys School Name in FEMALE", "subj": "BENGALI (PG)", "school": "BARDHAMAN BIDYARTHI BHABAN HIGH SCHOOL", "dist": "PURBA BURDWAN", "pin": "713103", "gen": "FEMALE", "detail": "Listed under FEMALE, but UDISE+ (19252401010) shows Bardhaman Bidyarthi Bhaban HS is Boys-only; sister Girls' HS shares PIN 713103.", "action": "Female candidates: verify at table that 22040351 maps to Bidyarthi Bhavan Girls' HS."}, "22251047": {"code": "22251047", "sev": "HIGH", "tag": "Co-Ed School in FEMALE", "subj": "PHILOSOPHY (PG)", "school": "BEGRI HIGH SCHOOL", "dist": "HOWRAH", "pin": "711411", "gen": "FEMALE", "detail": "UDISE+ (19161423704) shows Begri HS is Co-Ed (96% boys), yet listed under FEMALE beside Begri Girls HS (22251046).", "action": "Confirm whether 22251047 is truly a separate Female post before locking."}, "22280010": {"code": "22280010", "sev": "HIGH", "tag": "Co-Ed School in FEMALE", "subj": "PSYCHOLOGY (PG)", "school": "BEGRI HIGH SCHOOL", "dist": "HOWRAH", "pin": "711411", "gen": "FEMALE", "detail": "UDISE+ (19161423704) shows Begri HS is Co-Ed (96% boys), yet Psychology post is listed under FEMALE.", "action": "Verify gender eligibility at the counselling table before locking."}, "22100224": {"code": "22100224", "sev": "MEDIUM", "tag": "Spelling-Variant 2-Code", "subj": "EDUCATION (PG)", "school": "DAULATPUR HIGH SCHOOL (H.S.)", "dist": "DAKSHIN DINAJPUR", "pin": "733125", "gen": "MALE/FEMALE", "detail": "Same campus (2,047 students) listed twice: '(H.S.)' (22100224) and without '(H.S.)' (22100228) — non-consecutive codes.", "action": "Verify via local/DI contact that both posts are distinct (not clerical double-entry)."}, "22100228": {"code": "22100228", "sev": "MEDIUM", "tag": "Spelling-Variant 2-Code", "subj": "EDUCATION (PG)", "school": "DAULATPUR HIGH SCHOOL", "dist": "DAKSHIN DINAJPUR", "pin": "733125", "gen": "MALE/FEMALE", "detail": "Paired with 22100224 (Daulatpur HS, PIN 733125). Keep Plan B backups right underneath.", "action": "Confirm 2nd post is genuine and not a duplicate DI requisition."}, "22100881": {"code": "22100881", "sev": "MEDIUM", "tag": "Spelling-Variant 2-Code", "subj": "EDUCATION (PG)", "school": "RAJBALLAVPUR HIGH SCHOOL", "dist": "NORTH 24 PARGANAS", "pin": "743289", "gen": "MALE/FEMALE", "detail": "Same major campus (2,242 students) listed consecutively with 22100882 '(H.S.)'. Consecutive codes suggest 2 real posts.", "action": "Likely 2 genuine posts, but keep a backup right below in Plan A/B."}, "22100882": {"code": "22100882", "sev": "MEDIUM", "tag": "Spelling-Variant 2-Code", "subj": "EDUCATION (PG)", "school": "RAJBALLAVPUR HIGH SCHOOL (H.S.)", "dist": "NORTH 24 PARGANAS", "pin": "743289", "gen": "MALE/FEMALE", "detail": "Paired consecutively with 22100881 (Rajballavpur HS, Habra, PIN 743289).", "action": "Likely 2 genuine posts; verify 2nd seat if choosing after 22100881."}};

function getOrCreateP1VacChecksSheet_() {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName('P1_Vacancy_Checks');
  if (!sh) {
    sh = ss.insertSheet('P1_Vacancy_Checks');
    sh.appendRow(['Vacancy_Code', 'School_Name', 'Subject', 'District', 'Check_Type', 'Detail_Note', 'Status', 'Reported_At']);
    sh.getRange(1, 1, 1, 8).setFontWeight('bold');
  }
  return sh;
}

function readP1VacChecksMap_() {
  const sc = CacheService.getScriptCache();
  try {
    const hit = sc.get('P1_VAC_CHK_V1');
    if (hit) return JSON.parse(hit);
  } catch (e) {}
  const byCode = {};
  const list = [];
  try {
    const ss = getSpreadsheet_();
    const sh = ss.getSheetByName('P1_Vacancy_Checks');
    if (sh && sh.getLastRow() >= 2) {
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, 8).getValues();
      for (let i = vals.length - 1; i >= 0; i--) {
        const code = String(vals[i][0] || '').trim();
        const ctype = String(vals[i][4] || '').trim().toUpperCase();
        if (!code || !ctype) continue;
        const st = String(vals[i][6] || 'COMMUNITY').trim().toUpperCase();
        const item = {
          code: code,
          school: String(vals[i][1] || ''),
          subject: String(vals[i][2] || ''),
          district: String(vals[i][3] || ''),
          type: ctype,
          note: String(vals[i][5] || ''),
          status: st,
          at: String(vals[i][7] || '')
        };
        if (list.length < 150) list.push(item);
        if (!byCode[code]) {
          byCode[code] = { noVac: 0, open1: 0, open2: 0, mismatch: 0, verifiedType: '', latestType: ctype, latestNote: item.note, latestAt: item.at };
        }
        const b = byCode[code];
        if (ctype === 'NO_VACANCY') b.noVac++;
        else if (ctype === 'HM_2SEATS') b.open2++;
        else if (ctype === 'MISMATCH') b.mismatch++;
        else b.open1++;
        if (st === 'VERIFIED' && !b.verifiedType) b.verifiedType = ctype;
      }
    }
  } catch (e) {}
  const out = { byCode: byCode, list: list };
  try {
    const s = JSON.stringify(out);
    if (s.length < 90000) sc.put('P1_VAC_CHK_V1', s, 120);
  } catch (e) {}
  return out;
}

function submitP1VacancyCheck(payload) {
  const p = payload || {};
  const code = String(p.code || '').replace(/\D/g, '').slice(0, 8);
  const ctype = String(p.checkType || 'HM_OPEN').trim().toUpperCase();
  const note = String(p.note || '').trim().slice(0, 200);
  const validTypes = ['HM_OPEN', 'HM_2SEATS', 'NO_VACANCY', 'MISMATCH'];
  if (code.length !== 8) throw new Error('Invalid 8-digit Vacancy Code.');
  if (validTypes.indexOf(ctype) < 0) throw new Error('Invalid ground-check type.');

  const v = getP1VacData_();
  let schName = '', subj = '', dist = '';
  for (let i = 0; i < v.rows.length; i++) {
    if (v.rows[i][0] === code) {
      schName = v.rows[i][4];
      subj = v.S[v.rows[i][1]] || '';
      dist = v.D[v.rows[i][6]] || '';
      break;
    }
  }
  if (!schName) throw new Error('Vacancy Code ' + code + ' not found in official Phase-1 list.');

  let status = 'COMMUNITY';
  if (p.adminPass) {
    try { verifyAdminPasscode_(p.adminPass); status = 'VERIFIED'; } catch (e) {}
  }
  const sh = getOrCreateP1VacChecksSheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const ts = Utilities.formatDate(new Date(), tz, 'dd MMM, hh:mm a');
  sh.appendRow([code, schName, subj, dist, ctype, note, status, ts]);
  try { CacheService.getScriptCache().remove('P1_VAC_CHK_V1'); } catch (e) {}
  const updated = readP1VacChecksMap_();
  return {
    ok: true,
    code: code,
    status: status,
    vacCheck: updated.byCode[code] || null,
    message: 'Ground-Check recorded for ' + schName + ' (' + ctype.replace('_', ' ') + ') ✅'
  };
}

function adminManageP1VacCheck(passcode, action, vcode) {
  verifyAdminPasscode_(passcode);
  const sh = getOrCreateP1VacChecksSheet_();
  const lastR = sh.getLastRow();
  if (lastR < 2) return { ok: true, message: 'No discrepancy reports yet.', vacChecksList: [] };
  const act = String(action || '').toUpperCase();
  const code = String(vcode || '').trim();
  const codes = sh.getRange(2, 1, lastR - 1, 1).getValues();
  for (let i = codes.length - 1; i >= 0; i--) {
    if (String(codes[i][0]).trim() === code) {
      if (act === 'VERIFY') sh.getRange(i + 2, 7).setValue('VERIFIED');
      else if (act === 'DELETE') sh.deleteRow(i + 2);
    }
  }
  try { CacheService.getScriptCache().remove('P1_VAC_CHK_V1'); } catch (e) {}
  const updated = readP1VacChecksMap_();
  return {
    ok: true,
    message: act === 'VERIFY' ? ('Verified Ground-Check: ' + code + ' ✅') : ('Removed Ground-Check: ' + code),
    vacChecksList: updated.list.slice(0, 120)
  };
}


function getOrCreateAppBroadcastsSheet_() {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName('App_Broadcasts');
  if (!sh) {
    sh = ss.insertSheet('App_Broadcasts');
    sh.appendRow(['ID', 'Title', 'Body', 'Category', 'Priority', 'Created_At', 'Active']);
    sh.getRange(1, 1, 1, 7).setFontWeight('bold');
    const seeds = [
      ['BC-1712-SCORDER', '🏛️ SC অর্ডার 78751/2026 (০১ ফেব্রু) + WBSSC নোটিশ ২৪০৬: XI–XII স্থগিত · ✅ IX–X ইন্টারভিউ চলছে!', 'সুপ্রিম কোর্ট অর্ডার (Cont. Pet. 78751/2026 · ১৬/১২/২০২৬ · বিচারপতি সঞ্জয় কুমার ও সঞ্জীব সচদেবা): ২০১৬-র যোগ্য OBC-A/B শিক্ষকদের আবেদনকৃত XI–XII পদে ০১.০২.২০২৭ পর্যন্ত কাউন্সেলিং নিষিদ্ধ (বিবাদীদের সশরীরে হাজিরার নির্দেশ)। WBSSC Memo 2406-এ XI–XII কাউন্সেলিং স্থগিত। ✅ নবম-দশম (IX–X) ইন্টারভিউ যথারীতি চলবে! (HC: ১৩ ও ১৫ জানু · SC: ০১ ফেব্রু)।', 'COURT', 'URGENT', '16 Dec, 05:30 PM', 'YES'],
      ['BC-1612B', '⚖️ Court No. 24 Outcome: Next 10-Mark Hearing 15 Jan 2027', 'Main EWS Certificate case (Item 69) Hearing Concluded & Judgment Reserved. Detagged EWS cases listed on 18 Dec & 21 Dec. SC final deadline remains 31 May 2027.', 'COURT', 'URGENT', '15 Dec, 08:00 PM', 'YES'],
      ['BC-1612C', '🚨 Vacancy Discrepancy Shield Active (14 Flagged Codes)', 'Verify Rantua HS (6 codes), Christopher Rd Girls (22250548), Bardhaman Bidyarthi Bhaban (22040351) & Begri HS (22251047/22280010) before locking. Tap 🛡️ Verify on any school to share HM updates!', 'VACANCY', 'NORMAL', '16 Dec, 07:00 AM', 'YES']
    ];
    sh.getRange(2, 1, seeds.length, 7).setValues(seeds);
  }
  return sh;
}

function readAppBroadcasts_() {
  const sc = CacheService.getScriptCache();
  try {
    const hit = sc.get('APP_BCAST_V13');
    if (hit) return JSON.parse(hit);
  } catch (e) {}
  const list = [];
  try {
    const sh = getOrCreateAppBroadcastsSheet_();
    if (sh.getLastRow() >= 2) {
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, 7).getValues();
      for (let i = vals.length - 1; i >= 0; i--) {
        const id = String(vals[i][0] || '').trim();
        const act = String(vals[i][6] || 'YES').trim().toUpperCase();
        if (!id || id === 'BC-1612A' || id === 'BC-1712-SCORDER' || act === 'NO' || act === 'DELETED') continue;
        list.push({
          id: id,
          title: String(vals[i][1] || ''),
          body: String(vals[i][2] || ''),
          cat: String(vals[i][3] || 'GENERAL').toUpperCase(),
          priority: String(vals[i][4] || 'NORMAL').toUpperCase(),
          at: String(vals[i][5] || '')
        });
        if (list.length >= 25) break;
      }
    }
  } catch (e) {}
  try {
    const s = JSON.stringify(list);
    if (s.length < 60000) sc.put('APP_BCAST_V13', s, 120);
  } catch (e) {}
  try {
    if (!list.some(function(x) { return x.id === 'BC-1712-SCORDER'; })) {
      list.unshift({
        id: 'BC-1712-SCORDER',
        title: '🏛️ SC অর্ডার 78751/2026 (০১ ফেব্রু) + WBSSC নোটিশ ২৪০৬: XI–XII স্থগিত · ✅ IX–X ইন্টারভিউ চলছে!',
        body: 'সুপ্রিম কোর্ট অর্ডার (Cont. Pet. 78751/2026 · ১৬/১২/২০২৬ · বিচারপতি সঞ্জয় কুমার ও সঞ্জীব সচদেবা): ২০১৬-র যোগ্য OBC-A/B শিক্ষকদের আবেদনকৃত XI–XII পদে ০১.০২.২০২৭ পর্যন্ত কাউন্সেলিং নিষিদ্ধ (বিবাদীদের সশরীরে হাজিরার নির্দেশ)। WBSSC Memo 2406-এ XI–XII কাউন্সেলিং স্থগিত। ✅ নবম-দশম (IX–X) ইন্টারভিউ যথারীতি চলবে! (HC: ১৩ ও ১৫ জানু · SC: ০১ ফেব্রু)।',
        cat: 'COURT',
        priority: 'URGENT',
        at: '16 Dec, 05:30 PM'
      });
    }
    if (!list.some(function(x) { return x.id === 'BC-2112-EWSRULING'; })) {
      list.unshift({
        id: 'BC-2112-EWSRULING',
        title: '⚖️ হাইকোর্ট EWS রায় (WPA 31108/2026: ১২ আগ ২০২৫ বহাল) · ⏸️ XI–XII স্থগিত · ✅ IX–X চলছে',
        body: 'WBSSC ওয়েবসাইটে ১৭–২১ ডিসে নতুন নোটিশ নেই (Memo 2406 সর্বশেষ → ২২ ডিসে ফিলোসফি স্থগিত; IX–X রাউন্ড-২ চলছে)। কলকাতা হাইকোর্টে (বিচারপতি অমৃতা সিনহা) ১২ আগস্ট ২০২৫-এর পরে ইস্যু হওয়া EWS সার্টিফিকেট বাতিল (মামলা নিষ্পত্তি)। নতুন ৫টি ফিজিক্যাল সায়েন্স ইন্টারভিউ অভিজ্ঞতা (১৭–২১ ডিসে) যুক্ত হয়েছে!',
        cat: 'COURT',
        priority: 'URGENT',
        at: '22 Dec, 06:35 PM'
      });
    }
    if (!list.some(function(x) { return x.id === 'BC-2612-NEWS'; })) {
      list.unshift({
        id: 'BC-2612-NEWS',
        title: '📢 ২৬ ডিসে আপডেট: IX–X ভূগোল ও ইতিহাসের নতুন ১৫টি রিপোর্ট (মোট ৩৫) · WBPSC ক্লার্কশিপ পরীক্ষা আজ-কাল · WBP SI ফাইনাল রেজাল্ট!',
        body: '✅ WBSSC IX–X রাউন্ড-২ (২১–২৫ ডিসে): ভূগোল ও ইতিহাসের নতুন ১৫টি প্রত্যক্ষ ইন্টারভিউ অভিজ্ঞতা যুক্ত (মোট ৩৫টি — ইতিহাসে ১–২টি টপিক বাতিল হচ্ছে, ৩–৪টি ভারত+ইউরোপ ব্যাকআপ রাখুন)। ⏸️ WBSSC ওয়েবসাইটে ১৭–২৫ ডিসে নতুন নোটিশ নেই (Memo 2406 সর্বশেষ, XI–XII স্থগিত)। 🔥 অন্যান্য পরীক্ষা (২৬ ডিসে): WBPSC ক্লার্কশিপ Part-I পরীক্ষা আজ ও কাল (২৬–২৭ ডিসে); ক্লার্কশিপ ২০২৩ রেজাল্টে ৫৯,১৪৭ উত্তীর্ণ; WBP SI ২০২৪ ফাইনাল রেজাল্ট প্রকাশিত (১,১৩১ নির্বাচিত); WBPSC মিসলেনিয়াস OBC এডিট শেষ (২,৮৩৪ PT-তে); UGC-NET ডিসে উত্তরপত্র শীঘ্রই; WBBPE ২৪ ডিসে প্রাইমারি আপডেট!',
        cat: 'EXAMS',
        priority: 'URGENT',
        at: '26 Dec, 11:00 AM'
      });
    if (!list.some(function(x) { return x.id === 'BC-2712-MATH'; })) {
      list.unshift({
        id: 'BC-2712-MATH',
        title: '📢 ২৭ ডিসে আপডেট: IX–X গণিতের নতুন ৩টি রিপোর্ট (মোট ৩৮) · WBSSC-তে নতুন নোটিশ নেই · ৮ জানু SC নজরদারি!',
        body: '✅ WBSSC IX–X রাউন্ড-২ গণিত (দক্ষিণ জোন, ২৬–৩০ ডিসে): বোর্ড ২ (বসে ৩০ সেকেন্ড ডেমো + ১৫+ মি. পিওর ম্যাথ), বোর্ড ৫ (৪ মি. বৃত্তের ক্ষেত্রফল) ও মাল্টি-বোর্ড ডিব্রিফসহ মোট ৩৮টি রিপোর্ট + অডিও অধ্যায় ৭ যুক্ত! ⏸️ ১৭–২৭ ডিসে WBSSC-তে নতুন নোটিশ নেই (Memo 2406 সর্বশেষ → XI–XII স্থগিত; গ্রুপ সি-ডি-তে কোনো স্থগিতাদেশ নেই)। ⚖️ ০৮ জানুয়ারি ২০২৭ সুপ্রিম কোর্ট শুনানি নজরদারি। WBPSC ক্লার্কশিপ Part-I ২৬–২৭ ডিসে সম্পন্ন!',
        cat: 'INTERVIEW',
        priority: 'URGENT',
        at: '27 Dec, 10:15 PM'
      });
    if (!list.some(function(x) { return x.id === 'BC-2812-LIVE'; })) {
      list.unshift({
        id: 'BC-2812-LIVE',
        title: '🔥 ২৮ ডিসে লাইভ আপডেট: +৫০ নতুন PYQ (মোট ৮৫০!) · নতুন ২২তম ল্যাব (Accounting/GST) · ৩৪টি মক টেস্ট · ৩৯ ইন্টারভিউ লগ!',
        body: '✅ ব্যাকগ্রাউন্ড চেক (২৮ ডিসে): WBSSC-তে Memo 2406 সর্বশেষ (XI–XII স্থগিত; IX–X গণিত ও ফিজিক্যাল সায়েন্স চলছে, মোট ৩৯ রিপোর্ট; তনয় চৌধুরী EWS রায়ে ১২ আগ ২০২৫ বহাল)। WBPSC ক্লার্কশিপ Part-I (২৬–২৭ ডিসে) সম্পন্ন (উত্তরপত্র জানু ১ম সপ্তাহে) — আরও ১৮টি আসল ক্লার্কশিপ মেমরি-বেসড প্রশ্ন (মোট ৪৮!), ১৬টি ২৮তম WB SET Paper-1 ও ১৬টি Misc/WBCS/Warder/TET PYQ + নতুন Lab 22 (Accounting, Auditing, Costing & GST) ও ৪টি নতুন মক টেস্ট যুক্ত!',
        cat: 'NOTICE',
        priority: 'URGENT',
        at: '28 Dec, 08:00 AM'
      });
    if (!list.some(function(x) { return x.id === 'BC-2812-SEP2009'; })) {
      list.unshift({
        id: 'BC-2812-SEP2009',
        title: '⚖️ নতুন ফিচার: XI–XII Separate Panel Simulator (2009 Primary Formula · ১২,৪৪৫ শূন্যপদ) + ৮৬০ PYQ!',
        body: '📊 ১২,৪৪৫টি সংশোধিত শূন্যপদের (৩৬ বিষয় · ১০৩ Subject×Medium সারি) ওপর নতুন What-If সিমুলেটর লাইভ! Combined (৭% OBC) বনাম Separate Panel (৫,৬৮৬ In-Service ১৭% OBC-A/B + ৬,৭৫৯ Freshers ৭% OBC), ৭০%–১০০% Retention Slider ও Squeezed Subject (গণিত ৯২.৫%, আরবি ১০০%) সতর্কতা দেখুন! সাথে আরও ১০টি নতুন PYQ (মোট ৮৬০!) ও ৩৫তম মক টেস্ট যুক্ত হয়েছে।',
        cat: 'COURT',
        priority: 'URGENT',
        at: '28 Dec, 09:20 AM'
      });
    if (!list.some(function(x) { return x.id === 'BC-2812-3WAY'; })) {
      list.unshift({
        id: 'BC-2812-3WAY',
        title: '⚖️ নতুন ৩-মুখী তুলনা: Old 17% (২১ জানু · বাতিল ২৮ সেপ্ট) বনাম Revised 7% বনাম 2009 Split + ৮৭০ PYQ!',
        body: '📊 ১,১৭৩ পৃষ্ঠার ২১ জানুয়ারি ২০২৬-এর পুরনো ১৭% প্যানেল (বাতিল ২৮ সেপ্ট ২০২৬ · সুপ্রিম কোর্টে বিচারাধীন) সরাসরি যুক্ত হয়েছে! এক নজরে OBC আসন তুলনা: পুরনো ১৭% = ২,০৯০ (১,২২৯ A + ৮৬১ B) · সংশোধিত ৭% = ৮৬৭ · প্রস্তাবিত ২০০৯ ফর্মুলা = ১,৪২২ (+৫৫৫)! সাথে আরও ১০টি সংবিধান/সংরক্ষণ/গণিত PYQ (মোট ৮৭০!) ও ৩৬তম মক টেস্ট যুক্ত হয়েছে।',
        cat: 'COURT',
        priority: 'URGENT',
        at: '28 Dec, 09:45 AM'
      });
    if (!list.some(function(x) { return x.id === 'BC-2812-POS2009'; })) {
      list.unshift({
        id: 'BC-2812-POS2009',
        title: '🎯 নতুন: ২০০৯ ফর্মুলায় আপনার নিজের পজিশন খুঁজুন (৯,৭৭০ রোল নম্বর + ডিপ অ্যানালাইসিস) + ৮৮০ PYQ!',
        body: '🔥 ২১ জানু প্যানেলের ৯,৭৭০ জন প্রার্থীর আসল অভিজ্ঞতা নম্বর (৬৩.১% ইন-সার্ভিস বনাম ৩৬.৯% ফ্রেশার) বিশ্লেষণ করে নতুন Position Finder লাইভ! আপনার রোল নম্বর বা স্কোর দিয়ে দেখুন ২০০৯ ফর্মুলায় আপনার নতুন র‍্যাঙ্ক কত হচ্ছে, গণিত (−২২০) ও পদার্থবিজ্ঞানে (−৯৯) স্পিলওভার বোনাস এবং বাংলা-ইতিহাস-ইংরেজিতে ফ্রেশারদের বিশাল সুযোগ! সাথে আরও ১০টি নতুন PYQ (মোট ৮৮০!) ও ৩৭তম মক টেস্ট।',
        cat: 'COURT',
        priority: 'URGENT',
        at: '28 Dec, 10:15 AM'
      });
    if (!list.some(function(x) { return x.id === 'BC-2812-WL18927'; })) {
      list.unshift({
        id: 'BC-2812-WL18927',
        title: '🚀 মেগা আপডেট: সম্পূর্ণ Waiting List যুক্ত (মোট ১৮,৯২৭ রোল!) · ৯০০+ PYQ মাইলস্টোন!',
        body: '🔥 ০৪ ডিসেম্বরের ১,০৯৮ পাতার সম্পূর্ণ XI–XII ওয়েটিং লিস্ট (+৯,১৫৭ নতুন প্রার্থী) যুক্ত হয়েছে! এখন মোট ১৮,৯২৭ জন (৯,০৬৪ ইন-সার্ভিস + ৯,৮৬৩ ফ্রেশার) প্রার্থীর যেকোনো রোল নম্বর দিয়েই নতুন নিয়মে (১৭% / ৭%) আসল কাট-অফ ও নিজের র‍্যাঙ্ক দেখুন! নতুন নিয়মে ৪,০৬৭ জন ওয়েটিং প্রার্থী (৩,৩৪১ ফ্রেশার + ৭২৬ ইন-সার্ভিস) প্যানেলে ঢুকে যাচ্ছেন! সাথে আরও ১০টি নতুন PYQ (মোট ৯০০!) ও ৩৯তম মক টেস্ট।',
        cat: 'COURT',
        priority: 'URGENT',
        at: '28 Dec, 02:30 PM'
      });
    if (!list.some(function(x) { return x.id === 'BC-2812-V30'; })) {
      list.unshift({
        id: 'BC-2812-V30',
        title: '✨ নতুন সহজ ৫-মুখী শূন্যপদ তুলনা + প্রি-ডিফাইন্ড প্রশ্নোত্তর + প্রতিটি XI–XII ক্যান্ডিডেট কার্ডে নতুন র‍্যাঙ্ক!',
        body: '📊 ২০১৬ প্যানেল, ২০২৫ ১ম প্যানেল, ২০২৫ ২য় প্যানেল, ২য় ওয়েটিং ও নতুন নিয়ম (১৭% অভিজ্ঞ + ৭% ফ্রেশার) — সব বিষয়, মাধ্যম ও ক্যাটাগরি অনুযায়ী সহজ টেবিলে দেখুন! সাথে ৭টি সহজ প্রশ্নোত্তর (ফ্রেশার কত আসন, OBC ফ্রেশার কত?) এবং যেকোনো XI–XII ক্যান্ডিডেট কার্ড খুললেই নতুন নিয়মে তার র‍্যাঙ্ক দেখা যাবে! সাথে ৯১০+ PYQ ও ৪০তম মক টেস্ট।',
        cat: 'COURT',
        priority: 'URGENT',
        at: '28 Dec, 03:05 PM'
      });
    if (!list.some(function(x) { return x.id === 'BC-2812-V31'; })) {
      list.unshift({
        id: 'BC-2812-V31',
        title: '🎙️ নতুন: আমার আগে কারা আছেন তালিকা + ফিউচারিস্টিক ৪-যুগের র‍্যাঙ্ক কার্ড + বাংলা ভয়েস নোট + ৯২০ PYQ!',
        body: '⚡ নতুন নিয়মে (১৭% অভিজ্ঞ A+B + ৭% ফ্রেশার) আপনার পুলে ও ক্যাটাগরিতে আপনার ঠিক আগে নাম-রোল-নম্বরসহ কারা আছেন দেখুন! প্রতিটি XI–XII ক্যান্ডিডেট কার্ডে ২০১৬, ২০২৫ ১ম, ২০২৫ ২য় ও নতুন নিয়মের ফিউচারিস্টিক ৪-যুগের র‍্যাঙ্ক + ৫ অধ্যায়ের সহজ বাংলা ভয়েস নোট যুক্ত হয়েছে। সাথে ৯২০+ PYQ ও ৪১তম মক টেস্ট!',
        cat: 'COURT',
        priority: 'URGENT',
        at: '28 Dec, 04:15 PM'
      });
    if (!list.some(function(x) { return x.id === 'BC-2812-REALVOICE'; })) {
      list.unshift({
        id: 'BC-2812-REALVOICE',
        title: '🎙️ রিয়েল হিউম্যান ভয়েস আপগ্রেড: রোবোটিক ডিভাইস ভয়েস বাদ — স্টুডিও ২৪kHz হিউম্যান বাংলা ভয়েস + নিজস্ব ভয়েস রেকর্ডার!',
        body: '🎧 নতুন নিয়ম (১৭% অভিজ্ঞ + ৭% ফ্রেশার) ভয়েস নোট এখন আর ডিভাইস TTS নয় — সরাসরি স্টুডিও ২৪kHz হিউম্যান বাংলা অডিও (Drive-ক্যাশড, গ্যাপলেস অটো-প্লে, স্পিড ও স্ক্রাবারসহ) এবং অ্যাডমিনের নিজস্ব আসল কণ্ঠ রেকর্ড/আপলোড সাপোর্টসহ লাইভ হয়েছে!',
        cat: 'COURT',
        priority: 'URGENT',
        at: '28 Dec, 05:00 PM'
      });
    if (!list.some(function(x) { return x.id === 'BC-2812-V33RADAR'; })) {
      list.unshift({
        id: 'BC-2812-V33RADAR',
        title: '🛡️ মেগা আপগ্রেড: ৫-মুখী কোর্ট সেফটি রাডার + ৫৬১ বঞ্চিত OBC তালিকা + Female ফিল্টার + WhatsApp কার্ড ডাউনলোড!',
        body: '🔬 প্রতিটি XI–XII ক্যান্ডিডেট কার্ডে এখন আদালতের ৫টি সম্ভাব্য রায়ের (বর্তমান ৭%, আংশিক স্থগিতাদেশ, ২০০৯+EWS, ২০১৬ ০% EWS ও WPA 12434 ০-অভিজ্ঞতা) সেফটি রাডার, ফিমেল-অনলি ফিল্টার, ৫৬১ জন বঞ্চিত OBC-A/B তালিকা, ২০১৬ IX–X ক্রাউড-আউট বিশ্লেষণ ও ১-ক্লিক WhatsApp PNG কার্ড ডাউনলোড যুক্ত হয়েছে!',
        cat: 'COURT',
        priority: 'URGENT',
        at: '28 Dec, 05:30 PM'
      });
    if (!list.some(function(x) { return x.id === 'BC-2812-V34PRO'; })) {
      list.unshift({
        id: 'BC-2812-V34PRO',
        title: '🚀 প্রো আপগ্রেড: নতুন নিয়মে ওভারঅল + ক্যাটাগরি র‍্যাঙ্ক + মোবাইল ৯:১৬ পোস্টার সেভ ফিক্স + WhatsApp-এ পোস্টারসহ শেয়ার + রিয়েল বাংলা কার্ড অডিও!',
        body: '✨ নতুন নিয়মে এখন ওভারঅল ও নিজস্ব ক্যাটাগরি র‍্যাঙ্ক (কাট-অফসহ) একসাথে দেখা যাচ্ছে! মোবাইলে ৯:১৬ পোস্টার সেভ ও WhatsApp-এ ছবিসহ লেখা শেয়ার ফিক্স করা হয়েছে, ক্যান্ডিডেট কার্ডে রিয়েল হিউম্যান বাংলা অডিও যুক্ত হয়েছে, আর থাকছে ⚔️ ২-প্রার্থী তুলনা, 🎚️ লাইভ স্কোর স্লাইডার ও ⭐ পিনড ওয়াচলিস্ট!',
        cat: 'COURT',
        priority: 'URGENT',
        at: '28 Dec, 07:45 PM'
      });
    if (!list.some(function(x) { return x.id === 'BC-2812-EXACT2016'; })) {
      list.unshift({
        id: 'BC-2812-EXACT2016',
        title: '✅ ১০০% সঠিক ২০১৬ ফাইনাল প্যানেল ভ্যাকান্সি আপডেট (৫০০ পৃষ্ঠার অফিসিয়াল PDF থেকে যাচাইকৃত — ৫,৬১৪ আসন)!',
        body: '📊 ১ম SLST ২০১৬ (XI–XII) ফাইনাল প্যানেলের সম্পূর্ণ ৫০০ পৃষ্ঠা (৩৪৪টি সেল, ৩২টি বিষয়) থেকে হুবহু আসল ভ্যাকান্সি (মোট ৫,৬১৪: GEN ২,৫৯৭, SC ১,৪০১, ST ৩৮৫, OBC-A ৫৭২, OBC-B ৫০৩, PH ১৫৬) যুক্ত করা হয়েছে! ২০২৫-এর ১২,৪৪৫ আসনের নতুন বিভাজন: অভিজ্ঞ ৫,৫৯১ + ফ্রেশার ৬,৮৫৪ (ফিজিক্স বাংলা: ৪২০ অভিজ্ঞ + ৩৯৫ ফ্রেশার = ৮১৫)!',
        cat: 'COURT',
        priority: 'URGENT',
        at: '28 Dec, 09:40 PM'
      });
    }
    if (!list.some(function(x) { return x.id === 'BC-3012-V36ARCHIVE'; })) {
      list.unshift({
        id: 'BC-3012-V36ARCHIVE',
        title: '🏛️ NEW v12.36 / App v13.36: সম্পূর্ণ ২০১৬ ফাইনাল প্যানেল আর্কাইভ (৪৩ বিষয়) + ক্যান্ডিডেট ২০১৬ ব্যাজ + Admin Health!',
        body: '🚀 এখন পোর্টাল ও অ্যাপেই ১ম SLST ২০১৬ ফাইনাল প্যানেলের সম্পূর্ণ ৪৩টি বিষয়ের রেকর্ড (সাবজেক্ট/একাডেমিক/PT/টোটাল /১০০, ২০২৫-এ রিটেইনড স্ট্যাটাস ও CSV ডাউনলোড), প্রতিটি প্রার্থীর প্রোফাইলে অটো ২০১৬ ব্যাজ এবং অ্যাডমিন প্যানেলে ৪৪-সাবজেক্ট হেলথ ও ১-ক্লিক সিঙ্গেল-সাবজেক্ট ক্যাশ ক্লিয়ারিং যুক্ত হয়েছে!',
        cat: 'GENERAL',
        priority: 'URGENT',
        at: '30 Dec, 09:15 PM'
      });
    }
    if (!list.some(function(x) { return x.id === 'BC-3012-V37OFFLINE'; })) {
      list.unshift({
        id: 'BC-3012-V37OFFLINE',
        title: '📡 NEW App v13.37 / Web v12.37: সম্পূর্ণ অফলাইন-ফার্স্ট ইঞ্জিন (IndexedDB + 1-Tap Save Offline + PWA Cache)!',
        body: '✈️ এখন ইন্টারনেট ছাড়াই (Airplane Mode-এও) চলবে ২০২৫ PYQ ও CBT, অল-ডব্লিউবি প্রিপ ল্যাব, নিউ রুল সিমুলেটর, কোর্ট কেস, ডক ভল্ট এবং আপনার সেভ করা যেকোনো বিষয়ের ২০২৫ মেরিট লিস্ট ও ২০১৬ ফাইনাল প্যানেল! নতুন 📦 Offline Manager থেকে এক ট্যাপে যেকোনো বিষয় সেভ করে রাখুন।',
        cat: 'GENERAL',
        priority: 'URGENT',
        at: '30 Dec, 09:30 PM'
      });
    }
    }
    }
    }
    }
    }
    }
    }
    }
    }
    }
    }
    }
    if (!list.some(function(x) { return x.id === 'BC-3112-APKV21'; })) {
      list.unshift({
        id: 'BC-3112-APKV21',
        title: '🚨 NEW SIGNED APP v2.1 LIVE! UNINSTALL PREVIOUS VERSION FIRST & INSTALL LATEST SLST 2025 v2.1 APK!',
        body: '⚠️ IMPORTANT FINAL RE-INSTALL: আগের পুরনো অ্যাপটি আগে UNINSTALL করুন, তারপর নতুন Signed SLST 2025 v2.1 APK ডাউনলোড ও ইনস্টল করুন (Full Offline-First Mode + 43-Subject 2016 Archive + Closed-App Push + ভবিষ্যতে আর Uninstall লাগবে না!)। Direct Download: https://github.com/subhajitdas722/slst-2025-android-app/releases/download/v2.1/SLST-2025-Portal-v13.37.0-vc325-Signed.apk',
        cat: 'APP_UPDATE',
        priority: 'URGENT',
        at: '31 Dec, 12:30 AM'
      });
    }
  } catch (e) {}
  return list;
}

function getPushConfigInternal_() {
  try {
    const props = PropertiesService.getScriptProperties();
    return {
      ntfyTopic: String(props.getProperty('PUSH_NTFY_TOPIC') || '').trim(),
      ntfyServer: String(props.getProperty('PUSH_NTFY_SERVER') || 'https://ntfy.sh').trim().replace(/\/+$/, ''),
      oneSignalAppId: String(props.getProperty('PUSH_ONESIGNAL_APP_ID') || '').trim(),
      oneSignalApiKey: String(props.getProperty('PUSH_ONESIGNAL_API_KEY') || '').trim(),
      webhookUrl: String(props.getProperty('PUSH_WEBHOOK_URL') || '').trim()
    };
  } catch (e) {
    return { ntfyTopic: '', ntfyServer: 'https://ntfy.sh', oneSignalAppId: '', oneSignalApiKey: '', webhookUrl: '' };
  }
}

function sendOneSignalSegmentPush_(appId, apiKey, segName, cleanTitle, cleanBody, cat, prioUrg) {
  const osResp = UrlFetchApp.fetch('https://api.onesignal.com/notifications?c=push', {
    method: 'post',
    contentType: 'application/json; charset=utf-8',
    muteHttpExceptions: true,
    headers: { 'Authorization': 'Key ' + apiKey },
    payload: JSON.stringify({
      app_id: appId,
      target_channel: 'push',
      included_segments: [segName],
      headings: { en: cleanTitle },
      contents: { en: cleanBody },
      data: { open: 'alerts', cat: cat || 'GENERAL' },
      android_accent_color: prioUrg ? 'FFE11D48' : 'FF0284C7',
      priority: prioUrg ? 10 : 7
    })
  });
  const code = osResp.getResponseCode();
  const txt = osResp.getContentText() || '{}';
  let oj = {};
  try { oj = JSON.parse(txt); } catch (eJp) {}
  return { code: code, txt: txt, json: oj };
}

function relayPushNotification_(title, body, cat, priority, opts) {
  const cfg = getPushConfigInternal_();
  const o = opts || {};
  const onlyOneSignal = Boolean(o.oneSignalOnly);
  const res = { sent: [], errors: [], oneSignalId: '', recipients: null };
  const prioUrg = String(priority || '').toUpperCase() === 'URGENT';
  const cleanTitle = String(title || 'WBSSC SLST 2025 Alert').slice(0, 110);
  const cleanBody = String(body || 'Tap to view the latest live update in WBSSC Super-App.').slice(0, 420);
  const clickUrl = getWebAppUrl_() || 'https://westbengalssc.com/';

  if (cfg.oneSignalAppId && cfg.oneSignalApiKey) {
    try {
      let attempt = sendOneSignalSegmentPush_(cfg.oneSignalAppId, cfg.oneSignalApiKey, 'Total Subscriptions', cleanTitle, cleanBody, cat, prioUrg);
      let oj = attempt.json || {};
      const hasErr = Boolean(oj.errors && ((Array.isArray(oj.errors) && oj.errors.length) || (!Array.isArray(oj.errors) && Object.keys(oj.errors).length)));
      if (attempt.code >= 200 && attempt.code < 300 && !oj.id) {
        const retry = sendOneSignalSegmentPush_(cfg.oneSignalAppId, cfg.oneSignalApiKey, 'Subscribed Users', cleanTitle, cleanBody, cat, prioUrg);
        if (retry.code >= 200 && retry.code < 300 && retry.json && retry.json.id) {
          attempt = retry;
          oj = retry.json;
        }
      }
      const errFinal = Boolean(oj.errors && ((Array.isArray(oj.errors) && oj.errors.length) || (!Array.isArray(oj.errors) && Object.keys(oj.errors).length)));
      if (attempt.code >= 200 && attempt.code < 300 && oj.id) {
        res.oneSignalId = String(oj.id);
        const recCnt = (typeof oj.recipients === 'number') ? oj.recipients : null;
        res.recipients = recCnt;
        res.sent.push(recCnt !== null ? ('OneSignal (' + recCnt + ' phones)') : ('OneSignal (ID: ' + String(oj.id).slice(0, 8) + ')'));
      } else if (attempt.code >= 200 && attempt.code < 300 && !errFinal && !oj.id) {
        res.errors.push('OneSignal: 0 subscribed phones in segment (open APK & tap Enable Bg Alerts first)');
      } else {
        const errInfo = oj.errors ? JSON.stringify(oj.errors) : ('HTTP ' + attempt.code + ' ' + attempt.txt.slice(0, 150));
        res.errors.push('OneSignal: ' + errInfo);
      }
    } catch (eO) {
      res.errors.push('OneSignal: ' + String(eO.message || eO));
    }
  } else if (onlyOneSignal) {
    res.errors.push('OneSignal App ID or App API Key (os_v2_app_...) is not saved yet!');
  }

  if (!onlyOneSignal && cfg.ntfyTopic) {
    try {
      const url = cfg.ntfyServer + '/' + encodeURIComponent(cfg.ntfyTopic);
      UrlFetchApp.fetch(url, {
        method: 'post',
        muteHttpExceptions: true,
        payload: cleanBody,
        headers: {
          'Title': cleanTitle.replace(/[^\x20-\x7E]/g, '') || 'WBSSC SLST 2025 Live Update',
          'Priority': prioUrg ? 'urgent' : 'high',
          'Tags': prioUrg ? 'rotating_light,bell' : 'bell',
          'Click': clickUrl
        }
      });
      res.sent.push('ntfy:' + cfg.ntfyTopic);
    } catch (eN) {
      res.errors.push('ntfy: ' + String(eN.message || eN));
    }
  }

  if (cfg.webhookUrl && /^https:\/\//i.test(cfg.webhookUrl)) {
    try {
      UrlFetchApp.fetch(cfg.webhookUrl, {
        method: 'post',
        contentType: 'application/json',
        muteHttpExceptions: true,
        payload: JSON.stringify({ title: cleanTitle, body: cleanBody, cat: cat || 'GENERAL', priority: priority || 'NORMAL', ts: new Date().toISOString() })
      });
      res.sent.push('Webhook');
    } catch (eW) {
      res.errors.push('Webhook: ' + String(eW.message || eW));
    }
  }
  return res;
}

function adminGetPushConfig(passcode) {
  verifyAdminPasscode_(passcode);
  const c = getPushConfigInternal_();
  return {
    ok: true,
    ntfyTopic: c.ntfyTopic,
    ntfyServer: c.ntfyServer,
    oneSignalAppId: c.oneSignalAppId,
    hasOneSignalKey: Boolean(c.oneSignalApiKey),
    webhookUrl: c.webhookUrl
  };
}

function adminSavePushConfig(passcode, cfgIn) {
  verifyAdminPasscode_(passcode);
  const c = cfgIn || {};
  const props = PropertiesService.getScriptProperties();
  const topic = String(c.ntfyTopic || '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  const srv = String(c.ntfyServer || 'https://ntfy.sh').trim().replace(/\/+$/, '') || 'https://ntfy.sh';
  const osId = String(c.oneSignalAppId || '').trim().slice(0, 80);
  const osKey = String(c.oneSignalApiKey || '').trim().slice(0, 160);
  const wh = String(c.webhookUrl || '').trim().slice(0, 300);

  if (topic) props.setProperty('PUSH_NTFY_TOPIC', topic); else props.deleteProperty('PUSH_NTFY_TOPIC');
  props.setProperty('PUSH_NTFY_SERVER', srv);
  if (osId) props.setProperty('PUSH_ONESIGNAL_APP_ID', osId); else props.deleteProperty('PUSH_ONESIGNAL_APP_ID');
  if (osKey) props.setProperty('PUSH_ONESIGNAL_API_KEY', osKey); else if (c.clearOneSignalKey) props.deleteProperty('PUSH_ONESIGNAL_API_KEY');
  if (wh) props.setProperty('PUSH_WEBHOOK_URL', wh); else props.deleteProperty('PUSH_WEBHOOK_URL');
  try { CacheService.getScriptCache().remove('APP_BCAST_V13'); } catch (e) {}

  return {
    ok: true,
    ntfyTopic: topic,
    oneSignalAppId: osId,
    message: topic || osId || wh ? '✅ Closed-App Push Relay Saved! Future broadcasts will push to closed phones.' : 'Push Relay cleared.'
  };
}

function adminSendTestPush(passcode) {
  verifyAdminPasscode_(passcode);
  const r = relayPushNotification_(
    '🔔 WBSSC SLST 2025 — Test Closed-App Alert',
    'Your instant closed-app mobile push relay is LIVE! Candidates will receive Court & WBSSC notices even when the app is closed.',
    'GENERAL',
    'URGENT'
  );
  if (!r.sent.length) {
    if (r.errors && r.errors.length) {
      throw new Error('Push Relay Error: ' + r.errors.join(' | '));
    }
    throw new Error('No push channel configured yet. Enter OneSignal App ID + REST API Key (or ntfy Topic) and Save first!');
  }
  const errNote = (r.errors && r.errors.length) ? (' (Note: ' + r.errors.join('; ') + ')') : '';
  return { ok: true, sent: r.sent, errors: r.errors, message: '✅ Test Push Sent via ' + r.sent.join(', ') + '!' + errNote };
}


function registerDevicePushToken(req) {
  const r = req || {};
  const token = String(r.token || '').trim().slice(0, 320);
  if (!token) return { ok: false, error: 'Empty push token' };
  const devId = String(r.deviceId || '').trim().slice(0, 80);
  const provider = String(r.provider || 'FCM').trim().toUpperCase().slice(0, 24);
  const platform = String(r.platform || 'ANDROID').trim().toUpperCase().slice(0, 24);
  const appVer = String(r.appVersion || '13.15.3').trim().slice(0, 24);
  try {
    const ss = getSpreadsheet_();
    let sh = ss.getSheetByName('Push_Tokens');
    if (!sh) {
      sh = ss.insertSheet('Push_Tokens');
      sh.getRange(1, 1, 1, 6).setValues([['Token', 'Device_ID', 'Provider', 'Platform', 'App_Version', 'Updated_At']]);
      sh.getRange(1, 1, 1, 6).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
    const ts = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');
    const lastR = sh.getLastRow();
    let foundRow = -1;
    if (lastR >= 2) {
      const col = sh.getRange(2, 1, lastR - 1, 2).getValues();
      for (let i = 0; i < col.length; i++) {
        if (String(col[i][0] || '').trim() === token || (devId && String(col[i][1] || '').trim() === devId)) {
          foundRow = i + 2;
          break;
        }
      }
    }
    if (foundRow > 0) {
      sh.getRange(foundRow, 1, 1, 6).setValues([[token, devId, provider, platform, appVer, ts]]);
    } else {
      sh.appendRow([token, devId, provider, platform, appVer, ts]);
    }
    return { ok: true, count: Math.max(0, sh.getLastRow() - 1) };
  } catch (e) {
    return { ok: false, error: String(e.message || e) };
  }
}

function adminPublishBroadcast(passcode, req) {
  verifyAdminPasscode_(passcode);
  const r = req || {};
  const title = String(r.title || '').trim().slice(0, 120);
  const body = String(r.body || '').trim().slice(0, 420);
  const cat = String(r.cat || 'GENERAL').trim().toUpperCase();
  const priority = String(r.priority || 'NORMAL').trim().toUpperCase() === 'URGENT' ? 'URGENT' : 'NORMAL';
  if (!title) throw new Error('Broadcast title is required.');
  const sh = getOrCreateAppBroadcastsSheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const ts = Utilities.formatDate(new Date(), tz, 'dd MMM, hh:mm a');
  const id = 'BC-' + Utilities.formatDate(new Date(), tz, 'MMddHHmmss');
  sh.appendRow([id, title, body, cat, priority, ts, 'YES']);
  try { CacheService.getScriptCache().remove('APP_BCAST_V13'); } catch (e) {}
  const pushRes = relayPushNotification_(title, body, cat, priority, { oneSignalOnly: Boolean(r.oneSignalOnly) });
  const pTag = (pushRes && pushRes.sent && pushRes.sent.length) ? (' + Push sent via ' + pushRes.sent.join(', ')) : '';
  const eTag = (pushRes && pushRes.errors && pushRes.errors.length) ? (' ⚠️ ' + pushRes.errors.join('; ')) : '';
  return { ok: true, id: id, broadcasts: readAppBroadcasts_(), pushResult: pushRes, message: 'Live Broadcast Published ✅' + pTag + eTag };
}

function adminSendCustomPush(passcode, req) {
  verifyAdminPasscode_(passcode);
  const r = req || {};
  const title = String(r.title || '').trim().slice(0, 120);
  const body = String(r.body || '').trim().slice(0, 420);
  const cat = String(r.cat || 'GENERAL').trim().toUpperCase();
  const priority = String(r.priority || 'URGENT').trim().toUpperCase() === 'NORMAL' ? 'NORMAL' : 'URGENT';
  const alsoBroadcast = (r.alsoBroadcast === true || r.alsoBroadcast === 'true');
  const oneSignalOnly = (r.oneSignalOnly !== false);
  if (!title) throw new Error('Please enter a Notification Headline / Title.');
  if (!body) throw new Error('Please enter a Notification Message.');
  if (alsoBroadcast) {
    return adminPublishBroadcast(passcode, { title: title, body: body, cat: cat, priority: priority, oneSignalOnly: oneSignalOnly });
  }
  const pushRes = relayPushNotification_(title, body, cat, priority, { oneSignalOnly: oneSignalOnly });
  if (!pushRes.sent.length) {
    throw new Error((pushRes.errors && pushRes.errors.length) ? pushRes.errors.join(' | ') : 'OneSignal App ID & App API Key are not saved yet.');
  }
  const eTag = (pushRes.errors && pushRes.errors.length) ? (' (Note: ' + pushRes.errors.join('; ') + ')') : '';
  return {
    ok: true,
    pushResult: pushRes,
    broadcasts: readAppBroadcasts_(),
    message: '📲 Push Notification Sent via ' + pushRes.sent.join(', ') + '!' + eTag
  };
}

function adminDeleteBroadcast(passcode, idRaw) {
  verifyAdminPasscode_(passcode);
  const target = String(idRaw || '').trim();
  const sh = getOrCreateAppBroadcastsSheet_();
  if (sh.getLastRow() >= 2) {
    const ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
    for (let i = ids.length - 1; i >= 0; i--) {
      if (String(ids[i][0] || '').trim() === target) {
        sh.getRange(i + 2, 7).setValue('DELETED');
      }
    }
  }
  try { CacheService.getScriptCache().remove('APP_BCAST_V13'); } catch (e) {}
  return { ok: true, broadcasts: readAppBroadcasts_(), message: 'Broadcast removed.' };
}

function getOrCreateP1QueueSheet_() {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName('P1_Queue_Pulse');
  if (!sh) {
    sh = ss.insertSheet('P1_Queue_Pulse');
    sh.appendRow(['Subject', 'Current_SL', 'Board_No', 'Venue', 'Note', 'Timestamp_Ms', 'Reported_At']);
    sh.getRange(1, 1, 1, 7).setFontWeight('bold');
  }
  return sh;
}

function readP1QueuePulse_() {
  const sc = CacheService.getScriptCache();
  try {
    const hit = sc.get('P1_QUEUE_V1');
    if (hit) return JSON.parse(hit);
  } catch (e) {}
  const bySubj = {};
  const recent = [];
  try {
    const sh = getOrCreateP1QueueSheet_();
    if (sh.getLastRow() >= 2) {
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, 7).getValues();
      const historyBySubj = {};
      for (let i = 0; i < vals.length; i++) {
        const subj = String(vals[i][0] || '').trim().toUpperCase();
        const sl = Number(vals[i][1]) || 0;
        const tsMs = Number(vals[i][5]) || 0;
        if (!subj || sl <= 0) continue;
        const rec = {
          subject: subj,
          sl: sl,
          board: String(vals[i][2] || 'Board 1'),
          venue: String(vals[i][3] || 'Salt Lake DK-7/2'),
          note: String(vals[i][4] || ''),
          tsMs: tsMs,
          at: String(vals[i][6] || '')
        };
        if (!historyBySubj[subj]) historyBySubj[subj] = [];
        historyBySubj[subj].push(rec);
      }
      Object.keys(historyBySubj).forEach(function (subj) {
        const arr = historyBySubj[subj];
        const latest = arr[arr.length - 1];
        let pacePerHr = 16;
        if (arr.length >= 2) {
          const prev = arr[Math.max(0, arr.length - 4)];
          const dSl = latest.sl - prev.sl;
          const dHr = (latest.tsMs - prev.tsMs) / 3600000;
          if (dSl > 0 && dHr > 0.05 && dHr < 8) {
            pacePerHr = Math.max(6, Math.min(45, Math.round(dSl / dHr)));
          }
        }
        bySubj[subj] = Object.assign({}, latest, { pacePerHr: pacePerHr, reports: arr.length });
      });
      for (let j = vals.length - 1; j >= Math.max(0, vals.length - 20); j--) {
        if (!vals[j][0]) continue;
        recent.push({
          subject: String(vals[j][0]),
          sl: Number(vals[j][1]) || 0,
          board: String(vals[j][2] || 'Board 1'),
          venue: String(vals[j][3] || 'Salt Lake DK-7/2'),
          note: String(vals[j][4] || ''),
          at: String(vals[j][6] || '')
        });
      }
    }
  } catch (e) {}
  const out = { bySubject: bySubj, recent: recent };
  try {
    const s = JSON.stringify(out);
    if (s.length < 60000) sc.put('P1_QUEUE_V1', s, 60);
  } catch (e) {}
  return out;
}

function submitP1QueueTick(payload) {
  const p = payload || {};
  const subj = String(p.subject || '').trim().toUpperCase().slice(0, 50);
  const sl = parseInt(p.currentSl, 10) || 0;
  const board = String(p.board || 'Board 1').trim().slice(0, 24);
  const venue = String(p.venue || 'Salt Lake DK-7/2').trim().slice(0, 40);
  const note = String(p.note || '').trim().slice(0, 120);
  if (!subj) throw new Error('Select subject.');
  if (sl < 1 || sl > 5000) throw new Error('Enter valid SL No. (1–5000).');
  const sh = getOrCreateP1QueueSheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const nowMs = Date.now();
  const ts = Utilities.formatDate(new Date(nowMs), tz, 'dd MMM, hh:mm a');
  sh.appendRow([subj, sl, board, venue, note, nowMs, ts]);
  try { CacheService.getScriptCache().remove('P1_QUEUE_V1'); } catch (e) {}
  return { ok: true, queue: readP1QueuePulse_(), message: 'Live Queue Updated: ' + subj + ' SL #' + sl + ' ✅' };
}


const UPCOMING_EXAMS_DEFAULT_SEEDS_ = [{"id": "EX-WBPRB-WARDER", "title": "WB Police Warder & Female Warder (130 Posts · Exam 21 Feb 2027)", "org": "West Bengal Police Recruitment Board (WBPRB)", "cat": "POLICE", "status": "ADMIT_OUT", "keyDate": "CONFIRMED: 21 Feb 2027 (12–1 PM) · Admit Early Feb", "isoDate": "2027-02-21", "highlights": "🚓 Official Notice OUT (23 Dec 2026): 90-Mark Written OMR (60 min, −0.25 neg — GA 25, English 25, Math 20, Reas 10, Computer 10) + 10M Interview @ prb.wb.gov.in!", "url": "https://prb.wb.gov.in/"}, {"id": "EX-WBPRB-2027", "title": "WBPRB Police Mega Recruitment 2027 (Short Notice 2026/33 · 21 Dec)", "org": "West Bengal Police Recruitment Board (WBPRB)", "cat": "POLICE", "status": "LIVE_NOW", "keyDate": "Short Notice OUT 21 Dec · Keep OBC (18.05.2026) & DigiLocker Ready!", "isoDate": "2027-03-15", "highlights": "🚨 Advance Notice WBPRB/NOTICE-2026/33 (21 Dec 2026) for 2027 Police vacancies (10th/Grad): Keep Madhyamik Admit, WB OBC (18.05.2026), EWS, Domicile & DigiLocker ready NOW!", "url": "https://prb.wb.gov.in/"}, {"id": "EX-WBPSC-LDA", "title": "WBPSC Livestock Development Assistant (270 Posts · Level-6)", "org": "West Bengal Public Service Commission (WBPSC)", "cat": "WBPSC", "status": "LIVE_NOW", "keyDate": "Last Date 27 Dec (3 PM) · Edit Window 31 Dec – 6 Jan 2027", "isoDate": "2027-04-01", "highlights": "🐄 270 Posts (Pay Level 6: ₹22,700–₹58,500) · Application Correction Window runs 31 Dec 2026 to 6 Jan 2027 (3 PM) @ psc.wb.gov.in!", "url": "https://psc.wb.gov.in/"}, {"id": "EX-WBPSC-STENO", "title": "WBPSC English Stenographer (266) & Sub-Surveyor (1,145 Posts)", "org": "West Bengal Public Service Commission (WBPSC)", "cat": "WBPSC", "status": "EXPECTED", "keyDate": "1,411 Combined Posts · 2027 Exam Dates Awaited", "isoDate": "2027-03-25", "highlights": "⌨️ English Stenographer (Pay Level 9: ₹28,900–₹74,500 · 30 WPM Typing) + Sub-Surveyor (1,145 posts) — 2027 exam schedule awaited @ psc.wb.gov.in!", "url": "https://psc.wb.gov.in/"}, {"id": "EX-PSC-CLK", "title": "WBPSC Clerkship Part-I (Advt. 12/2024) + 2023 Result", "org": "West Bengal Public Service Commission (WBPSC)", "cat": "CLERICAL", "status": "RESULT_SOON", "keyDate": "Concluded 26–27 Dec 2026 · Provisional Key Next", "isoDate": "2026-12-26", "highlights": "🔥 Part-I Exam LIVE TODAY & TOMORROW (26 Dec 11AM & 2:30PM; 27 Dec 11AM · 26 WB centres · 100 MCQs, 90 min, −0.25 neg) · Also Advt. 13/2023 Combined Result OUT (9 Dec: 59,147 qualified for 20 WPM Eng / 10 WPM Ben Typing Test)!", "url": "https://psc.wb.gov.in/"}, {"id": "EX-SSC-CGL", "title": "SSC CGL 2026–27 (Combined Graduate Level · Group B & C)", "org": "Staff Selection Commission (SSC)", "cat": "CENTRAL", "status": "EXPECTED", "keyDate": "2027 Notice Apr–Jun 2027 · Tier-1 ~Sep 2027", "isoDate": "2027-09-15", "highlights": "10,000–15,000 expected central posts (ASO, IT/GST Inspector, Auditor) · Tier-1 (Sectional Timing, −0.50) + Tier-2 Merit (390M) @ ssc.gov.in.", "url": "https://ssc.gov.in/"}, {"id": "EX-WBMSC-SLST", "title": "WB Madrasah Service Commission (8th SLST HM & 2nd NTS Clerk/Lib)", "org": "West Bengal Madrasah Service Commission (WBMSC)", "cat": "TEACHING", "status": "EXPECTED", "keyDate": "Short Notice Out · Detailed Schedule Awaited", "isoDate": "2027-04-20", "highlights": "Recruitment for Headmaster/Superintendent, Clerk (12th+Typing) & Librarian (B.Lib.Sc.) in Govt-aided Madrasahs across WB @ wbmsc.com.", "url": "https://www.wbmsc.com/"}, {"id": "EX-CTET", "title": "CTET 2026–27 (Central Teacher Eligibility Test · Paper I & II)", "org": "Central Board of Secondary Education (CBSE)", "cat": "TEACHING", "status": "LIVE_NOW", "keyDate": "22nd Edition Active · Zero Negative · Lifetime Validity", "isoDate": "2027-02-15", "highlights": "150 MCQs / 150 min (Zero Negative; 90 GEN / 82 Reserved) — Lifetime eligibility for KVS, NVS, EMRS & Central Schools @ ctet.nic.in.", "url": "https://ctet.nic.in/"}, {"id": "EX-WBPSC-AAS", "title": "WBPSC Audit & Accounts Service (Advt. 18/2023 · Notice 2 Dec)", "org": "West Bengal Public Service Commission (WBPSC)", "cat": "WBPSC", "status": "LIVE_NOW", "keyDate": "20 Gazetted Posts (Level-16) · ZERO Fee · Prelims ~Feb 2027", "isoDate": "2027-02-22", "highlights": "💎 Pay Level-16 (₹56,100–₹1,44,300) · ZERO Exam Fee (G.O. 26/11/2026) · B.Com / CA / CMA / MBA-Finance up to 41 yrs · Check corrigendum on psc.wb.gov.in!", "url": "https://psc.wb.gov.in/"}, {"id": "EX-RRB-NTPC", "title": "Railway RRB NTPC UG (CEN 07/2026 · 1,688 Posts · Kolkata 329!)", "org": "Railway Recruitment Board (RRB)", "cat": "CENTRAL", "status": "ADMIT_OUT", "keyDate": "Admit Card LIVE NOW (27 Dec) · CBT-1 Jan 2–11!", "isoDate": "2027-01-02", "highlights": "🔥 RRB Kolkata has HIGHEST 329 vacancies! CBT-1 LIVE on 2, 4, 5, 6, 7, 8, 9 & 11 Jan 2027 (100 Q / 90m / −1/3 neg) · No typing test for ACCT/JCCT per CEN 07/2026!", "url": "https://rrb.indianrailways.gov.in/"}, {"id": "EX-PSC-MISC", "title": "WBPSC Miscellaneous Services (Advt. 11/2023)", "org": "West Bengal Public Service Commission (WBPSC)", "cat": "WBPSC", "status": "RESULT_SOON", "keyDate": "2,834 Shortlisted · OBC Edit Closed 22 Dec · PT Next", "isoDate": "2027-01-20", "highlights": "Final Written Result out (2,834 shortlisted for Personality Test; UR cut-off 237/450). OBC State NCL sub-category edit window (Notice 466/PSC(I)) closed on 22 Dec 2026 — Personality Test call letters & schedule next at psc.wb.gov.in!", "url": "https://psc.wb.gov.in/"}, {"id": "EX-WBP-SI", "title": "WBP SI 2024 Final Result & KP Constable Interviews", "org": "West Bengal Police Recruitment Board (WBPRB)", "cat": "POLICE", "status": "RESULT_OUT", "keyDate": "WBP SI Final OUT (15 Dec) · KP Constable Interviews ON", "isoDate": "2026-12-15", "highlights": "✅ WBP SI 2024 Final Merit List OUT (15 Dec, Notice 2026/32): 1,131 selected (812 UB + 319 AB; Topper 184/230; UR Male UB cut-off 141.80) · KP Constable 2024 interviews running from mid-Dec (upload docs before e-Call Letter at prb.wb.gov.in)!", "url": "https://prb.wb.gov.in/"}, {"id": "EX-UGCNET", "title": "UGC-NET December 2026 (JRF & Assistant Professor)", "org": "National Testing Agency (NTA)", "cat": "NET_SET", "status": "RESULT_SOON", "keyDate": "Concluded 21 Dec · Key Expected Late Dec / Jan", "isoDate": "2027-01-05", "highlights": "CBT concluded 14–21 Dec 2026 across 87 subjects · Provisional Answer Key, Response Sheet & ₹200/Q Challenge Window expected late Dec 2026 – early Jan 2027 at ugcnet.nta.nic.in.", "url": "https://ugcnet.nta.nic.in/"}, {"id": "EX-WBSET28", "title": "28th WB SET 2026 Answer Key & Result (+ 29th SET)", "org": "West Bengal College Service Commission (WBCSC)", "cat": "NET_SET", "status": "RESULT_SOON", "keyDate": "Scheduled 13 Dec 2026 · Check wbcsconline.in", "isoDate": "2027-01-15", "highlights": "28th WB SET (300 marks, no negative marking; GEN 40% / Reserved 35% min aggregate; Top 6% qualify for WB Assistant Professor) — track official answer key & updates at wbcsconline.in.", "url": "https://www.wbcsconline.in/"}, {"id": "EX-WBBPE", "title": "WB Primary Teacher Interviews & TET Updates", "org": "West Bengal Board of Primary Education (WBBPE)", "cat": "TEACHING", "status": "LIVE_NOW", "keyDate": "24 Dec Notice Updates · Primary TET Cutoff & Interviews", "isoDate": "2027-01-10", "highlights": "Track latest 24 Dec 2026 WBBPE Primary TET 2022 cutoff/interview updates & Salt Lake APC Bhavan district schedules at wbbpe.wb.gov.in · Also WBPSC Livestock Dev Asst (last date 27 Dec) & Vet Pharmacist (28 Dec) closing now!", "url": "https://wbbpe.wb.gov.in/"}, {"id": "EX-SCHOOL-SI", "title": "WBPSC Sub-Inspector of Schools (School SI · WBSES)", "org": "West Bengal Public Service Commission (WBPSC)", "cat": "TEACHING", "status": "EXPECTED", "keyDate": "Expected 2027 (OMR + Interview)", "isoDate": "2027-04-15", "highlights": "Prestigious School Inspection Branch post under WB School Education Dept · Eligibility: Hons/PG + B.Ed. · Screening: 50 Education (B.Ed.) + 50 GS & Madhyamik Arithmetic + 100M Personality Test.", "url": "https://psc.wb.gov.in/"}, {"id": "EX-SSC-IMD", "title": "SSC IMD Scientific Assistant (Physics / CS-IT / ECE)", "org": "Staff Selection Commission (SSC) · IMD", "cat": "CENTRAL", "status": "EXPECTED", "keyDate": "2-Paper CBT (Paper-I 200M + Paper-II 300M)", "isoDate": "2027-05-01", "highlights": "Group-B Non-Gazetted Central Govt Scientific Post (Pay Level 6, ₹35,400–₹1,12,400) · Ideal for Physics/CS/Electronics graduates · Paper-II carries −1.0 negative marking.", "url": "https://ssc.gov.in/"}, {"id": "EX-WBSSC-HM", "title": "WBSSC Headmaster / Headmistress & Next SLST Cycle", "org": "West Bengal Central School Service Commission (WBSSC)", "cat": "TEACHING", "status": "EXPECTED", "keyDate": "Expected Post-May 2027", "isoDate": "2027-06-01", "highlights": "Anticipated after Supreme Court's 31 May 2027 deadline for completing 2nd SLST 2025 & 1st SLST (NTS) Group C/D (8,477 posts: Prelim Lists out 5 Nov, DV dates awaited).", "url": "https://westbengalssc.com/"}];

function getOrCreateUpcomingExamsSheet_() {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName('Upcoming_Exams');
  if (!sh) {
    sh = ss.insertSheet('Upcoming_Exams');
    sh.appendRow(['ID', 'Title', 'Org', 'Category', 'Status', 'Key_Date', 'ISO_Date', 'Highlights', 'Official_URL', 'Active']);
    sh.getRange(1, 1, 1, 10).setFontWeight('bold');
    const rows = UPCOMING_EXAMS_DEFAULT_SEEDS_.map(function (x) {
      return [x.id, x.title, x.org, x.cat, x.status, x.keyDate, x.isoDate, x.highlights, x.url, 'YES'];
    });
    if (rows.length) sh.getRange(2, 1, rows.length, 10).setValues(rows);
  }
  return sh;
}

function readUpcomingExams_() {
  const sc = CacheService.getScriptCache();
  try {
    const hit = sc.get('UPCOMING_EXAMS_V2');
    if (hit) return JSON.parse(hit);
  } catch (e) {}
  const list = [];
  try {
    const sh = getOrCreateUpcomingExamsSheet_();
    if (sh.getLastRow() >= 2) {
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, 10).getValues();
      for (let i = 0; i < vals.length; i++) {
        const id = String(vals[i][0] || '').trim();
        const act = String(vals[i][9] || 'YES').trim().toUpperCase();
        if (!id || act === 'NO' || act === 'DELETED') continue;
        list.push({
          id: id,
          title: String(vals[i][1] || ''),
          org: String(vals[i][2] || ''),
          cat: String(vals[i][3] || 'TEACHING').trim().toUpperCase(),
          status: String(vals[i][4] || 'EXPECTED').trim().toUpperCase(),
          keyDate: String(vals[i][5] || ''),
          isoDate: String(vals[i][6] || ''),
          highlights: String(vals[i][7] || ''),
          url: String(vals[i][8] || '')
        });
      }
    }
  } catch (e) {
    return UPCOMING_EXAMS_DEFAULT_SEEDS_.slice();
  }
  try {
    const haveIds = {};
    list.forEach(function (x) { haveIds[x.id] = true; });
    UPCOMING_EXAMS_DEFAULT_SEEDS_.forEach(function (seed) {
      if (!haveIds[seed.id]) list.push(Object.assign({}, seed));
    });
  } catch (e) {}
  try {
    const s = JSON.stringify(list);
    if (s.length < 70000) sc.put('UPCOMING_EXAMS_V2', s, 180);
  } catch (e) {}
  return list;
}

function getUpcomingExams() {
  return { ok: true, exams: readUpcomingExams_() };
}

function adminSaveUpcomingExam(passcode, req) {
  verifyAdminPasscode_(passcode);
  const r = req || {};
  const title = String(r.title || '').trim().slice(0, 120);
  const org = String(r.org || 'WB Govt / Commission').trim().slice(0, 80);
  const cat = String(r.cat || 'TEACHING').trim().toUpperCase();
  const status = String(r.status || 'EXPECTED').trim().toUpperCase();
  const keyDate = String(r.keyDate || 'TBA').trim().slice(0, 60);
  const isoDate = String(r.isoDate || '').trim().slice(0, 20);
  const highlights = String(r.highlights || '').trim().slice(0, 360);
  const url = String(r.url || '').trim().slice(0, 220);
  if (!title) throw new Error('Exam title is required.');

  const sh = getOrCreateUpcomingExamsSheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const id = String(r.id || '').trim() || ('EX-' + Utilities.formatDate(new Date(), tz, 'MMddHHmmss'));

  let updatedRow = false;
  if (r.id && sh.getLastRow() >= 2) {
    const ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
    for (let i = 0; i < ids.length; i++) {
      if (String(ids[i][0] || '').trim() === id) {
        sh.getRange(i + 2, 1, 1, 10).setValues([[id, title, org, cat, status, keyDate, isoDate, highlights, url, 'YES']]);
        updatedRow = true;
        break;
      }
    }
  }
  if (!updatedRow) {
    sh.insertRowBefore(2);
    sh.getRange(2, 1, 1, 10).setValues([[id, title, org, cat, status, keyDate, isoDate, highlights, url, 'YES']]);
  }
  try { CacheService.getScriptCache().remove('UPCOMING_EXAMS_V2'); } catch (e) {}
  return { ok: true, id: id, exams: readUpcomingExams_(), message: 'Upcoming Exam saved ✅' };
}

function adminDeleteUpcomingExam(passcode, idRaw) {
  verifyAdminPasscode_(passcode);
  const target = String(idRaw || '').trim();
  const sh = getOrCreateUpcomingExamsSheet_();
  if (sh.getLastRow() >= 2) {
    const ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
    for (let i = ids.length - 1; i >= 0; i--) {
      if (String(ids[i][0] || '').trim() === target) {
        sh.getRange(i + 2, 10).setValue('DELETED');
      }
    }
  }
  try { CacheService.getScriptCache().remove('UPCOMING_EXAMS_V2'); } catch (e) {}
  return { ok: true, exams: readUpcomingExams_(), message: 'Exam removed.' };
}


// ==================== v9.9.21 OTHER EXAMS MASTER 3-SHEET DATABASE ENGINE ====================
const OEX_INFO_SHEET_   = 'Other_Exams_Info';
const OEX_THEORY_SHEET_ = 'Other_Exams_Theory';
const OEX_MCQ_SHEET_    = 'Other_Exams_Practice_MCQ';

let _OEX_SEED_MEM_ = null;
function readOtherExamsSeedDb_() {
  if (_OEX_SEED_MEM_) return _OEX_SEED_MEM_;
  try {
    _OEX_SEED_MEM_ = readP1DataBlock_('OTHER_EXAMS_DB');
    return _OEX_SEED_MEM_;
  } catch (e) {
    return { version: '10.8.0', exams: [], theory: [], mcqs: [] };
  }
}

function invalidateOtherExamsCache_() {
  try {
    const sc = CacheService.getScriptCache();
    const keys = ['OEX_CATALOG_V1'];
    const db = readOtherExamsSeedDb_();
    (db.exams || []).forEach(function(e) { keys.push('OEX_PACK_V1_' + e.id); });
    sc.removeAll(keys);
  } catch (e) {}
}

function getOrSeedOexInfoSheet_(ss, forceOverwrite) {
  let sh = ss.getSheetByName(OEX_INFO_SHEET_);
  const hdr = ['Exam_ID','Title','Short_Name','Org','Category','Status','Registration_Date','Admit_Card_Date','Exam_Date','Result_Date','Vacancy_And_Pay','Eligibility_And_Age','Selection_Stages','Question_Pattern','Syllabus_Tree_JSON','Official_URL','Active'];
  if (!sh) sh = ss.insertSheet(OEX_INFO_SHEET_);
  if (forceOverwrite || sh.getLastRow() < 2) {
    sh.clearContents();
    sh.appendRow(hdr);
    sh.getRange(1, 1, 1, hdr.length).setFontWeight('bold');
    try { sh.setFrozenRows(1); } catch (e) {}
    const db = readOtherExamsSeedDb_();
    const rows = (db.exams || []).map(function(ex) {
      return [
        ex.id, ex.title, ex.short || ex.title, ex.org, ex.cat, ex.status,
        ex.regDate || '', ex.admitDate || '', ex.examDate || '', ex.resultDate || '',
        ex.vacancyPay || '', ex.eligibility || '', ex.stages || '', ex.pattern || '',
        JSON.stringify(ex.syllabus || []), ex.url || '', 'YES'
      ];
    });
    if (rows.length) sh.getRange(2, 1, rows.length, hdr.length).setValues(rows);
  }
  return sh;
}

function getOrSeedOexTheorySheet_(ss, forceOverwrite) {
  let sh = ss.getSheetByName(OEX_THEORY_SHEET_);
  const hdr = ['Theory_ID','Exam_ID','Topic_ID','Topic_Name','Subtopics','Title_EN','Title_BN','Detailed_Theory_EN','Detailed_Theory_BN','Formulas_And_Facts','Exam_Tricks','Common_Traps','Read_Min','Active'];
  if (!sh) sh = ss.insertSheet(OEX_THEORY_SHEET_);
  if (forceOverwrite || sh.getLastRow() < 2) {
    sh.clearContents();
    sh.appendRow(hdr);
    sh.getRange(1, 1, 1, hdr.length).setFontWeight('bold');
    try { sh.setFrozenRows(1); } catch (e) {}
    const db = readOtherExamsSeedDb_();
    const rows = (db.theory || []).map(function(t) {
      return [
        t.id, t.ex, t.topicId, t.topicName, t.subtopics || '',
        t.titleEn || '', t.titleBn || '', t.bodyEn || '', t.bodyBn || '',
        t.formulas || '', t.trick || '', t.trap || '', Number(t.mins || 6), 'YES'
      ];
    });
    if (rows.length) sh.getRange(2, 1, rows.length, hdr.length).setValues(rows);
  }
  return sh;
}

function getOrSeedOexMcqSheet_(ss, forceOverwrite) {
  let sh = ss.getSheetByName(OEX_MCQ_SHEET_);
  const hdr = ['Q_ID','Exam_ID','Topic_ID','Topic_Name','Subtopic','Difficulty','Source_Tag','Question_EN','Question_BN','Opt_A','Opt_B','Opt_C','Opt_D','Correct_Index','Explanation_EN','Explanation_BN','Active'];
  if (!sh) sh = ss.insertSheet(OEX_MCQ_SHEET_);
  if (forceOverwrite || sh.getLastRow() < 2) {
    sh.clearContents();
    sh.appendRow(hdr);
    sh.getRange(1, 1, 1, hdr.length).setFontWeight('bold');
    try { sh.setFrozenRows(1); } catch (e) {}
    const db = readOtherExamsSeedDb_();
    const rows = (db.mcqs || []).map(function(q) {
      const o = Array.isArray(q.opts) ? q.opts : ['', '', '', ''];
      return [
        q.id, q.ex, q.topicId, q.topicName, q.subtopic || '', q.diff || 'Medium', q.src || '',
        q.qEn || '', q.qBn || '', o[0] || '', o[1] || '', o[2] || '', o[3] || '',
        Number(q.ans) || 0, q.expEn || '', q.expBn || '', 'YES'
      ];
    });
    if (rows.length) sh.getRange(2, 1, rows.length, hdr.length).setValues(rows);
  }
  return sh;
}

function getOtherExamsMasterCatalog() {
  const sc = CacheService.getScriptCache();
  try {
    const hit = sc.get('OEX_CATALOG_V1');
    if (hit) return JSON.parse(hit);
  } catch (e) {}
  const exams = [];
  let theoryTotal = 0, mcqTotal = 0, source = 'SHEET';
  const thCounts = {}, mcqCounts = {};
  try {
    const ss = getSpreadsheet_();
    const shI = ss.getSheetByName(OEX_INFO_SHEET_);
    const shT = ss.getSheetByName(OEX_THEORY_SHEET_);
    const shM = ss.getSheetByName(OEX_MCQ_SHEET_);
    if (shI && shI.getLastRow() >= 2) {
      const vals = shI.getRange(2, 1, shI.getLastRow() - 1, Math.min(17, shI.getLastColumn())).getValues();
      for (let i = 0; i < vals.length; i++) {
        const r = vals[i];
        const id = String(r[0] || '').trim();
        const act = String(r[16] || 'YES').trim().toUpperCase();
        if (!id || act === 'NO' || act === 'DELETED') continue;
        let syl = [];
        try { syl = JSON.parse(String(r[14] || '[]')); } catch (eS) { syl = []; }
        exams.push({
          id: id, title: String(r[1] || ''), short: String(r[2] || r[1] || ''), org: String(r[3] || ''),
          cat: String(r[4] || 'TEACHING').trim().toUpperCase(), status: String(r[5] || 'EXPECTED').trim().toUpperCase(),
          regDate: String(r[6] || ''), admitDate: String(r[7] || ''), examDate: String(r[8] || ''), resultDate: String(r[9] || ''),
          vacancyPay: String(r[10] || ''), eligibility: String(r[11] || ''), stages: String(r[12] || ''),
          pattern: String(r[13] || ''), syllabus: Array.isArray(syl) ? syl : [], url: String(r[15] || '')
        });
      }
      if (shT && shT.getLastRow() >= 2) {
        const tv = shT.getRange(2, 2, shT.getLastRow() - 1, 13).getValues();
        for (let i = 0; i < tv.length; i++) {
          if (String(tv[i][12] || 'YES').toUpperCase() === 'NO') continue;
          const eid = String(tv[i][0] || '').trim();
          if (eid) { thCounts[eid] = (thCounts[eid] || 0) + 1; theoryTotal++; }
        }
      }
      if (shM && shM.getLastRow() >= 2) {
        const mv = shM.getRange(2, 2, shM.getLastRow() - 1, 16).getValues();
        for (let i = 0; i < mv.length; i++) {
          if (String(mv[i][15] || 'YES').toUpperCase() === 'NO') continue;
          const eid = String(mv[i][0] || '').trim();
          if (eid) { mcqCounts[eid] = (mcqCounts[eid] || 0) + 1; mcqTotal++; }
        }
      }
    }
  } catch (eRead) {}

  if (!exams.length) {
    source = 'SEED_DB';
    const db = readOtherExamsSeedDb_();
    (db.exams || []).forEach(function(ex) { exams.push(ex); });
    (db.theory || []).forEach(function(t) { thCounts[t.ex] = (thCounts[t.ex] || 0) + 1; theoryTotal++; });
    (db.mcqs || []).forEach(function(q) { mcqCounts[q.ex] = (mcqCounts[q.ex] || 0) + 1; mcqTotal++; });
  }
  exams.forEach(function(ex) {
    ex.theoryCount = thCounts[ex.id] || 0;
    ex.mcqCount = mcqCounts[ex.id] || 0;
  });
  const out = { ok: true, source: source, exams: exams, theoryTotal: theoryTotal, mcqTotal: mcqTotal };
  try {
    const s = JSON.stringify(out);
    if (s.length < 85000) sc.put('OEX_CATALOG_V1', s, 600);
  } catch (e) {}
  return out;
}

function getOtherExamDeepPack(examIdRaw) {
  const examId = String(examIdRaw || '').trim();
  if (!examId) return { ok: false, error: 'Missing examId' };
  const sc = CacheService.getScriptCache();
  const cKey = 'OEX_PACK_V1_' + examId;
  try {
    const hit = sc.get(cKey);
    if (hit) return JSON.parse(hit);
  } catch (e) {}

  const theory = [];
  const mcqs = [];
  let source = 'SHEET';
  try {
    const ss = getSpreadsheet_();
    const shT = ss.getSheetByName(OEX_THEORY_SHEET_);
    const shM = ss.getSheetByName(OEX_MCQ_SHEET_);
    if (shT && shT.getLastRow() >= 2) {
      const vals = shT.getRange(2, 1, shT.getLastRow() - 1, Math.min(14, shT.getLastColumn())).getValues();
      for (let i = 0; i < vals.length; i++) {
        const r = vals[i];
        if (String(r[1] || '').trim() !== examId) continue;
        const act = String(r[13] || 'YES').trim().toUpperCase();
        if (act === 'NO' || act === 'DELETED') continue;
        theory.push({
          id: String(r[0] || ''), ex: examId, topicId: String(r[2] || ''), topicName: String(r[3] || ''),
          subtopics: String(r[4] || ''), titleEn: String(r[5] || ''), titleBn: String(r[6] || ''),
          bodyEn: String(r[7] || ''), bodyBn: String(r[8] || ''), formulas: String(r[9] || ''),
          trick: String(r[10] || ''), trap: String(r[11] || ''), mins: Number(r[12] || 6)
        });
      }
    }
    if (shM && shM.getLastRow() >= 2) {
      const vals = shM.getRange(2, 1, shM.getLastRow() - 1, Math.min(17, shM.getLastColumn())).getValues();
      for (let i = 0; i < vals.length; i++) {
        const r = vals[i];
        if (String(r[1] || '').trim() !== examId) continue;
        const act = String(r[16] || 'YES').trim().toUpperCase();
        if (act === 'NO' || act === 'DELETED') continue;
        mcqs.push({
          id: String(r[0] || ''), ex: examId, topicId: String(r[2] || ''), topicName: String(r[3] || ''),
          subtopic: String(r[4] || ''), diff: String(r[5] || 'Medium'), src: String(r[6] || ''),
          qEn: String(r[7] || ''), qBn: String(r[8] || ''),
          opts: [String(r[9] || ''), String(r[10] || ''), String(r[11] || ''), String(r[12] || '')],
          ans: Number(r[13]) || 0, expEn: String(r[14] || ''), expBn: String(r[15] || '')
        });
      }
    }
  } catch (eRead) {}

  if (!theory.length || !mcqs.length) {
    const db = readOtherExamsSeedDb_();
    if (!theory.length) {
      source = 'SEED_DB';
      (db.theory || []).forEach(function(t) { if (t.ex === examId) theory.push(t); });
    }
    if (!mcqs.length) {
      source = 'SEED_DB';
      (db.mcqs || []).forEach(function(q) { if (q.ex === examId) mcqs.push(q); });
    }
  }
  const out = { ok: true, examId: examId, source: source, theory: theory, mcqs: mcqs };
  try {
    const s = JSON.stringify(out);
    if (s.length < 90000) sc.put(cKey, s, 1800);
  } catch (e) {}
  return out;
}

function adminSeedOtherExamsSheets(passcode, overwriteOpt) {
  verifyAdminPasscode_(passcode);
  const ss = getSpreadsheet_();
  const ow = Boolean(overwriteOpt);
  const shI = getOrSeedOexInfoSheet_(ss, ow);
  const shT = getOrSeedOexTheorySheet_(ss, ow);
  const shM = getOrSeedOexMcqSheet_(ss, ow);
  invalidateOtherExamsCache_();
  return {
    ok: true,
    infoRows: Math.max(0, shI.getLastRow() - 1),
    theoryRows: Math.max(0, shT.getLastRow() - 1),
    mcqRows: Math.max(0, shM.getLastRow() - 1),
    message: '✅ Seeded 3 Master Sheets: Other_Exams_Info (' + Math.max(0, shI.getLastRow() - 1) + '), Other_Exams_Theory (' + Math.max(0, shT.getLastRow() - 1) + '), Other_Exams_Practice_MCQ (' + Math.max(0, shM.getLastRow() - 1) + ')!'
  };
}

function adminSaveOtherExamPracticeMcq(passcode, req) {
  verifyAdminPasscode_(passcode);
  const r = req || {};
  const ex = String(r.ex || '').trim();
  const topId = String(r.topicId || '').trim();
  const qEn = String(r.qEn || r.qBn || '').trim();
  const opts = Array.isArray(r.opts) ? r.opts : String(r.optsPipe || '').split('|').map(function(s){return s.trim();});
  if (!ex || !topId || !qEn || opts.length < 4) throw new Error('Exam ID, Topic ID, Question and 4 options are required.');
  const ss = getSpreadsheet_();
  const sh = getOrSeedOexMcqSheet_(ss, false);
  const id = 'M_CUST_' + Utilities.formatDate(new Date(), Session.getScriptTimeZone() || 'Asia/Kolkata', 'MMddHHmmss');
  sh.appendRow([
    id, ex, topId, String(r.topicName || topId), String(r.subtopic || 'General'),
    String(r.diff || 'Medium'), String(r.src || 'Admin Added'),
    qEn, String(r.qBn || qEn), opts[0], opts[1], opts[2], opts[3],
    Math.max(0, Math.min(3, Number(r.ans) || 0)),
    String(r.expEn || ''), String(r.expBn || r.expEn || ''), 'YES'
  ]);
  invalidateOtherExamsCache_();
  return { ok: true, id: id, message: '✅ Practice MCQ added live to Other_Exams_Practice_MCQ sheet!' };
}

const LATEST_APK_VERSION_ = '2.1';
const LATEST_APP_BUILD_ = '13.38.0';
const LATEST_APK_URL_ = 'https://github.com/subhajitdas722/slst-2025-android-app/releases/download/v2.1/SLST-2025-Portal-v13.37.0-vc325-Signed.apk';

function compareSemverStr_(aRaw, bRaw) {
  const pa = String(aRaw || '').replace(/^[^0-9]*/, '').split('.').map(function(x) { return parseInt(x, 10) || 0; });
  const pb = String(bRaw || '').replace(/^[^0-9]*/, '').split('.').map(function(x) { return parseInt(x, 10) || 0; });
  const n = Math.max(pa.length, pb.length, 3);
  for (let i = 0; i < n; i++) {
    const va = pa[i] || 0;
    const vb = pb[i] || 0;
    if (va > vb) return 1;
    if (va < vb) return -1;
  }
  return 0;
}

function isClientOnLatestApk_(clientInfo) {
  if (!clientInfo || typeof clientInfo !== 'object') return false;
  if (!clientInfo.isNative) return false;
  const apkV = String(clientInfo.apkVersion || '').trim();
  const appV = String(clientInfo.appVersion || '').trim();
  if (apkV && compareSemverStr_(apkV, LATEST_APK_VERSION_) >= 0) return true;
  if (appV && compareSemverStr_(appV, LATEST_APP_BUILD_) >= 0) return true;
  return false;
}

function filterBroadcastsForClient_(bcasts, onLatestApk) {
  const arr = Array.isArray(bcasts) ? bcasts : [];
  if (!onLatestApk) return arr;
  return arr.filter(function(b) {
    if (!b) return false;
    const id = String(b.id || '').trim();
    const cat = String(b.cat || '').trim().toUpperCase();
    return id !== 'BC-2312-APKV2' && id !== 'BC-3112-APKV21' && cat !== 'APP_UPDATE';
  });
}

function getAppLivePulse(clientInfoOpt) {
  const taken = readP1TakenMap_();
  const vc = readP1VacChecksMap_();
  const onLatestApk = isClientOnLatestApk_(clientInfoOpt);
  return {
    ok: true,
    serverTs: Date.now(),
    broadcasts: filterBroadcastsForClient_(readAppBroadcasts_(), onLatestApk),
    queue: readP1QueuePulse_(),
    takenList: taken.list.slice(0, 200),
    vacChecksList: vc.list.slice(0, 120),
    upcomingExams: readUpcomingExams_(),
    appVersion: LATEST_APP_BUILD_,
    latestApkVersion: LATEST_APK_VERSION_,
    latestApkUrl: LATEST_APK_URL_,
    clientOnLatestApk: onLatestApk,
    needsApkUpdate: !onLatestApk,
    pushTopic: getPushConfigInternal_().ntfyTopic || '',
    oneSignalAppId: getPushConfigInternal_().oneSignalAppId || ''
  };
}

function getMapsEmbedKey_() {
  try {
    return String(PropertiesService.getScriptProperties().getProperty('MAPS_EMBED_API_KEY') || '').trim();
  } catch (e) {
    return '';
  }
}


function haversineMeters_(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return Math.round(2 * R * Math.asin(Math.min(1, Math.sqrt(a))));
}


function getPlacesServerKey_() {
  try {
    const props = PropertiesService.getScriptProperties();
    const sep = String(props.getProperty('PLACES_SERVER_API_KEY') || '').trim();
    if (sep) return sep;
    return String(props.getProperty('MAPS_EMBED_API_KEY') || '').trim();
  } catch (e) {
    return '';
  }
}

function adminSavePlacesServerKey(passcode, apiKeyRaw) {
  verifyAdminPasscode_(passcode);
  const keyClean = String(apiKeyRaw || '').trim();
  const props = PropertiesService.getScriptProperties();
  if (!keyClean) {
    props.deleteProperty('PLACES_SERVER_API_KEY');
    return { ok: true, hasKey: false, message: 'Separate Places Server Key cleared (will use your main Maps Embed API Key).' };
  }
  if (keyClean.length < 20) throw new Error('Invalid API Key format (starts with AIza…).');
  props.setProperty('PLACES_SERVER_API_KEY', keyClean);
  return { ok: true, hasKey: true, masked: keyClean.slice(0, 6) + '…' + keyClean.slice(-4), message: 'Places API (New) Server Key saved ✅ Live Google Maps School Photos are ready!' };
}

function getP1SchoolPhotos(codeRaw, forceRefreshOpt) {
  const code = String(codeRaw || '').replace(/\D/g, '').slice(0, 8);
  if (code.length !== 8) return { ok: false, status: 'BAD_CODE', error: 'Invalid 8-digit Vacancy Code.' };

  const sc = CacheService.getScriptCache();
  const cKey = 'P1_PHOTOS_V1_' + code;
  if (!forceRefreshOpt) {
    try {
      const hit = sc.get(cKey);
      if (hit) {
        const parsed = JSON.parse(hit);
        if (parsed && parsed.ok) return parsed;
      }
    } catch (e) {}
  }

  const v = getP1VacData_();
  let row = null;
  for (let i = 0; i < v.rows.length; i++) {
    if (v.rows[i][0] === code) { row = v.rows[i]; break; }
  }
  if (!row) return { ok: false, status: 'NOT_FOUND', error: 'School code not found.' };

  const schName = String(row[4] || '');
  const dist    = v.D[row[6]] || '';
  const pin     = String(row[7] || '');
  const apiKey  = getPlacesServerKey_();
  if (!apiKey) {
    return { ok: true, status: 'NO_KEY', code: code, school: schName, photos: [], message: 'Add a Google Cloud API key in Admin Dashboard with Places API (New) enabled.' };
  }

  // Built-in free-tier safety cap (max 220 live Places Photo lookups/day so no surprise Google Cloud bills!)
  const props = PropertiesService.getScriptProperties();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const todayStr = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const capDate = String(props.getProperty('P1_PH_CAP_DATE') || '');
  let dailyUsed = capDate === todayStr ? (Number(props.getProperty('P1_PH_CAP_CNT')) || 0) : 0;
  const DAILY_CAP = 220;
  if (dailyUsed >= DAILY_CAP) {
    return { ok: true, status: 'DAILY_CAP', code: code, school: schName, photos: [], dailyUsed: dailyUsed, message: 'Daily free-tier photo limit (' + DAILY_CAP + '/day) reached — use Google Maps link below or try tomorrow.' };
  }

  // Step 1: Places API (New) Text Search with Pro-only field mask (35,000 free/mo in India!)
  const searchPayload = {
    textQuery: schName + ', ' + dist + ', West Bengal ' + pin + ', India',
    maxResultCount: 1,
    regionCode: 'IN'
  };
  let searchResp;
  try {
    searchResp = UrlFetchApp.fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'post',
      contentType: 'application/json',
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.googleMapsUri,places.photos,places.location'
      },
      payload: JSON.stringify(searchPayload),
      muteHttpExceptions: true
    });
  } catch (eNet) {
    return { ok: false, status: 'NET_ERR', error: eNet.message || 'Network error calling Places API.' };
  }

  const httpCode = searchResp.getResponseCode();
  const bodyTxt = searchResp.getContentText() || '{}';
  let bodyJson = {};
  try { bodyJson = JSON.parse(bodyTxt); } catch (eJ) {}

  if (httpCode !== 200) {
    const errMsg = (bodyJson.error && bodyJson.error.message) ? String(bodyJson.error.message) : ('HTTP ' + httpCode);
    const errLow = errMsg.toLowerCase();
    if (errLow.indexOf('referer') >= 0 || errLow.indexOf('referrer') >= 0) {
      return { ok: true, status: 'REFERRER_BLOCKED', code: code, school: schName, photos: [], error: errMsg };
    }
    if (httpCode === 403 || errLow.indexOf('not been used') >= 0 || errLow.indexOf('disabled') >= 0 || errLow.indexOf('permission') >= 0) {
      return { ok: true, status: 'API_NOT_ENABLED', code: code, school: schName, photos: [], error: errMsg };
    }
    return { ok: false, status: 'API_ERR', error: errMsg };
  }

  // Increment daily cap counter
  dailyUsed++;
  try {
    props.setProperty('P1_PH_CAP_DATE', todayStr);
    props.setProperty('P1_PH_CAP_CNT', String(dailyUsed));
  } catch (eCap) {}

  const places = Array.isArray(bodyJson.places) ? bodyJson.places : [];
  if (!places.length) {
    const resEmpty = { ok: true, status: 'NO_PLACE', code: code, school: schName, photos: [], dailyUsed: dailyUsed };
    try { sc.put(cKey, JSON.stringify(resEmpty), 3600); } catch (eC) {}
    return resEmpty;
  }

  const place = places[0];
  const placeName = (place.displayName && place.displayName.text) ? String(place.displayName.text) : schName;
  const formattedAddress = String(place.formattedAddress || '');
  const googleMapsUri = String(place.googleMapsUri || '');
  const loc = place.location || {};
  const lat = Number(loc.latitude) || 0;
  const lng = Number(loc.longitude) || 0;

  // Bonus: save exact rooftop coordinates to P1_School_Profiles if missing!
  if (lat >= 21.3 && lat <= 27.4 && lng >= 85.5 && lng <= 90.0) {
    try {
      const profs = readP1ProfilesMap_();
      if (!profs[code] || !profs[code].lat) {
        const sh = getOrCreateP1ProfilesSheet_();
        const ts = Utilities.formatDate(new Date(), tz, 'dd MMM yyyy');
        sh.appendRow([code, schName, dist, Number(lat.toFixed(5)), Number(lng.toFixed(5)), '', '', '', '', '', '', ts]);
        sc.remove('P1_PROFILES_V1');
      }
    } catch (eProf) {}
  }

  // Step 2: Resolve up to 4 real campus/gate photos via skipHttpRedirect=true (returns short-lived photoUri)
  const rawPhotos = Array.isArray(place.photos) ? place.photos.slice(0, 4) : [];
  const photosOut = [];
  for (let i = 0; i < rawPhotos.length; i++) {
    const ph = rawPhotos[i];
    if (!ph || !ph.name) continue;
    try {
      const mUrl = 'https://places.googleapis.com/v1/' + ph.name + '/media?maxWidthPx=900&skipHttpRedirect=true';
      const mResp = UrlFetchApp.fetch(mUrl, {
        method: 'get',
        headers: { 'X-Goog-Api-Key': apiKey },
        muteHttpExceptions: true
      });
      if (mResp.getResponseCode() === 200) {
        const mj = JSON.parse(mResp.getContentText() || '{}');
        if (mj && mj.photoUri) {
          const att = (Array.isArray(ph.authorAttributions) && ph.authorAttributions[0]) ? ph.authorAttributions[0] : {};
          photosOut.push({
            uri: String(mj.photoUri),
            author: String(att.displayName || 'Google Maps Contributor'),
            authorUri: String(att.uri || ''),
            w: Number(ph.widthPx) || 900,
            h: Number(ph.heightPx) || 600
          });
        }
      }
    } catch (ePh) {}
  }

  const result = {
    ok: true,
    status: photosOut.length ? 'OK' : 'NO_PHOTOS',
    code: code,
    school: schName,
    placeName: placeName,
    formattedAddress: formattedAddress,
    googleMapsUri: googleMapsUri,
    lat: lat,
    lng: lng,
    photos: photosOut,
    totalFoundOnMaps: Array.isArray(place.photos) ? place.photos.length : 0,
    dailyUsed: dailyUsed
  };

  // Short-lived 1-hour cache (ToS-compliant, prevents duplicate quota charges on repeat views)
  try {
    const str = JSON.stringify(result);
    if (str.length < 90000) sc.put(cKey, str, 3600);
  } catch (eCache) {}
  return result;
}

function resolveP1SchoolStreetView(codeRaw) {
  const code = String(codeRaw || '').replace(/\D/g, '').slice(0, 8);
  if (code.length !== 8) return { ok: false, error: 'Invalid 8-digit Vacancy Code.' };

  const sc = CacheService.getScriptCache();
  const cKey = 'SV_RES_V1_' + code;
  try {
    const hit = sc.get(cKey);
    if (hit) {
      const parsed = JSON.parse(hit);
      if (parsed && parsed.ok) return parsed;
    }
  } catch (e) {}

  const v = getP1VacData_();
  let row = null, rowIdx = -1;
  for (let i = 0; i < v.rows.length; i++) {
    if (v.rows[i][0] === code) { row = v.rows[i]; rowIdx = i; break; }
  }
  if (!row) return { ok: false, error: 'School code not found.' };

  const schName = String(row[4] || '');
  const addr    = String(row[5] || '');
  const dist    = v.D[row[6]] || '';
  const pin     = String(row[7] || '');

  const g = getP1GeoData_();
  const gr = (g && g.G && g.G[rowIdx]) ? g.G[rowIdx] : [22.5726, 88.3639, 0];
  let lat = Number(gr[0]) || 22.5726;
  let lng = Number(gr[1]) || 88.3639;
  let prec = Number(gr[2]) || 0;
  let geocodedNow = false;

  const profs = readP1ProfilesMap_();
  const pf = profs[code];
  if (pf && pf.lat && pf.lng) {
    lat = Number(pf.lat);
    lng = Number(pf.lng);
    prec = 2;
  } else {
    // On-demand exact school rooftop/gate geocoding using Apps Script's built-in free Geocoder
    try {
      const geocoder = Maps.newGeocoder().setRegion('in');
      const queries = [
        schName + ', ' + dist + ', West Bengal ' + pin + ', India',
        schName + ', ' + pin + ', West Bengal, India'
      ];
      for (let q = 0; q < queries.length; q++) {
        const res = geocoder.geocode(queries[q]);
        if (res && res.status === 'OK' && res.results && res.results.length) {
          const best = res.results[0];
          const loc = best.geometry && best.geometry.location;
          const locType = String((best.geometry && best.geometry.location_type) || '');
          if (loc && loc.lat && loc.lng && loc.lat >= 21.3 && loc.lat <= 27.4 && loc.lng >= 85.5 && loc.lng <= 90.0) {
            lat = Number(Number(loc.lat).toFixed(5));
            lng = Number(Number(loc.lng).toFixed(5));
            prec = (locType === 'ROOFTOP' || locType === 'RANGE_INTERPOLATED' || locType === 'GEOMETRIC_CENTER') ? 2 : 1;
            geocodedNow = true;
            // Save permanently to P1_School_Profiles so future visitors get 0ms exact GPS!
            try {
              const sh = getOrCreateP1ProfilesSheet_();
              const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
              const ts = Utilities.formatDate(new Date(), tz, 'dd MMM yyyy');
              sh.appendRow([code, schName, dist, lat, lng, '', '', '', '', '', '', ts]);
              sc.remove('P1_PROFILES_V1');
            } catch (eWr) {}
            break;
          }
        }
      }
    } catch (eGeo) {}
  }

  // Optional Street View Metadata Snap (free $0 endpoint if Street View Static API is enabled on key)
  const apiKey = getMapsEmbedKey_();
  let svStatus = 'EMBED_ONLY';
  let panoId = '';
  let panoLat = lat, panoLng = lng, panoDistM = 0, panoDate = '';

  if (apiKey) {
    const radii = [150, 500, 1500];
    for (let r = 0; r < radii.length; r++) {
      try {
        const mUrl = 'https://maps.googleapis.com/maps/api/streetview/metadata?location=' + lat + ',' + lng +
                     '&radius=' + radii[r] + '&source=outdoor&key=' + encodeURIComponent(apiKey);
        const resp = UrlFetchApp.fetch(mUrl, { muteHttpExceptions: true });
        if (resp.getResponseCode() === 200) {
          const j = JSON.parse(resp.getContentText() || '{}');
          if (j.status === 'OK' && j.pano_id) {
            svStatus = 'PANO_OK';
            panoId = String(j.pano_id);
            if (j.location && j.location.lat && j.location.lng) {
              panoLat = Number(j.location.lat);
              panoLng = Number(j.location.lng);
              panoDistM = haversineMeters_(lat, lng, panoLat, panoLng);
            }
            panoDate = String(j.date || '');
            break;
          } else if (j.status === 'REQUEST_DENIED' || j.status === 'OVER_QUERY_LIMIT') {
            svStatus = 'EMBED_ONLY';
            break;
          } else if (j.status === 'ZERO_RESULTS') {
            svStatus = 'NO_COVERAGE';
          }
        }
      } catch (eSv) {
        break;
      }
    }
  }

  const out = {
    ok: true,
    code: code,
    lat: lat,
    lng: lng,
    prec: prec,
    geocodedNow: geocodedNow,
    svStatus: svStatus,
    panoId: panoId,
    panoLat: panoLat,
    panoLng: panoLng,
    panoDistM: panoDistM,
    panoDate: panoDate
  };
  try { sc.put(cKey, JSON.stringify(out), 21600); } catch (eC) {}
  return out;
}

function adminSaveMapsEmbedKey(passcode, apiKeyRaw) {
  verifyAdminPasscode_(passcode);
  const keyClean = String(apiKeyRaw || '').trim();
  const props = PropertiesService.getScriptProperties();
  if (!keyClean) {
    props.deleteProperty('MAPS_EMBED_API_KEY');
    invalidateP1Caches_();
    return { ok: true, hasKey: false, message: 'Google Maps Embed API Key cleared (using Zero-Key fallback map embed).' };
  }
  if (keyClean.length < 20) {
    throw new Error('Invalid API Key format (Google Cloud Maps Embed API keys start with AIza… and are 39 characters).');
  }
  props.setProperty('MAPS_EMBED_API_KEY', keyClean);
  invalidateP1Caches_();
  return { ok: true, hasKey: true, masked: keyClean.slice(0, 6) + '…' + keyClean.slice(-4), message: 'Google Maps Embed API Key saved ✅ Live 360° Street View & Place Embeds are now active on Website & Android App!' };
}

function getP1OverviewAndTaken() {
  const sc = CacheService.getScriptCache();
  let baseOv = null;
  try {
    const hit = sc.get('P1_OVERVIEW_V3');
    if (hit) baseOv = JSON.parse(hit);
  } catch (e) {}

  const taken = readP1TakenMap_();
  const hallEv = readP1HallEvents_();
  if (baseOv) {
    baseOv.meta.takenVerified = taken.list.filter(function(x) { return x.status === 'VERIFIED'; }).length;
    baseOv.meta.takenTotal = taken.list.length;
    baseOv.takenList = taken.list.slice(0, 200);
    baseOv.hallEvents = hallEv;
    baseOv.distTaken = p1BuildLiveDistTaken_(taken.list, baseOv.vacancySubjects || [], baseOv.vacancyDistricts || []);
    baseOv.mapsEmbedKey = getMapsEmbedKey_();
    const vcHit = readP1VacChecksMap_();
    baseOv.vacancyAnomalies = P1_VACANCY_ANOMALIES;
    baseOv.vacChecksList = vcHit.list.slice(0, 120);
    return baseOv;
  }

  const v = getP1VacData_();
  const m = getP1MeritData_();
  const g = getP1GeoData_();

  const regOrder = ['NORTHERN REGION', 'WESTERN REGION', 'EASTERN REGION', 'SOUTH-EASTERN REGION', 'SOUTHERN REGION'];
  const regCand = {};
  const regVac = {};
  regOrder.forEach(function(r) { regCand[r] = 0; regVac[r] = 0; });

  const seenRoll = {};
  const subjCandSets = {};
  const schedMap = {};

  for (let i = 0; i < m.rows.length; i++) {
    const row = m.rows[i];
    const s = m.S[row[0]];
    const med = m.M[row[1]];
    const dt = m.D[row[2]];
    const tm = m.T[row[3]];
    const sl = row[4];
    const roll = row[5];
    if (!seenRoll[roll]) {
      seenRoll[roll] = true;
      const z = p1RollToRegion_(roll);
      if (regCand[z] !== undefined) regCand[z]++;
    }
    if (!subjCandSets[s]) subjCandSets[s] = {};
    subjCandSets[s][roll] = true;

    const sk = dt + '|' + s + '|' + med;
    if (!schedMap[sk]) schedMap[sk] = { date: dt, time: tm, subject: s, medium: med, minSl: sl, maxSl: sl, rolls: {}, rows: 0 };
    const sd = schedMap[sk];
    if (sl < sd.minSl) sd.minSl = sl;
    if (sl > sd.maxSl) sd.maxSl = sl;
    sd.rolls[roll] = true;
    sd.rows++;
  }

  const subjVacCounts = {};
  const multiSchoolCounter = {};
  const distBaseMap = {};
  for (let i = 0; i < v.rows.length; i++) {
    const row = v.rows[i];
    const s = v.S[row[1]];
    const reg = v.R[row[8]];
    if (regVac[reg] !== undefined) regVac[reg]++;
    subjVacCounts[s] = (subjVacCounts[s] || 0) + 1;
    const mk = row[1] + '|' + row[2] + '|' + row[3] + '|' + row[4] + '|' + row[6] + '|' + row[7];
    multiSchoolCounter[mk] = (multiSchoolCounter[mk] || 0) + 1;
    const dk = row[1] + '|' + row[6];
    if (!distBaseMap[dk]) distBaseMap[dk] = [row[1], row[6], row[8], 0, 0];
    if (v.G[row[3]] === 'FEMALE') distBaseMap[dk][4]++;
    else distBaseMap[dk][3]++;
  }
  const distBaseRows = Object.keys(distBaseMap).map(function(k) { return distBaseMap[k]; });

  let doubleSchoolCount = 0;
  Object.keys(multiSchoolCounter).forEach(function(k) {
    if (multiSchoolCounter[k] > 1) doubleSchoolCount++;
  });

  const regions = regOrder.map(function(r) {
    const c = regCand[r] || 0;
    const p = regVac[r] || 0;
    return { region: r, candidates: c, posts: p, ratio: c ? Number((p / c).toFixed(2)) : 0, delta: p - c };
  });

  const upMap = v.upcomingSubjs || {};
  const subjects = v.S.map(function(s) {
    const c = subjCandSets[s] ? Object.keys(subjCandSets[s]).length : 0;
    const p = subjVacCounts[s] || 0;
    return { subject: s, candidates: c, posts: p, buffer: p - c, isUpcoming: Boolean(upMap[s]) };
  }).sort(function(a, b) { return b.posts - a.posts; });

  const schedule = Object.keys(schedMap).map(function(k) {
    const sd = schedMap[k];
    return {
      date: sd.date, time: sd.time, subject: sd.subject, medium: sd.medium,
      minSl: sd.minSl, maxSl: sd.maxSl, uniqueCands: Object.keys(sd.rolls).length, rows: sd.rows
    };
  }).sort(function(a, b) {
    const da = a.date.split('-').reverse().join('-');
    const db = b.date.split('-').reverse().join('-');
    if (da !== db) return da < db ? -1 : 1;
    if (a.subject !== b.subject) return a.subject < b.subject ? -1 : 1;
    return a.medium < b.medium ? -1 : 1;
  });

  const payload = {
    ok: true,
    meta: {
      memo: 'Memo No. 2337/7028 A/CSSC/ESTT/2026 (08.12.2026)',
      meritRows: m.rows.length,
      uniqueCandidates: Object.keys(seenRoll).length,
      vacancyPosts: v.rows.length,
      meritSubjects: m.S.length,
      vacancySubjects: v.S.length,
      doublePostSchools: doubleSchoolCount,
      takenVerified: taken.list.filter(function(x) { return x.status === 'VERIFIED'; }).length,
      takenTotal: taken.list.length
    },
    vacancySubjects: v.S,
    vacancyMediums: v.M,
    vacancyDistricts: v.D,
    vacancyRegions: v.R,
    regions: regions,
    subjects: subjects,
    schedule: schedule,
    pinMap: g.PIN || {},
    places: g.PLC || [],
    distBase: distBaseRows,
    distTaken: p1BuildLiveDistTaken_(taken.list, v.S, v.D),
    takenList: taken.list.slice(0, 200),
    hallEvents: hallEv,
    mapsEmbedKey: getMapsEmbedKey_(),
    vacancyAnomalies: P1_VACANCY_ANOMALIES,
    vacChecksList: readP1VacChecksMap_().list.slice(0, 120)
  };

  try {
    const cacheCopy = Object.assign({}, payload, { takenList: [], distTaken: [], mapsEmbedKey: '', vacChecksList: [] });
    const sOv = JSON.stringify(cacheCopy);
    if (sOv.length < 95000) sc.put('P1_OVERVIEW_V3', sOv, 21600);
  } catch (e) {}

  return payload;
}

function lookupP1CandidateCard(queryRaw) {
  const q = String(queryRaw || '').trim().toUpperCase();
  if (q.length < 3) return { ok: false, error: 'Enter at least 3 characters of a Candidate Name or a 12-digit Roll Number.' };

  const m = getP1MeritData_();
  const v = getP1VacData_();
  const isDigits = /^\d+$/.test(q);

  const matchedRollsMap = {};
  const matchedRollsOrder = [];
  for (let i = 0; i < m.rows.length; i++) {
    const row = m.rows[i];
    const roll = row[5];
    const name = row[6];
    const hit = isDigits ? (roll.indexOf(q) >= 0) : (name.toUpperCase().indexOf(q) >= 0);
    if (hit && !matchedRollsMap[roll]) {
      matchedRollsMap[roll] = {
        roll: roll, name: name, subject: m.S[row[0]], medium: m.M[row[1]],
        cdate: m.D[row[2]], ctime: m.T[row[3]], sl: row[4], marks: row[10], cat: m.C[row[7]], rank: row[11]
      };
      matchedRollsOrder.push(roll);
      if (matchedRollsOrder.length >= 16) break;
    }
  }

  if (!matchedRollsOrder.length) {
    return {
      ok: false,
      error: 'No candidate found for "' + queryRaw + '" in 1st Phase (Part-I) Counselling List (14 PG Subjects). Note: Physics/Math/Chemistry/English/History etc. are in Part-II.'
    };
  }

  if (matchedRollsOrder.length > 1 && !(isDigits && matchedRollsMap[q])) {
    return {
      ok: true,
      mode: 'choices',
      choices: matchedRollsOrder.map(function(r) { return matchedRollsMap[r]; })
    };
  }

  const targetRoll = (isDigits && matchedRollsMap[q]) ? q : matchedRollsOrder[0];
  const entries = [];
  let subjIdx = -1, medIdx = -1, dateIdx = -1, timeIdx = -1, mySl = 0, myName = '', myDob = '', myMarks = 0;

  for (let i = 0; i < m.rows.length; i++) {
    const row = m.rows[i];
    if (row[5] === targetRoll) {
      if (subjIdx < 0) {
        subjIdx = row[0]; medIdx = row[1]; dateIdx = row[2]; timeIdx = row[3];
        mySl = row[4]; myName = row[6]; myDob = row[9]; myMarks = row[10];
      }
      entries.push({ cat: m.C[row[7]], gender: m.G[row[8]], rank: row[11] });
    }
  }

  const subject = m.S[subjIdx];
  const medium = m.M[medIdx];
  const cdate = m.D[dateIdx];
  const ctime = m.T[timeIdx];
  const homeRegion = p1RollToRegion_(targetRoll);

  const dayRolls = {};
  let dayMinSl = 999999;
  const aheadMFAll = {};
  const aheadMFHomeReg = {};
  const aheadFemaleAll = {};
  const aheadFemaleHomeReg = {};
  const femalesWithBothPoolsAhead = {};
  const rollPools = {};

  for (let i = 0; i < m.rows.length; i++) {
    const row = m.rows[i];
    if (row[0] !== subjIdx || row[1] !== medIdx) continue;
    const rRoll = row[5];
    const rSl = row[4];
    const rGen = m.G[row[8]];
    if (!rollPools[rRoll]) rollPools[rRoll] = { mf: false, f: false, sl: rSl, reg: p1RollToRegion_(rRoll) };
    if (rGen === 'MALE/FEMALE') rollPools[rRoll].mf = true;
    if (rGen === 'FEMALE') rollPools[rRoll].f = true;
    if (row[2] === dateIdx) {
      dayRolls[rRoll] = rSl;
      if (rSl < dayMinSl) dayMinSl = rSl;
    }
  }

  const dayTotalCands = Object.keys(dayRolls).length;
  const dayQueuePos = Math.max(1, (mySl - dayMinSl) + 1);

  Object.keys(rollPools).forEach(function(rRoll) {
    const info = rollPools[rRoll];
    if (info.sl < mySl) {
      if (info.mf) {
        aheadMFAll[rRoll] = true;
        if (info.reg === homeRegion) aheadMFHomeReg[rRoll] = true;
        if (info.f) femalesWithBothPoolsAhead[rRoll] = true;
      }
      if (info.f) {
        aheadFemaleAll[rRoll] = true;
        if (info.reg === homeRegion) aheadFemaleHomeReg[rRoll] = true;
      }
    }
  });

  const takenMap = readP1TakenMap_().byCode;
  const vSubjIdx = v.S.indexOf(subject);
  const vMedIdx = v.M.indexOf(medium);
  let totalMF = 0, homeMF = 0, totalF = 0, homeF = 0, takenHome = 0, takenTotal = 0;
  const distBreakdown = {};

  if (vSubjIdx >= 0 && vMedIdx >= 0) {
    for (let i = 0; i < v.rows.length; i++) {
      const vr = v.rows[i];
      if (vr[1] !== vSubjIdx || vr[2] !== vMedIdx) continue;
      const g = v.G[vr[3]];
      const reg = v.R[vr[8]];
      const dist = v.D[vr[6]];
      const isTaken = takenMap[vr[0]] && takenMap[vr[0]].status === 'VERIFIED';
      if (g === 'MALE/FEMALE') { totalMF++; if (reg === homeRegion) homeMF++; }
      else if (g === 'FEMALE') { totalF++; if (reg === homeRegion) homeF++; }
      if (isTaken) { takenTotal++; if (reg === homeRegion) takenHome++; }
      if (reg === homeRegion) distBreakdown[dist] = (distBreakdown[dist] || 0) + 1;
    }
  }

  const isFemaleCandidate = entries.some(function(e) { return e.gender === 'FEMALE'; });
  const isMultiranked = entries.length > 1;
  const mfAheadCount = Object.keys(aheadMFAll).length;
  const mfHomeAhead = Object.keys(aheadMFHomeReg).length;
  const fAheadCount = Object.keys(aheadFemaleAll).length;
  const fHomeAhead = Object.keys(aheadFemaleHomeReg).length;
  const reliefFemalesAhead = Object.keys(femalesWithBothPoolsAhead).length;

  const startMin = ctime.indexOf('10') === 0 ? (10 * 60 + 30) : (9 * 60 + 30);
  const estLow = startMin + Math.floor((dayQueuePos - 1) * 1.15);
  const estHigh = startMin + Math.ceil((dayQueuePos - 1) * 1.65) + 20;
  const fmtClock = function(mins) {
    const h24 = Math.min(18, Math.floor(mins / 60));
    const mm = mins % 60;
    const ap = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 > 12 ? h24 - 12 : (h24 === 0 ? 12 : h24);
    return h12 + ':' + (mm < 10 ? '0' + mm : mm) + ' ' + ap;
  };

  const hallEv = readP1HallEvents_();
  const smKey = String(subject).toUpperCase() + '|' + String(medium).toUpperCase();
  const liveAbsentees = (hallEv.absentBySubj && hallEv.absentBySubj[smKey]) || 0;
  const liveSw = (hallEv.poolSwitch && hallEv.poolSwitch[smKey]) || { toGirls: 0, toMF: 0 };
  const eligibleHomePosts = isFemaleCandidate ? (homeMF + homeF) : homeMF;
  const remainingHomePosts = Math.max(0, eligibleHomePosts - takenHome);
  const eligibleHomeRivals = isFemaleCandidate ? Math.max(mfHomeAhead, fHomeAhead) : mfHomeAhead;
  const homeBuffer = remainingHomePosts - Math.max(0, eligibleHomeRivals - liveAbsentees);

  return {
    ok: true,
    mode: 'card',
    card: {
      roll: targetRoll, name: myName, subject: subject, medium: medium,
      cdate: cdate, ctime: ctime,
      venue: 'WBSSC Counselling Hall, DK-7/2, Sector-II, Salt Lake, Kolkata – 700091 (Near Anandalok Hospital / Karunamoyee Metro)',
      sl: mySl, dob: myDob, marks: myMarks, homeRegion: homeRegion,
      entries: entries, isFemale: isFemaleCandidate, isMultiranked: isMultiranked,
      dayQueuePos: dayQueuePos, dayTotalCands: dayTotalCands,
      estCallWindow: fmtClock(estLow) + ' – ' + fmtClock(estHigh),
      intel: {
        mfAheadAll: mfAheadCount, mfAheadHome: mfHomeAhead,
        fAheadAll: fAheadCount, fAheadHome: fHomeAhead,
        reliefFemalesAhead: reliefFemalesAhead,
        totalMF: totalMF, homeMF: homeMF, totalF: totalF, homeF: homeF,
        eligibleHomePosts: eligibleHomePosts, remainingHomePosts: remainingHomePosts, homeBuffer: homeBuffer,
        takenTotal: takenTotal, takenHome: takenHome, liveAbsentees: liveAbsentees, liveSwGirls: liveSw.toGirls, liveSwMF: liveSw.toMF,
        homeDistricts: Object.keys(distBreakdown).map(function(d) { return { district: d, posts: distBreakdown[d] }; }).sort(function(a, b) { return b.posts - a.posts; }),
        isTightZone: homeRegion === 'SOUTH-EASTERN REGION' || homeBuffer <= 5
      }
    }
  };
}

function getP1SchoolsForSubject(subjectName, mediumOpt, genderOpt, authOpt) {
  const v = getP1VacData_();
  const sClean = String(subjectName || '').trim();
  const sIdx = v.S.indexOf(sClean);
  if (sIdx < 0) return { ok: false, error: 'Subject not found in Official School List.' };

  const auth = authOpt || {};
  const proAllowed = isCounsellingProAllowed_(auth.adminPass, auth.aiPass, auth.deviceId);
  const baseCount = Number(v.p1BaseCount || v.rows.length);
  const isUpcomingSubj = Boolean(v.upcomingSubjs && v.upcomingSubjs[sClean]);

  const reqMed = String(mediumOpt || 'ALL').trim().toUpperCase();
  const reqGen = String(genderOpt || 'ALL').trim().toUpperCase();
  const takenByCode = readP1TakenMap_().byCode;
  const vacChkByCode = readP1VacChecksMap_().byCode;

  if (isUpcomingSubj && !proAllowed) {
    let upCount = 0;
    for (let i = 0; i < v.rows.length; i++) {
      if (v.rows[i][1] === sIdx) upCount++;
    }
    return {
      ok: true,
      subject: sClean,
      proUnlocked: false,
      isUpcomingLocked: true,
      total: upCount,
      mediums: [],
      districts: [],
      schools: []
    };
  }

  const g = proAllowed ? getP1GeoData_() : null;
  const profByCode  = proAllowed ? readP1ProfilesMap_() : {};
  const notesByCode = proAllowed ? readP1NotesMap_().byCode : {};

  const dupMap = {};
  for (let i = 0; i < v.rows.length; i++) {
    const r = v.rows[i];
    if (r[1] !== sIdx) continue;
    if (!proAllowed && i >= baseCount) continue;
    const dk = r[2] + '|' + r[3] + '|' + r[4] + '|' + r[6] + '|' + r[7];
    dupMap[dk] = (dupMap[dk] || 0) + 1;
  }

  const out = [];
  const medsSet = {};
  const distsSet = {};
  const gRows = (g && g.G) || [];
  const gStn  = (g && g.STN) || [];
  const gHw   = (g && g.HW) || [];

  for (let i = 0; i < v.rows.length; i++) {
    const r = v.rows[i];
    if (r[1] !== sIdx) continue;
    if (!proAllowed && i >= baseCount) continue;
    const med = v.M[r[2]];
    const gen = v.G[r[3]];
    medsSet[med] = true;
    if (reqMed !== 'ALL' && med !== reqMed) continue;
    if (reqGen !== 'ALL' && gen !== reqGen) continue;
    const dist = v.D[r[6]];
    distsSet[dist] = true;
    const dk = r[2] + '|' + r[3] + '|' + r[4] + '|' + r[6] + '|' + r[7];
    const tInfo = takenByCode[r[0]];

    const anom = P1_VACANCY_ANOMALIES[r[0]] || null;
    const vChk = vacChkByCode[r[0]] || null;
    if (!proAllowed) {
      out.push({
        code: r[0], medium: med, gender: gen, school: r[4], address: r[5],
        district: dist, pin: r[7], region: v.R[r[8]], multi: dupMap[dk] || 1,
        takenStatus: tInfo ? tInfo.status : '',
        anomaly: anom, vacCheck: vChk
      });
    } else {
      const gr = gRows[i] || [22.5726, 88.3639, 0, 0, 9.9, 0, 9.9, 0, 0, 0];
      const pf = profByCode[r[0]] || null;
      const lat = (pf && pf.lat) ? pf.lat : gr[0];
      const lng = (pf && pf.lng) ? pf.lng : gr[1];
      const prec = (pf && pf.lat) ? 2 : gr[2];
      const schNotes = notesByCode[r[0]] || [];
      const cs = p1BuildCommuteSafety_(r[4], r[5], dist, gen, gr[3], gr[4], gr[6], gr[7], pf ? pf.shift : '', schNotes);
      out.push({
        code: r[0], medium: med, gender: gen, school: r[4], address: r[5],
        district: dist, pin: r[7], region: v.R[r[8]], multi: dupMap[dk] || 1,
        takenStatus: tInfo ? tInfo.status : '', takenNote: tInfo ? tInfo.note : '',
        lat: lat, lng: lng, prec: prec,
        stn: gStn[gr[3]] || '', stnKm: gr[4],
        hw: gHw[gr[5]] || '', hwKm: gr[6],
        area: gr[7], estTier: gr[8], xfer: gr[9],
        railLine: cs.railLine, isEmu: cs.isEmu, commuteType: cs.commuteType,
        lastTrainWarn: cs.lastTrainWarn, shiftTag: cs.shiftTag,
        safetyTier: cs.safetyTier, mainRoad: cs.mainRoad,
        messLikely: cs.messLikely, psHospNear: cs.psHospNear, girlsSafeTag: cs.girlsSafeTag,
        udise: pf ? pf.udise : '',
        students: pf ? pf.students : 0,
        hsStudents: pf ? pf.hsStudents : 0,
        ptr: pf ? pf.ptr : '',
        facilities: pf ? pf.facilities : '',
        shift: pf ? pf.shift : cs.shiftTag,
        notes: schNotes,
        anomaly: anom,
        vacCheck: vChk
      });
    }
  }

  return {
    ok: true,
    subject: sClean,
    proUnlocked: proAllowed,
    isUpcomingLocked: false,
    total: out.length,
    mediums: Object.keys(medsSet).sort(),
    districts: Object.keys(distsSet).sort(),
    schools: out
  };
}

function reportP1SchoolTaken(payload) {
  const p = payload || {};
  const code = String(p.code || '').replace(/\D/g, '').slice(0, 8);
  const note = String(p.note || '').trim().slice(0, 120);
  if (code.length !== 8) throw new Error('Please enter a valid 8-digit WBSSC Vacancy Code (e.g. 22040001).');

  const v = getP1VacData_();
  let found = null;
  for (let i = 0; i < v.rows.length; i++) {
    if (v.rows[i][0] === code) { found = v.rows[i]; break; }
  }
  if (!found) throw new Error('Vacancy Code ' + code + ' was not found in the 3,460 official Part-I School Vacancies.');

  let status = 'PENDING';
  if (p.adminPass) {
    try { verifyAdminPasscode_(p.adminPass); status = 'VERIFIED'; } catch (e) {}
  }

  const sh = getOrCreateP1TakenSheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const ts = Utilities.formatDate(new Date(), tz, 'dd MMM, hh:mm a');

  const lastR = sh.getLastRow();
  let updated = false;
  if (lastR >= 2) {
    const codes = sh.getRange(2, 1, lastR - 1, 1).getValues();
    for (let i = 0; i < codes.length; i++) {
      if (String(codes[i][0]).trim() === code) {
        sh.getRange(i + 2, 8, 1, 3).setValues([[status, note || 'Reported from Counselling Hall', ts]]);
        updated = true;
        break;
      }
    }
  }
  if (!updated) {
    sh.appendRow([
      code, v.S[found[1]], v.M[found[2]], v.G[found[3]],
      found[4], v.D[found[6]], v.R[found[8]],
      status, note || 'Reported from Saltlake DK-7/2', ts
    ]);
  }
  invalidateP1Caches_();

  return {
    ok: true, status: status, code: code, school: found[4],
    message: status === 'VERIFIED'
      ? ('✓ Verified TAKEN: ' + code + ' — ' + found[4])
      : ('🚩 Reported TAKEN (' + code + ' — ' + found[4] + '). Pending Admin verify!'),
    takenList: readP1TakenMap_().list.slice(0, 200)
  };
}

function adminManageP1Taken(passcode, action, vcode) {
  verifyAdminPasscode_(passcode);
  const sh = getOrCreateP1TakenSheet_();
  const lastR = sh.getLastRow();
  if (lastR < 2) return { ok: true, message: 'No taken reports yet.', takenList: [] };

  const act = String(action || '').toUpperCase();
  const code = String(vcode || '').trim();
  if (act === 'CLEAR_ALL') {
    sh.deleteRows(2, lastR - 1);
    invalidateP1Caches_();
    return { ok: true, message: 'All P1 Taken School reports cleared.', takenList: [] };
  }

  const codes = sh.getRange(2, 1, lastR - 1, 1).getValues();
  for (let i = codes.length - 1; i >= 0; i--) {
    if (String(codes[i][0]).trim() === code) {
      if (act === 'VERIFY') sh.getRange(i + 2, 8).setValue('VERIFIED');
      else if (act === 'DELETE') sh.deleteRow(i + 2);
    }
  }
  invalidateP1Caches_();
  return {
    ok: true,
    message: act === 'VERIFY' ? ('Verified Taken: ' + code + ' ✅') : ('Removed: ' + code),
    takenList: readP1TakenMap_().list.slice(0, 200)
  };
}

function writeRowsChunked_(sh, rows, numCols) {
  sh.clearContents();
  if (sh.getMaxRows() < rows.length) {
    sh.insertRowsAfter(sh.getMaxRows(), rows.length - sh.getMaxRows());
  }
  if (sh.getMaxColumns() < numCols) {
    sh.insertColumnsAfter(sh.getMaxColumns(), numCols - sh.getMaxColumns());
  }
  const CHUNK = 1000;
  for (let start = 0; start < rows.length; start += CHUNK) {
    const slice = rows.slice(start, start + CHUNK);
    sh.getRange(start + 1, 1, slice.length, numCols).setValues(slice);
  }
  sh.getRange(1, 1, 1, numCols).setFontWeight('bold');
  try { sh.setFrozenRows(1); } catch (e) {}
  SpreadsheetApp.flush();
}

function writeP1MeritTab_(ss) {
  const m = getP1MeritData_();
  let ms = ss.getSheetByName('P1_Merit_Part1');
  if (!ms) ms = ss.insertSheet('P1_Merit_Part1');
  const mOut = [['SL_No','Roll_No','Name','Subject','Medium','Category','Gender','DOB','Marks','Rank','Counselling_Date','Counselling_Time']];
  for (let i = 0; i < m.rows.length; i++) {
    const r = m.rows[i];
    mOut.push([r[4], String(r[5]), String(r[6]), m.S[r[0]], m.M[r[1]], m.C[r[7]], m.G[r[8]], String(r[9]), Number(r[10]), String(r[11]), m.D[r[2]], m.T[r[3]]]);
  }
  writeRowsChunked_(ms, mOut, 12);
  return m.rows.length;
}

function writeP1VacTab_(ss) {
  const v = getP1VacData_();
  let vs = ss.getSheetByName('P1_School_Vacancies_Part1');
  if (!vs) vs = ss.insertSheet('P1_School_Vacancies_Part1');
  const vOut = [['Vacancy_Code','Subject','Medium','Gender','School_Name','Address','District','PIN','Region']];
  for (let i = 0; i < v.rows.length; i++) {
    const r = v.rows[i];
    vOut.push([String(r[0]), v.S[r[1]], v.M[r[2]], v.G[r[3]], String(r[4]), String(r[5]), v.D[r[6]], String(r[7]), v.R[r[8]]]);
  }
  writeRowsChunked_(vs, vOut, 9);
  return v.rows.length;
}

function adminSeedP1PartToMaster(passcode, partName) {
  verifyAdminPasscode_(passcode);
  const ss = getSpreadsheet_();
  const part = String(partName || 'ALL').toUpperCase();
  if (part === 'MERIT') {
    const n = writeP1MeritTab_(ss);
    return { ok: true, part: 'MERIT', count: n, message: 'Wrote ' + n.toLocaleString('en-IN') + ' Merit rows to P1_Merit_Part1 ✅' };
  }
  if (part === 'VAC') {
    const n = writeP1VacTab_(ss);
    return { ok: true, part: 'VAC', count: n, message: 'Wrote ' + n.toLocaleString('en-IN') + ' Schools to P1_School_Vacancies_Part1 ✅' };
  }
  const nM = writeP1MeritTab_(ss);
  const nV = writeP1VacTab_(ss);
  return {
    ok: true,
    part: 'ALL',
    message: 'Synced ' + nM.toLocaleString('en-IN') + ' Merit rows (P1_Merit_Part1) & ' + nV.toLocaleString('en-IN') + ' Schools (P1_School_Vacancies_Part1) ✅'
  };
}

function adminSeedP1SheetsToMaster(passcode) {
  return adminSeedP1PartToMaster(passcode, 'ALL');
}

function syncPhase1SheetsFromMenu() {
  const ss = getSpreadsheet_();
  const nM = writeP1MeritTab_(ss);
  const nV = writeP1VacTab_(ss);
  const msg = 'Synced ' + nM + ' Merit rows (P1_Merit_Part1) & ' + nV + ' Official School Vacancies (P1_School_Vacancies_Part1) into Master Sheet!';
  Logger.log(msg);
  try { SpreadsheetApp.getUi().alert('Phase-1 Sync Complete ✅\n\n' + msg); } catch (e) {}
  return msg;
}

// ==================== v8.4.12 LIVE HALL BURN-DOWN, ABSENTEE/WL ENGINE, COMMUNITY HUB & PART-II IMPORTER ====================
function getOrCreateP1HallEventsSheet_() {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName('P1_Absentee_Log');
  if (!sh) {
    sh = ss.insertSheet('P1_Absentee_Log');
    sh.appendRow(['Event_Type', 'Subject', 'Medium', 'Category', 'Gender_Pool', 'Note', 'Status', 'Reported_At']);
    sh.getRange(1, 1, 1, 8).setFontWeight('bold');
  }
  return sh;
}

function readP1HallEvents_() {
  const sc = CacheService.getScriptCache();
  try {
    const hit = sc.get('P1_EVENTS_V1');
    if (hit) return JSON.parse(hit);
  } catch (e) {}
  const out = { list: [], absentBySubj: {}, wlOpenings: {}, poolSwitch: {} };
  try {
    const ss = getSpreadsheet_();
    const sh = ss.getSheetByName('P1_Absentee_Log');
    if (sh && sh.getLastRow() >= 2) {
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, 8).getValues();
      for (let i = 0; i < vals.length; i++) {
        const typ = String(vals[i][0] || '').trim().toUpperCase();
        const subj = String(vals[i][1] || '').trim().toUpperCase();
        if (!typ || !subj) continue;
        const med = String(vals[i][2] || 'BENGALI').trim().toUpperCase();
        const cat = String(vals[i][3] || 'GEN').trim().toUpperCase();
        const gen = String(vals[i][4] || 'MALE/FEMALE').trim().toUpperCase();
        const item = {
          type: typ, subject: subj, medium: med, cat: cat, gender: gen,
          note: String(vals[i][5] || ''), status: String(vals[i][6] || 'COMMUNITY').toUpperCase(),
          at: String(vals[i][7] || '')
        };
        out.list.push(item);
        const smk = subj + '|' + med;
        const cellk = subj + '|' + med + '|' + cat + '|' + gen;
        if (typ === 'ABSENT_OPTOUT') {
          out.absentBySubj[smk] = (out.absentBySubj[smk] || 0) + 1;
          out.wlOpenings[cellk] = (out.wlOpenings[cellk] || 0) + 1;
        } else if (typ === 'SWITCH_TO_GIRLS' || typ === 'SWITCH_TO_MF') {
          if (!out.poolSwitch[smk]) out.poolSwitch[smk] = { toGirls: 0, toMF: 0 };
          if (typ === 'SWITCH_TO_GIRLS') out.poolSwitch[smk].toGirls++;
          else out.poolSwitch[smk].toMF++;
        }
      }
      out.list.reverse();
    }
  } catch (e) {}
  try {
    const s = JSON.stringify(out);
    if (s.length < 95000) sc.put('P1_EVENTS_V1', s, 120);
  } catch (e) {}
  return out;
}

function reportP1HallEvent(payload) {
  const p = payload || {};
  const typ = String(p.type || 'ABSENT_OPTOUT').trim().toUpperCase();
  const subj = String(p.subject || '').trim().toUpperCase();
  const med = String(p.medium || 'BENGALI').trim().toUpperCase();
  const cat = String(p.cat || 'GEN').trim().toUpperCase();
  const gen = String(p.gender || 'MALE/FEMALE').trim().toUpperCase();
  const note = String(p.note || '').trim().slice(0, 140);
  if (!subj) throw new Error('Select a subject first.');
  let status = 'COMMUNITY';
  if (p.adminPass) {
    try { verifyAdminPasscode_(p.adminPass); status = 'VERIFIED'; } catch (e) {}
  }
  const sh = getOrCreateP1HallEventsSheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const ts = Utilities.formatDate(new Date(), tz, 'dd MMM, hh:mm a');
  sh.appendRow([typ, subj, med, cat, gen, note || 'Logged from Salt Lake DK-7/2', status, ts]);
  invalidateP1Caches_();
  const evs = readP1HallEvents_();
  return { ok: true, message: 'Logged ' + typ.replace(/_/g, ' ') + ' for ' + subj + ' ✅', hallEvents: evs };
}

function getOrCreateP1CommunitySheet_() {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName('P1_Community_Hub');
  if (!sh) {
    sh = ss.insertSheet('P1_Community_Hub');
    sh.appendRow(['Board', 'Name', 'Subject', 'Category', 'From_District', 'To_District_Or_Date', 'Extra_Info', 'Contact_Handle', 'Created_At', 'Verified_Pro']);
    sh.getRange(1, 1, 1, 10).setFontWeight('bold');
  } else if (sh.getMaxColumns() < 10) {
    sh.insertColumnAfter(sh.getMaxColumns());
    sh.getRange(1, 10).setValue('Verified_Pro').setFontWeight('bold');
  }
  return sh;
}

function getP1CommunityBoard() {
  const sc = CacheService.getScriptCache();
  try {
    const hit = sc.get('P1_COMM_V1');
    if (hit) return JSON.parse(hit);
  } catch (e) {}
  const posts = [];
  try {
    const ss = getSpreadsheet_();
    const sh = ss.getSheetByName('P1_Community_Hub');
    if (sh && sh.getLastRow() >= 2) {
      const cols = Math.min(10, sh.getLastColumn());
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, cols).getValues();
      for (let i = 0; i < vals.length; i++) {
        const b = String(vals[i][0] || '').trim().toUpperCase();
        if (!b) continue;
        posts.push({
          board: b,
          name: String(vals[i][1] || '').trim(),
          subject: String(vals[i][2] || '').trim(),
          cat: String(vals[i][3] || '').trim(),
          fromDist: String(vals[i][4] || '').trim().toUpperCase(),
          toVal: String(vals[i][5] || '').trim().toUpperCase(),
          extra: String(vals[i][6] || '').trim(),
          contact: String(vals[i][7] || '').trim(),
          at: String(vals[i][8] || '').trim(),
          isPro: cols >= 10 && String(vals[i][9] || '').toUpperCase() === 'PRO'
        });
      }
      posts.reverse();
      posts.sort(function(a, b) { return (b.isPro ? 1 : 0) - (a.isPro ? 1 : 0); });
    }
  } catch (e) {}
  const res = { ok: true, posts: posts.slice(0, 200) };
  try {
    const s = JSON.stringify(res);
    if (s.length < 95000) sc.put('P1_COMM_V1', s, 120);
  } catch (e) {}
  return res;
}

function submitP1CommunityPost(payload) {
  const p = payload || {};
  const board = String(p.board || 'TRAVEL').trim().toUpperCase();
  const name = String(p.name || '').trim().slice(0, 50);
  const subj = String(p.subject || '').trim().slice(0, 45);
  const cat = String(p.cat || 'GEN').trim().slice(0, 12);
  const fromDist = String(p.fromDist || '').trim().toUpperCase().slice(0, 35);
  const toVal = String(p.toVal || '').trim().toUpperCase().slice(0, 35);
  const extra = String(p.extra || '').trim().slice(0, 140);
  const contact = String(p.contact || '').trim().slice(0, 60);
  if (!name || !fromDist) throw new Error('Please enter your Name and District.');
  const isPro = isCounsellingProAllowed_(p.adminPass, p.aiPass, p.deviceId);
  const sh = getOrCreateP1CommunitySheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const ts = Utilities.formatDate(new Date(), tz, 'dd MMM, hh:mm a');
  sh.appendRow([board, name, subj, cat, fromDist, toVal, extra, contact, ts, isPro ? 'PRO' : '']);
  invalidateP1Caches_();
  return { ok: true, isPro: isPro, message: isPro ? 'Posted with ✓ Verified Pro Priority Badge!' : 'Posted to Community Board ✅', boardData: getP1CommunityBoard() };
}

function adminInitPart2Tabs(passcode) {
  verifyAdminPasscode_(passcode);
  const ss = getSpreadsheet_();
  let created = [];
  let pm = ss.getSheetByName('P1_Part2_Merit');
  if (!pm) {
    pm = ss.insertSheet('P1_Part2_Merit');
    pm.appendRow(['SL_No','Roll_No','Name','Subject','Medium','Category','Gender','DOB','Marks','Rank','Counselling_Date','Counselling_Time']);
    pm.getRange(1, 1, 1, 12).setFontWeight('bold');
    created.push('P1_Part2_Merit');
  }
  let ps = ss.getSheetByName('P1_Part2_Schools');
  if (!ps) {
    ps = ss.insertSheet('P1_Part2_Schools');
    ps.appendRow(['Vacancy_Code','Subject','Medium','Gender','School_Name','Address','District','PIN','Region']);
    ps.getRange(1, 1, 1, 9).setFontWeight('bold');
    created.push('P1_Part2_Schools');
  }
  _P1_VAC_MEM_ = null;
  _P1_MERIT_MEM_ = null;
  invalidateP1Caches_();
  const p2MeritCnt = Math.max(0, pm.getLastRow() - 1);
  const p2SchCnt   = Math.max(0, ps.getLastRow() - 1);
  return {
    ok: true,
    message: (created.length ? ('Created ' + created.join(' & ') + '. ') : '') +
      'Live Part-II Merged: ' + p2MeritCnt + ' Merit rows & ' + p2SchCnt + ' Schools ready! Paste Physics/Math/Chem Part-II lists into these tabs & click again anytime ✅'
  };
}

// ==================== v8.5.3 REAL-TIME LIVE PRESENCE & PRO USER COUNTER (ZERO SHEET LAG) ====================
function recordLivePresence_(sessionIdOpt) {
  const sc = CacheService.getScriptCache();
  const now = Date.now();
  const sid = String(sessionIdOpt || ('s_' + now + '_' + Math.floor(Math.random() * 9999))).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 36);
  const WINDOW_MS = 180000;
  let map = {};
  try {
    const raw = sc.get('PORTAL_LIVE_SESS_V1');
    if (raw) map = JSON.parse(raw) || {};
  } catch (e) { map = {}; }

  const active = {};
  let cnt = 0;
  Object.keys(map).forEach(function(k) {
    const ts = Number(map[k]) || 0;
    if (now - ts <= WINDOW_MS) { active[k] = ts; cnt++; }
  });
  if (!active[sid]) cnt++;
  active[sid] = now;

  const keys = Object.keys(active);
  if (keys.length > 600) {
    keys.sort(function(a, b) { return active[b] - active[a]; });
    const trimmed = {};
    for (let i = 0; i < 600; i++) trimmed[keys[i]] = active[keys[i]];
    try { sc.put('PORTAL_LIVE_SESS_V1', JSON.stringify(trimmed), 300); } catch (e) {}
  } else {
    try { sc.put('PORTAL_LIVE_SESS_V1', JSON.stringify(active), 300); } catch (e) {}
  }
  return Math.max(1, cnt);
}

function getActiveProUsersCount_(ssOrGetter) {
  const sc = CacheService.getScriptCache();
  try {
    const hit = sc.get('PORTAL_PRO_CNT_V1');
    if (hit !== null && hit !== undefined && hit !== '') return Math.max(0, parseInt(hit, 10) || 0);
  } catch (e) {}
  let count = 0;
  try {
    const ss = (typeof ssOrGetter === 'function') ? ssOrGetter() : (ssOrGetter || getSpreadsheet_());
    const sh = ss.getSheetByName(AI_PASS_SHEET);
    if (sh && sh.getLastRow() >= 2) {
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, 9).getValues();
      const todayIso = Utilities.formatDate(new Date(), Session.getScriptTimeZone() || 'Asia/Kolkata', 'yyyy-MM-dd');
      for (let i = 0; i < vals.length; i++) {
        const code = String(vals[i][0] || '').trim();
        const status = String(vals[i][8] || 'ACTIVE').trim().toUpperCase();
        const exp = String(vals[i][7] || '').trim();
        if (!code || status === 'REVOKED' || status === 'DISABLED' || status === 'REJECTED') continue;
        if (exp && /^\d{4}-\d{2}-\d{2}$/.test(exp) && exp < todayIso) continue;
        count++;
      }
    }
  } catch (e) {}
  try { sc.put('PORTAL_PRO_CNT_V1', String(count), 300); } catch (e) {}
  return count;
}

function pingLivePresence(sessionId) {
  const liveOnline = recordLivePresence_(sessionId);
  const proUsers = getActiveProUsersCount_(getSpreadsheet_);
  return { ok: true, liveOnline: liveOnline, proUsers: proUsers };
}

// ==================== v8.9.0 PRO POWER SUITE SERVER APIS (PIN COUNT TEASER + IX-X DROPOUT RELIEF) ====================
function p1HaversineKmGs_(aLat, aLng, bLat, bLng) {
  const R = 6371;
  const dLat = (bLat - aLat) * Math.PI / 180;
  const dLng = (bLng - aLng) * Math.PI / 180;
  const p1 = aLat * Math.PI / 180, p2 = bLat * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
}

function getP1PinTeaserCounts(subjectName, pinOrTownRaw) {
  const q = String(pinOrTownRaw || '').trim();
  if (q.length < 3) return { ok: false, error: 'Enter a 6-digit West Bengal PIN (e.g. 700124) or Town name.' };
  const v = getP1VacData_();
  const g = getP1GeoData_();
  const sClean = String(subjectName || '').trim();
  const sIdx = v.S.indexOf(sClean);
  if (sIdx < 0) return { ok: false, error: 'Select a valid Phase-1 subject first.' };

  let lat = 0, lng = 0, label = '';
  const digits = q.replace(/\D/g, '');
  if (digits.length === 6 && g.PIN) {
    let xy = g.PIN[digits];
    if (!xy) {
      const k4 = Object.keys(g.PIN).filter(function(k) { return k.slice(0, 4) === digits.slice(0, 4); });
      if (k4.length) xy = g.PIN[k4[0]];
      else {
        const k3 = Object.keys(g.PIN).filter(function(k) { return k.slice(0, 3) === digits.slice(0, 3); });
        if (k3.length) xy = g.PIN[k3[0]];
      }
    }
    if (xy) { lat = xy[0]; lng = xy[1]; label = 'PIN ' + digits; }
  }
  if (!lat && Array.isArray(g.PLC)) {
    const ql = q.toLowerCase();
    const hit = g.PLC.find(function(p) { return String(p[0]).toLowerCase() === ql; })
      || g.PLC.find(function(p) { return String(p[0]).toLowerCase().indexOf(ql) >= 0; });
    if (hit) { lat = hit[1]; lng = hit[2]; label = hit[0]; }
  }
  if (!lat) return { ok: false, error: 'PIN/Town "' + q + '" not recognized in West Bengal. Try a nearby 6-digit WB PIN or Station name.' };

  const baseCount = Number(v.p1BaseCount || v.rows.length);
  const gRows = g.G || [];
  let in6 = 0, in10 = 0, in20 = 0, nearRail = 0, nearHw = 0, totalSubj = 0;
  for (let i = 0; i < baseCount; i++) {
    const r = v.rows[i];
    if (r[1] !== sIdx) continue;
    totalSubj++;
    const gr = gRows[i];
    if (!gr) continue;
    const km = p1HaversineKmGs_(lat, lng, gr[0], gr[1]);
    if (km <= 6.5) in6++;
    if (km <= 10.5) in10++;
    if (km <= 20.5) {
      in20++;
      if (gr[4] <= 5.0) nearRail++;
      if (gr[6] <= 5.0) nearHw++;
    }
  }
  return {
    ok: true,
    subject: sClean,
    label: label,
    totalSubj: totalSubj,
    in6: in6,
    in10: in10,
    in20: in20,
    nearRail: nearRail,
    nearHw: nearHw
  };
}

function getIxXDropoutRelief(authOpt) {
  const auth = authOpt || {};
  if (!isCounsellingProAllowed_(auth.adminPass, auth.aiPass, auth.deviceId)) {
    return { ok: false, locked: true, error: 'Counselling Pro Pass required to unlock XI–XII → IX–X Dropout Relief Estimator.' };
  }
  const ixSubjs = (OFFICIAL_IX_X_DATA && OFFICIAL_IX_X_DATA.subjects) ? OFFICIAL_IX_X_DATA.subjects : {};
  const xiSubjs = (OFFICIAL_VACANCY_DATA && OFFICIAL_VACANCY_DATA.subjects) ? OFFICIAL_VACANCY_DATA.subjects : {};

  // Map IX-X subject keys to matching XI-XII PG subject keys (same candidates frequently appear in both!)
  const MAP = [
    ['bengali',          'Bengali (IX–X)',          ['bengali']],
    ['life_science',     'Life Science (IX–X)',     ['biological_science', 'nutrition', 'environmental_studies']],
    ['physical_science', 'Physical Science (IX–X)', ['physics', 'chemistry']],
    ['mathematics',      'Mathematics (IX–X)',      ['mathematics', 'statistics']],
    ['english',          'English (IX–X)',          ['english']],
    ['history',          'History (IX–X)',          ['history']],
    ['geography',        'Geography (IX–X)',        ['geography']],
    ['hindi',            'Hindi (IX–X)',            ['hindi']],
    ['nepali',           'Nepali (IX–X)',           ['nepali']],
    ['urdu',             'Urdu (IX–X)',             ['urdu']],
    ['santhali',         'Santhali (IX–X)',         ['santhali']]
  ];

  const rows = [];
  let totIxVac = 0, totIxCand = 0, totEstDrop = 0;
  for (let i = 0; i < MAP.length; i++) {
    const ixKey = MAP[i][0], label = MAP[i][1], xiKeys = MAP[i][2];
    const ixObj = ixSubjs[ixKey] || null;
    if (!ixObj) continue;
    const ixVac = Number(ixObj.totalVac || ixObj.vac || 0);
    const ixCand = Number(ixObj.totalShortlisted || ixObj.called || ixObj.totalCand || 0);
    let xiFilled = 0;
    xiKeys.forEach(function(xk) {
      if (xiSubjs[xk]) xiFilled += Number(xiSubjs[xk].filled || 0);
    });
    // Conservative WBSSC historical overlap: ~58% of XI-XII Final Panelists also cleared IX-X 1.6x list and will join PG post!
    const estOverlapDrop = Math.min(Math.round(ixCand * 0.45), Math.round(xiFilled * 0.58));
    const effPool = Math.max(ixVac, ixCand - estOverlapDrop);
    const rawRatio = ixVac > 0 ? Number((ixCand / ixVac).toFixed(2)) : 0;
    const effRatio = ixVac > 0 ? Number((effPool / ixVac).toFixed(2)) : 0;
    totIxVac += ixVac; totIxCand += ixCand; totEstDrop += estOverlapDrop;
    rows.push({
      key: ixKey, subject: label, ixVac: ixVac, ixCand: ixCand,
      xiFilled: xiFilled, estDrop: estOverlapDrop, effPool: effPool,
      rawRatio: rawRatio, effRatio: effRatio
    });
  }
  return {
    ok: true,
    summary: { totIxVac: totIxVac, totIxCand: totIxCand, totEstDrop: totEstDrop },
    rows: rows
  };
}

// ==================== v8.9.2 PAID PRO USER CLOUD PROFILE (CROSS-DEVICE SYNC: PHONE <-> PC) ====================
const PRO_PROFILE_SHEET_ = 'Pro_User_Profiles';
const PRO_PROFILE_COLS_ = [
  'Pass_Key', 'Full_Name', 'Roll_No', 'Subject', 'Medium', 'Category', 'Gender',
  'Home_District', 'Home_PIN', 'Home_Lat', 'Home_Lng', 'Spouse_Label', 'Spouse_Lat', 'Spouse_Lng',
  'Special_Paper', 'Passing_Year', 'Exp_Type', 'Active_Plan', 'Plans_JSON', 'Progress_JSON', 'Updated_At'
];

function resolveProProfileIdentity_(authOpt) {
  const a = authOpt || {};
  const expAdmin = getAdminPasscode_();
  if (expAdmin && a.adminPass && String(a.adminPass).trim() === expAdmin) {
    return { ok: true, key: 'ADMIN_PROFILE', role: 'ADMIN', plan: 'Admin Pro', expiresOn: 'Unlimited', defaultName: 'Portal Admin' };
  }
  if (a.aiPass && String(a.aiPass).trim()) {
    const pv = validateAiPassInternal_(a.aiPass, a.deviceId || '', false);
    if (pv && pv.ok) {
      return {
        ok: true,
        key: normalizePassCode_(pv.code || a.aiPass),
        role: 'PRO',
        plan: pv.plan || 'Pro Pass',
        expiresOn: pv.expiresOn || '',
        defaultName: pv.name || ''
      };
    }
  }
  return { ok: false, error: 'Active Counselling Pro Pass required to access Cloud Profile.' };
}

function getOrCreateProProfilesSheet_() {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName(PRO_PROFILE_SHEET_);
  if (!sh) {
    sh = ss.insertSheet(PRO_PROFILE_SHEET_);
    sh.appendRow(PRO_PROFILE_COLS_);
    sh.getRange(1, 1, 1, PRO_PROFILE_COLS_.length).setFontWeight('bold');
    try { sh.setFrozenRows(1); } catch (e) {}
  }
  return sh;
}

function getProUserProfile(authOpt) {
  const id = resolveProProfileIdentity_(authOpt);
  if (!id.ok) return { ok: false, locked: true, error: id.error };

  const sc = CacheService.getScriptCache();
  const cKey = 'PRO_PROF_' + id.key;
  try {
    const hit = sc.get(cKey);
    if (hit) return JSON.parse(hit);
  } catch (e) {}

  let profile = null;
  try {
    const ss = getSpreadsheet_();
    const sh = ss.getSheetByName(PRO_PROFILE_SHEET_);
    if (sh && sh.getLastRow() >= 2) {
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, PRO_PROFILE_COLS_.length).getValues();
      for (let i = 0; i < vals.length; i++) {
        if (String(vals[i][0] || '').trim().toUpperCase() === id.key) {
          let plansObj = null, progObj = null;
          try { plansObj = vals[i][18] ? JSON.parse(String(vals[i][18])) : null; } catch (pe) {}
          try { progObj = vals[i][19] ? JSON.parse(String(vals[i][19])) : null; } catch (re) {}
          profile = {
            fullName: String(vals[i][1] || '').trim(),
            rollNo: String(vals[i][2] || '').trim(),
            subject: String(vals[i][3] || '').trim(),
            medium: String(vals[i][4] || 'BENGALI').trim(),
            category: String(vals[i][5] || 'GEN').trim(),
            gender: String(vals[i][6] || 'MALE/FEMALE').trim(),
            homeDistrict: String(vals[i][7] || '').trim(),
            homePin: String(vals[i][8] || '').trim(),
            homeLat: Number(vals[i][9]) || 0,
            homeLng: Number(vals[i][10]) || 0,
            spouseLabel: String(vals[i][11] || '').trim(),
            spouseLat: Number(vals[i][12]) || 0,
            spouseLng: Number(vals[i][13]) || 0,
            specialPaper: String(vals[i][14] || '').trim(),
            passingYear: Number(vals[i][15]) || 2021,
            expType: String(vals[i][16] || 'fresher').trim(),
            activePlan: String(vals[i][17] || 'A').trim(),
            plans: plansObj,
            progress: progObj,
            updatedAt: String(vals[i][20] || '').trim()
          };
          break;
        }
      }
    }
  } catch (e) {}

  const res = {
    ok: true,
    passKey: id.key,
    role: id.role,
    plan: id.plan,
    expiresOn: id.expiresOn,
    defaultName: id.defaultName,
    profile: profile
  };
  try {
    const s = JSON.stringify(res);
    if (s.length < 95000) sc.put(cKey, s, 300);
  } catch (e) {}
  return res;
}

function saveProUserProfile(payload) {
  const p = payload || {};
  const id = resolveProProfileIdentity_(p.auth || p);
  if (!id.ok) throw new Error(id.error);

  const prof = p.profile || {};
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const nowStr = Utilities.formatDate(new Date(), tz, 'dd MMM yyyy, hh:mm a');

  // Safely cap JSON strings under Google Sheets 50,000-char cell limit
  let plansJson = '';
  try {
    if (prof.plans && typeof prof.plans === 'object') {
      const cleanPlans = { A: [], B: [], C: [] };
      ['A', 'B', 'C'].forEach(function(k) {
        if (Array.isArray(prof.plans[k])) {
          cleanPlans[k] = prof.plans[k].slice(0, 25).map(function(s) {
            return {
              code: String(s.code || '').slice(0, 12),
              subject: String(s.subject || '').slice(0, 45),
              medium: String(s.medium || '').slice(0, 20),
              gender: String(s.gender || '').slice(0, 16),
              school: String(s.school || '').slice(0, 110),
              district: String(s.district || '').slice(0, 40),
              pin: String(s.pin || '').slice(0, 10),
              address: String(s.address || '').slice(0, 140),
              km: s.km != null ? Number(Number(s.km).toFixed(1)) : null,
              stn: String(s.stn || '').slice(0, 40),
              hw: String(s.hw || '').slice(0, 40)
            };
          });
        }
      });
      plansJson = JSON.stringify(cleanPlans).slice(0, 42000);
    }
  } catch (e) {}

  let progJson = '';
  try {
    if (prof.progress && typeof prof.progress === 'object') {
      progJson = JSON.stringify(prof.progress).slice(0, 12000);
    }
  } catch (e) {}

  const rowVals = [
    id.key,
    String(prof.fullName || id.defaultName || '').trim().slice(0, 70),
    String(prof.rollNo || '').replace(/\D/g, '').slice(0, 16),
    String(prof.subject || '').trim().slice(0, 50),
    String(prof.medium || 'BENGALI').trim().slice(0, 24),
    String(prof.category || 'GEN').trim().slice(0, 14),
    String(prof.gender || 'MALE/FEMALE').trim().slice(0, 18),
    String(prof.homeDistrict || '').trim().toUpperCase().slice(0, 40),
    String(prof.homePin || '').replace(/\D/g, '').slice(0, 6),
    Number(prof.homeLat) || 0,
    Number(prof.homeLng) || 0,
    String(prof.spouseLabel || '').trim().slice(0, 50),
    Number(prof.spouseLat) || 0,
    Number(prof.spouseLng) || 0,
    String(prof.specialPaper || '').trim().slice(0, 70),
    Number(prof.passingYear) || 2021,
    String(prof.expType || 'fresher').trim().slice(0, 20),
    String(prof.activePlan || 'A').trim().slice(0, 2),
    plansJson,
    progJson,
    nowStr
  ];

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(12000);
    const sh = getOrCreateProProfilesSheet_();
    let targetRow = -1;
    if (sh.getLastRow() >= 2) {
      const keys = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
      for (let i = 0; i < keys.length; i++) {
        if (String(keys[i][0] || '').trim().toUpperCase() === id.key) {
          targetRow = i + 2;
          break;
        }
      }
    }
    if (targetRow > 0) {
      sh.getRange(targetRow, 1, 1, rowVals.length).setValues([rowVals]);
    } else {
      sh.appendRow(rowVals);
    }
    SpreadsheetApp.flush();
  } finally {
    try { lock.releaseLock(); } catch (le) {}
  }

  try { CacheService.getScriptCache().remove('PRO_PROF_' + id.key); } catch (ce) {}
  return { ok: true, updatedAt: nowStr, passKey: id.key, message: 'Pro Cloud Profile synced across all devices ✅' };
}


// ============================================================================
// SUBHA AI v8.0 — PER-USER PRO CLOUD CHAT WORKSPACE SYNC (PHONE <-> PC)
// ============================================================================
const AI_CHAT_WORKSPACES_SHEET_ = 'AI_Chat_Workspaces';
const AI_CHAT_COLS_ = ['Workspace_Key', 'Role', 'Thread_Count', 'Chats_JSON', 'Updated_At'];

function getOrCreateAiChatWorkspacesSheet_() {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName(AI_CHAT_WORKSPACES_SHEET_);
  if (!sh) {
    sh = ss.insertSheet(AI_CHAT_WORKSPACES_SHEET_);
    sh.appendRow(AI_CHAT_COLS_);
    sh.getRange(1, 1, 1, AI_CHAT_COLS_.length).setFontWeight('bold');
    try { sh.setFrozenRows(1); } catch (e) {}
  }
  return sh;
}

function getSubhaCloudChats(authOpt) {
  const id = resolveProProfileIdentity_(authOpt);
  if (!id.ok) return { ok: false, locked: true, error: id.error };

  const sc = CacheService.getScriptCache();
  const cKey = 'SUBHA_CHAT_WS_' + id.key;
  try {
    const hit = sc.get(cKey);
    if (hit) return JSON.parse(hit);
  } catch (e) {}

  let threads = [];
  let updatedAt = '';
  try {
    const ss = getSpreadsheet_();
    const sh = ss.getSheetByName(AI_CHAT_WORKSPACES_SHEET_);
    if (sh && sh.getLastRow() >= 2) {
      const vals = sh.getRange(2, 1, sh.getLastRow() - 1, AI_CHAT_COLS_.length).getValues();
      for (let i = 0; i < vals.length; i++) {
        if (String(vals[i][0] || '').trim().toUpperCase() === id.key) {
          try {
            const parsed = JSON.parse(String(vals[i][3] || '[]'));
            if (Array.isArray(parsed)) threads = parsed;
          } catch (pe) {}
          updatedAt = String(vals[i][4] || '').trim();
          break;
        }
      }
    }
  } catch (e) {}

  const res = { ok: true, workspaceKey: id.key, role: id.role, threads: threads, updatedAt: updatedAt };
  try {
    const s = JSON.stringify(res);
    if (s.length < 95000) sc.put(cKey, s, 300);
  } catch (e) {}
  return res;
}

function saveSubhaCloudChats(payload) {
  const p = payload || {};
  const id = resolveProProfileIdentity_(p.auth || p);
  if (!id.ok) return { ok: false, locked: true, error: id.error };

  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const nowStr = Utilities.formatDate(new Date(), tz, 'dd MMM yyyy, hh:mm a');
  const rawThreads = Array.isArray(p.threads) ? p.threads : [];

  // Compact threads safely under Google Sheets 50,000-char cell limit!
  const sanitizeThreads = function(list, maxThreads, maxMsgs, maxChars) {
    return list.slice(0, maxThreads).map(function(t) {
      const msgs = (Array.isArray(t.messages) ? t.messages : [])
        .filter(function(m) { return m && !m.isLoading && !m.isOnlineError && m.text; })
        .slice(-maxMsgs)
        .map(function(m) {
          return {
            role: m.role === 'user' ? 'user' : 'bot',
            text: String(m.text || '').slice(0, maxChars),
            source: m.source ? String(m.source).slice(0, 60) : '',
            toolsUsed: Array.isArray(m.toolsUsed) ? m.toolsUsed.slice(0, 4) : [],
            charts: Array.isArray(m.charts) ? m.charts.slice(0, 1) : [],
            followUps: Array.isArray(m.followUps) ? m.followUps.slice(0, 3) : []
          };
        });
      return {
        id: String(t.id || ('t_' + Date.now())).slice(0, 40),
        title: String(t.title || 'New Chat').slice(0, 60),
        updatedAt: Number(t.updatedAt) || Date.now(),
        focus: t.focus || null,
        messages: msgs
      };
    });
  };

  let compact = sanitizeThreads(rawThreads, 15, 22, 1600);
  let jsonStr = JSON.stringify(compact);
  if (jsonStr.length > 44000) {
    compact = sanitizeThreads(rawThreads, 10, 14, 1100);
    jsonStr = JSON.stringify(compact);
  }
  if (jsonStr.length > 44000) {
    compact = sanitizeThreads(rawThreads, 6, 10, 800);
    jsonStr = JSON.stringify(compact);
  }

  const rowVals = [id.key, id.role, compact.length, jsonStr, nowStr];
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(12000);
    const sh = getOrCreateAiChatWorkspacesSheet_();
    let targetRow = -1;
    if (sh.getLastRow() >= 2) {
      const keys = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
      for (let i = 0; i < keys.length; i++) {
        if (String(keys[i][0] || '').trim().toUpperCase() === id.key) {
          targetRow = i + 2;
          break;
        }
      }
    }
    if (targetRow > 0) sh.getRange(targetRow, 1, 1, rowVals.length).setValues([rowVals]);
    else sh.appendRow(rowVals);
    SpreadsheetApp.flush();
  } finally {
    try { lock.releaseLock(); } catch (le) {}
  }

  try { CacheService.getScriptCache().remove('SUBHA_CHAT_WS_' + id.key); } catch (ce) {}
  return { ok: true, workspaceKey: id.key, threadCount: compact.length, updatedAt: nowStr };
}


// ============================================================================
// SUBHA AI v9.0 — VISION DOC CHECKER, VIVA CHEAT-SHEET & ADMIN AUTOMATION SUITE
// ============================================================================

function callGeminiVisionRest_(apiKey, primaryModel, sysPrompt, userText, imageBase64, mimeType, maxTokens) {
  const chain = [primaryModel].concat(ALLOWED_GEMINI_MODELS.filter(function(m) { return m !== primaryModel; }));
  let lastErr = 'Gemini Vision request failed.';
  for (let i = 0; i < chain.length; i++) {
    const model = chain[i];
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
    const body = {
      systemInstruction: { parts: [{ text: sysPrompt }] },
      contents: [{
        role: 'user',
        parts: [
          { text: userText },
          { inlineData: { mimeType: mimeType || 'image/jpeg', data: imageBase64 } }
        ]
      }],
      generationConfig: { temperature: 0.25, maxOutputTokens: maxTokens || 1000 }
    };
    const resp = UrlFetchApp.fetch(url, {
      method: 'post', contentType: 'application/json',
      headers: { 'x-goog-api-key': apiKey },
      payload: JSON.stringify(body),
      muteHttpExceptions: true
    });
    const rc = resp.getResponseCode();
    const raw = resp.getContentText() || '';
    if (rc >= 200 && rc < 300) {
      try {
        const j = JSON.parse(raw);
        const parts = (j && j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || [];
        const txt = parts.filter(function(p) { return p && p.text && !p.thought; }).map(function(p) { return p.text; }).join('').trim();
        if (txt) return { ok: true, model: model, text: txt };
      } catch (pe) {}
    } else if (rc === 404 || rc === 429 || rc === 503) {
      lastErr = model + ' HTTP ' + rc;
      continue;
    } else {
      try {
        const ej = JSON.parse(raw);
        lastErr = (ej && ej.error && ej.error.message) ? ej.error.message : ('HTTP ' + rc);
      } catch (e2) { lastErr = 'HTTP ' + rc; }
    }
  }
  return { ok: false, error: lastErr };
}

function analyzeDocumentPhotoAI(payload) {
  const tStart = Date.now();
  const p = payload || {};
  const devId = String(p.deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'anon';
  const access = assertAiAccessAllowed_(p.adminPass, p.aiPass, devId);
  const cfg = access.cfg;
  const isAdminSession = access.accessRole === 'admin';
  const isFreeTrial = access.accessRole === 'free_trial';
  const passInfo = access.passInfo;

  if (!cfg.hasKey || !cfg.enabled) {
    return { ok: false, error: 'Online Gemini AI is not enabled in Admin Settings.' };
  }

  const cache = CacheService.getScriptCache();
  const dayCompact = cfg.today.replace(/-/g, '');
  const quotaScopeId = passInfo ? ('PASS_' + passInfo.code) : devId;
  const effectiveUserCap = isFreeTrial ? cfg.freeTrialCount : (passInfo ? (Number(passInfo.dailyLimit) || 25) : cfg.userDailyLimit);
  const uKey = isFreeTrial ? ('AI_TRIAL_' + dayCompact + '_' + devId) : ('AI_USR_' + dayCompact + '_' + quotaScopeId);
  const uUsed = parseInt(cache.get(uKey) || '0', 10) || 0;
  if (!isAdminSession && uUsed >= effectiveUserCap) {
    return {
      ok: false, trialExhausted: isFreeTrial,
      error: isFreeTrial
        ? 'Your free trial questions are used! Unlock a ₹25 Day Pass or ₹49 Pro Pass to scan unlimited documents.'
        : 'Daily SUBHA AI quota reached. Resets at midnight IST.'
    };
  }

  let imgB64 = String(p.imageBase64 || '').trim();
  const mimeType = String(p.mimeType || 'image/jpeg').trim();
  if (imgB64.indexOf('base64,') >= 0) imgB64 = imgB64.split('base64,')[1];
  if (!imgB64 || imgB64.length < 200) return { ok: false, error: 'Please select a clear photo of your document.' };
  if (imgB64.length > 2600000) return { ok: false, error: 'Image is too large — please upload a smaller/cropped photo.' };

  const docType = String(p.docType || 'Auto-Detect WBSSC Document').slice(0, 60);
  const zoneHint = String(p.zone || '').slice(0, 50);
  const langPref = String(p.lang || 'bn').slice(0, 10);

  const sysPrompt =
    'You are SUBHA AI (v9.0 WBSSC 2nd SLST 2025 Document Verification Inspector). Inspect the uploaded document photo carefully against OFFICIAL WBSSC Memo 2098 & Dec 2026 verification rules:\n' +
    '1. General documents (degree, marksheets, training): Must be issued on or before 21.07.2025 (unless specified).\n' +
    '2. EWS Certificate (2025-26): Must be issued between 01.04.2025 and 12.08.2025.\n' +
    '3. OBC-NCL Certificate: Must conform to 945-BCW (18.05.2026) / 1037-BCW (29.05.2026), issued on or after 18.05.2026, with valid NCL status.\n' +
    '4. B.Ed. NCTE / College Affiliation: Out-of-state / private B.Ed. must prove recognition during exact session of study. Barasat also asks for College Leaving/Bonafide; Burdwan (Eastern) accepts University Affiliation Continuation Letter; Bankura (Western) gives a 10-day written undertaking (muchleka) till 20 Dec without cancelling interview.\n' +
    '5. 04.12.2026 Advisory: Sworn Affidavit for Indian Citizenship & No Court Conviction.\n' +
    '6. PRIVACY RULE: NEVER print, echo, or transcribe any 12-digit Aadhaar number if visible in the photo — write "[Aadhaar Redacted]" instead.\n' +
    'FORMAT: Reply in clear ' + (langPref === 'en' ? 'English' : 'Bengali (বাংলা) with clear headings') + ':\n' +
    '### 📋 নথি শনাক্তকরণ (Detected Document & Key Dates)\n' +
    '### ✅ যা ঠিক আছে (Verified OK)\n' +
    '### ⚠️ সম্ভাব্য ঝুঁকি ও করণীয় (Risks / Mismatches / Action Needed)\n' +
    '### 🛡️ চূড়ান্ত ভেরিফিকেশন রায় (PASS / NEEDS ATTENTION / CARRY BACKUP)';

  const userText = 'Document Type Selected: ' + docType + (zoneHint ? (' | Candidate Zone: ' + zoneHint) : '') +
    '\nPlease inspect the issue date, validity window, authority signature/stamp, name/DOB clarity, and tell me if this is safe for WBSSC 2nd SLST 2025 verification.';

  const res = callGeminiVisionRest_(cfg.apiKey, cfg.model, sysPrompt, userText, imgB64, mimeType, 1100);
  if (!res.ok) return { ok: false, error: 'Vision check error: ' + res.error };

  incrementGlobalAiUsage_(cfg.today);
  try { if (!isAdminSession) cache.put(uKey, String(uUsed + 1), 21600); } catch (e) {}

  return {
    ok: true,
    model: res.model,
    text: res.text,
    remainingToday: isAdminSession ? 999 : Math.max(0, effectiveUserCap - (uUsed + 1)),
    elapsedMs: Date.now() - tStart
  };
}

function generatePersonalVivaCheatSheetAI(payload) {
  const tStart = Date.now();
  const p = payload || {};
  const devId = String(p.deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'anon';
  const access = assertAiAccessAllowed_(p.adminPass, p.aiPass, devId);
  const cfg = access.cfg;
  const isAdminSession = access.accessRole === 'admin';
  const isFreeTrial = access.accessRole === 'free_trial';
  const passInfo = access.passInfo;

  if (!cfg.hasKey || !cfg.enabled) return { ok: false, error: 'Online Gemini AI is currently disabled.' };

  const cache = CacheService.getScriptCache();
  const dayCompact = cfg.today.replace(/-/g, '');
  const quotaScopeId = passInfo ? ('PASS_' + passInfo.code) : devId;
  const effectiveUserCap = isFreeTrial ? cfg.freeTrialCount : (passInfo ? (Number(passInfo.dailyLimit) || 25) : cfg.userDailyLimit);
  const uKey = isFreeTrial ? ('AI_TRIAL_' + dayCompact + '_' + devId) : ('AI_USR_' + dayCompact + '_' + quotaScopeId);
  const uUsed = parseInt(cache.get(uKey) || '0', 10) || 0;
  if (!isAdminSession && uUsed >= effectiveUserCap) {
    return {
      ok: false, trialExhausted: isFreeTrial,
      error: isFreeTrial ? 'Free trial limit reached — unlock a ₹25/₹49 Pro Pass to generate custom Viva Cheat-Sheets!' : 'Daily AI quota reached.'
    };
  }

  const candName = String(p.name || 'Candidate').slice(0, 60);
  const subject  = String(p.subject || 'Physical Science (IX-X)').slice(0, 60);
  const district = String(p.homeDistrict || 'West Bengal').slice(0, 45);
  const zone     = String(p.zone || '').slice(0, 50);
  const specPap  = String(p.specialPaper || '').slice(0, 60);
  const demoTop  = String(p.demoTopic || '').slice(0, 80);
  const expType  = String(p.expType || 'Fresher').slice(0, 40);

  const sysPrompt =
    'You are SUBHA AI (v9.0 WBSSC 2nd SLST 2025 Interview Coach). Create a crisp, print-ready 16-question Personal Viva Cheat-Sheet in natural Bengali (বাংলা, keeping standard English scientific/subject terms where needed) modeled on real Dec 8–12 2026 WBSSC regional boards.\n' +
    'Include EXACTLY 4 numbered sections:\n' +
    '1. ডেমো ও মূল বিষয় (5 Q&As) — sharp counter-questions from the demo topic & core IX-X/XI-XII syllabus\n' +
    '2. নিজ জেলা ও স্পেশাল পেপার (4 Q&As) — 2 major rivers, historical/geographical landmark, notable writer/scientist from the candidate\'s Home District, plus Special Paper depth\n' +
    '3. B.Ed. মেথড ও ট্র্যাপ প্রশ্ন (4 Q&As) — Inductive/Deductive method, Schema, Cognitive Development, classroom handling, and Fresher vs In-Service trap\n' +
    '4. ডিসেম্বর ২০২৬ পশ্চিমবঙ্গ সরকারি প্রকল্প (3 Q&As) — MUST use updated Dec 2026 names: Sarathi, Kanyaratna, Annapurna Yojana, Bhagini Nivedita (₹50,000), Rishi Bankim Jeevan Preparation (₹30,000), BHARSHA.\n' +
    'Keep each answer crisp (2–3 lines, speaking style starting with "স্যার/ম্যাডাম...").';

  const userPrompt =
    'Candidate: ' + candName + ' | Subject: ' + subject + ' | Home District: ' + district +
    (zone ? (' | Zone: ' + zone) : '') +
    (specPap ? (' | Special Paper: ' + specPap) : '') +
    (demoTop ? (' | Prepared Demo Topic: ' + demoTop) : '') +
    ' | Experience: ' + expType;

  const res = callGeminiRest_(cfg.apiKey, cfg.model, sysPrompt, userPrompt, 2400);
  if (!res.ok) return { ok: false, error: res.error };

  incrementGlobalAiUsage_(cfg.today);
  try { if (!isAdminSession) cache.put(uKey, String(uUsed + 1), 21600); } catch (e) {}

  return {
    ok: true,
    model: res.model,
    meta: { name: candName, subject: subject, district: district, zone: zone, specialPaper: specPap, demoTopic: demoTop, generatedAt: Utilities.formatDate(new Date(), Session.getScriptTimeZone() || 'Asia/Kolkata', 'dd MMM yyyy, hh:mm a') },
    text: res.text,
    remainingToday: isAdminSession ? 999 : Math.max(0, effectiveUserCap - (uUsed + 1)),
    elapsedMs: Date.now() - tStart
  };
}

function adminParseRawInterviewAI(passcode, rawText) {
  verifyAdminPasscode_(passcode);
  const raw = String(rawText || '').trim().slice(0, 6000);
  if (raw.length < 20) throw new Error('Paste at least 20 characters of raw WhatsApp / YouTube interview report text.');

  const cfg = getAiConfigInternal_();
  if (!cfg.hasKey || !cfg.enabled) throw new Error('Enable Cloud Gemini AI key first to auto-parse raw reports.');

  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const todayIso = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');

  const sysPrompt =
    'You convert messy raw WBSSC 2nd SLST 2025 interview candidate reports (Bengali/English/Banglish WhatsApp or YouTube logs) into ONE clean, realistic Bengali JSON object matching the portal schema.\n' +
    'Return ONLY raw valid JSON (no markdown fences) with EXACT keys:\n' +
    '{"Date":"YYYY-MM-DD (default ' + todayIso + ')","Level":"IX-X or XI-XII","Subject":"Bengali / Life Science / Physical Science / Mathematics / English / History / Geography / Hindi / Nepali","Zone":"Southern Zone (Kolkata) / Western Zone (Bankura) / South-Eastern Zone (Barasat) / Eastern Zone (Burdwan) / Northern Zone (Malda)","Board_Info":"short Bengali panel summary","Demo_Topic":"short Bengali topic","Own_Demo_Allowed":"Yes / Mostly Yes / No","Demo_Duration":"e.g. ৩–৪ মিনিট","Total_Duration":"e.g. ৮–১০ মিনিট","Verification_Notes":"clear realistic Bengali verification notes","Questions_Asked":"pipe-separated ( | ) categorized Bengali verbatim questions","Board_Behavior":"1 concise Bengali sentence","Source_Title":"source credit or Candidate Report"}';

  const res = callGeminiRest_(cfg.apiKey, cfg.model, sysPrompt, 'RAW REPORT:\n' + raw, 1400);
  if (!res.ok) throw new Error('AI Parse failed: ' + res.error);

  let cleaned = String(res.text || '').trim().replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();
  const sIdx = cleaned.indexOf('{');
  const eIdx = cleaned.lastIndexOf('}');
  if (sIdx >= 0 && eIdx > sIdx) cleaned = cleaned.slice(sIdx, eIdx + 1);
  let parsed;
  try { parsed = JSON.parse(cleaned); } catch (pe) {
    throw new Error('Could not parse structured JSON from AI output. Try pasting a cleaner excerpt.');
  }
  return { ok: true, model: res.model, entry: parsed };
}

function adminSaveParsedInterview(passcode, entryObj) {
  verifyAdminPasscode_(passcode);
  const e = entryObj || {};
  const ss = getSpreadsheet_();
  const initRes = initializeInterviewExperiencesSheet_(ss);
  const sh = initRes.sheet;
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const todayIso = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');

  const nextNum = Math.max(13, sh.getLastRow() + 1);
  const newId = 'IX-' + String(nextNum).padStart(3, '0');
  const row = [
    newId,
    String(e.Date || todayIso).trim().slice(0, 15),
    String(e.Level || 'IX-X').trim().slice(0, 12),
    String(e.Subject || 'Bengali').trim().slice(0, 50),
    String(e.Zone || 'Southern Zone (Kolkata)').trim().slice(0, 60),
    String(e.Board_Info || 'আন্তরিক প্যানেল').trim().slice(0, 140),
    String(e.Demo_Topic || 'নিজ পছন্দের টপিক').trim().slice(0, 140),
    String(e.Own_Demo_Allowed || 'Yes').trim().slice(0, 40),
    String(e.Demo_Duration || '৩–৪ মিনিট').trim().slice(0, 60),
    String(e.Total_Duration || '৮–১০ মিনিট').trim().slice(0, 60),
    String(e.Verification_Notes || 'স্বাভাবিক ভেরিফিকেশন।').trim().slice(0, 900),
    String(e.Questions_Asked || '').trim().slice(0, 2400),
    String(e.Board_Behavior || 'সহযোগিতাপূর্ণ ও আন্তরিক।').trim().slice(0, 250),
    String(e.Source_Title || 'WBSSC Candidate Report (AI Structured)').trim().slice(0, 120),
    String(e.Source_URL || 'https://westbengalssc.com').trim().slice(0, 180),
    'LIVE'
  ];
  sh.appendRow(row);
  SpreadsheetApp.flush();
  bumpAuxCacheEpoch_();
  return {
    ok: true,
    id: newId,
    message: 'Published LIVE report ' + newId + ' to Interview_Experiences & refreshed portal cache! ✅',
    interviewExpStats: readAdminInterviewExpStats_(ss),
    liveExperiences: readInterviewExperiences_(ss, true)
  };
}

function adminGenerateDailyPromoPostAI(passcode, customNoteOpt) {
  verifyAdminPasscode_(passcode);
  const ss = getSpreadsheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const todayStr = Utilities.formatDate(new Date(), tz, 'dd MMM yyyy');
  const props = PropertiesService.getScriptProperties();
  const totalViews = Number(props.getProperty('TOTAL_VIEWS') || 0);
  const proCnt = getActiveProUsersCount_(ss);
  const exps = readInterviewExperiences_(ss, true).slice(0, 4);
  const expSummary = exps.map(function(x) { return x.Date + ' ' + x.Zone + ' (' + x.Subject + '): ' + x.Demo_Topic; }).join('; ');
  const customNote = String(customNoteOpt || '').trim().slice(0, 300);

  const apkLink = 'https://github.com/subhajitdas722/slst-2025-android-app/releases/download/v2.1/SLST-2025-Portal-v13.37.0-vc325-Signed.apk';
  const webLink = 'https://tinyurl.com/slst2025phy';

  const cfg = getAiConfigInternal_();
  if (cfg.hasKey && cfg.enabled) {
    const sysPrompt =
      'You are writing a high-converting, trustworthy, crisp daily Bengali (বাংলা) WhatsApp & Facebook broadcast post for the WBSSC 2nd SLST 2025 Result & Counselling Intelligence Portal.\n' +
      'Rules:\n' +
      '- Use clean emojis, scannable bullet points, and urgent helpful tone (NO spammy clickbait).\n' +
      '- Mention today\'s date (' + todayStr + '), upcoming 16 Dec XI-XII Phase-1 Counselling (Memo 2337, DK-7/2 Salt Lake, 3,460 schools) & IX-X Round-2 Interviews (16 Dec – 6 Feb 2027).\n' +
      '- Highlight SUBHA AI v9.0 (2 free trial questions: Auto-Zone Rank Ahead, Exact /20 Interview Target, Photo Doc Checker) + 21 Animated Mock Demos + 12 Real Board Reports.\n' +
      '- MUST include BOTH exact links clearly:\n' +
      '  🌐 Web Portal: ' + webLink + '\n' +
      '  📲 Official Android App (.APK): ' + apkLink + '\n' +
      '- Keep total length 12–16 compact lines so WhatsApp displays it cleanly without truncation.';

    const userPrompt =
      'Live Stats: ' + totalViews + ' total views, ' + proCnt + ' verified Pro teachers.\n' +
      'Latest Verified Board Reports: ' + expSummary + '\n' +
      (customNote ? ('Special Highlight Today: ' + customNote) : '');

    const res = callGeminiRest_(cfg.apiKey, cfg.model, sysPrompt, userPrompt, 900);
    if (res.ok && res.text) {
      return { ok: true, source: 'gemini', model: res.model, post: res.text.trim() };
    }
  }

  const fallbackPost =
    '📢 *WBSSC 2nd SLST 2025 — আজকের জরুরি আপডেট (' + todayStr + ')*\n\n' +
    '⏳ *১৬ ডিসেম্বর* থেকে শুরু হচ্ছে XI–XII Phase-1 কাউন্সেলিং (Salt Lake DK-7/2) ও IX–X রাউন্ড-২ ইন্টারভিউ!\n\n' +
    '✅ আমাদের ফ্রি পোর্টাল ও Android অ্যাপে এখন যা যা পাচ্ছেন:\n' +
    '• 🧭 *Auto-Zone Rank:* আপনার জোনে আপনার আগে ঠিক কতজন আছেন এক ক্লিকে দেখুন\n' +
    '• 🎯 *ইন্টারভিউ টার্গেট (/২০):* প্যানেল পেতে কত নম্বর লাগবে (মডারেট / রিয়ালিস্টিক / হাই বোর্ড)\n' +
    '• ✨ *SUBHA AI v9.0 (২টি প্রশ্ন একদম ফ্রি):* নিজের র‍্যাঙ্ক, স্কুল চয়েস ও ডকুমেন্ট ফটো চেক করুন!\n' +
    '• 🎬 *২১টি অ্যানিমেটেড ডেমো ক্লাস* + ১২টি আসল বোর্ডের অভিজ্ঞতা + ৬০+ বাংলা প্রশ্নোত্তর\n' +
    (customNote ? ('• 🔥 *বিশেষ আপডেট:* ' + customNote + '\n') : '') +
    '\n🌐 *ওয়েব পোর্টাল:* ' + webLink + '\n' +
    '📲 *নতুন Android App v2.0 (.APK — আগের পুরনো অ্যাপ UNINSTALL করে ইনস্টল করুন):* ' + apkLink + '\n' +
    '_(সব বন্ধু ও SLST গ্রুপে শেয়ার করে সবাইকে সাহায্য করুন!)_';
  return { ok: true, source: 'local', post: fallbackPost };
}

function adminClusterQueriesFaqAI(passcode) {
  verifyAdminPasscode_(passcode);
  const ss = getSpreadsheet_();
  const allQ = readCandidateQueries_(ss, false);
  if (!allQ.length) {
    return { ok: true, totalQueries: 0, faqs: [], message: 'No candidate queries submitted yet in Candidate_Queries.' };
  }
  const cfg = getAiConfigInternal_();
  if (!cfg.hasKey || !cfg.enabled) throw new Error('Enable Cloud Gemini AI key first to cluster FAQs.');

  const digest = allQ.slice(0, 60).map(function(q, i) {
    return (i + 1) + '. [' + q.level + ' · ' + (q.subject || 'Gen') + ' · ' + (q.zone || '') + '] ' + q.question.slice(0, 160);
  }).join('\n');

  const sysPrompt =
    'You analyze candidate questions submitted to the WBSSC 2nd SLST 2025 Portal (`Candidate_Queries`) and cluster the TOP 3 to 5 most repeated doubts into crisp pinned Bengali FAQs.\n' +
    'Ground answers strictly in official WBSSC Dec 2026 rules (Memo 2098 dates, B.Ed. NCTE/Bonafide/10-day Bankura muchleka, 04.12.2026 Citizenship Affidavit, Memo 2337 Phase-1 16-28 Dec, Memo 2342 Round-2 16 Dec–6 Feb, Portal Zone Rank via Roll Digit 1).\n' +
    'Return ONLY raw valid JSON array (no markdown fences): [{"topic":"short Bengali title","count":3,"questionBn":"representative Bengali FAQ question","answerBn":"crisp 3-4 line accurate Bengali answer"}]';

  const res = callGeminiRest_(cfg.apiKey, cfg.model, sysPrompt, 'CANDIDATE QUERIES (' + allQ.length + ' total):\n' + digest, 1600);
  if (!res.ok) throw new Error('FAQ clustering failed: ' + res.error);

  let cleaned = String(res.text || '').trim().replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();
  const sIdx = cleaned.indexOf('[');
  const eIdx = cleaned.lastIndexOf(']');
  if (sIdx >= 0 && eIdx > sIdx) cleaned = cleaned.slice(sIdx, eIdx + 1);
  let faqs = [];
  try { faqs = JSON.parse(cleaned); } catch (pe) {
    throw new Error('Could not parse FAQ JSON from AI response.');
  }
  return { ok: true, model: res.model, totalQueries: allQ.length, faqs: Array.isArray(faqs) ? faqs.slice(0, 5) : [] };
}

function adminPublishFaqNotice(passcode, faqObj) {
  verifyAdminPasscode_(passcode);
  const f = faqObj || {};
  const title = String(f.topic || f.questionBn || 'FAQ Update').trim().slice(0, 120);
  const summary = String(f.answerBn || '').trim().slice(0, 900);
  if (!summary) throw new Error('FAQ answer text is empty.');

  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName(ANNOUNCEMENTS_SHEET);
  if (!sh) {
    initializeCounsellingSheets_();
    sh = ss.getSheetByName(ANNOUNCEMENTS_SHEET);
  }
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const dtStr = Utilities.formatDate(new Date(), tz, 'dd MMM yyyy');
  sh.appendRow(['FAQ', dtStr, '❓ ' + title, 'ACTIVE', summary, 'https://westbengalssc.com', 'YES']);
  SpreadsheetApp.flush();
  bumpAuxCacheEpoch_();
  return { ok: true, message: 'Pinned FAQ "' + title + '" to Live Notices & refreshed cache! 📌' };
}


// ============================================================================
// v9.4.1 — WBSSC 1st SLST (NON-TEACHING STAFF) 2025: 38,374 OFFICIAL ROWS & 244 CUTOFFS
// ============================================================================
const NTS_GROUP_C_SHEET_ = 'Group_C_Clerk_NTS';
const NTS_GROUP_D_SHEET_ = 'Group_D_NTS';
const NTS_HEADERS_ = [
  'SL_No', 'Roll_No', 'Name', 'DOB', 'Medium', 'Region', 'Candidate_Category',
  'Candidate_Gender', 'Vacancy_Category', 'Vacancy_Gender', 'Written_OMR',
  'Academic', 'Experience', 'Total_Pre_Interview', 'Section_Cutoff',
  'Vacancies', 'PDF_Page', 'Official_Rank'
];

// [post('C'|'D'), reg, med, vcat, vgen, vac, called, cutoff, maxScore, tiedAtCut, expCnt]
const NTS_ALL_244_CUTOFFS_ = [["C","Eastern","Bengali","GEN","MALE/FEMALE",290,889,68,74,584,155],["C","Eastern","Bengali","GEN","FEMALE",63,252,67,67,252,6],["C","Eastern","Bengali","SC","MALE/FEMALE",118,427,66,67,285,33],["C","Eastern","Bengali","SC","FEMALE",25,88,65,65,88,1],["C","Eastern","Bengali","ST","MALE/FEMALE",33,71,64,67,34,2],["C","Eastern","Bengali","ST","FEMALE",8,17,62,63,10,0],["C","Eastern","Bengali","EWS","MALE/FEMALE",56,125,66,67,86,0],["C","Eastern","Bengali","EWS","FEMALE",12,50,64,65,28,0],["C","Eastern","Bengali","OBC","MALE/FEMALE",39,130,67,67,130,0],["C","Eastern","Bengali","OBC","FEMALE",8,66,66,66,66,1],["C","Eastern","Bengali","PH","MALE/FEMALE",17,39,65,67,19,0],["C","Eastern","Bengali","PH","FEMALE",4,14,62,64,9,0],["C","Eastern","Bengali","SC(PH)","MALE/FEMALE",6,14,60,64,6,0],["C","Eastern","Bengali","SC(PH)","FEMALE",1,3,58,58,3,0],["C","Eastern","Hindi","GEN","MALE/FEMALE",11,69,66,71,48,5],["C","Eastern","Hindi","GEN","FEMALE",3,12,65,65,12,0],["C","Eastern","Hindi","SC","MALE/FEMALE",6,23,64,65,15,1],["C","Eastern","Hindi","SC","FEMALE",1,5,63,63,5,0],["C","Eastern","Hindi","ST","MALE/FEMALE",2,5,63,64,3,0],["C","Eastern","Hindi","EWS","MALE/FEMALE",3,6,63,65,1,0],["C","Eastern","Hindi","EWS","FEMALE",1,2,59,62,1,0],["C","Eastern","Hindi","OBC","MALE/FEMALE",2,4,65,65,4,0],["C","Eastern","Hindi","PH","MALE/FEMALE",1,2,61,62,1,0],["C","Eastern","Urdu","GEN","MALE/FEMALE",4,8,67,69,3,1],["C","Eastern","Urdu","SC","MALE/FEMALE",1,3,36,55,2,0],["C","Eastern","Urdu","EWS","MALE/FEMALE",1,2,54,55,1,0],["C","Northern","Bengali","GEN","MALE/FEMALE",263,1247,68,75,812,104],["C","Northern","Bengali","GEN","FEMALE",47,216,67,67,216,3],["C","Northern","Bengali","SC","MALE/FEMALE",106,428,67,67,428,8],["C","Northern","Bengali","SC","FEMALE",19,98,66,66,98,0],["C","Northern","Bengali","ST","MALE/FEMALE",30,73,64,67,31,7],["C","Northern","Bengali","ST","FEMALE",5,15,63,63,15,0],["C","Northern","Bengali","EWS","MALE/FEMALE",50,153,65,67,70,0],["C","Northern","Bengali","EWS","FEMALE",9,29,62,64,13,0],["C","Northern","Bengali","OBC","MALE/FEMALE",35,373,67,67,373,4],["C","Northern","Bengali","OBC","FEMALE",7,77,66,66,77,0],["C","Northern","Bengali","PH","MALE/FEMALE",15,44,66,67,32,0],["C","Northern","Bengali","PH","FEMALE",3,15,63,65,10,0],["C","Northern","Bengali","SC(PH)","MALE/FEMALE",5,11,64,65,9,0],["C","Northern","Bengali","SC(PH)","FEMALE",1,2,61,62,1,0],["C","Northern","Hindi","GEN","MALE/FEMALE",6,18,67,72,11,5],["C","Northern","Hindi","GEN","FEMALE",1,2,66,66,2,0],["C","Northern","Hindi","SC","MALE/FEMALE",2,7,65,65,7,0],["C","Northern","Hindi","ST","MALE/FEMALE",1,2,65,65,2,0],["C","Northern","Hindi","EWS","MALE/FEMALE",1,2,62,65,1,0],["C","Northern","Hindi","OBC","MALE/FEMALE",1,4,65,66,3,0],["C","Northern","Hindi","OBC","FEMALE",1,3,63,64,2,0],["C","Northern","Nepali","GEN","MALE/FEMALE",2,6,67,71,4,2],["C","Northern","Nepali","SC","MALE/FEMALE",2,6,64,66,3,1],["C","Northern","Nepali","OBC","MALE/FEMALE",1,2,64,65,1,0],["C","Northern","Nepali","PH","MALE/FEMALE",1,2,48,61,1,0],["C","South Eastern","Bengali","GEN","MALE/FEMALE",180,736,68,75,449,98],["C","South Eastern","Bengali","GEN","FEMALE",47,265,67,67,265,2],["C","South Eastern","Bengali","SC","MALE/FEMALE",73,194,67,67,194,4],["C","South Eastern","Bengali","SC","FEMALE",19,121,66,66,121,3],["C","South Eastern","Bengali","ST","MALE/FEMALE",21,46,63,67,17,0],["C","South Eastern","Bengali","ST","FEMALE",5,16,61,62,10,1],["C","South Eastern","Bengali","EWS","MALE/FEMALE",34,102,65,67,41,0],["C","South Eastern","Bengali","EWS","FEMALE",9,18,63,64,10,0],["C","South Eastern","Bengali","OBC","MALE/FEMALE",24,163,67,67,163,2],["C","South Eastern","Bengali","OBC","FEMALE",6,75,66,66,75,0],["C","South Eastern","Bengali","PH","MALE/FEMALE",10,23,65,67,8,0],["C","South Eastern","Bengali","PH","FEMALE",3,11,63,64,7,0],["C","South Eastern","Bengali","SC(PH)","MALE/FEMALE",3,10,63,64,5,0],["C","South Eastern","Bengali","SC(PH)","FEMALE",1,2,61,61,2,0],["C","South Eastern","Hindi","GEN","MALE/FEMALE",2,5,68,71,4,2],["C","South Eastern","Hindi","SC","MALE/FEMALE",1,3,67,67,3,1],["C","South Eastern","Hindi","ST","FEMALE",1,2,64,64,2,0],["C","South Eastern","Hindi","EWS","MALE/FEMALE",1,2,51,54,1,0],["C","South Eastern","Hindi","OBC","MALE/FEMALE",1,2,66,66,2,0],["C","South Eastern","Telugu","GEN","MALE/FEMALE",1,3,64,70,2,1],["C","South Eastern","Urdu","GEN","MALE/FEMALE",1,2,67,69,1,1],["C","Southern","Bengali","GEN","MALE/FEMALE",192,422,68,74,298,59],["C","Southern","Bengali","GEN","FEMALE",50,177,67,67,177,0],["C","Southern","Bengali","SC","MALE/FEMALE",77,381,66,67,277,10],["C","Southern","Bengali","SC","FEMALE",20,84,65,65,84,0],["C","Southern","Bengali","ST","MALE/FEMALE",22,57,62,67,20,6],["C","Southern","Bengali","ST","FEMALE",6,15,60,61,9,0],["C","Southern","Bengali","EWS","MALE/FEMALE",37,84,66,67,58,0],["C","Southern","Bengali","EWS","FEMALE",9,37,64,65,21,0],["C","Southern","Bengali","OBC","MALE/FEMALE",26,122,66,67,84,0],["C","Southern","Bengali","OBC","FEMALE",6,34,65,65,34,0],["C","Southern","Bengali","PH","MALE/FEMALE",11,27,63,67,11,0],["C","Southern","Bengali","PH","FEMALE",3,6,60,62,1,0],["C","Southern","Bengali","SC(PH)","MALE/FEMALE",4,9,58,62,2,0],["C","Southern","Bengali","SC(PH)","FEMALE",1,2,55,57,1,0],["C","Southern","Hindi","GEN","MALE/FEMALE",9,32,66,71,21,1],["C","Southern","Hindi","GEN","FEMALE",2,6,65,65,6,1],["C","Southern","Hindi","SC","MALE/FEMALE",4,15,63,65,8,1],["C","Southern","Hindi","SC","FEMALE",1,2,62,62,2,0],["C","Southern","Hindi","ST","MALE/FEMALE",1,4,64,65,3,0],["C","Southern","Hindi","EWS","MALE/FEMALE",2,6,61,63,3,0],["C","Southern","Hindi","EWS","FEMALE",1,2,55,56,1,0],["C","Southern","Hindi","OBC","MALE/FEMALE",1,2,65,65,2,0],["C","Southern","Hindi","PH","MALE/FEMALE",1,2,59,61,1,0],["C","Southern","Urdu","GEN","MALE/FEMALE",1,7,67,67,7,0],["C","Southern","Urdu","GEN","FEMALE",1,9,65,66,8,1],["C","Southern","Urdu","SC","MALE/FEMALE",1,1,29,29,1,1],["C","Southern","Urdu","EWS","FEMALE",1,1,62,62,1,0],["C","Western","Bengali","GEN","MALE/FEMALE",327,1151,68,74,763,159],["C","Western","Bengali","GEN","FEMALE",45,246,67,67,246,0],["C","Western","Bengali","SC","MALE/FEMALE",132,460,66,67,284,32],["C","Western","Bengali","SC","FEMALE",18,59,65,65,59,0],["C","Western","Bengali","ST","MALE/FEMALE",38,151,64,67,77,4],["C","Western","Bengali","ST","FEMALE",5,13,63,63,13,0],["C","Western","Bengali","EWS","MALE/FEMALE",63,203,67,67,203,0],["C","Western","Bengali","EWS","FEMALE",9,45,66,66,45,0],["C","Western","Bengali","OBC","MALE/FEMALE",44,304,67,67,304,1],["C","Western","Bengali","OBC","FEMALE",6,86,66,66,86,0],["C","Western","Bengali","PH","MALE/FEMALE",19,57,65,67,31,0],["C","Western","Bengali","PH","FEMALE",2,8,63,64,6,0],["C","Western","Bengali","SC(PH)","MALE/FEMALE",6,14,61,64,5,1],["C","Western","Bengali","SC(PH)","FEMALE",1,2,60,60,2,0],["C","Western","English","GEN","MALE/FEMALE",1,3,69,69,3,0],["C","Western","Hindi","GEN","MALE/FEMALE",2,7,66,72,4,1],["C","Western","Hindi","SC","MALE/FEMALE",1,2,62,63,1,0],["C","Western","Hindi","SC","FEMALE",1,2,58,60,1,0],["D","Eastern","Bengali","GEN","MALE/FEMALE",383,1112,40,45,896,249],["D","Eastern","Bengali","GEN","FEMALE",110,419,39,39,419,5],["D","Eastern","Bengali","SC","MALE/FEMALE",154,359,39,39,359,17],["D","Eastern","Bengali","SC","FEMALE",44,144,38,38,144,2],["D","Eastern","Bengali","ST","MALE/FEMALE",45,93,38,39,69,4],["D","Eastern","Bengali","ST","FEMALE",13,52,36,37,29,1],["D","Eastern","Bengali","EWS","MALE/FEMALE",74,234,37,39,97,0],["D","Eastern","Bengali","EWS","FEMALE",21,56,35,36,23,0],["D","Eastern","Bengali","OBC","MALE/FEMALE",51,254,39,39,254,0],["D","Eastern","Bengali","OBC","FEMALE",15,108,38,38,108,0],["D","Eastern","Bengali","PH","MALE/FEMALE",22,48,38,39,34,0],["D","Eastern","Bengali","PH","FEMALE",6,19,36,37,9,1],["D","Eastern","Bengali","SC(PH)","MALE/FEMALE",7,22,35,37,10,0],["D","Eastern","Bengali","SC(PH)","FEMALE",2,5,33,34,4,0],["D","Eastern","Hindi","GEN","MALE/FEMALE",20,90,38,44,55,6],["D","Eastern","Hindi","GEN","FEMALE",2,19,37,37,19,0],["D","Eastern","Hindi","SC","MALE/FEMALE",8,40,36,37,26,0],["D","Eastern","Hindi","ST","MALE/FEMALE",2,5,35,37,3,1],["D","Eastern","Hindi","EWS","MALE/FEMALE",3,6,35,37,1,0],["D","Eastern","Hindi","OBC","MALE/FEMALE",3,7,37,37,7,0],["D","Eastern","Hindi","OBC","FEMALE",1,4,35,36,3,0],["D","Eastern","Hindi","PH","MALE/FEMALE",1,2,37,37,2,0],["D","Eastern","Hindi","SC(PH)","MALE/FEMALE",1,2,28,34,1,0],["D","Eastern","Urdu","GEN","MALE/FEMALE",2,5,38,39,4,0],["D","Eastern","Urdu","SC","MALE/FEMALE",2,2,29,29,2,0],["D","Eastern","Urdu","EWS","MALE/FEMALE",1,1,33,33,1,0],["D","Eastern","Urdu","OBC","MALE/FEMALE",1,4,36,36,4,0],["D","Northern","Bengali","GEN","MALE/FEMALE",661,5528,40,45,5277,289],["D","Northern","Bengali","GEN","FEMALE",146,1108,39,39,1108,12],["D","Northern","Bengali","SC","MALE/FEMALE",267,1920,39,39,1920,12],["D","Northern","Bengali","SC","FEMALE",59,562,38,38,562,3],["D","Northern","Bengali","ST","MALE/FEMALE",76,195,38,39,134,5],["D","Northern","Bengali","ST","FEMALE",16,48,37,37,48,0],["D","Northern","Bengali","EWS","MALE/FEMALE",127,333,37,39,138,0],["D","Northern","Bengali","EWS","FEMALE",28,73,33,36,18,0],["D","Northern","Bengali","OBC","MALE/FEMALE",89,1187,39,39,1187,2],["D","Northern","Bengali","OBC","FEMALE",20,302,38,38,302,0],["D","Northern","Bengali","PH","MALE/FEMALE",38,148,38,39,78,0],["D","Northern","Bengali","PH","FEMALE",9,43,36,37,27,0],["D","Northern","Bengali","SC(PH)","MALE/FEMALE",13,32,36,37,16,0],["D","Northern","Bengali","SC(PH)","FEMALE",3,6,34,35,1,0],["D","Northern","Hindi","GEN","MALE/FEMALE",18,40,39,44,23,10],["D","Northern","Hindi","GEN","FEMALE",2,17,37,38,14,0],["D","Northern","Hindi","SC","MALE/FEMALE",8,16,38,38,16,0],["D","Northern","Hindi","SC","FEMALE",1,4,36,36,4,0],["D","Northern","Hindi","ST","MALE/FEMALE",2,4,38,38,4,0],["D","Northern","Hindi","EWS","MALE/FEMALE",4,9,31,36,4,0],["D","Northern","Hindi","EWS","FEMALE",1,1,15,15,1,0],["D","Northern","Hindi","OBC","MALE/FEMALE",3,7,37,38,3,0],["D","Northern","Hindi","PH","MALE/FEMALE",1,3,35,37,2,0],["D","Northern","Nepali","GEN","MALE/FEMALE",5,21,37,40,13,3],["D","Northern","Nepali","SC","MALE/FEMALE",2,4,36,36,4,0],["D","Northern","Nepali","SC","FEMALE",1,3,33,34,2,0],["D","Northern","Nepali","OBC","MALE/FEMALE",1,3,35,36,2,0],["D","Northern","Nepali","PH","MALE/FEMALE",1,2,29,33,1,0],["D","Northern","Urdu","GEN","MALE/FEMALE",3,10,36,45,5,1],["D","Northern","Urdu","SC","MALE/FEMALE",1,2,21,26,1,0],["D","Northern","Urdu","EWS","MALE/FEMALE",1,1,30,30,1,0],["D","South Eastern","Bengali","GEN","MALE/FEMALE",193,1525,40,45,1441,96],["D","South Eastern","Bengali","GEN","FEMALE",69,535,39,39,535,7],["D","South Eastern","Bengali","SC","MALE/FEMALE",78,719,39,39,719,6],["D","South Eastern","Bengali","SC","FEMALE",28,340,38,38,340,2],["D","South Eastern","Bengali","ST","MALE/FEMALE",22,62,38,39,43,8],["D","South Eastern","Bengali","ST","FEMALE",8,23,37,37,23,1],["D","South Eastern","Bengali","EWS","MALE/FEMALE",37,101,38,39,59,0],["D","South Eastern","Bengali","EWS","FEMALE",13,46,35,37,21,0],["D","South Eastern","Bengali","OBC","MALE/FEMALE",26,378,39,39,378,0],["D","South Eastern","Bengali","OBC","FEMALE",9,163,38,38,163,0],["D","South Eastern","Bengali","PH","MALE/FEMALE",11,59,38,39,41,2],["D","South Eastern","Bengali","PH","FEMALE",4,8,37,37,8,0],["D","South Eastern","Bengali","SC(PH)","MALE/FEMALE",4,13,36,37,6,0],["D","South Eastern","Bengali","SC(PH)","FEMALE",1,2,34,35,1,0],["D","South Eastern","Hindi","GEN","MALE/FEMALE",11,34,38,40,15,1],["D","South Eastern","Hindi","GEN","FEMALE",1,6,37,37,6,0],["D","South Eastern","Hindi","SC","MALE/FEMALE",5,10,36,37,7,0],["D","South Eastern","Hindi","ST","MALE/FEMALE",2,4,37,37,4,0],["D","South Eastern","Hindi","EWS","MALE/FEMALE",2,4,22,37,1,0],["D","South Eastern","Hindi","OBC","MALE/FEMALE",1,4,37,37,4,0],["D","South Eastern","Hindi","PH","MALE/FEMALE",1,2,30,35,1,0],["D","South Eastern","Urdu","GEN","MALE/FEMALE",3,7,39,41,5,2],["D","South Eastern","Urdu","GEN","FEMALE",1,2,37,37,2,0],["D","South Eastern","Urdu","OBC","MALE/FEMALE",1,2,38,38,2,0],["D","Southern","Bengali","GEN","MALE/FEMALE",260,1134,39,45,774,87],["D","Southern","Bengali","GEN","FEMALE",75,386,38,38,386,0],["D","Southern","Bengali","SC","MALE/FEMALE",104,341,38,38,341,4],["D","Southern","Bengali","SC","FEMALE",31,139,37,37,139,0],["D","Southern","Bengali","ST","MALE/FEMALE",30,75,35,38,28,7],["D","Southern","Bengali","ST","FEMALE",9,21,33,34,11,2],["D","Southern","Bengali","EWS","MALE/FEMALE",50,145,37,38,85,0],["D","Southern","Bengali","EWS","FEMALE",15,54,35,36,30,1],["D","Southern","Bengali","OBC","MALE/FEMALE",35,94,38,38,94,0],["D","Southern","Bengali","OBC","FEMALE",10,37,37,37,37,0],["D","Southern","Bengali","PH","MALE/FEMALE",15,46,35,38,18,0],["D","Southern","Bengali","PH","FEMALE",4,14,32,34,7,0],["D","Southern","Bengali","SC(PH)","MALE/FEMALE",5,14,32,34,5,0],["D","Southern","Bengali","SC(PH)","FEMALE",1,3,27,27,3,0],["D","Southern","Hindi","GEN","MALE/FEMALE",13,29,38,43,16,5],["D","Southern","Hindi","GEN","FEMALE",3,10,37,37,10,0],["D","Southern","Hindi","SC","MALE/FEMALE",5,16,36,37,14,0],["D","Southern","Hindi","SC","FEMALE",2,7,33,35,4,0],["D","Southern","Hindi","ST","MALE/FEMALE",2,8,35,36,6,0],["D","Southern","Hindi","EWS","MALE/FEMALE",3,6,35,37,3,0],["D","Southern","Hindi","OBC","MALE/FEMALE",1,3,37,37,3,0],["D","Southern","Hindi","PH","MALE/FEMALE",1,2,34,35,1,0],["D","Southern","Urdu","GEN","MALE/FEMALE",1,2,38,39,1,0],["D","Southern","Urdu","GEN","FEMALE",2,11,35,37,8,0],["D","Southern","Urdu","OBC","FEMALE",1,8,32,34,7,0],["D","Southern","Urdu","PH","MALE/FEMALE",1,2,7,32,1,0],["D","Western","Bengali","GEN","MALE/FEMALE",733,1658,40,45,1435,266],["D","Western","Bengali","GEN","FEMALE",131,592,39,39,592,3],["D","Western","Bengali","SC","MALE/FEMALE",296,1465,38,39,921,28],["D","Western","Bengali","SC","FEMALE",53,222,37,37,222,1],["D","Western","Bengali","ST","MALE/FEMALE",85,258,38,39,183,15],["D","Western","Bengali","ST","FEMALE",15,58,37,37,58,1],["D","Western","Bengali","EWS","MALE/FEMALE",141,307,39,39,307,1],["D","Western","Bengali","EWS","FEMALE",25,73,38,38,73,0],["D","Western","Bengali","OBC","MALE/FEMALE",98,605,39,39,605,2],["D","Western","Bengali","OBC","FEMALE",17,177,38,38,177,0],["D","Western","Bengali","PH","MALE/FEMALE",43,147,37,39,68,1],["D","Western","Bengali","PH","FEMALE",8,32,35,36,21,0],["D","Western","Bengali","SC(PH)","MALE/FEMALE",14,31,35,36,16,0],["D","Western","Bengali","SC(PH)","FEMALE",3,8,29,33,4,0],["D","Western","Hindi","GEN","MALE/FEMALE",4,9,39,40,8,0],["D","Western","Hindi","SC","MALE/FEMALE",1,4,38,38,4,1],["D","Western","Hindi","EWS","MALE/FEMALE",1,2,35,38,1,0],["D","Western","Hindi","OBC","MALE/FEMALE",1,3,37,38,2,0],["D","Western","Urdu","GEN","MALE/FEMALE",1,2,34,35,1,0]];

const NTS_OFFICIAL_META_ = {
  examName: 'WBSSC 1st SLST (Non-Teaching Staff), 2025',
  resultDate: '05 Nov 2026',
  vacancyMemo: 'WBBSE Memo Admin/2384 dated 14.10.2026',
  totalVacanciesListed: 8464,
  totalShortlistedActual: 38374,
  crossPostOverlapBoth: 3003,
  dvInterviewDates: 'Schedule Awaited on westbengalssc.com',
  groupC: {
    post: 'Group C (Clerk)',
    memoNo: '2037/7052/CSSC/ESTT/2026 (05.11.2026)',
    examDate: '01 Mar 2026',
    vacanciesListed: 2983,
    actualShortlisted: 11321,
    effectiveRatio: '3.80x (due to 75.7% cutoff-tie bunching)',
    tiedAtCutoffCount: 8574,
    experienceHoldersCount: 732,
    sectionsCount: 117,
    pdfPages: 466,
    rollPrefixes: '108 / 208 / 308 / 408 / 508',
    meritStructure: '60 Written (OMR) + 10 Academic + 5 Experience = 75 Pre-Interview | + 10 Oral Interview + 15 Computer Typing & Proficiency = 100 Total',
    typingRule: 'English Typing >= 20 Net WPM over 10 minutes (Full Backspace allowed; Net WPM = Gross WPM - Errors/10)',
    salaryInHand: '₹26,405 – ₹29,955 / month (ROPA 2019 Pay Level 6)'
  },
  groupD: {
    post: 'Group D (Non-Teaching)',
    memoNo: '2036/7053/CSSC/ESTT/2026 (05.11.2026)',
    examDate: '08 Mar 2026',
    vacanciesListed: 5481,
    actualShortlisted: 27053,
    effectiveRatio: '4.94x (7.24x Northern · 7.63x South Eastern due to 88.9% cutoff-tie bunching)',
    tiedAtCutoffCount: 24054,
    experienceHoldersCount: 1173,
    sectionsCount: 127,
    pdfPages: 1015,
    rollPrefixes: '124 / 224 / 324 / 424 / 524',
    meritStructure: '40 Written (OMR) + 5 Experience = 45 Pre-Interview | + Oral Interview & Document Verification (NO Computer Typing Test)',
    typingRule: 'Not Applicable (No Typing Test for Group D)',
    salaryInHand: '~₹20,050 / month (ROPA 2019 Pay Level 1)'
  }
};

function adminInitNtsSheets(passcode) {
  verifyAdminPasscode_(passcode);
  const ss = getSpreadsheet_();
  const created = [];
  [NTS_GROUP_C_SHEET_, NTS_GROUP_D_SHEET_].forEach(function(nm) {
    let sh = ss.getSheetByName(nm);
    if (!sh) {
      sh = ss.insertSheet(nm);
      sh.appendRow(NTS_HEADERS_);
      sh.getRange(1, 1, 1, NTS_HEADERS_.length).setFontWeight('bold');
      try { sh.setFrozenRows(1); } catch (e) {}
      created.push(nm);
    }
  });
  return {
    ok: true,
    created: created,
    overview: getNtsOverview(),
    message: created.length
      ? ('Created NTS Sheet tabs: ' + created.join(', ') + '! Import GroupC_Clerk_11321.csv & GroupD_27053.csv into these tabs (File -> Import -> Replace current sheet) for instant 38,374-row live search!')
      : 'Both Group_C_Clerk_NTS & Group_D_NTS sheet tabs already exist and are ready!'
  };
}

function getNtsOverview() {
  const ss = getSpreadsheet_();
  const cSh = ss.getSheetByName(NTS_GROUP_C_SHEET_);
  const dSh = ss.getSheetByName(NTS_GROUP_D_SHEET_);
  const cRows = cSh ? Math.max(0, cSh.getLastRow() - 1) : 0;
  const dRows = dSh ? Math.max(0, dSh.getLastRow() - 1) : 0;
  return {
    ok: true,
    meta: NTS_OFFICIAL_META_,
    loadedCounts: {
      groupC: cRows,
      groupD: dRows,
      totalLoaded: cRows + dRows,
      hasLiveData: (cRows + dRows) > 0
    }
  };
}

function lookupNtsCutoffPools_(queryText, postFilter) {
  const low = String(queryText || '').toLowerCase();
  const wantPost = postFilter === 'GROUP_C' ? 'C' : (postFilter === 'GROUP_D' ? 'D' : '');
  const regKeys = ['south eastern', 'eastern', 'northern', 'southern', 'western'];
  const medKeys = ['bengali', 'hindi', 'urdu', 'nepali', 'telugu', 'english'];
  const catKeys = ['sc(ph)', 'st(ph)', 'obc', 'ews', 'gen', 'sc', 'st', 'ph'];

  let wantReg = '', wantMed = '', wantCat = '', wantGen = '';
  for (let i = 0; i < regKeys.length; i++) {
    if (low.indexOf(regKeys[i]) >= 0) { wantReg = regKeys[i]; break; }
  }
  for (let i = 0; i < medKeys.length; i++) {
    if (low.indexOf(medKeys[i]) >= 0) { wantMed = medKeys[i]; break; }
  }
  for (let i = 0; i < catKeys.length; i++) {
    if (new RegExp('\\b' + catKeys[i].replace(/[()]/g, '\\$&') + '\\b', 'i').test(low)) {
      wantCat = catKeys[i]; break;
    }
  }
  if (/\bfemale\b/i.test(low) && !/male\/female/i.test(low)) wantGen = 'female';

  return NTS_ALL_244_CUTOFFS_.filter(function(r) {
    if (wantPost && r[0] !== wantPost) return false;
    if (wantReg && r[1].toLowerCase() !== wantReg) return false;
    if (wantMed && r[2].toLowerCase() !== wantMed) return false;
    if (wantCat && r[3].toLowerCase() !== wantCat) return false;
    if (wantGen && r[4].toLowerCase() !== wantGen) return false;
    return true;
  }).slice(0, 25).map(function(r) {
    return {
      post: r[0] === 'C' ? 'Group C (Clerk)' : 'Group D',
      region: r[1], medium: r[2], vacCategory: r[3], vacGender: r[4],
      vacancies: r[5], actualShortlisted: r[6],
      effectiveRatio: +(r[6] / Math.max(1, r[5])).toFixed(2),
      cutoff: r[7], maxScore: r[8], tiedAtCutoff: r[9], expHolders: r[10]
    };
  });
}

function searchNtsCandidate(queryRaw, postOpt) {
  const q = String(queryRaw || '').trim();
  const postFilter = String(postOpt || 'ALL').toUpperCase().trim();
  const ss = getSpreadsheet_();
  const zMap = {
    '1': 'Eastern', '2': 'Northern', '3': 'Southern',
    '4': 'Western', '5': 'South Eastern'
  };

  const rollM = q.match(/\b(\d{10,14})\b/);
  const targetRoll = rollM ? rollM[1] : '';
  let detectedPostFromRoll = '';
  let detectedZoneFromRoll = '';
  if (targetRoll) {
    const zc = targetRoll.charAt(0);
    detectedZoneFromRoll = zMap[zc] || ('Zone ' + zc);
    const p3 = targetRoll.slice(1, 3);
    if (p3 === '08') detectedPostFromRoll = 'Group C (Clerk)';
    else if (p3 === '24') detectedPostFromRoll = 'Group D';
  }

  const tokens = targetRoll ? [] : q.replace(/[^a-zA-Z\s]/g, ' ').toLowerCase().trim().split(/\s+/).filter(function(w) { return w.length >= 2; }).slice(0, 4);
  const targets = [];
  if (postFilter !== 'GROUP_D') targets.push({ key: 'GROUP_C', label: 'Group C (Clerk)', sheet: NTS_GROUP_C_SHEET_ });
  if (postFilter !== 'GROUP_C') targets.push({ key: 'GROUP_D', label: 'Group D', sheet: NTS_GROUP_D_SHEET_ });

  const matches = [];
  let loadedTotal = 0;

  // Load sheets once so we can also check cross-post overlap (Name + DOB)
  const loadedTables = {};
  [{ key: 'GROUP_C', sheet: NTS_GROUP_C_SHEET_ }, { key: 'GROUP_D', sheet: NTS_GROUP_D_SHEET_ }].forEach(function(tb) {
    const sh = ss.getSheetByName(tb.sheet);
    if (!sh || sh.getLastRow() < 2) return;
    const vals = sh.getDataRange().getValues();
    loadedTotal += (vals.length - 1);
    const h = vals[0].map(function(x) { return String(x || '').trim(); });
    const idx = function(names) {
      for (let i = 0; i < names.length; i++) {
        const p = h.indexOf(names[i]);
        if (p >= 0) return p;
      }
      return -1;
    };
    loadedTables[tb.key] = {
      vals: vals,
      iSl: idx(['SL_No']), iRoll: idx(['Roll_No']), iName: idx(['Name']), iDob: idx(['DOB']),
      iMed: idx(['Medium']), iReg: idx(['Region']), iCCat: idx(['Candidate_Category']),
      iCGen: idx(['Candidate_Gender']), iVCat: idx(['Vacancy_Category']), iVGen: idx(['Vacancy_Gender']),
      iOmr: idx(['Written_OMR', 'OMR']), iAcad: idx(['Academic', 'Educational_Qualification']),
      iExp: idx(['Experience', 'Experience_Score']), iTot: idx(['Total_Pre_Interview', 'Total']),
      iCut: idx(['Section_Cutoff', 'Cutoff']), iVac: idx(['Vacancies']), iPg: idx(['PDF_Page']),
      iRank: idx(['Official_Rank', 'Rank'])
    };
  });

  targets.forEach(function(t) {
    const tbl = loadedTables[t.key];
    if (!tbl || !q) return;
    const vals = tbl.vals;
    const hitIdxs = [];
    for (let i = 1; i < vals.length && hitIdxs.length < 12; i++) {
      const r = vals[i];
      const rl = tbl.iRoll >= 0 ? String(r[tbl.iRoll] || '').trim() : '';
      const nm = tbl.iName >= 0 ? String(r[tbl.iName] || '').trim() : '';
      if (!rl && !nm) continue;
      let hit = false;
      if (targetRoll) hit = rl === targetRoll;
      else if (tokens.length) {
        const low = nm.toLowerCase();
        const fz = normalizeAiFuzzy_(low);
        hit = tokens.every(function(tok) { return low.indexOf(tok) >= 0 || fz.indexOf(normalizeAiFuzzy_(tok)) >= 0; });
      }
      if (hit) hitIdxs.push(i);
    }

    const otherKey = t.key === 'GROUP_C' ? 'GROUP_D' : 'GROUP_C';
    const otherTbl = loadedTables[otherKey];

    hitIdxs.forEach(function(rowIdx) {
      const r = vals[rowIdx];
      const rl = tbl.iRoll >= 0 ? String(r[tbl.iRoll] || '').trim() : '';
      const nm = tbl.iName >= 0 ? String(r[tbl.iName] || '').trim() : '';
      const dob = tbl.iDob >= 0 ? String(r[tbl.iDob] || '').trim() : '';
      const med = tbl.iMed >= 0 ? (String(r[tbl.iMed] || '').trim() || 'Bengali') : 'Bengali';
      const reg = tbl.iReg >= 0 ? String(r[tbl.iReg] || '').trim() : (zMap[rl.charAt(0)] || '');
      const vCat = tbl.iVCat >= 0 ? String(r[tbl.iVCat] || '').trim() : '';
      const vGen = tbl.iVGen >= 0 ? String(r[tbl.iVGen] || '').trim() : '';
      const tot = tbl.iTot >= 0 ? (Number(r[tbl.iTot]) || 0) : 0;
      const cut = tbl.iCut >= 0 ? (Number(r[tbl.iCut]) || 0) : 0;
      const vac = tbl.iVac >= 0 ? (Number(r[tbl.iVac]) || 0) : 1;
      const slNo = tbl.iSl >= 0 ? (Number(r[tbl.iSl]) || rowIdx) : rowIdx;

      // Fast single-pass pool statistics without sorting 27,000 rows!
      let poolCalled = 0, strictlyAhead = 0, tiedSame = 0;
      for (let j = 1; j < vals.length; j++) {
        const x = vals[j];
        if (String(x[tbl.iReg] || '').trim() !== reg) continue;
        if (String(x[tbl.iMed] || '').trim() !== med) continue;
        if (String(x[tbl.iVCat] || '').trim() !== vCat) continue;
        if (String(x[tbl.iVGen] || '').trim() !== vGen) continue;
        poolCalled++;
        const xt = Number(x[tbl.iTot]) || 0;
        if (xt > tot) strictlyAhead++;
        else if (xt === tot) tiedSame++;
      }

      // Check cross-post overlap (Name + DOB in the other post!)
      let alsoInOtherPost = '';
      if (otherTbl && nm && dob) {
        const nmUp = nm.toUpperCase();
        for (let k = 1; k < otherTbl.vals.length; k++) {
          const ox = otherTbl.vals[k];
          if (String(ox[otherTbl.iName] || '').trim().toUpperCase() === nmUp && String(ox[otherTbl.iDob] || '').trim() === dob) {
            alsoInOtherPost = (otherKey === 'GROUP_C' ? 'Group C (Clerk)' : 'Group D') + ' · Roll ' + String(ox[otherTbl.iRoll] || '').trim() + ' (Score ' + (Number(ox[otherTbl.iTot]) || 0) + ')';
            break;
          }
        }
      }

      const safeVac = vac || Math.max(1, Math.round(poolCalled / 2));
      const effRatio = +(poolCalled / safeVac).toFixed(2);
      const posRatio = +(slNo / safeVac).toFixed(2);
      const tier = (strictlyAhead < Math.floor(safeVac * 0.80) && tot > cut)
        ? '🟢 SAFE (Above Cutoff Ties)'
        : (strictlyAhead < safeVac ? '🟡 DECIDER (In-Zone / Tie Battle)' : '🟠 COMEBACK (Interview/Typing Critical)');

      matches.push({
        post: t.label, postKey: t.key, roll: rl, name: nm, dob: dob,
        medium: med, region: reg,
        cCat: tbl.iCCat >= 0 ? String(r[tbl.iCCat] || '').trim() : '',
        cGen: tbl.iCGen >= 0 ? String(r[tbl.iCGen] || '').trim() : '',
        vCat: vCat, vGen: vGen,
        omr: tbl.iOmr >= 0 ? (Number(r[tbl.iOmr]) || 0) : 0,
        academic: tbl.iAcad >= 0 ? (Number(r[tbl.iAcad]) || 0) : 0,
        experience: tbl.iExp >= 0 ? (Number(r[tbl.iExp]) || 0) : 0,
        total: tot, cutoff: cut, leadVsCutoff: +(tot - cut).toFixed(2),
        pdfPage: tbl.iPg >= 0 ? String(r[tbl.iPg] || '').trim() : '',
        officialRank: tbl.iRank >= 0 ? String(r[tbl.iRank] || '').trim() : ('#' + slNo),
        poolRank: slNo, poolCalled: poolCalled, vacancies: safeVac,
        strictlyAhead: strictlyAhead, tiedAtSameScore: Math.max(0, tiedSame - 1),
        effectiveRatio: effRatio, ratio: posRatio, safetyTier: tier,
        alsoInOtherPost: alsoInOtherPost
      });
    });
  });

  return {
    ok: true,
    query: q,
    detectedPostFromRoll: detectedPostFromRoll,
    detectedZoneFromRoll: detectedZoneFromRoll,
    loadedRowsCount: loadedTotal,
    matchesCount: matches.length,
    matches: matches,
    matchingCutoffPools: lookupNtsCutoffPools_(q, postFilter),
    meta: NTS_OFFICIAL_META_,
    note: loadedTotal === 0
      ? 'Import WBSSC_1st_SLST_NTS_2025_GroupC_Clerk_11321.csv into Group_C_Clerk_NTS and WBSSC_1st_SLST_NTS_2025_GroupD_27053.csv into Group_D_NTS (File -> Import -> Replace current sheet) to enable instant 38,374-row Roll/Name lookup! All 244 official section cutoffs are already live.'
      : ''
  };
}

function compareNtsCandidates(q1, q2) {
  const r1 = searchNtsCandidate(String(q1 || '').trim(), 'ALL');
  const r2 = searchNtsCandidate(String(q2 || '').trim(), 'ALL');
  const m1 = (r1 && r1.matches && r1.matches.length) ? r1.matches[0] : null;
  const m2 = (r2 && r2.matches && r2.matches.length) ? r2.matches[0] : null;
  function parseDobTs_(dob) {
    const p = String(dob || '').split('-');
    if (p.length !== 3) return 0;
    return Number(p[2]) * 10000 + Number(p[1]) * 100 + Number(p[0]);
  }
  let dobWinner = 'Tie / Unavailable';
  if (m1 && m2) {
    const t1 = parseDobTs_(m1.dob), t2 = parseDobTs_(m2.dob);
    if (t1 && t2) {
      dobWinner = t1 < t2 ? (m1.name + ' (Older -> Wins DOB Tie-Breaker)') : (t2 < t1 ? (m2.name + ' (Older -> Wins DOB Tie-Breaker)') : 'Exact Same DOB');
    }
  }
  return {
    ok: true,
    c1: m1,
    c2: m2,
    loadedRowsCount: Math.max((r1 && r1.loadedRowsCount) || 0, (r2 && r2.loadedRowsCount) || 0),
    dobWinner: dobWinner
  };
}


// ============================================================================
// v9.6.0 — ALL-4-EXAMS RADAR, PIN-CODE SCHOOL MAP, WPM LEADERBOARD & HALL PULSE
// ============================================================================
const NTS_WPM_LB_SHEET_ = 'NTS_WPM_Leaderboard';
const HALL_PULSE_SHEET_ = 'Hall_Pulse_Feed';

function haversineKm_(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = function(d) { return d * Math.PI / 180; };
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return +(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1);
}

function getP1SchoolPinMapData(originQuery, radiusKmOpt, subjectOpt, distOpt, authOpt) {
  const auth = authOpt || {};
  if (!isCounsellingProAllowed_(auth.adminPass, auth.aiPass, auth.deviceId)) {
    return {
      ok: false,
      locked: true,
      error: '🔒 Counselling Pro Pass (₹25+ UPI) is required for the Interactive Pin Commute Map & School Distances. Use Free Home-Radius Check for school counts near your PIN.'
    };
  }
  const q = String(originQuery || '').trim();
  const radiusKm = Math.min(250, Math.max(5, Number(radiusKmOpt) || 25));
  const subjFilter = String(subjectOpt || 'ALL').trim().toUpperCase();
  const distFilter = String(distOpt || 'ALL').trim().toUpperCase();

  const vac = getP1VacData_();
  const geo = getP1GeoData_();
  if (!vac || !vac.rows || !geo || !geo.G) {
    return { ok: false, error: 'Phase-1 geocoded school dataset unavailable.' };
  }

  // Resolve origin lat/lon from 838 WB Pin Codes or 150 Stations/Towns
  let oLat = null, oLon = null, oLabel = '';
  const pinM = q.match(/\b(7\d{5})\b/);
  if (pinM && geo.PIN && geo.PIN[pinM[1]]) {
    oLat = geo.PIN[pinM[1]][0];
    oLon = geo.PIN[pinM[1]][1];
    oLabel = 'PIN ' + pinM[1];
  } else if (q && geo.PLC) {
    const ql = q.toLowerCase();
    for (let i = 0; i < geo.PLC.length; i++) {
      if (String(geo.PLC[i][0] || '').toLowerCase().indexOf(ql) >= 0) {
        oLabel = geo.PLC[i][0];
        oLat = geo.PLC[i][1];
        oLon = geo.PLC[i][2];
        break;
      }
    }
  }
  // Fallback district center if user picked a district without typing a pin/station
  if (oLat === null && distFilter !== 'ALL') {
    let sLat = 0, sLon = 0, cnt = 0;
    for (let i = 0; i < vac.rows.length; i++) {
      const dName = String(vac.D[vac.rows[i][6]] || '').toUpperCase();
      if (dName === distFilter && geo.G[i] && geo.G[i][0]) {
        sLat += geo.G[i][0]; sLon += geo.G[i][1]; cnt++;
      }
    }
    if (cnt > 0) {
      oLat = +(sLat / cnt).toFixed(4);
      oLon = +(sLon / cnt).toFixed(4);
      oLabel = distFilter + ' Center';
    }
  }

  const results = [];
  for (let i = 0; i < vac.rows.length; i++) {
    const r = vac.rows[i];
    const g = geo.G[i];
    if (!g || !g[0] || !g[1]) continue;
    const sName = String(vac.S[r[1]] || '');
    const mName = String(vac.M[r[2]] || '');
    const gName = String(vac.G[r[3]] || '');
    const dName = String(vac.D[r[6]] || '');
    const regName = String(vac.R[r[8]] || '');

    if (subjFilter !== 'ALL' && sName.toUpperCase().indexOf(subjFilter) < 0) continue;
    if (distFilter !== 'ALL' && dName.toUpperCase() !== distFilter) continue;

    let distKm = null;
    if (oLat !== null && oLon !== null) {
      distKm = haversineKm_(oLat, oLon, g[0], g[1]);
      if (distKm > radiusKm) continue;
    }

    const stnName = (geo.STN && geo.STN[g[3]]) ? geo.STN[g[3]] : '';
    const stnKm = g[4] != null ? g[4] : '';
    results.push({
      code: String(r[0] || ''),
      name: String(r[4] || ''),
      addr: String(r[5] || ''),
      pin: String(r[7] || ''),
      subj: sName,
      med: mName,
      gen: gName,
      dist: dName,
      reg: regName,
      lat: g[0],
      lon: g[1],
      km: distKm,
      stn: stnName,
      stnKm: stnKm
    });
  }

  if (oLat !== null) {
    results.sort(function(a, b) { return (a.km - b.km) || a.name.localeCompare(b.name); });
  } else {
    results.sort(function(a, b) { return a.dist.localeCompare(b.dist) || a.name.localeCompare(b.name); });
  }

  return {
    ok: true,
    origin: oLat !== null ? { lat: oLat, lon: oLon, label: oLabel } : null,
    radiusKm: radiusKm,
    totalMatched: results.length,
    subjects: vac.S || [],
    districts: vac.D || [],
    sampleStations: (geo.STN || []).slice(0, 40),
    schools: results.slice(0, 140)
  };
}

function universalSearchAllExams(queryRaw, dobOpt) {
  const q = String(queryRaw || '').trim();
  const dobClean = String(dobOpt || '').trim().toUpperCase();
  if (!q || q.length < 3) return { ok: false, error: 'Enter a 12-digit Roll No or Candidate Name (at least 3 characters).' };

  const ss = getSpreadsheet_();
  const rollM = q.match(/\b(\d{10,14})\b/);
  const targetRoll = rollM ? rollM[1] : '';
  const tokens = targetRoll ? [] : q.replace(/[^a-zA-Z\s]/g, ' ').toLowerCase().trim().split(/\s+/).filter(function(w) { return w.length >= 2; }).slice(0, 4);

  const hits = [];

  // 1. Search NTS Group C (Clerk) & Group D via existing fast engine
  try {
    const ntsRes = searchNtsCandidate(q, 'ALL');
    if (ntsRes && ntsRes.matches && ntsRes.matches.length) {
      ntsRes.matches.forEach(function(m) {
        if (dobClean && m.dob && String(m.dob).toUpperCase().indexOf(dobClean) < 0) return;
        hits.push({
          exam: '1st SLST (NTS) 2025',
          level: 'NTS',
          subjectKey: m.postKey === 'GROUP_C' ? 'group_c_nts' : 'group_d_nts',
          subject: m.post,
          status: m.safetyTier,
          roll: m.roll,
          name: m.name,
          dob: m.dob,
          region: m.region,
          medium: m.medium,
          category: m.vCat + ' ' + m.vGen,
          score: m.total,
          maxScore: m.postKey === 'GROUP_C' ? 75 : 45,
          rank: m.officialRank || ('#' + m.poolRank),
          priorityTier: m.postKey === 'GROUP_C' ? 3 : 4
        });
      });
    }
  } catch (eN) {}

  // 2. Search XI-XII Phase-1 Revised Merit List (3,318 rows in P1Data.html — ultra fast!)
  try {
    const p1m = getP1MeritData_();
    if (p1m && p1m.rows) {
      const mS = p1m.S || [], mM = p1m.M || [], mC = p1m.C || [], mG = p1m.G || [];
      for (let i = 0; i < p1m.rows.length && hits.length < 30; i++) {
        const r = p1m.rows[i];
        const rl = String(r[0] || '').trim();
        const nm = String(r[1] || '').trim();
        let ok = false;
        if (targetRoll) ok = (rl === targetRoll);
        else if (tokens.length) {
          const low = nm.toLowerCase();
          ok = tokens.every(function(tok) { return low.indexOf(tok) >= 0; });
        }
        if (!ok) continue;
        const db = String(r[2] || '').trim();
        if (dobClean && db && db.toUpperCase().indexOf(dobClean) < 0) continue;
        hits.push({
          exam: '2nd SLST (XI–XII PG · Phase-1)',
          level: 'XI–XII',
          subjectKey: 'physics_pg',
          subject: String(mS[r[3]] || 'XI–XII PG'),
          status: '🟢 FINAL PANEL (Phase-1)',
          roll: rl,
          name: nm,
          dob: db,
          region: p1RollToRegion_(rl),
          medium: String(mM[r[4]] || 'Bengali'),
          category: String(mC[r[5]] || '') + ' ' + String(mG[r[6]] || ''),
          score: Number(r[7]) || 0,
          maxScore: 100,
          rank: String(r[8] || ''),
          priorityTier: 1
        });
      }
    }
  } catch (eP1) {}

  // 3. Scan LIVE XI–XII & IX–X sheets registered in Subject_Registry (fast direct scan up to 14 sheets)
  try {
    const reg = readSubjectRegistry_(ss).filter(function(s) {
      return s.status === 'LIVE' && String(s.level || '').toUpperCase() !== 'NTS';
    });
    const seenRollSubj = {};
    hits.forEach(function(h) { seenRollSubj[h.roll + '_' + h.subject.toLowerCase()] = true; });

    for (let sIdx = 0; sIdx < reg.length && sIdx < 16 && hits.length < 35; sIdx++) {
      const s = reg[sIdx];
      try {
        const targetSs = openSubjectSpreadsheet_(ss, s);
        const uName = resolveSheetNameFlex_(targetSs, s.uniqueSheet || UNIQUE_SHEET, ['Unique_Candidates', 'Interview_Unique']);
        const sh = targetSs.getSheetByName(uName);
        if (!sh || sh.getLastRow() < 2) continue;
        const vals = sh.getDataRange().getValues();
        const hdr = vals[0].map(function(x) { return String(x || '').trim(); });
        const iR = hdr.indexOf('Roll_No'), iN = hdr.indexOf('Name'), iD = hdr.indexOf('DOB'),
              iT = hdr.indexOf('Total'), iM = hdr.indexOf('Medium'), iC = hdr.indexOf('Vacancy_Category'),
              iRk = hdr.indexOf('Vacancy_Rank') >= 0 ? hdr.indexOf('Vacancy_Rank') : hdr.indexOf('SL_No');
        if (iR < 0 || iN < 0) continue;
        for (let i = 1; i < vals.length && hits.length < 35; i++) {
          const r = vals[i];
          const rl = String(r[iR] || '').trim();
          const nm = String(r[iN] || '').trim();
          let ok = false;
          if (targetRoll) ok = (rl === targetRoll);
          else if (tokens.length) {
            const low = nm.toLowerCase();
            ok = tokens.every(function(tok) { return low.indexOf(tok) >= 0; });
          }
          if (!ok) continue;
          const db = iD >= 0 ? sanitizeCell_(r[iD], 'Asia/Kolkata') : '';
          if (dobClean && db && String(db).toUpperCase().indexOf(dobClean) < 0) continue;
          const dedupK = rl + '_' + String(s.name || '').toLowerCase();
          if (seenRollSubj[dedupK]) continue;
          seenRollSubj[dedupK] = true;
          const isIx = String(s.level || '').indexOf('IX') === 0;
          hits.push({
            exam: isIx ? '2nd SLST (IX–X Interview)' : '2nd SLST (XI–XII PG)',
            level: s.level || 'XI–XII',
            subjectKey: s.key,
            subject: s.name,
            status: isIx ? '🟡 IX–X INTERVIEW LIST' : '🟢 XI–XII FINAL PANEL',
            roll: rl,
            name: nm,
            dob: String(db || ''),
            region: p1RollToRegion_(rl),
            medium: iM >= 0 ? String(r[iM] || 'Bengali') : 'Bengali',
            category: iC >= 0 ? String(r[iC] || '') : '',
            score: iT >= 0 ? (Number(r[iT]) || 0) : 0,
            maxScore: isIx ? 80 : 100,
            rank: iRk >= 0 ? String(r[iRk] || '') : ('#' + i),
            priorityTier: isIx ? 2 : 1
          });
        }
      } catch (eOne) {}
    }
  } catch (eReg) {}

  hits.sort(function(a, b) { return (a.priorityTier - b.priorityTier) || (b.score - a.score); });

  const levelsFound = {};
  hits.forEach(function(h) { levelsFound[h.subject + ' (' + h.level + ')'] = true; });
  const multiListCount = Object.keys(levelsFound).length;

  return {
    ok: true,
    query: q,
    totalHits: hits.length,
    multiListCount: multiListCount,
    hits: hits,
    overlapSummary: multiListCount >= 2
      ? ('🏆 Multi-Exam Qualifier! Found across ' + multiListCount + ' different WBSSC lists — higher-pay selection (XI–XII > IX–X > Clerk > Group D) frees up lower-tier seats!')
      : (hits.length ? 'Matched in 1 WBSSC list. Try searching by exact Name (without Roll prefix) to detect cross-exam overlaps across XI–XII, IX–X, Clerk & Group D!' : 'No candidate matched across loaded sheets.')
  };
}

function getOrCreateNtsWpmSheet_(ss) {
  let sh = ss.getSheetByName(NTS_WPM_LB_SHEET_);
  if (!sh) {
    sh = ss.insertSheet(NTS_WPM_LB_SHEET_);
    sh.appendRow(['Timestamp', 'Date_Key', 'Alias', 'Region', 'Net_WPM', 'Gross_WPM', 'Accuracy', 'Errors', 'Duration_Sec']);
    sh.getRange(1, 1, 1, 9).setFontWeight('bold');
    try { sh.setFrozenRows(1); } catch (e) {}
  }
  return sh;
}

function submitNtsWpmScore(payload) {
  const p = payload || {};
  const net = Number(p.netWpm) || 0;
  const gross = Number(p.grossWpm) || 0;
  const acc = Math.min(100, Math.max(0, Number(p.acc) || 0));
  const err = Math.max(0, Number(p.errors) || 0);
  const dur = Math.max(30, Number(p.durSec) || 60);
  if (net < 10 || net > 110 || acc < 75) {
    return { ok: false, error: 'Score must be between 10–110 Net WPM with at least 75% accuracy to join the All-WB Leaderboard.' };
  }
  const alias = String(p.alias || 'WBSSC Aspirant').replace(/[<>]/g, '').trim().slice(0, 26) || 'WBSSC Aspirant';
  const region = String(p.region || 'Eastern (Burdwan)').replace(/[<>]/g, '').trim().slice(0, 28);
  const ss = getSpreadsheet_();
  const sh = getOrCreateNtsWpmSheet_(ss);
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const now = new Date();
  const ts = Utilities.formatDate(now, tz, 'dd MMM yyyy, hh:mm a');
  const dKey = Utilities.formatDate(now, tz, 'yyyy-MM-dd');
  sh.appendRow([ts, dKey, alias, region, +net.toFixed(1), +gross.toFixed(1), Math.round(acc), err, dur]);
  return { ok: true, board: getNtsWpmLeaderboard() };
}

function getNtsWpmLeaderboard() {
  const ss = getSpreadsheet_();
  const sh = ss.getSheetByName(NTS_WPM_LB_SHEET_);
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const todayKey = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  if (!sh || sh.getLastRow() < 2) {
    return { ok: true, totalEntries: 0, todayCount: 0, topAll: [], topToday: [] };
  }
  const vals = sh.getDataRange().getValues();
  const rows = [];
  for (let i = 1; i < vals.length; i++) {
    const r = vals[i];
    const net = Number(r[4]) || 0;
    if (net <= 0) continue;
    rows.push({
      ts: String(r[0] || ''),
      dKey: String(r[1] || ''),
      alias: String(r[2] || 'Aspirant'),
      region: String(r[3] || 'West Bengal'),
      netWpm: +net.toFixed(1),
      grossWpm: +(Number(r[5]) || 0).toFixed(1),
      acc: Math.round(Number(r[6]) || 100),
      errors: Number(r[7]) || 0,
      durSec: Number(r[8]) || 180
    });
  }
  rows.sort(function(a, b) { return (b.netWpm - a.netWpm) || (b.acc - a.acc); });
  const todayRows = rows.filter(function(x) { return x.dKey === todayKey; });
  return {
    ok: true,
    totalEntries: rows.length,
    todayCount: todayRows.length,
    topAll: rows.slice(0, 20),
    topToday: todayRows.slice(0, 15)
  };
}

function getOrCreateHallPulseSheet_(ss) {
  let sh = ss.getSheetByName(HALL_PULSE_SHEET_);
  if (!sh) {
    sh = ss.insertSheet(HALL_PULSE_SHEET_);
    sh.appendRow(['Post_ID', 'Timestamp', 'Zone', 'Exam', 'Author', 'Message', 'Upvotes']);
    sh.getRange(1, 1, 1, 7).setFontWeight('bold');
    try { sh.setFrozenRows(1); } catch (e) {}
    sh.appendRow(['HP-SEED-1', '13 Dec 2026', 'Salt Lake DK-7/2', 'XI–XII Phase-1', 'Portal Admin', 'Phase-1 Counselling begins 16 Dec (DK-7/2). Carry Original Intimation, 2 Xerox Sets & Top-15 School Sheet!', 12]);
    sh.appendRow(['HP-SEED-2', '13 Dec 2026', 'Eastern (Burdwan)', 'IX–X / NTS', 'Portal Admin', 'Share real-time queue SL No, document table speed & board tips here to help fellow WBSSC candidates!', 8]);
  }
  return sh;
}

function getHallPulseFeed(zoneOpt) {
  const zf = String(zoneOpt || 'ALL').trim();
  const ss = getSpreadsheet_();
  const sh = getOrCreateHallPulseSheet_(ss);
  const vals = sh.getDataRange().getValues();
  const list = [];
  for (let i = vals.length - 1; i >= 1 && list.length < 40; i--) {
    const r = vals[i];
    const zone = String(r[2] || '').trim();
    if (zf && zf !== 'ALL' && zone !== zf) continue;
    list.push({
      id: String(r[0] || ('HP-' + i)),
      ts: String(r[1] || ''),
      zone: zone,
      exam: String(r[3] || 'WBSSC'),
      author: String(r[4] || 'Candidate'),
      msg: String(r[5] || ''),
      upvotes: Number(r[6]) || 0
    });
  }
  return { ok: true, count: list.length, posts: list };
}

function submitHallPulsePost(payload) {
  const p = payload || {};
  const msg = String(p.msg || '').replace(/[<>]/g, '').trim().slice(0, 260);
  if (msg.length < 8) return { ok: false, error: 'Please write at least 8 characters.' };
  const zone = String(p.zone || 'Salt Lake DK-7/2').replace(/[<>]/g, '').trim().slice(0, 32);
  const exam = String(p.exam || 'XI–XII Phase-1').replace(/[<>]/g, '').trim().slice(0, 28);
  const author = String(p.author || 'WBSSC Candidate').replace(/[<>]/g, '').trim().slice(0, 24) || 'WBSSC Candidate';
  const ss = getSpreadsheet_();
  const sh = getOrCreateHallPulseSheet_(ss);
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const ts = Utilities.formatDate(new Date(), tz, 'dd MMM, hh:mm a');
  const id = 'HP-' + Date.now().toString(36).toUpperCase();
  sh.appendRow([id, ts, zone, exam, author, msg, 1]);
  return { ok: true, id: id, feed: getHallPulseFeed('ALL') };
}

function upvoteHallPulsePost(postId) {
  const target = String(postId || '').trim();
  if (!target) return { ok: false };
  const ss = getSpreadsheet_();
  const sh = getOrCreateHallPulseSheet_(ss);
  const vals = sh.getDataRange().getValues();
  for (let i = 1; i < vals.length; i++) {
    if (String(vals[i][0] || '') === target) {
      const next = (Number(vals[i][6]) || 0) + 1;
      sh.getRange(i + 1, 7).setValue(next);
      return { ok: true, id: target, upvotes: next };
    }
  }
  return { ok: false };
}


// ==================== v9.8.4 TURBO XI-XII PANEL <-> IX-X INTERVIEW OVERLAP ENGINE (10x FASTER) ====================

function normOverlapName_(v) {
  return String(v || '').toUpperCase().replace(/[^A-Z]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function normOverlapDob_(v) {
  if (!v) return '';
  if (v instanceof Date && !isNaN(v.getTime())) {
    const y = v.getFullYear(), m = String(v.getMonth() + 1).padStart(2, '0'), d = String(v.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }
  const s = String(v).trim().toUpperCase();
  if (!s) return '';
  let m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (m) return m[1] + '-' + String(Number(m[2])).padStart(2, '0') + '-' + String(Number(m[3])).padStart(2, '0');
  const MON = { JAN:'01', FEB:'02', MAR:'03', APR:'04', MAY:'05', JUN:'06', JUL:'07', AUG:'08', SEP:'09', OCT:'10', NOV:'11', DEC:'12' };
  m = s.match(/^(\d{1,2})[-/\s]([A-Z]{3})[A-Z]*[-/\s](\d{2,4})/);
  if (m && MON[m[2]]) {
    const yr = m[3].length === 2 ? ((Number(m[3]) > 30 ? '19' : '20') + m[3]) : m[3];
    return yr + '-' + MON[m[2]] + '-' + String(Number(m[1])).padStart(2, '0');
  }
  m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/);
  if (m) {
    const yr = m[3].length === 2 ? ((Number(m[3]) > 30 ? '19' : '20') + m[3]) : m[3];
    return yr + '-' + String(Number(m[2])).padStart(2, '0') + '-' + String(Number(m[1])).padStart(2, '0');
  }
  return s;
}

// Dynamic keyword matcher: finds ALL linked LIVE XI-XII PG sheets regardless of exact Subject_Key naming
function findLinkedXiSubjectsForIx_(ixSubj, xiLive) {
  const hay = (String(ixSubj.key || '') + ' ' + String(ixSubj.name || '')).toLowerCase();
  const rules = [
    { ix: /physical|phy[\s_-]*sci/,               xi: /physic|chemi|electro|comp[\s_-]*sci/ },
    { ix: /life[\s_-]*sci|bio/,                   xi: /bio|botan|zool|nutri|physiol|micro|env|evs/ },
    { ix: /math/,                                 xi: /math|stat|physic|comp[\s_-]*sci/ },
    { ix: /bengali/,                              xi: /bengali/ },
    { ix: /english/,                              xi: /english/ },
    { ix: /history/,                              xi: /history/ },
    { ix: /geograph/,                             xi: /geograph/ },
    { ix: /hindi/,                                xi: /hindi/ },
    { ix: /urdu/,                                 xi: /urdu/ },
    { ix: /nepali/,                               xi: /nepali/ },
    { ix: /telugu/,                               xi: /telugu/ },
    { ix: /sanskrit/,                             xi: /sanskrit/ }
  ];
  let pat = null;
  for (let i = 0; i < rules.length; i++) {
    if (rules[i].ix.test(hay)) { pat = rules[i].xi; break; }
  }
  const matched = [];
  for (let i = 0; i < xiLive.length; i++) {
    const s = xiLive[i];
    const xHay = (String(s.key || '') + ' ' + String(s.name || '')).toLowerCase();
    if (pat ? pat.test(xHay) : (xHay.indexOf(hay.replace(/[^a-z]/g, '').slice(0, 5)) >= 0)) {
      matched.push(s);
    }
  }
  return matched;
}

function findHeaderFlex_(headers, candidates) {
  const norm = headers.map(function(h) { return String(h || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, ''); });
  for (let i = 0; i < candidates.length; i++) {
    const c = String(candidates[i]).toLowerCase().replace(/[^a-z0-9]+/g, '');
    const p = norm.indexOf(c);
    if (p >= 0) return p;
  }
  return -1;
}

function readXiSubjectMiniIndex_(masterSs, subj, forceRefreshOpt) {
  const epoch = getBundleCacheEpoch_();
  const mKey = 'XI_MINI_V4_' + epoch + '_' + String(subj.key || '').toLowerCase();
  if (!forceRefreshOpt) {
    const cached = cacheGetBigJson_(mKey);
    if (cached && cached.p && Object.keys(cached.p).length > 0) return cached;
  }

  const pMap = {}, wMap = {}, rMap = {};
  const extractFromCompact = function(compact, targetMap, rollTarget, isWait) {
    if (!compact || !Array.isArray(compact.headers) || !Array.isArray(compact.rows)) return;
    const h = compact.headers;
    const iN = findHeaderFlex_(h, ['Name', 'Candidate_Name', 'CandidateName']);
    const iD = findHeaderFlex_(h, ['DOB', 'Date_of_Birth', 'DateOfBirth', 'Birth_Date']);
    const iR = findHeaderFlex_(h, ['Roll_No', 'RollNo', 'Roll']);
    const iT = findHeaderFlex_(h, ['Total', 'Total_Marks', 'Final_Score', 'Score']);
    const iM = findHeaderFlex_(h, ['Medium']);
    const iRk = isWait
      ? findHeaderFlex_(h, ['Waiting_Rank', 'Vacancy_Rank', 'Official_Rank', 'SL_No'])
      : findHeaderFlex_(h, ['Vacancy_Rank', 'Official_Rank', 'SL_No']);
    if (iN < 0 || iD < 0) return;

    for (let j = 0; j < compact.rows.length; j++) {
      const r = compact.rows[j];
      const nm = normOverlapName_(r[iN]);
      const db = normOverlapDob_(r[iD]);
      if (!nm || !db) continue;
      const k = nm + '|' + db;
      if (isWait && pMap[k]) continue;
      const sc = iT >= 0 ? (Number(r[iT]) || 0) : 0;
      const rk = iRk >= 0 ? String(r[iRk] || '') : '';
      const rl = iR >= 0 ? String(r[iR] || '').trim() : '';
      const md = iM >= 0 ? String(r[iM] || 'Bengali') : 'Bengali';
      const rec = [subj.name, sc, rk, rl, md];
      if (!targetMap[k] || sc > targetMap[k][1]) targetMap[k] = rec;
      if (rollTarget && rl) rollTarget[rl] = rec;
    }
  };

  const bKey = 'B_GZ_' + epoch + '_' + String(subj.key || '').toLowerCase();
  const hotBundle = cacheGetBigJson_(bKey);
  if (hotBundle && hotBundle.unique && hotBundle.unique.rows && hotBundle.unique.rows.length) {
    extractFromCompact(hotBundle.unique, pMap, rMap, false);
    extractFromCompact(hotBundle.waiting, wMap, null, true);
  } else {
    const targetSs = openSubjectSpreadsheet_(masterSs, subj);
    const uName = resolveSheetNameFlex_(targetSs, subj.uniqueSheet || UNIQUE_SHEET, ['Unique_Candidates', 'Unique Candidates', 'Panel_Unique']);
    const uData = readSheetCompact_(targetSs, uName, 'Roll_No');
    extractFromCompact(uData, pMap, rMap, false);
    const wName = (subj.waitingSheet && targetSs.getSheetByName(subj.waitingSheet)) ? subj.waitingSheet : findWaitingSheetName_(targetSs);
    if (wName) {
      const wData = readSheetCompact_(targetSs, wName, 'Roll_No');
      extractFromCompact(wData, wMap, null, true);
    }
  }

  const out = { name: subj.name, key: subj.key, p: pMap, w: wMap, r: rMap };
  if (Object.keys(pMap).length > 0) cachePutBigJson_(mKey, out, 21600);
  return out;
}

function buildTargetedXiOverlapIndex_(masterSs, registry, ixSubj, forceRefreshOpt) {
  const panel = {}, waiting = {}, panelRollMap = {};
  const scannedNames = [], linkedScanned = [];

  // 1. Seed from Phase-1 Merit (14 PG Subjects in P1Data.html — 0ms)
  try {
    const p1m = getP1MeritData_();
    if (p1m && Array.isArray(p1m.rows)) {
      const mS = p1m.S || [], mM = p1m.M || [];
      for (let i = 0; i < p1m.rows.length; i++) {
        const r = p1m.rows[i];
        const nm = normOverlapName_(r[6]), db = normOverlapDob_(r[9]);
        if (!nm || !db) continue;
        const k = nm + '|' + db, sc = Number(r[10]) || 0;
        const rec = [String(mS[r[0]] || 'XI–XII PG'), sc, String(r[11] || ('SL ' + r[4])), String(r[5] || ''), String(mM[r[1]] || 'Bengali')];
        if (!panel[k] || sc > panel[k][1]) panel[k] = rec;
        if (r[5]) panelRollMap[String(r[5]).trim()] = rec;
      }
      scannedNames.push('Phase-1 Merit (14 PG)');
    }
  } catch (eP1) {}

  // 2. Scan dynamically linked LIVE XI-XII PG sheets + merge any already-cached mini-indexes
  const xiLive = (registry || []).filter(function(s) {
    const lv = String(s.level || 'XI–XII').toUpperCase();
    return String(s.status || '').toUpperCase() === 'LIVE' && lv.indexOf('IX') !== 0 && lv !== 'NTS' && String(s.stage || '').toUpperCase() !== 'INTERVIEW_LIST';
  });
  const linked = findLinkedXiSubjectsForIx_(ixSubj, xiLive);
  const linkedKeys = linked.map(function(x) { return x.key; });
  const epoch = getBundleCacheEpoch_();

  const mergeMini = function(mini, isPrimary) {
    if (!mini) return;
    const pKeys = Object.keys(mini.p || {});
    for (let i = 0; i < pKeys.length; i++) {
      const k = pKeys[i], rec = mini.p[k];
      if (!panel[k] || rec[1] > panel[k][1]) panel[k] = rec;
    }
    const rKeys = Object.keys(mini.r || {});
    for (let i = 0; i < rKeys.length; i++) panelRollMap[rKeys[i]] = mini.r[rKeys[i]];
    const wKeys = Object.keys(mini.w || {});
    for (let i = 0; i < wKeys.length; i++) {
      const k = wKeys[i], rec = mini.w[k];
      if (!panel[k] && (!waiting[k] || rec[1] > waiting[k][1])) waiting[k] = rec;
    }
    if (mini.name && scannedNames.indexOf(mini.name) < 0) scannedNames.push(mini.name);
    if (isPrimary && mini.name && pKeys.length > 0 && linkedScanned.indexOf(mini.name) < 0) linkedScanned.push(mini.name);
  };

  for (let i = 0; i < xiLive.length; i++) {
    const s = xiLive[i];
    if (linkedKeys.indexOf(s.key) >= 0) {
      try { mergeMini(readXiSubjectMiniIndex_(masterSs, s, forceRefreshOpt), true); } catch (eD) {}
    } else {
      const hotMini = cacheGetBigJson_('XI_MINI_V4_' + epoch + '_' + s.key);
      if (hotMini && hotMini.p) mergeMini(hotMini, false);
    }
  }

  return {
    panel: panel,
    waiting: waiting,
    panelRollMap: panelRollMap,
    meta: {
      scannedCount: scannedNames.length,
      scannedSources: scannedNames,
      linkedScanned: linkedScanned,
      linkedMissing: linked.filter(function(x) { return linkedScanned.indexOf(x.name) < 0; }).map(function(x) { return x.name; }),
      uniquePanelKeys: Object.keys(panel).length,
      uniqueWaitKeys: Object.keys(waiting).length,
      builtAt: new Date().toISOString()
    }
  };
}

function getIxXXiXiiOverlap(ixSubjectKey, forceRefreshOpt) {
  const keyClean = String(ixSubjectKey || '').trim().toLowerCase();
  if (!keyClean) return { ok: false, error: 'Missing IX–X subject key.' };

  const epoch = getBundleCacheEpoch_();
  const resCacheKey = 'IX_OVERLAP_V4_' + epoch + '_' + keyClean;
  if (!forceRefreshOpt) {
    const cached = cacheGetBigJson_(resCacheKey);
    if (cached && cached.ok) return cached;
  }

  const masterSs = getSpreadsheet_();
  const registry = readSubjectRegistry_(masterSs);
  const ixSubj = registry.find(function(s) { return s.key === keyClean; });
  if (!ixSubj) return { ok: false, error: 'IX–X subject "' + keyClean + '" is not live in Subject_Registry.' };

  const bundle = loadSubjectBundle_(masterSs, ixSubj);
  if (!bundle || !bundle.unique || !Array.isArray(bundle.unique.rows) || !bundle.unique.rows.length) {
    return { ok: false, error: 'No candidate rows found for ' + ixSubj.name };
  }

  const idx = buildTargetedXiOverlapIndex_(masterSs, registry, ixSubj, forceRefreshOpt);
  const h = bundle.unique.headers;
  const iRoll = findHeaderFlex_(h, ['Roll_No', 'RollNo']);
  const iName = findHeaderFlex_(h, ['Name', 'Candidate_Name']);
  const iDob  = findHeaderFlex_(h, ['DOB', 'Date_of_Birth']);
  const iMed  = findHeaderFlex_(h, ['Medium']);
  const iVC   = findHeaderFlex_(h, ['Vacancy_Category']);
  const iVG   = findHeaderFlex_(h, ['Vacancy_Gender']);
  const iCC   = findHeaderFlex_(h, ['Candidate_Category']);
  const iTot  = findHeaderFlex_(h, ['Total', 'Total_Pre_Interview']);
  const iVac  = findHeaderFlex_(h, ['Vacancies']);
  const iSl   = findHeaderFlex_(h, ['SL_No', 'List_Sl_No']);

  const rows = bundle.unique.rows;
  const totalIx = rows.length;
  const byIxRoll = {}, byPgSubj = {}, poolMap = {}, samplePanel = [];
  const ZONE_NAMES = { '1': 'Eastern (Burdwan)', '2': 'Northern (Malda)', '3': 'Southern (Kolkata)', '4': 'Western (Bankura)', '5': 'South-Eastern (Barasat)' };
  const zoneMap = {};
  let panelCount = 0, waitCount = 0;

  const offSubj = (OFFICIAL_IX_X_DATA && OFFICIAL_IX_X_DATA.subjects && OFFICIAL_IX_X_DATA.subjects[keyClean]) ? OFFICIAL_IX_X_DATA.subjects[keyClean] : null;
  const offVacMap = {};
  if (offSubj && Array.isArray(offSubj.cells)) {
    offSubj.cells.forEach(function(c) { offVacMap[c[0] + '|' + c[1] + '|' + c[2]] = Number(c[3]) || 0; });
  }

  const allScores = new Array(totalIx);
  for (let i = 0; i < totalIx; i++) allScores[i] = iTot >= 0 ? (Number(rows[i][iTot]) || 0) : 0;
  const sortedDesc = allScores.slice().sort(function(a, b) { return b - a; });
  const q25Cut = sortedDesc[Math.floor(totalIx * 0.25)] || 0;
  const q75Cut = sortedDesc[Math.floor(totalIx * 0.75)] || 0;
  const bands = {
    top: { label: 'Top 25% Scorers (≥' + q25Cut + '/80)', total: 0, panel: 0, wait: 0 },
    mid: { label: 'Middle 50% (' + q75Cut + '–' + q25Cut + '/80)', total: 0, panel: 0, wait: 0 },
    low: { label: 'Lower 25% (<' + q75Cut + '/80)', total: 0, panel: 0, wait: 0 }
  };

  for (let i = 0; i < totalIx; i++) {
    const r = rows[i];
    const roll = iRoll >= 0 ? String(r[iRoll] || '').trim() : '';
    const name = iName >= 0 ? String(r[iName] || '').trim() : '';
    const dobRaw = iDob >= 0 ? r[iDob] : '';
    const med = (iMed >= 0 && String(r[iMed] || '').trim()) ? String(r[iMed]).trim() : 'Bengali';
    const vCat = iVC >= 0 ? String(r[iVC] || '').trim() : 'GEN';
    const vGen = iVG >= 0 ? String(r[iVG] || '').trim() : 'MALE/FEMALE';
    const cCat = iCC >= 0 ? String(r[iCC] || '').trim() : vCat;
    const sc = allScores[i];
    const sl = iSl >= 0 ? (Number(r[iSl]) || (i + 1)) : (i + 1);
    const rowVac = iVac >= 0 ? (Number(r[iVac]) || 0) : 0;
    const zCode = roll.charAt(0);
    const zName = ZONE_NAMES[zCode] || 'Other Zone';
    if (!zoneMap[zName]) zoneMap[zName] = { zone: zName, called: 0, inPanel: 0, inWaiting: 0 };
    zoneMap[zName].called++;

    const pk = med + '|' + vCat + '|' + vGen;
    if (!poolMap[pk]) poolMap[pk] = { med: med, vCat: vCat, vGen: vGen, vac: rowVac || offVacMap[pk] || 0, called: 0, inPanel: 0, inWaiting: 0 };
    poolMap[pk].called++;
    if (!poolMap[pk].vac && rowVac) poolMap[pk].vac = rowVac;

    const bKey = sc >= q25Cut ? 'top' : (sc >= q75Cut ? 'mid' : 'low');
    bands[bKey].total++;

    const idKey = normOverlapName_(name) + '|' + normOverlapDob_(dobRaw);
    const hitP = (idKey.length > 3 && idx.panel[idKey]) ? idx.panel[idKey] : (roll && idx.panelRollMap[roll] ? idx.panelRollMap[roll] : null);
    const hitW = (!hitP && idKey.length > 3 && idx.waiting[idKey]) ? idx.waiting[idKey] : null;

    if (hitP) {
      panelCount++;
      poolMap[pk].inPanel++;
      zoneMap[zName].inPanel++;
      bands[bKey].panel++;
      const pgName = String(hitP[0] || 'XI–XII PG');
      byPgSubj[pgName] = (byPgSubj[pgName] || 0) + 1;
      if (roll) byIxRoll[roll] = { t: 'P', s: pgName, sc: Number(hitP[1]) || 0, rk: String(hitP[2] || ''), r: String(hitP[3] || ''), m: String(hitP[4] || '') };
      if (samplePanel.length < 300) {
        samplePanel.push({ roll: roll, name: name, med: med, vCat: vCat, vGen: vGen, cCat: cCat, ixScore: sc, ixSl: sl, xiSubj: pgName, xiScore: Number(hitP[1]) || 0, xiRank: String(hitP[2] || ''), xiRoll: String(hitP[3] || '') });
      }
    } else if (hitW) {
      waitCount++;
      poolMap[pk].inWaiting++;
      zoneMap[zName].inWaiting++;
      bands[bKey].wait++;
      const pgNameW = String(hitW[0] || 'XI–XII PG');
      if (roll) byIxRoll[roll] = { t: 'W', s: pgNameW, sc: Number(hitW[1]) || 0, rk: String(hitW[2] || ''), r: String(hitW[3] || ''), m: String(hitW[4] || '') };
    }
  }

  const totalVac = (offSubj && offSubj.vac) ? offSubj.vac : Object.keys(poolMap).reduce(function(acc, k) { return acc + (poolMap[k].vac || 0); }, 0);
  const effRemaining = Math.max(0, totalIx - panelCount);
  const oldRatio = totalVac > 0 ? Number((totalIx / totalVac).toFixed(2)) : 1.60;
  const newRatio = totalVac > 0 ? Number((effRemaining / totalVac).toFixed(2)) : 1.60;
  const panelPct = totalIx > 0 ? Number((100 * panelCount / totalIx).toFixed(1)) : 0;
  const top25Pct = bands.top.total > 0 ? Number((100 * bands.top.panel / bands.top.total).toFixed(1)) : 0;

  const estLow = Math.max(0.1, Number(((top25Pct * 0.045) + ((oldRatio - newRatio) * 1.4)).toFixed(1)));
  const estHigh = Number((estLow * 1.65).toFixed(1));
  const reliefTier = panelPct >= 15 ? 'HIGH' : (panelPct >= 6 ? 'MODERATE' : 'LOW');

  const pools = Object.keys(poolMap).map(function(k) {
    const p = poolMap[k];
    const rem = Math.max(0, p.called - p.inPanel);
    return {
      med: p.med, vCat: p.vCat, vGen: p.vGen, vac: p.vac, called: p.called,
      inPanel: p.inPanel, inWaiting: p.inWaiting, effRemaining: rem,
      oldRatio: p.vac > 0 ? Number((p.called / p.vac).toFixed(2)) : 0,
      newRatio: p.vac > 0 ? Number((rem / p.vac).toFixed(2)) : 0,
      panelPct: p.called > 0 ? Number((100 * p.inPanel / p.called).toFixed(1)) : 0
    };
  }).sort(function(a, b) { return (b.inPanel - a.inPanel) || (b.called - a.called); });

  const byZone = Object.keys(zoneMap).map(function(k) {
    const z = zoneMap[k];
    return { zone: z.zone, called: z.called, inPanel: z.inPanel, inWaiting: z.inWaiting, panelPct: z.called > 0 ? Number((100 * z.inPanel / z.called).toFixed(1)) : 0 };
  }).sort(function(a, b) { return b.inPanel - a.inPanel; });

  const pgBreakdown = Object.keys(byPgSubj).map(function(k) {
    return { subject: k, count: byPgSubj[k], pct: panelCount > 0 ? Number((100 * byPgSubj[k] / panelCount).toFixed(1)) : 0 };
  }).sort(function(a, b) { return b.count - a.count; });

  samplePanel.sort(function(a, b) { return (b.ixScore - a.ixScore) || (b.xiScore - a.xiScore); });

  const scoreBands = ['top', 'mid', 'low'].map(function(k) {
    const b = bands[k];
    return {
      key: k, label: b.label, total: b.total, panel: b.panel, wait: b.wait,
      panelPct: b.total > 0 ? Number((100 * b.panel / b.total).toFixed(1)) : 0
    };
  });

  const payload = {
    ok: true,
    subjectKey: keyClean,
    subjectName: ixSubj.name,
    totalIx: totalIx,
    totalVac: totalVac,
    panelCount: panelCount,
    panelPct: panelPct,
    waitCount: waitCount,
    waitPct: totalIx > 0 ? Number((100 * waitCount / totalIx).toFixed(1)) : 0,
    effRemaining: effRemaining,
    oldRatio: oldRatio,
    newRatio: newRatio,
    ratioDrop: Number(Math.max(0, oldRatio - newRatio).toFixed(2)),
    reliefTier: reliefTier,
    estCutoffRelief: panelCount > 0 ? ('−' + estLow + ' to −' + estHigh + ' marks') : 'Minimal',
    indexMeta: idx.meta,
    pgBreakdown: pgBreakdown,
    byZone: byZone,
    scoreBands: scoreBands,
    pools: pools,
    topOverlaps: samplePanel,
    byIxRoll: byIxRoll
  };

  cachePutBigJson_(resCacheKey, payload, 21600);
  return payload;
}

// Fast progressive Admin pre-warmer: pass targetIxKey to warm 1 IX-X subject in ~2s (zero timeout!)

// ==================== v12.8.0 COMBINATORIAL CROSS-PANEL & AHEAD-OF-ME INTELLIGENCE ENGINE ====================
function normalizeComboCat_(v) {
  const s = String(v || '').toUpperCase().trim();
  if (!s || s === 'ALL' || s === 'ANY') return 'ALL';
  if (/GENERAL|UR|UNRES|^GEN$/.test(s)) return 'GEN';
  if (/SC.*PH|PH.*SC/.test(s)) return 'SC(PH)';
  if (/OBC/.test(s)) return 'OBC';
  if (/EWS/.test(s)) return 'EWS';
  if (/^SC\b/.test(s)) return 'SC';
  if (/^ST\b/.test(s)) return 'ST';
  if (/PH|PWD|OH|VH|HI/.test(s)) return 'PH';
  return s;
}

function normalizeComboZone_(v) {
  const s = String(v || '').toLowerCase().trim();
  if (!s || s === 'all' || s === 'any') return 'ALL';
  if (s === '1' || /eastern|burdwan|bardhaman/.test(s) && !/south/.test(s)) return '1';
  if (s === '2' || /northern|malda|north/.test(s)) return '2';
  if (s === '3' || /southern|kolkata/.test(s) && !/east/.test(s)) return '3';
  if (s === '4' || /western|bankura|west/.test(s)) return '4';
  if (s === '5' || /south[\s-]*east|barasat/.test(s)) return '5';
  return 'ALL';
}

function matchesTargetXiSubj_(pgSubjName, targetXiRaw) {
  const t = String(targetXiRaw || '').trim().toLowerCase();
  if (!t || t === 'all' || t === 'any') return true;
  const hay = String(pgSubjName || '').toLowerCase();
  if (hay.indexOf(t) >= 0) return true;
  // Support comma/plus separated combinations like "physics, chemistry" or "physics+math"
  const parts = t.split(/[,+&\/]+/).map(function(x) { return x.trim(); }).filter(Boolean);
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (hay.indexOf(p) >= 0) return true;
    if (p === 'phy' && hay.indexOf('physic') >= 0) return true;
    if (p === 'chem' && hay.indexOf('chem') >= 0) return true;
    if ((p === 'bio' || p === 'life science') && /bio|botan|zool|physiol|nutri/.test(hay)) return true;
    if ((p === 'cs' || p === 'comp sci') && /comput/.test(hay)) return true;
  }
  return false;
}

function buildMultiHitXiOverlapIndex_(masterSs, registry, ixSubj, targetXiFilter, forceRefreshOpt) {
  const hitsByKey = {};  // key -> [ { status:'PANEL'|'WAITING', subj, score, rank, roll, med } ]
  const hitsByRoll = {}; // roll -> [ ... ]
  const scannedSources = [];
  const xiSubjectsSeen = {};

  const addHit = function(idKey, roll, status, subjName, score, rank, med) {
    const cleanSubj = String(subjName || 'XI–XII PG').trim();
    xiSubjectsSeen[cleanSubj] = true;
    const rec = {
      status: status,
      subj: cleanSubj,
      score: Number(score) || 0,
      rank: String(rank || ''),
      roll: String(roll || '').trim(),
      med: String(med || 'Bengali').trim()
    };
    const pushDedup = function(map, k) {
      if (!k) return;
      if (!map[k]) map[k] = [];
      for (let i = 0; i < map[k].length; i++) {
        const ex = map[k][i];
        if (ex.subj.toLowerCase() === rec.subj.toLowerCase()) {
          // Prefer PANEL over WAITING for the same XI-XII subject
          if (ex.status === 'WAITING' && rec.status === 'PANEL') map[k][i] = rec;
          return;
        }
      }
      map[k].push(rec);
    };
    pushDedup(hitsByKey, idKey);
    if (rec.roll) pushDedup(hitsByRoll, rec.roll);
  };

  // 1. Seed ALL 14 Phase-1 PG Merit subjects from P1Data.html (0 ms!)
  try {
    const p1m = getP1MeritData_();
    if (p1m && Array.isArray(p1m.rows)) {
      const mS = p1m.S || [], mM = p1m.M || [];
      for (let i = 0; i < p1m.rows.length; i++) {
        const r = p1m.rows[i];
        const nm = normOverlapName_(r[6]), db = normOverlapDob_(r[9]);
        if (!nm || !db) continue;
        addHit(nm + '|' + db, r[5], 'PANEL', String(mS[r[0]] || 'XI–XII PG'), r[10], r[11] || ('SL ' + r[4]), mM[r[1]] || 'Bengali');
      }
      scannedSources.push('Phase-1 Merit (14 PG)');
    }
  } catch (eP1) {}

  // 2. Scan linked LIVE XI-XII PG sheets + any explicitly requested targetXiFilter sheets + hot-cached PG sheets!
  const xiLive = (registry || []).filter(function(s) {
    const lv = String(s.level || 'XI–XII').toUpperCase();
    return String(s.status || '').toUpperCase() === 'LIVE' && lv.indexOf('IX') !== 0 && lv !== 'NTS' && String(s.stage || '').toUpperCase() !== 'INTERVIEW_LIST';
  });
  const linked = findLinkedXiSubjectsForIx_(ixSubj, xiLive);
  const mustScan = {};
  linked.forEach(function(s) { mustScan[s.key] = true; });

  const tFilter = String(targetXiFilter || '').trim();
  if (tFilter && tFilter.toLowerCase() !== 'all') {
    xiLive.forEach(function(s) {
      if (matchesTargetXiSubj_(s.name + ' ' + s.key, tFilter)) mustScan[s.key] = true;
    });
  }

  const epoch = getBundleCacheEpoch_();
  const mergeMini = function(mini) {
    if (!mini) return;
    const pObj = mini.p || {};
    Object.keys(pObj).forEach(function(k) {
      const rec = pObj[k];
      addHit(k, rec[3], 'PANEL', rec[0] || mini.name, rec[1], rec[2], rec[4]);
    });
    const wObj = mini.w || {};
    Object.keys(wObj).forEach(function(k) {
      const rec = wObj[k];
      addHit(k, rec[3], 'WAITING', rec[0] || mini.name, rec[1], rec[2], rec[4]);
    });
    if (mini.name && scannedSources.indexOf(mini.name) < 0) scannedSources.push(mini.name);
  };

  for (let i = 0; i < xiLive.length; i++) {
    const s = xiLive[i];
    if (mustScan[s.key]) {
      try { mergeMini(readXiSubjectMiniIndex_(masterSs, s, forceRefreshOpt)); } catch (eM) {}
    } else {
      const hotMini = cacheGetBigJson_('XI_MINI_V4_' + epoch + '_' + s.key);
      if (hotMini && (hotMini.p || hotMini.w)) mergeMini(hotMini);
    }
  }

  return {
    hitsByKey: hitsByKey,
    hitsByRoll: hitsByRoll,
    scannedSources: scannedSources,
    availableXiSubjects: Object.keys(xiSubjectsSeen).sort()
  };
}

function analyzeCrossPanelCombinations(payload) {
  const p = payload || {};
  const masterSs = getSpreadsheet_();
  const registry = readSubjectRegistry_(masterSs);
  const allLive = registry.filter(function(s) {
    return String(s.status || '').toUpperCase() === 'LIVE' && String(s.level || '').toUpperCase() !== 'NTS';
  });
  const ixLive = allLive.filter(function(s) {
    const lv = String(s.level || '').toUpperCase();
    return lv.indexOf('IX') === 0 || String(s.stage || '').toUpperCase() === 'INTERVIEW_LIST';
  });
  const xiLive = allLive.filter(function(s) {
    const lv = String(s.level || '').toUpperCase();
    return lv.indexOf('IX') !== 0 && String(s.stage || '').toUpperCase() !== 'INTERVIEW_LIST';
  });

  const reqLevel = String(p.level || 'AUTO').toUpperCase().replace(/–/g, '-').trim();
  const rawSubj = String(p.ixSubject || p.subjectKey || p.subject || 'ix_x_physical_science').trim();
  let srcSubj = null;

  if (reqLevel === 'XI-XII') {
    const low = rawSubj.toLowerCase();
    srcSubj = xiLive.find(function(s) { return s.key === low || String(s.name || '').toLowerCase().indexOf(low) >= 0; }) || xiLive[0];
  } else if (reqLevel === 'IX-X') {
    let ixKey = resolveIxXSubjectKey_(rawSubj);
    if (!ixKey) {
      const low = rawSubj.toLowerCase();
      const hit = ixLive.find(function(s) { return s.key === low || String(s.name || '').toLowerCase().indexOf(low) >= 0; });
      ixKey = hit ? hit.key : (ixLive[0] ? ixLive[0].key : '');
    }
    srcSubj = ixLive.find(function(s) { return s.key === ixKey; }) || ixLive[0];
  } else {
    // AUTO: match exact key first, then IX-X alias, then XI-XII name
    const low = rawSubj.toLowerCase();
    srcSubj = allLive.find(function(s) { return s.key === low; }) || null;
    if (!srcSubj) {
      const ixK = resolveIxXSubjectKey_(rawSubj);
      if (ixK && !/xi|11|12|pg\b/i.test(rawSubj)) srcSubj = ixLive.find(function(s) { return s.key === ixK; }) || null;
    }
    if (!srcSubj) srcSubj = allLive.find(function(s) { return String(s.name || '').toLowerCase().indexOf(low) >= 0; }) || ixLive[0] || xiLive[0];
  }

  if (!srcSubj) return { ok: false, error: 'No LIVE subject found in Subject_Registry.' };
  const isIxSource = String(srcSubj.level || '').toUpperCase().indexOf('IX') === 0 || String(srcSubj.stage || '').toUpperCase() === 'INTERVIEW_LIST';

  const bundle = loadSubjectBundle_(masterSs, srcSubj);
  const baseRows = (bundle && bundle.unique && Array.isArray(bundle.unique.rows)) ? bundle.unique.rows : [];
  if (!baseRows.length) return { ok: false, error: 'No candidate rows found in ' + srcSubj.name + ' sheet.' };

  const targetXiSubj = String(p.targetXiSubject || 'ALL').trim();
  const targetXiStatus = String(p.targetXiStatus || 'BOTH').toUpperCase().trim();
  const compareMode = String(p.compareMode || 'AHEAD_STRICT').toUpperCase().trim();
  const expFilter = String(p.expType || 'ALL').toUpperCase().trim();
  const candCatFilter = normalizeComboCat_(p.candidateCategory || 'ALL');
  const idx = isIxSource ? buildMultiHitXiOverlapIndex_(masterSs, registry, srcSubj, targetXiSubj, Boolean(p.forceRefresh)) : { hitsByKey: {}, hitsByRoll: {}, scannedSources: [srcSubj.name + ' (XI–XII)'], availableXiSubjects: [] };

  const h = bundle.unique.headers;
  const iRoll = findHeaderFlex_(h, ['Roll_No', 'RollNo', 'Roll']);
  const iName = findHeaderFlex_(h, ['Name', 'Candidate_Name', 'CandidateName']);
  const iDob  = findHeaderFlex_(h, ['DOB', 'Date_of_Birth', 'DateOfBirth']);
  const iMed  = findHeaderFlex_(h, ['Medium']);
  const iVC   = findHeaderFlex_(h, ['Vacancy_Category', 'VacCat']);
  const iVG   = findHeaderFlex_(h, ['Vacancy_Gender', 'VacGen']);
  const iCC   = findHeaderFlex_(h, ['Candidate_Category', 'CandCat', 'Category']);
  const iCG   = findHeaderFlex_(h, ['Candidate_Gender', 'Gender']);
  const iTot  = findHeaderFlex_(h, ['Total', 'Total_Pre_Interview', 'Total_Marks']);
  const iWr   = findHeaderFlex_(h, ['Written', 'Written_Marks', 'OMR', 'Written_OMR']);
  const iAc   = findHeaderFlex_(h, ['Academic', 'Acad', 'Educational_Qualification', 'Qualification']);
  const iExp  = findHeaderFlex_(h, ['Experience_Score', 'Experience', 'Exp', 'Teaching_Exp']);
  const iVac  = findHeaderFlex_(h, ['Vacancies']);
  const iSl   = findHeaderFlex_(h, ['SL_No', 'List_Sl_No']);

  const ZONE_NAMES = { '1': 'Eastern (Burdwan)', '2': 'Northern (Malda)', '3': 'Southern (Kolkata)', '4': 'Western (Bankura)', '5': 'South-Eastern (Barasat)' };
  const offSubj = (isIxSource && OFFICIAL_IX_X_DATA && OFFICIAL_IX_X_DATA.subjects && OFFICIAL_IX_X_DATA.subjects[srcSubj.key]) ? OFFICIAL_IX_X_DATA.subjects[srcSubj.key] : null;
  const offVacMap = {};
  if (offSubj && Array.isArray(offSubj.cells)) {
    offSubj.cells.forEach(function(c) { offVacMap[c[0] + '|' + c[1] + '|' + c[2]] = Number(c[3]) || 0; });
  }

  const cands = [];
  for (let i = 0; i < baseRows.length; i++) {
    const r = baseRows[i];
    const roll = iRoll >= 0 ? String(r[iRoll] || '').trim() : '';
    const name = iName >= 0 ? String(r[iName] || '').trim() : '';
    const dobRaw = iDob >= 0 ? r[iDob] : '';
    const med = (iMed >= 0 && String(r[iMed] || '').trim()) ? String(r[iMed]).trim() : 'Bengali';
    const vCat = normalizeComboCat_(iVC >= 0 ? r[iVC] : 'GEN');
    const vGen = (iVG >= 0 && /FEMALE/i.test(String(r[iVG])) && !/MALE\s*\//i.test(String(r[iVG]))) ? 'FEMALE' : 'MALE/FEMALE';
    const cCat = normalizeComboCat_(iCC >= 0 ? r[iCC] : vCat);
    const cGenRaw = iCG >= 0 ? String(r[iCG] || '').toUpperCase().trim() : '';
    const isFemale = cGenRaw ? (cGenRaw.indexOf('F') === 0) : (vGen === 'FEMALE');
    const tot = iTot >= 0 ? (Number(r[iTot]) || 0) : 0;
    const wr  = iWr >= 0 ? (Number(r[iWr]) || 0) : 0;
    const ac  = iAc >= 0 ? (Number(r[iAc]) || 0) : 0;
    const exp = iExp >= 0 ? (Number(r[iExp]) || 0) : 0;
    const sl  = iSl >= 0 ? (Number(r[iSl]) || (i + 1)) : (i + 1);
    const vac = (iVac >= 0 ? (Number(r[iVac]) || 0) : 0) || offVacMap[med + '|' + vCat + '|' + vGen] || 0;
    const zCode = ZONE_NAMES[roll.charAt(0)] ? roll.charAt(0) : '0';
    const zName = ZONE_NAMES[zCode] || 'Other Zone';

    let mergedHits = [];
    if (isIxSource) {
      const idKey = normOverlapName_(name) + '|' + normOverlapDob_(dobRaw);
      const kHits = (idKey.length > 3 && idx.hitsByKey[idKey]) ? idx.hitsByKey[idKey] : [];
      const rHits = (roll && idx.hitsByRoll[roll]) ? idx.hitsByRoll[roll] : [];
      mergedHits = kHits.slice();
      for (let hIdx = 0; hIdx < rHits.length; hIdx++) {
        const rh = rHits[hIdx];
        if (!mergedHits.some(function(x) { return x.subj.toLowerCase() === rh.subj.toLowerCase(); })) mergedHits.push(rh);
      }
    }

    cands.push({
      roll: roll, name: name, dob: normOverlapDob_(dobRaw), med: med,
      vCat: vCat, vGen: vGen, cCat: cCat, isFemale: isFemale,
      score: tot, wr: wr, ac: ac, exp: exp, sl: sl, vac: vac,
      zCode: zCode, zone: zName, xiHits: mergedHits
    });
  }

  cands.sort(function(a, b) { return (b.score - a.score) || (b.wr - a.wr) || (a.sl - b.sl); });

  const qRaw = String(p.query || '').trim();
  let anchor = null;
  if (qRaw) {
    const rMatch = qRaw.match(/\b(\d{10,14})\b/);
    if (rMatch) anchor = cands.find(function(c) { return c.roll === rMatch[1]; }) || null;
    if (!anchor) {
      const tokens = qRaw.toLowerCase().replace(/[^a-z\s]/g, ' ').trim().split(/\s+/).filter(function(w) { return w.length >= 2; });
      if (tokens.length) {
        anchor = cands.find(function(c) {
          const nm = c.name.toLowerCase();
          return tokens.every(function(t) { return nm.indexOf(t) >= 0; });
        }) || null;
      }
    }
    if (!anchor) {
      return {
        ok: false, notFound: true,
        error: 'Could not find "' + qRaw + '" in ' + srcSubj.name + '. Check spelling/Roll No., or enter your Score + Category to simulate!'
      };
    }
  }

  const hasExplicitScore = (p.score !== undefined && p.score !== null && String(p.score).trim() !== '' && !isNaN(Number(p.score)));
  const refScore = hasExplicitScore ? Number(p.score) : (anchor ? anchor.score : null);
  const effMed = (p.medium && String(p.medium).toUpperCase() !== 'ALL') ? String(p.medium).trim() : (anchor ? anchor.med : 'Bengali');
  const effCat = (p.category && String(p.category).toUpperCase() !== 'ALL') ? normalizeComboCat_(p.category) : (anchor ? anchor.cCat : 'ALL');
  const effGenRaw = String(p.gender || '').toUpperCase().trim();
  const effGen = (effGenRaw && effGenRaw !== 'ALL') ? effGenRaw : (anchor ? (anchor.isFemale ? 'FEMALE' : 'MALE') : 'ALL');
  const effZone = (p.zone && String(p.zone).toUpperCase() !== 'ALL') ? normalizeComboZone_(p.zone) : (anchor ? anchor.zCode : 'ALL');
  const maxSc = isIxSource ? 80 : 100;

  const isInEligiblePool = function(c) {
    if (effMed !== 'ALL' && c.med.toLowerCase() !== effMed.toLowerCase()) return false;
    if (effCat !== 'ALL') {
      const okCat = (c.vCat === effCat || c.cCat === effCat || c.vCat === 'GEN');
      if (!okCat) return false;
    }
    if (effGen === 'MALE' && c.vGen === 'FEMALE') return false;
    if (effGen === 'MALE/FEMALE' && c.vGen === 'FEMALE') return false;
    return true;
  };
  const isInExactBlock = function(c) {
    if (effMed !== 'ALL' && c.med.toLowerCase() !== effMed.toLowerCase()) return false;
    const tCat = anchor ? anchor.vCat : (effCat === 'ALL' ? 'GEN' : effCat);
    const tGen = anchor ? anchor.vGen : (effGen === 'FEMALE' ? 'FEMALE' : 'MALE/FEMALE');
    return c.vCat === tCat && c.vGen === tGen;
  };
  const isAheadFn = function(c) {
    if (anchor && c.roll && anchor.roll && c.roll === anchor.roll) return false;
    if (compareMode === 'ALL_IN_FILTER' || refScore === null) return true;
    if (compareMode === 'AHEAD_OR_TIED') return c.score >= refScore;
    if (c.score > refScore) return true;
    if (anchor && c.score === refScore && (c.wr > anchor.wr || (c.wr === anchor.wr && c.sl < anchor.sl))) return true;
    return false;
  };
  const matchExpFn = function(c) {
    if (expFilter === 'EXPERIENCED') return c.exp > 0;
    if (expFilter === 'FRESHER') return c.exp <= 0;
    return true;
  };

  const mkScope = function(label) {
    return { label: label, totalAhead: 0, targetPanel: 0, targetWait: 0, targetAny: 0, anyXiPanel: 0, anyXiWait: 0, anyXiBoth: 0, expAhead: 0, fresherAhead: 0, vacancies: 0 };
  };
  const scOverall = mkScope('Overall ' + srcSubj.name + ' (' + effMed + ')');
  const scEligible = mkScope('Eligible Competing Pool (' + effMed + ' · ' + (effCat === 'ALL' ? 'All Cat' : (effCat === 'GEN' ? 'GEN' : ('GEN + ' + effCat))) + ' · ' + (effGen === 'ALL' ? 'All Gender' : effGen) + ')');
  const scExact = mkScope('Exact Vacancy Block (' + effMed + ' · ' + (anchor ? anchor.vCat : (effCat === 'ALL' ? 'GEN' : effCat)) + ' · ' + (anchor ? anchor.vGen : (effGen === 'FEMALE' ? 'FEMALE' : 'MALE/FEMALE')) + ')');
  const scZone = mkScope('Same Zone (' + (ZONE_NAMES[effZone] || 'All 5 Zones') + ')');

  const exactVCat = anchor ? anchor.vCat : (effCat === 'ALL' ? 'GEN' : effCat);
  const exactVGen = anchor ? anchor.vGen : (effGen === 'FEMALE' ? 'FEMALE' : 'MALE/FEMALE');
  scExact.vacancies = offVacMap[effMed + '|' + exactVCat + '|' + exactVGen] || (anchor ? anchor.vac : 0);
  if (offSubj && Array.isArray(offSubj.cells)) {
    offSubj.cells.forEach(function(cell) {
      if (effMed !== 'ALL' && String(cell[0]).toLowerCase() !== effMed.toLowerCase()) return;
      const v = Number(cell[3]) || 0;
      scOverall.vacancies += v;
      const cCatOk = (effCat === 'ALL' || cell[1] === effCat || cell[1] === 'GEN');
      const cGenOk = (effGen === 'ALL' || effGen === 'FEMALE' || cell[2] !== 'FEMALE');
      if (cCatOk && cGenOk) scEligible.vacancies += v;
    });
  }

  const mkBucket = function(lbl) {
    return { label: lbl, total: 0, freshers: 0, experienced: 0, male: 0, female: 0, inMyZone: 0, targetPanel: 0, targetWait: 0, anyPanel: 0, anyWait: 0 };
  };
  const bumpBucket = function(b, c, hasTgtP, hasTgtW, hasAnyP, hasAnyW) {
    b.total++;
    if (c.exp > 0) b.experienced++; else b.freshers++;
    if (c.isFemale) b.female++; else b.male++;
    if (effZone !== 'ALL' && c.zCode === effZone) b.inMyZone++;
    if (hasTgtP) b.targetPanel++;
    if (hasTgtW) b.targetWait++;
    if (hasAnyP) b.anyPanel++;
    if (hasAnyW) b.anyWait++;
  };

  const byXiSubj = {}, byCandCat = {}, byVacCat = {}, byGen = {}, byZone = {};
  const byExp = { exp: mkBucket('Experienced (>0 Exp)'), fr: mkBucket('Fresher (0 Exp)') };
  const bandKeys = isIxSource ? ['70–80', '65–69.9', '60–64.9', '55–59.9', '<55'] : ['85–100', '75–84.9', '65–74.9', '55–64.9', '<55'];
  const byBand = {};
  bandKeys.forEach(function(k) { byBand[k] = mkBucket(k + ' / ' + maxSc); });
  const matchedAheadList = [];

  const bumpScope = function(sc, c, hasTgtP, hasTgtW, hasAnyP, hasAnyW) {
    sc.totalAhead++;
    if (c.exp > 0) sc.expAhead++; else sc.fresherAhead++;
    if (hasTgtP) sc.targetPanel++;
    if (hasTgtW) sc.targetWait++;
    if (hasTgtP || hasTgtW) sc.targetAny++;
    if (hasAnyP) sc.anyXiPanel++;
    if (hasAnyW) sc.anyXiWait++;
    if (hasAnyP || hasAnyW) sc.anyXiBoth++;
  };

  for (let i = 0; i < cands.length; i++) {
    const c = cands[i];
    if (effMed !== 'ALL' && c.med.toLowerCase() !== effMed.toLowerCase()) continue;
    if (!matchExpFn(c)) continue;
    if (candCatFilter !== 'ALL' && c.cCat !== candCatFilter) continue;
    if (!isAheadFn(c)) continue;

    let hasAnyP = false, hasAnyW = false, hasTgtP = false, hasTgtW = false;
    const tgtHits = [];
    for (let k = 0; k < c.xiHits.length; k++) {
      const ht = c.xiHits[k];
      if (ht.status === 'PANEL') hasAnyP = true;
      else if (ht.status === 'WAITING') hasAnyW = true;
      if (matchesTargetXiSubj_(ht.subj, targetXiSubj)) {
        if (ht.status === 'PANEL') hasTgtP = true;
        else if (ht.status === 'WAITING') hasTgtW = true;
        if (targetXiStatus === 'BOTH' || ht.status === targetXiStatus) tgtHits.push(ht);
      }
    }

    bumpScope(scOverall, c, hasTgtP, hasTgtW, hasAnyP, hasAnyW);
    const inElig = isInEligiblePool(c);
    if (inElig) bumpScope(scEligible, c, hasTgtP, hasTgtW, hasAnyP, hasAnyW);
    if (isInExactBlock(c)) bumpScope(scExact, c, hasTgtP, hasTgtW, hasAnyP, hasAnyW);
    const inZone = (effZone === 'ALL' || c.zCode === effZone);
    if (inZone && inElig) bumpScope(scZone, c, hasTgtP, hasTgtW, hasAnyP, hasAnyW);

    const inActiveMatrix = inElig && (p.zone && String(p.zone).toUpperCase() !== 'ALL' ? (c.zCode === effZone) : true);
    if (!inActiveMatrix) continue;

    c.xiHits.forEach(function(ht) {
      if (!byXiSubj[ht.subj]) byXiSubj[ht.subj] = { subject: ht.subj, panel: 0, waiting: 0, total: 0, freshers: 0, experienced: 0, obc: 0, isTarget: matchesTargetXiSubj_(ht.subj, targetXiSubj) };
      if (ht.status === 'PANEL') byXiSubj[ht.subj].panel++;
      else byXiSubj[ht.subj].waiting++;
      byXiSubj[ht.subj].total++;
      if (c.exp > 0) byXiSubj[ht.subj].experienced++; else byXiSubj[ht.subj].freshers++;
      if (c.cCat === 'OBC') byXiSubj[ht.subj].obc++;
    });

    if (!byCandCat[c.cCat]) byCandCat[c.cCat] = mkBucket(c.cCat);
    bumpBucket(byCandCat[c.cCat], c, hasTgtP, hasTgtW, hasAnyP, hasAnyW);

    if (!byVacCat[c.vCat]) byVacCat[c.vCat] = mkBucket(c.vCat);
    bumpBucket(byVacCat[c.vCat], c, hasTgtP, hasTgtW, hasAnyP, hasAnyW);

    if (!byGen[c.vGen]) byGen[c.vGen] = mkBucket(c.vGen);
    bumpBucket(byGen[c.vGen], c, hasTgtP, hasTgtW, hasAnyP, hasAnyW);

    if (!byZone[c.zone]) byZone[c.zone] = mkBucket(c.zone);
    bumpBucket(byZone[c.zone], c, hasTgtP, hasTgtW, hasAnyP, hasAnyW);

    bumpBucket(c.exp > 0 ? byExp.exp : byExp.fr, c, hasTgtP, hasTgtW, hasAnyP, hasAnyW);

    const bk = isIxSource
      ? (c.score >= 70 ? '70–80' : (c.score >= 65 ? '65–69.9' : (c.score >= 60 ? '60–64.9' : (c.score >= 55 ? '55–59.9' : '<55'))))
      : (c.score >= 85 ? '85–100' : (c.score >= 75 ? '75–84.9' : (c.score >= 65 ? '65–74.9' : (c.score >= 55 ? '55–64.9' : '<55'))));
    bumpBucket(byBand[bk], c, hasTgtP, hasTgtW, hasAnyP, hasAnyW);

    const pushToRoster = isIxSource ? (tgtHits.length > 0 || targetXiSubj === 'ALL') : true;
    if (pushToRoster && matchedAheadList.length < 150) {
      const bestH = tgtHits.length ? tgtHits.slice().sort(function(x, y) {
        if (x.status !== y.status) return x.status === 'PANEL' ? -1 : 1;
        return y.score - x.score;
      })[0] : null;
      matchedAheadList.push({
        roll: c.roll, name: c.name, ixScore: c.score, wr: c.wr, exp: c.exp,
        cCat: c.cCat, vCat: c.vCat, vGen: c.vGen, zone: c.zone,
        xiSubj: bestH ? bestH.subj : '—', xiStatus: bestH ? bestH.status : 'NONE',
        xiScore: bestH ? bestH.score : 0, xiRank: bestH ? bestH.rank : '',
        allXiCount: c.xiHits.length
      });
    }
  }

  const rawRank = scEligible.totalAhead + 1;
  const vac = scEligible.vacancies || scExact.vacancies || 0;
  const drop80 = Math.round(scEligible.anyXiPanel * 0.8);
  const drop100 = scEligible.anyXiPanel;
  const dropWl = scEligible.anyXiPanel + Math.round(scEligible.anyXiWait * 0.25);
  const mkScen = function(name, vacated) {
    const nr = Math.max(1, rawRank - vacated);
    const status = vac > 0 ? (nr <= vac ? ('🟢 SAFE INSIDE 1.0x (' + nr + ' / ' + vac + ' seats)') : ('🟡 ' + (nr - vac) + ' outside 1.0x line (' + nr + ' / ' + vac + ')')) : ('Rank #' + nr);
    return { name: name, vacated: vacated, newRank: nr, status: status };
  };
  const scenarios = isIxSource ? [
    mkScen('Current Raw Rank (0% XI–XII Vacation)', 0),
    mkScen('Conservative (80% of XI–XII Panelists Vacate)', drop80),
    mkScen('Full Panel Migration (100% XI–XII Panelists Vacate)', drop100),
    mkScen('Panel + 25% XI–XII Waiting List Upgrade', dropWl)
  ] : [
    mkScen('Current Pool Standing', 0),
    mkScen('Among Freshers Only', scEligible.expAhead)
  ];

  const sortMapDesc = function(obj) {
    return Object.keys(obj).map(function(k) { return obj[k]; }).sort(function(a, b) { return (b.total - a.total) || (b.targetPanel - a.targetPanel); });
  };
  const catList = sortMapDesc(byCandCat);
  const plainSummary = scEligible.totalAhead + ' candidates ahead (' + scEligible.fresherAhead + ' Freshers, ' + scEligible.expAhead + ' Experienced)' +
    (catList.length ? ('. By Category: ' + catList.slice(0, 5).map(function(c) { return c.label + ': ' + c.total + ' (' + c.freshers + ' Fr, ' + c.experienced + ' Exp)'; }).join(' · ')) : '') +
    (isIxSource && scEligible.anyXiPanel > 0 ? ('. XI–XII Panel overlap ahead: ' + scEligible.anyXiPanel + ' (' + scEligible.targetPanel + ' in ' + targetXiSubj + ').') : '');

  return {
    ok: true,
    level: isIxSource ? 'IX–X' : 'XI–XII',
    maxScore: maxSc,
    ixSubject: srcSubj.name,
    ixSubjectKey: srcSubj.key,
    totalIxInSheet: cands.length,
    plainSummary: plainSummary,
    filters: {
      query: qRaw, refScore: refScore, medium: effMed, category: effCat, candidateCategory: candCatFilter,
      gender: effGen, zone: ZONE_NAMES[effZone] || 'All 5 Zones', expType: expFilter,
      targetXiSubject: targetXiSubj, targetXiStatus: targetXiStatus, compareMode: compareMode
    },
    anchor: anchor ? {
      name: anchor.name, roll: anchor.roll, score: anchor.score, wr: anchor.wr, ac: anchor.ac, exp: anchor.exp,
      med: anchor.med, vCat: anchor.vCat, vGen: anchor.vGen, cCat: anchor.cCat, zone: anchor.zone,
      selfXiHits: anchor.xiHits
    } : null,
    scopes: { overall: scOverall, eligiblePool: scEligible, exactBlock: scExact, sameZone: scZone },
    scenarios: scenarios,
    combinations: {
      byXiSubject: Object.keys(byXiSubj).map(function(k) { return byXiSubj[k]; }).sort(function(a, b) { return (b.panel - a.panel) || (b.total - a.total); }),
      byCandidateCategory: catList,
      byCategory: sortMapDesc(byVacCat),
      byGender: sortMapDesc(byGen),
      byZone: sortMapDesc(byZone),
      byExperience: [byExp.fr, byExp.exp],
      byScoreBand: bandKeys.map(function(k) { return byBand[k]; })
    },
    matchedAheadList: matchedAheadList,
    scannedSources: idx.scannedSources,
    availableXiSubjects: idx.availableXiSubjects,
    availableIxSubjects: ixLive.map(function(s) { return { key: s.key, name: s.name }; })
  };
}


// ==================== v12.10.0 UNIFIED 4-WAY CROSS-SELECTION ENGINE (XI–XII ↔ IX–X ↔ GROUP C ↔ GROUP D) ====================
function findLinkedIxSubjectsForXi_(xiSubj, ixLive) {
  const hay = (String(xiSubj.key || '') + ' ' + String(xiSubj.name || '')).toLowerCase();
  const rules = [
    { xi: /physic|chemi|electro/,                  ix: /physical|phy[\s_-]*sci|math/ },
    { xi: /bio|botan|zool|nutri|physiol|micro|env/, ix: /life[\s_-]*sci|bio/ },
    { xi: /math|stat/,                             ix: /math|physical|phy[\s_-]*sci/ },
    { xi: /comp[\s_-]*sci/,                        ix: /math|physical/ },
    { xi: /bengali/,                               ix: /bengali/ },
    { xi: /english/,                               ix: /english/ },
    { xi: /history/,                               ix: /history/ },
    { xi: /geograph/,                              ix: /geograph/ },
    { xi: /hindi/,                                 ix: /hindi/ },
    { xi: /urdu/,                                  ix: /urdu/ },
    { xi: /nepali/,                                ix: /nepali/ },
    { xi: /sanskrit/,                              ix: /sanskrit/ }
  ];
  let pat = null;
  for (let i = 0; i < rules.length; i++) {
    if (rules[i].xi.test(hay)) { pat = rules[i].ix; break; }
  }
  const matched = [];
  for (let i = 0; i < ixLive.length; i++) {
    const s = ixLive[i];
    const iHay = (String(s.key || '') + ' ' + String(s.name || '')).toLowerCase();
    if (pat ? pat.test(iHay) : (iHay.indexOf(hay.replace(/[^a-z]/g, '').slice(0, 5)) >= 0)) {
      matched.push(s);
    }
  }
  return matched;
}

function readIxSubjectMiniIndex_(masterSs, subj, forceRefreshOpt) {
  const epoch = getBundleCacheEpoch_();
  const mKey = 'IX_MINI_V1_' + epoch + '_' + String(subj.key || '').toLowerCase();
  if (!forceRefreshOpt) {
    const cached = cacheGetBigJson_(mKey);
    if (cached && cached.p && Object.keys(cached.p).length > 0) return cached;
  }
  const pMap = {};
  try {
    const bundle = loadSubjectBundle_(masterSs, subj);
    const comp = bundle && bundle.unique;
    if (comp && Array.isArray(comp.headers) && Array.isArray(comp.rows)) {
      const h = comp.headers;
      const iN = findHeaderFlex_(h, ['Name', 'Candidate_Name', 'CandidateName']);
      const iD = findHeaderFlex_(h, ['DOB', 'Date_of_Birth', 'DateOfBirth']);
      const iR = findHeaderFlex_(h, ['Roll_No', 'RollNo', 'Roll']);
      const iT = findHeaderFlex_(h, ['Total', 'Total_Pre_Interview', 'Total_Marks']);
      const iM = findHeaderFlex_(h, ['Medium']);
      const iVC = findHeaderFlex_(h, ['Vacancy_Category']);
      const iRk = findHeaderFlex_(h, ['Vacancy_Rank', 'Official_Rank', 'SL_No', 'List_Sl_No']);
      if (iN >= 0 && iD >= 0) {
        for (let j = 0; j < comp.rows.length; j++) {
          const r = comp.rows[j];
          const nm = normOverlapName_(r[iN]), db = normOverlapDob_(r[iD]);
          if (!nm || !db) continue;
          const k = nm + '|' + db;
          const sc = iT >= 0 ? (Number(r[iT]) || 0) : 0;
          const rk = iRk >= 0 ? String(r[iRk] || ('SL ' + (j + 1))).trim() : ('SL ' + (j + 1));
          const rl = iR >= 0 ? String(r[iR] || '').trim() : '';
          const md = (iM >= 0 && r[iM]) ? String(r[iM]).trim() : 'Bengali';
          const vc = (iVC >= 0 && r[iVC]) ? String(r[iVC]).trim() : 'GEN';
          if (!pMap[k] || sc > pMap[k][1]) pMap[k] = [String(subj.name || subj.key), sc, rk, rl, md, vc];
        }
      }
    }
  } catch (eIx) {}
  const out = { key: subj.key, name: String(subj.name || subj.key), p: pMap };
  if (Object.keys(pMap).length > 0) cachePutBigJson_(mKey, out, 21600);
  return out;
}

function readNtsMiniIndex_(masterSs, postKey, forceRefreshOpt) {
  const isC = String(postKey || '').toUpperCase() === 'C';
  const epoch = getBundleCacheEpoch_();
  const mKey = 'NTS_MINI_V1_' + epoch + '_' + (isC ? 'C' : 'D');
  if (!forceRefreshOpt) {
    const cached = cacheGetBigJson_(mKey);
    if (cached && cached.p && Object.keys(cached.p).length > 0) return cached;
  }
  const sheetName = isC ? NTS_GROUP_C_SHEET_ : NTS_GROUP_D_SHEET_;
  const postLabel = isC ? 'Group C (Clerk)' : 'Group D (NTS)';
  const pMap = {};
  try {
    const sh = masterSs.getSheetByName(sheetName);
    if (sh && sh.getLastRow() >= 2) {
      const vals = sh.getDataRange().getValues();
      const h = vals[0].map(function(x) { return String(x || '').trim(); });
      const iN = findHeaderFlex_(h, ['Name', 'Candidate_Name']);
      const iD = findHeaderFlex_(h, ['DOB', 'Date_of_Birth']);
      const iR = findHeaderFlex_(h, ['Roll_No', 'RollNo']);
      const iT = findHeaderFlex_(h, ['Total_Pre_Interview', 'Total']);
      const iReg = findHeaderFlex_(h, ['Region', 'Zone']);
      const iVC = findHeaderFlex_(h, ['Vacancy_Category']);
      const iRk = findHeaderFlex_(h, ['Official_Rank', 'Rank', 'SL_No']);
      if (iN >= 0 && iD >= 0) {
        for (let i = 1; i < vals.length; i++) {
          const r = vals[i];
          const nm = normOverlapName_(r[iN]), db = normOverlapDob_(r[iD]);
          if (!nm || !db) continue;
          const k = nm + '|' + db;
          const sc = iT >= 0 ? (Number(r[iT]) || 0) : 0;
          const rk = iRk >= 0 && r[iRk] ? String(r[iRk]).trim() : ('SL ' + i);
          const rl = iR >= 0 ? String(r[iR] || '').trim() : '';
          const rg = (iReg >= 0 && r[iReg]) ? String(r[iReg]).trim() : 'WB';
          const vc = (iVC >= 0 && r[iVC]) ? String(r[iVC]).trim() : 'GEN';
          if (!pMap[k] || sc > pMap[k][1]) pMap[k] = [postLabel, sc, rk, rl, rg, vc];
        }
      }
    }
  } catch (eN) {}
  const out = { post: isC ? 'C' : 'D', name: postLabel, count: Object.keys(pMap).length, p: pMap };
  if (out.count > 0) cachePutBigJson_(mKey, out, 21600);
  return out;
}

function getSubjectCrossSelections(subjectKey, forceRefreshOpt) {
  const keyClean = String(subjectKey || '').trim().toLowerCase();
  if (!keyClean) return { ok: false, error: 'Missing subjectKey.' };

  const epoch = getBundleCacheEpoch_();
  const cKey = 'XSEL_V1_' + epoch + '_' + keyClean;
  if (!forceRefreshOpt) {
    const hit = cacheGetBigJson_(cKey);
    if (hit && hit.ok) return hit;
  }

  const masterSs = getSpreadsheet_();
  const registry = readSubjectRegistry_(masterSs);
  const subj = registry.find(function(s) { return s.key === keyClean; });
  if (!subj) return { ok: false, error: 'Subject "' + keyClean + '" not found in Subject_Registry.' };

  const lvUp = String(subj.level || 'XI–XII').toUpperCase();
  if (lvUp === 'NTS') return { ok: false, error: 'NTS cross-check is available per candidate card.' };
  const isIx = lvUp.indexOf('IX') === 0 || String(subj.stage || '').toUpperCase() === 'INTERVIEW_LIST';

  const bundle = loadSubjectBundle_(masterSs, subj);
  const uRows = (bundle && bundle.unique && Array.isArray(bundle.unique.rows)) ? bundle.unique.rows : [];
  const wRows = (!isIx && bundle && bundle.waiting && Array.isArray(bundle.waiting.rows)) ? bundle.waiting.rows : [];
  if (!uRows.length && !wRows.length) return { ok: false, error: 'No rows found for ' + subj.name };

  // Build lookup pools across ALL 4 exam tracks!
  const xiLive = registry.filter(function(s) {
    const lv = String(s.level || 'XI–XII').toUpperCase();
    return String(s.status || '').toUpperCase() === 'LIVE' && lv.indexOf('IX') !== 0 && lv !== 'NTS' && String(s.stage || '').toUpperCase() !== 'INTERVIEW_LIST';
  });
  const ixLive = registry.filter(function(s) {
    const lv = String(s.level || '').toUpperCase();
    return String(s.status || '').toUpperCase() === 'LIVE' && (lv.indexOf('IX') === 0 || String(s.stage || '').toUpperCase() === 'INTERVIEW_LIST');
  });

  const xiHitsMap = {}; // idKey -> [ { t:'XI_P'|'XI_W', s, sc, rk, r, z } ]
  const ixHitsMap = {}; // idKey -> [ { t:'IX', s, sc, rk, r, z } ]
  const scannedSources = [];
  const activeNameLow = String(subj.name || '').toLowerCase().replace(/\s*\((pg|grad)\)\s*/gi, '').trim();

  const pushDedup = function(map, k, item) {
    if (!k) return;
    if (!map[k]) map[k] = [];
    for (let i = 0; i < map[k].length; i++) {
      if (map[k][i].s.toLowerCase() === item.s.toLowerCase() && map[k][i].t.slice(0, 2) === item.t.slice(0, 2)) {
        if (map[k][i].t === 'XI_W' && item.t === 'XI_P') map[k][i] = item;
        return;
      }
    }
    map[k].push(item);
  };

  // A. Seed Phase-1 Merit (14 PG subjects) — 0 ms!
  try {
    const p1m = getP1MeritData_();
    if (p1m && Array.isArray(p1m.rows)) {
      const mS = p1m.S || [], mM = p1m.M || [];
      for (let i = 0; i < p1m.rows.length; i++) {
        const r = p1m.rows[i];
        const sName = String(mS[r[0]] || 'XI–XII PG');
        if (!isIx && sName.toLowerCase().replace(/\s*\(pg\)\s*/gi, '').trim() === activeNameLow) continue;
        const nm = normOverlapName_(r[6]), db = normOverlapDob_(r[9]);
        if (!nm || !db) continue;
        pushDedup(xiHitsMap, nm + '|' + db, { t: 'XI_P', s: sName.replace(/\s*\(PG\)/i, '').trim(), sc: Number(r[10]) || 0, rk: String(r[11] || ('SL ' + r[4])), r: String(r[5] || ''), z: String(mM[r[1]] || 'Bengali') });
      }
      scannedSources.push('XI–XII Phase-1 (14 PG)');
    }
  } catch (eP1) {}

  // B. Scan linked LIVE XI-XII sheets (for IX-X) or hot-cached other XI-XII sheets (for XI-XII)
  const linkedXi = isIx ? findLinkedXiSubjectsForIx_(subj, xiLive) : [];
  const linkedXiKeys = linkedXi.map(function(x) { return x.key; });
  xiLive.forEach(function(xs) {
    if (!isIx && xs.key === subj.key) return;
    let mini = null;
    if (linkedXiKeys.indexOf(xs.key) >= 0) {
      mini = readXiSubjectMiniIndex_(masterSs, xs, forceRefreshOpt);
    } else {
      mini = cacheGetBigJson_('XI_MINI_V4_' + epoch + '_' + xs.key);
    }
    if (!mini) return;
    const cleanN = String(mini.name || xs.name).replace(/\s*\(PG\)/i, '').trim();
    Object.keys(mini.p || {}).forEach(function(k) {
      const rc = mini.p[k];
      pushDedup(xiHitsMap, k, { t: 'XI_P', s: String(rc[0] || cleanN).replace(/\s*\(PG\)/i, '').trim(), sc: Number(rc[1]) || 0, rk: String(rc[2] || ''), r: String(rc[3] || ''), z: String(rc[4] || 'Bengali') });
    });
    Object.keys(mini.w || {}).forEach(function(k) {
      const rc = mini.w[k];
      pushDedup(xiHitsMap, k, { t: 'XI_W', s: String(rc[0] || cleanN).replace(/\s*\(PG\)/i, '').trim(), sc: Number(rc[1]) || 0, rk: String(rc[2] || ''), r: String(rc[3] || ''), z: String(rc[4] || 'Bengali') });
    });
    if (scannedSources.indexOf('XI–XII ' + cleanN) < 0) scannedSources.push('XI–XII ' + cleanN);
  });

  // C. Scan linked LIVE IX-X sheets (for XI-XII) + hot-cached other IX-X sheets!
  const linkedIx = !isIx ? findLinkedIxSubjectsForXi_(subj, ixLive) : [];
  const linkedIxKeys = linkedIx.map(function(x) { return x.key; });
  ixLive.forEach(function(isObj) {
    if (isIx && isObj.key === subj.key) return;
    let mini = null;
    if (linkedIxKeys.indexOf(isObj.key) >= 0) {
      mini = readIxSubjectMiniIndex_(masterSs, isObj, forceRefreshOpt);
    } else {
      mini = cacheGetBigJson_('IX_MINI_V1_' + epoch + '_' + isObj.key);
    }
    if (!mini || !mini.p) return;
    const cleanN = String(mini.name || isObj.name).replace(/\s*\(GRAD\)/i, '').trim();
    Object.keys(mini.p).forEach(function(k) {
      const rc = mini.p[k];
      pushDedup(ixHitsMap, k, { t: 'IX', s: String(rc[0] || cleanN).replace(/\s*\(GRAD\)/i, '').trim(), sc: Number(rc[1]) || 0, rk: String(rc[2] || ''), r: String(rc[3] || ''), z: String(rc[4] || 'Bengali') });
    });
    if (scannedSources.indexOf('IX–X ' + cleanN) < 0) scannedSources.push('IX–X ' + cleanN);
  });

  // D. Scan Group C (Clerk) & Group D (NTS) sheets!
  const ntsC = readNtsMiniIndex_(masterSs, 'C', forceRefreshOpt);
  const ntsD = readNtsMiniIndex_(masterSs, 'D', forceRefreshOpt);
  if (ntsC.count > 0) scannedSources.push('Group C Clerk (' + ntsC.count + ')');
  if (ntsD.count > 0) scannedSources.push('Group D (' + ntsD.count + ')');

  // Match all rows of active subject (unique + waiting)
  const byRoll = {};
  const seenRolls = {};
  const counts = { totalRows: 0, anyMulti: 0, inXiPanel: 0, inXiWait: 0, inIx: 0, inGrC: 0, inGrD: 0, multi2Plus: 0 };
  const sampleMulti = [];

  const processCompact = function(comp, listLabel) {
    if (!comp || !Array.isArray(comp.headers) || !Array.isArray(comp.rows)) return;
    const h = comp.headers;
    const iR = findHeaderFlex_(h, ['Roll_No', 'RollNo', 'Roll']);
    const iN = findHeaderFlex_(h, ['Name', 'Candidate_Name']);
    const iD = findHeaderFlex_(h, ['DOB', 'Date_of_Birth']);
    const iT = findHeaderFlex_(h, ['Total', 'Total_Pre_Interview', 'Total_Marks']);
    const iVC = findHeaderFlex_(h, ['Vacancy_Category']);
    if (iR < 0 || iN < 0 || iD < 0) return;

    for (let i = 0; i < comp.rows.length; i++) {
      const r = comp.rows[i];
      const roll = String(r[iR] || '').trim();
      if (!roll || seenRolls[roll]) continue;
      seenRolls[roll] = true;
      counts.totalRows++;

      const name = String(r[iN] || '').trim();
      const idKey = normOverlapName_(name) + '|' + normOverlapDob_(r[iD]);
      if (idKey.length <= 3) continue;

      const hits = [];
      const xh = xiHitsMap[idKey] || [];
      for (let j = 0; j < xh.length; j++) hits.push(xh[j]);
      const ih = ixHitsMap[idKey] || [];
      for (let j = 0; j < ih.length; j++) hits.push(ih[j]);
      if (ntsC.p[idKey]) {
        const c = ntsC.p[idKey];
        hits.push({ t: 'GR_C', s: 'Group C (Clerk)', sc: Number(c[1]) || 0, rk: String(c[2] || ''), r: String(c[3] || ''), z: String(c[4] || 'WB') });
      }
      if (ntsD.p[idKey]) {
        const d = ntsD.p[idKey];
        hits.push({ t: 'GR_D', s: 'Group D', sc: Number(d[1]) || 0, rk: String(d[2] || ''), r: String(d[3] || ''), z: String(d[4] || 'WB') });
      }

      if (hits.length > 0) {
        byRoll[roll] = hits;
        counts.anyMulti++;
        if (hits.length >= 2) counts.multi2Plus++;
        if (hits.some(function(x) { return x.t === 'XI_P'; })) counts.inXiPanel++;
        if (hits.some(function(x) { return x.t === 'XI_W'; })) counts.inXiWait++;
        if (hits.some(function(x) { return x.t === 'IX'; })) counts.inIx++;
        if (hits.some(function(x) { return x.t === 'GR_C'; })) counts.inGrC++;
        if (hits.some(function(x) { return x.t === 'GR_D'; })) counts.inGrD++;

        if (sampleMulti.length < 150) {
          sampleMulti.push({
            roll: roll, name: name, score: iT >= 0 ? (Number(r[iT]) || 0) : 0,
            cat: iVC >= 0 ? String(r[iVC] || 'GEN') : 'GEN', list: listLabel, hits: hits
          });
        }
      }
    }
  };

  processCompact(bundle.unique, isIx ? 'IX–X' : 'PANEL');
  if (!isIx && bundle.waiting) processCompact(bundle.waiting, 'WAITING');
  sampleMulti.sort(function(a, b) { return (b.hits.length - a.hits.length) || (b.score - a.score); });

  const out = {
    ok: true,
    subjectKey: keyClean,
    subjectName: String(subj.name || keyClean),
    level: isIx ? 'IX–X' : 'XI–XII',
    counts: counts,
    scannedSources: scannedSources,
    ntsAvailable: { groupC: ntsC.count > 0, groupD: ntsD.count > 0 },
    byRoll: byRoll,
    sampleMulti: sampleMulti
  };
  cachePutBigJson_(cKey, out, 21600);
  return out;
}

function getCandidateAllSelections(payload) {
  const p = payload || {};
  const rawName = String(p.name || p.candidateName || '').trim();
  const rawDob  = String(p.dob || '').trim();
  const rawRoll = String(p.roll || p.rollNo || '').trim();
  const nm = normOverlapName_(rawName);
  const db = normOverlapDob_(rawDob);
  if (!nm && !rawRoll) return { ok: false, error: 'Provide candidate Name + DOB or Roll No.' };

  const masterSs = getSpreadsheet_();
  const registry = readSubjectRegistry_(masterSs);
  const idKey = (nm && db) ? (nm + '|' + db) : '';
  const allMatches = [];
  const seenSig = {};

  const pushHit = function(t, levelLbl, subjName, score, maxSc, rank, roll, zoneOrMed, statusLbl) {
    const sig = t + '|' + String(subjName).toLowerCase() + '|' + String(roll || '');
    if (seenSig[sig]) return;
    seenSig[sig] = true;
    allMatches.push({ t: t, level: levelLbl, subject: subjName, score: Number(score) || 0, maxScore: maxSc, rank: String(rank || ''), roll: String(roll || ''), region: String(zoneOrMed || ''), status: statusLbl });
  };

  // 1. Phase-1 Merit (14 PG subjects)
  try {
    const p1m = getP1MeritData_();
    if (p1m && Array.isArray(p1m.rows)) {
      const mS = p1m.S || [], mM = p1m.M || [];
      for (let i = 0; i < p1m.rows.length; i++) {
        const r = p1m.rows[i];
        const rNm = normOverlapName_(r[6]), rDb = normOverlapDob_(r[9]);
        const rRl = String(r[5] || '').trim();
        if ((idKey && (rNm + '|' + rDb) === idKey) || (rawRoll && rRl === rawRoll) || (!db && nm && rNm === nm)) {
          pushHit('XI_P', 'Class XI–XII (PG)', String(mS[r[0]] || 'XI–XII PG'), r[10], 100, r[11] || ('SL ' + r[4]), rRl, mM[r[1]] || 'Bengali', 'Final Panel');
        }
      }
    }
  } catch (e1) {}

  // 2. Scan ALL LIVE XI–XII & IX–X mini-indexes (bounded safely by 18s deadline)
  const t0 = Date.now();
  const live = registry.filter(function(s) { return String(s.status || '').toUpperCase() === 'LIVE' && String(s.level || '').toUpperCase() !== 'NTS'; });
  for (let i = 0; i < live.length && (Date.now() - t0) < 15000; i++) {
    const s = live[i];
    const isIx = String(s.level || '').toUpperCase().indexOf('IX') === 0 || String(s.stage || '').toUpperCase() === 'INTERVIEW_LIST';
    try {
      if (isIx) {
        const mi = readIxSubjectMiniIndex_(masterSs, s, false);
        if (mi && mi.p) {
          if (idKey && mi.p[idKey]) {
            const rc = mi.p[idKey];
            pushHit('IX', 'Class IX–X (GRAD)', rc[0], rc[1], 80, rc[2], rc[3], rc[4], '1.6× Interview List');
          } else if (nm && !db) {
            const keys = Object.keys(mi.p);
            for (let k = 0; k < keys.length; k++) {
              if (keys[k].indexOf(nm + '|') === 0) {
                const rc = mi.p[keys[k]];
                pushHit('IX', 'Class IX–X (GRAD)', rc[0], rc[1], 80, rc[2], rc[3], rc[4], '1.6× Interview List');
                break;
              }
            }
          }
        }
      } else {
        const mx = readXiSubjectMiniIndex_(masterSs, s, false);
        if (mx) {
          if (idKey && mx.p && mx.p[idKey]) {
            const rc = mx.p[idKey];
            pushHit('XI_P', 'Class XI–XII (PG)', rc[0], rc[1], 100, rc[2], rc[3], rc[4], 'Final Panel');
          } else if (idKey && mx.w && mx.w[idKey]) {
            const rc = mx.w[idKey];
            pushHit('XI_W', 'Class XI–XII (PG)', rc[0], rc[1], 100, rc[2], rc[3], rc[4], 'Waiting List');
          } else if (nm && !db) {
            const pk = Object.keys(mx.p || {});
            for (let k = 0; k < pk.length; k++) {
              if (pk[k].indexOf(nm + '|') === 0) { const rc = mx.p[pk[k]]; pushHit('XI_P', 'Class XI–XII (PG)', rc[0], rc[1], 100, rc[2], rc[3], rc[4], 'Final Panel'); break; }
            }
            const wk = Object.keys(mx.w || {});
            for (let k = 0; k < wk.length; k++) {
              if (wk[k].indexOf(nm + '|') === 0) { const rc = mx.w[wk[k]]; pushHit('XI_W', 'Class XI–XII (PG)', rc[0], rc[1], 100, rc[2], rc[3], rc[4], 'Waiting List'); break; }
            }
          }
        }
      }
    } catch (eL) {}
  }

  // 3. Scan Group C (Clerk) & Group D (NTS)
  [{ k: 'C', t: 'GR_C', max: 75, lbl: 'Group C (Clerk)' }, { k: 'D', t: 'GR_D', max: 45, lbl: 'Group D (NTS)' }].forEach(function(nt) {
    const mn = readNtsMiniIndex_(masterSs, nt.k, false);
    if (!mn || !mn.p) return;
    if (idKey && mn.p[idKey]) {
      const rc = mn.p[idKey];
      pushHit(nt.t, '1st SLST NTS', nt.lbl, rc[1], nt.max, rc[2], rc[3], rc[4], 'Verification Shortlist');
    } else if (nm && !db) {
      const ks = Object.keys(mn.p);
      for (let k = 0; k < ks.length; k++) {
        if (ks[k].indexOf(nm + '|') === 0) {
          const rc = mn.p[ks[k]];
          pushHit(nt.t, '1st SLST NTS', nt.lbl, rc[1], nt.max, rc[2], rc[3], rc[4], 'Verification Shortlist');
          break;
        }
      }
    }
  });

  return {
    ok: true,
    name: rawName,
    dob: db || rawDob,
    roll: rawRoll,
    totalFound: allMatches.length,
    matches: allMatches
  };
}


function adminPrewarmIxXOverlapCache(passcode, targetIxKeyOpt) {
  verifyAdminPasscode_(passcode);
  const ss = getSpreadsheet_();
  const reg = readSubjectRegistry_(ss);
  const ixSubjs = reg.filter(function(s) {
    return s.status === 'LIVE' && String(s.level || '').indexOf('IX') === 0;
  });
  const target = String(targetIxKeyOpt || '').trim().toLowerCase();
  if (target) {
    const r = getIxXXiXiiOverlap(target, true);
    return {
      ok: Boolean(r && r.ok),
      subjectKey: target,
      subjectName: (r && r.subjectName) || target,
      panelCount: (r && r.panelCount) || 0,
      panelPct: (r && r.panelPct) || 0,
      waitCount: (r && r.waitCount) || 0,
      message: (r && r.ok) ? (r.subjectName + ': ' + r.panelCount + ' Panel (' + r.panelPct + '%) + ' + r.waitCount + ' WL cached ✅') : ((r && r.error) || 'Skipped')
    };
  }
  return {
    ok: true,
    ixSubjects: ixSubjs.map(function(s) { return { key: s.key, name: s.name }; }),
    message: 'Found ' + ixSubjs.length + ' LIVE IX–X subjects ready to warm.'
  };
}


// ==================== v12.36.0 FULL 2016 HISTORICAL ARCHIVE & ADMIN 44-SUBJECT HEALTH ENGINE ====================
function get2016SubjectData(subjectKey) {
  let _lazyMaster = null;
  const getMasterLazy = function() {
    if (!_lazyMaster) _lazyMaster = getSpreadsheet_();
    return _lazyMaster;
  };
  const registry = readSubjectRegistry_(getMasterLazy);
  const activeSubj = resolveLiveSubject_(registry, subjectKey);
  const keyNorm = String(activeSubj.key || '').trim().toLowerCase();
  const cKey = 'ARCH2016_GZ_' + getBundleCacheEpoch_() + '_' + keyNorm;
  const cached = cacheGetBigJson_(cKey);
  if (cached && cached.ok) return cached;

  const masterSs = getMasterLazy();
  let targetSs = masterSs;
  try {
    targetSs = openSubjectSpreadsheet_(masterSs, activeSubj);
  } catch (e) {
    return {
      ok: false,
      has2016: false,
      subjectKey: activeSubj.key,
      subjectName: activeSubj.name,
      level: activeSubj.level || '',
      error: 'Could not open subject workbook: ' + (e && e.message ? e.message : e)
    };
  }

  const uName = resolveSheetNameFlex_(targetSs, '2016 Unique Candidates', ['2016_Unique_Candidates', '2016 Unique', 'Unique_2016']);
  const eName = resolveSheetNameFlex_(targetSs, '2016 All Panel Entries', ['2016_All_Panel_Entries', '2016 Panel Entries', 'All_Entries_2016']);
  const uSh = uName ? targetSs.getSheetByName(uName) : null;
  const eSh = eName ? targetSs.getSheetByName(eName) : null;

  if (!uSh && !eSh) {
    const emptyRes = {
      ok: true,
      has2016: false,
      subjectKey: activeSubj.key,
      subjectName: activeSubj.name,
      level: activeSubj.level || '',
      note: 'No 1st SLST 2016 Final Panel entries exist for this subject in the official 2016 PDF.',
      stats: { uniqueCount: 0, entryCount: 0, matched2025: 0, notIn2025: 0, retentionPct: 0, maxTotal: 0, minTotal: 0, avgTotal: 0 },
      mediums: [],
      categories: [],
      unique: [],
      entriesCount: 0,
      cachedAt: new Date().toISOString()
    };
    cachePutBigJson_(cKey, emptyRes, 1800);
    return emptyRes;
  }

  const readMapped2016_ = function(sh) {
    if (!sh || sh.getLastRow() < 2) return [];
    const vals = sh.getDataRange().getDisplayValues();
    const hdr = vals[0].map(function(h) {
      return String(h || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    });
    const col = function(aliases) {
      for (let i = 0; i < aliases.length; i++) {
        const idx = hdr.indexOf(aliases[i]);
        if (idx !== -1) return idx;
      }
      return -1;
    };
    const iRoll = col(['roll_no', 'roll', 'roll_number', 'roll_no_2016']);
    const iName = col(['name', 'candidate_name']);
    const iMed  = col(['medium', 'med']);
    const iCat  = col(['candidate_category', 'category', 'cand_category']);
    const iGen  = col(['candidate_gender', 'gender', 'sex']);
    const iDob  = col(['dob', 'date_of_birth']);
    const iSubj = col(['subject_marks', 'written_marks', 'omr', 'subject']);
    const iAcad = col(['academic_marks', 'educational_qualification', 'academic', 'eq']);
    const iPt   = col(['pt_marks', 'interview', 'personality_test', 'pt']);
    const iTot  = col(['total', 'total_marks', 'grand_total']);
    const iRank = col(['score_position_unique', 'unique_rank', 'rank', 'sl_no']);
    const iApp  = col(['appearances', 'panel_appearances', 'entries']);
    const iCats = col(['all_vacancy_categories', 'vacancy_category', 'vacancy_categories']);
    const iVrks = col(['all_vacancy_ranks', 'vacancy_rank', 'vacancy_ranks']);
    const iSt25 = col(['status_in_2025_panel', 'status_in_2025_interview', 'status_in_2025', 'match_2025']);
    const iRl25 = col(['roll_no_2025', '2025_roll_no', 'roll_2025']);
    const iSc25 = col(['score_2025', 'score_80_2025', 'score_100_2025', 'total_2025']);

    const out = [];
    for (let r = 1; r < vals.length; r++) {
      const row = vals[r];
      const roll = iRoll !== -1 ? String(row[iRoll] || '').trim() : '';
      const name = iName !== -1 ? String(row[iName] || '').trim() : '';
      if (!roll && !name) continue;
      out.push({
        r: roll,
        n: name,
        m: iMed !== -1 ? String(row[iMed] || '').trim() : '',
        c: iCat !== -1 ? String(row[iCat] || '').trim() : '',
        g: iGen !== -1 ? String(row[iGen] || '').trim() : '',
        d: iDob !== -1 ? String(row[iDob] || '').trim() : '',
        sm: iSubj !== -1 ? (parseFloat(row[iSubj]) || 0) : 0,
        am: iAcad !== -1 ? (parseFloat(row[iAcad]) || 0) : 0,
        pm: iPt !== -1 ? (parseFloat(row[iPt]) || 0) : 0,
        t: iTot !== -1 ? (parseFloat(row[iTot]) || 0) : 0,
        rk: iRank !== -1 ? (parseInt(row[iRank], 10) || r) : r,
        ap: iApp !== -1 ? (parseInt(row[iApp], 10) || 1) : 1,
        vc: iCats !== -1 ? String(row[iCats] || '').trim() : '',
        vr: iVrks !== -1 ? String(row[iVrks] || '').trim() : '',
        s25: iSt25 !== -1 ? String(row[iSt25] || '').trim() : '',
        r25: iRl25 !== -1 ? String(row[iRl25] || '').trim() : '',
        t25: iSc25 !== -1 ? String(row[iSc25] || '').trim() : ''
      });
    }
    return out;
  };

  const uniqueRows = readMapped2016_(uSh || eSh);
  const entryCount = eSh ? Math.max(0, eSh.getLastRow() - 1) : uniqueRows.length;
  let matched = 0, maxT = 0, minT = uniqueRows.length ? 999 : 0, sumT = 0, cntT = 0;
  const medSet = {}, catSet = {};
  for (let i = 0; i < uniqueRows.length; i++) {
    const x = uniqueRows[i];
    if (x.m) medSet[x.m] = true;
    if (x.c) catSet[x.c] = true;
    if (x.t > maxT) maxT = x.t;
    if (x.t > 0) {
      if (x.t < minT) minT = x.t;
      sumT += x.t;
      cntT++;
    }
    const st = String(x.s25 || '').toLowerCase();
    const isMatched = Boolean(x.r25) || (st && st.indexOf('not') === -1 && st !== 'no' && st !== 'none' && st !== '—' && st !== '-');
    if (isMatched) matched++;
  }
  const uCnt = uniqueRows.length;
  const payload = {
    ok: true,
    has2016: uCnt > 0,
    subjectKey: activeSubj.key,
    subjectName: activeSubj.name,
    level: activeSubj.level || '',
    stats: {
      uniqueCount: uCnt,
      entryCount: entryCount,
      matched2025: matched,
      notIn2025: Math.max(0, uCnt - matched),
      retentionPct: uCnt ? Math.round((matched * 1000) / uCnt) / 10 : 0,
      maxTotal: Math.round(maxT * 100) / 100,
      minTotal: minT === 999 ? 0 : Math.round(minT * 100) / 100,
      avgTotal: cntT ? Math.round((sumT / cntT) * 100) / 100 : 0
    },
    mediums: Object.keys(medSet).sort(),
    categories: Object.keys(catSet).sort(),
    unique: uniqueRows,
    entriesCount: entryCount,
    cachedAt: new Date().toISOString()
  };
  cachePutBigJson_(cKey, payload, 3600);
  return payload;
}

function adminClearSubjectCache(passcode, subjectKey) {
  verifyAdminPasscode_(passcode);
  const k = String(subjectKey || '').trim().toLowerCase();
  if (!k || k === 'all') return clearPortalServerCache(passcode);
  const epoch = getBundleCacheEpoch_();
  const prefixes = ['B_GZ_' + epoch + '_' + k, 'ARCH2016_GZ_' + epoch + '_' + k];
  const keys = [];
  prefixes.forEach(function(p) {
    keys.push(p + '_N');
    for (let i = 0; i < 24; i++) keys.push(p + '_' + i);
  });
  CacheService.getScriptCache().removeAll(keys);
  return {
    ok: true,
    subjectKey: k,
    message: 'Cleared 2025 + 2016 Gzip cache for "' + k + '" ⚡'
  };
}

function adminGetRegistry2016Health(passcode) {
  verifyAdminPasscode_(passcode);
  const masterSs = getSpreadsheet_();
  const registry = readSubjectRegistry_(masterSs);
  const sc = CacheService.getScriptCache();
  const epoch = getBundleCacheEpoch_();
  const items = [];
  let liveCount = 0, with2016 = 0, total2016Unique = 0, cached2025 = 0, cached2016 = 0;

  for (let i = 0; i < registry.length; i++) {
    const s = registry[i];
    const k = String(s.key || '').trim().toLowerCase();
    const isLive = String(s.status || '').toUpperCase() === 'LIVE';
    if (isLive) liveCount++;
    const has25Cache = !!sc.get('B_GZ_' + epoch + '_' + k + '_N');
    const has16Cache = !!sc.get('ARCH2016_GZ_' + epoch + '_' + k + '_N');
    if (has25Cache) cached2025++;
    if (has16Cache) cached2016++;

    let u2016 = 0, e2016 = 0, u2025 = 0, sheetOk = false, errMsg = '';
    if (isLive && String(s.level || '').toUpperCase() !== 'NTS') {
      try {
        const tss = openSubjectSpreadsheet_(masterSs, s);
        sheetOk = true;
        const sh25 = tss.getSheetByName(resolveSheetNameFlex_(tss, s.uniqueSheet || 'Unique Candidates', ['Unique Candidates', 'Unique_Candidates']));
        if (sh25) u2025 = Math.max(0, sh25.getLastRow() - 1);
        const sh16u = tss.getSheetByName(resolveSheetNameFlex_(tss, '2016 Unique Candidates', ['2016_Unique_Candidates', '2016 Unique']));
        const sh16e = tss.getSheetByName(resolveSheetNameFlex_(tss, '2016 All Panel Entries', ['2016_All_Panel_Entries', '2016 Panel Entries']));
        if (sh16u) u2016 = Math.max(0, sh16u.getLastRow() - 1);
        if (sh16e) e2016 = Math.max(0, sh16e.getLastRow() - 1);
      } catch (e) {
        errMsg = String(e && e.message ? e.message : e).slice(0, 90);
      }
    } else if (isLive) {
      sheetOk = true;
    }
    if (u2016 > 0 || e2016 > 0) {
      with2016++;
      total2016Unique += u2016;
    }
    items.push({
      key: s.key,
      name: s.name,
      level: s.level || '',
      status: s.status || 'COMING_SOON',
      u2025: u2025,
      u2016: u2016,
      e2016: e2016,
      has2016: (u2016 > 0 || e2016 > 0),
      cached25: has25Cache,
      cached16: has16Cache,
      sheetOk: sheetOk,
      err: errMsg
    });
  }

  return {
    ok: true,
    checkedAt: new Date().toISOString(),
    summary: {
      totalRegistry: registry.length,
      liveCount: liveCount,
      with2016Count: with2016,
      total2016Unique: total2016Unique,
      cached2025Count: cached2025,
      cached2016Count: cached2016
    },
    items: items
  };
}


// ==================== v12.38.0 LAYER 1: 24/7 AUTONOMOUS WBSSC NOTICE + GEMINI + PUSH AGENT ====================
const AUTO_AGENT_SHEET_ = 'Auto_Notice_Agent_Log';
const AUTO_AGENT_CFG_PROP_ = 'AUTO_AGENT_CFG_V1';
const AUTO_AGENT_STATE_PROP_ = 'AUTO_AGENT_STATE_V1';
const AUTO_AGENT_TRIGGER_FN_ = 'autoWbsscNoticeAgentTrigger';

function getDefaultAutoAgentConfig_() {
  return {
    enabled: false,
    intervalMin: 30,
    autoPublish: true,
    autoPush: true,
    maxPerRun: 3,
    sourceUrls: [
      'https://www.westbengalssc.com/sscorg/wbssc/home/',
      'https://westbengalssc.com/'
    ],
    keywords: ''
  };
}

function readAutoAgentConfig_() {
  const def = getDefaultAutoAgentConfig_();
  try {
    const raw = PropertiesService.getScriptProperties().getProperty(AUTO_AGENT_CFG_PROP_);
    if (!raw) return def;
    const p = JSON.parse(raw);
    return {
      enabled: Boolean(p.enabled),
      intervalMin: [15, 30, 60].indexOf(Number(p.intervalMin)) >= 0 ? Number(p.intervalMin) : 30,
      autoPublish: p.autoPublish !== false,
      autoPush: p.autoPush !== false,
      maxPerRun: Math.max(1, Math.min(5, Number(p.maxPerRun) || 3)),
      sourceUrls: Array.isArray(p.sourceUrls) && p.sourceUrls.length ? p.sourceUrls : def.sourceUrls,
      keywords: String(p.keywords || '').trim()
    };
  } catch (e) {
    return def;
  }
}

function readAutoAgentState_() {
  try {
    const raw = PropertiesService.getScriptProperties().getProperty(AUTO_AGENT_STATE_PROP_);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveAutoAgentState_(patch) {
  const cur = readAutoAgentState_();
  const next = Object.assign({}, cur, patch || {});
  try {
    PropertiesService.getScriptProperties().setProperty(AUTO_AGENT_STATE_PROP_, JSON.stringify(next));
  } catch (e) {}
  return next;
}

function getOrCreateAutoAgentLogSheet_() {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName(AUTO_AGENT_SHEET_);
  if (!sh) {
    sh = ss.insertSheet(AUTO_AGENT_SHEET_);
    sh.appendRow([
      'Log_ID', 'Notice_Key', 'Source_URL', 'Notice_URL', 'Raw_Title',
      'AI_Title', 'AI_Body', 'Category', 'Priority', 'Status',
      'Broadcast_ID', 'Push_Info', 'Detected_At'
    ]);
    sh.getRange(1, 1, 1, 13).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function syncAutoAgentTrigger_(enabled, intervalMin) {
  const triggers = ScriptApp.getProjectTriggers();
  let removed = 0;
  for (let i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === AUTO_AGENT_TRIGGER_FN_) {
      ScriptApp.deleteTrigger(triggers[i]);
      removed++;
    }
  }
  let created = false;
  if (enabled) {
    const mins = [15, 30, 60].indexOf(Number(intervalMin)) >= 0 ? Number(intervalMin) : 30;
    const tb = ScriptApp.newTrigger(AUTO_AGENT_TRIGGER_FN_).timeBased();
    if (mins === 60) tb.everyHours(1).create();
    else tb.everyMinutes(mins).create();
    created = true;
  }
  return { removed: removed, created: created };
}

function hasActiveAutoAgentTrigger_() {
  try {
    const triggers = ScriptApp.getProjectTriggers();
    for (let i = 0; i < triggers.length; i++) {
      if (triggers[i].getHandlerFunction() === AUTO_AGENT_TRIGGER_FN_) return true;
    }
  } catch (e) {}
  return false;
}

function normalizeAbsoluteUrl_(baseUrl, href) {
  const h = String(href || '').trim();
  if (!h || /^javascript:|^mailto:|^tel:|^#/i.test(h)) return '';
  if (/^https?:\/\//i.test(h)) return h;
  const m = String(baseUrl || '').match(/^(https?:\/\/[^\/]+)(\/.*)?$/i);
  if (!m) return h;
  const origin = m[1];
  if (h.indexOf('//') === 0) return 'https:' + h;
  if (h.indexOf('/') === 0) return origin + h;
  const path = (m[2] || '/').replace(/[^\/]*$/, '');
  return origin + path + h;
}

function stripHtmlClean_(s) {
  return String(s || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function makeNoticeKey_(url, title) {
  const base = (String(url || '').trim().toLowerCase().replace(/[?#].*$/, '') || String(title || '').trim().toLowerCase());
  const raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, base);
  return raw.slice(0, 12).map(function(b) {
    const v = (b < 0 ? b + 256 : b).toString(16);
    return v.length === 1 ? '0' + v : v;
  }).join('');
}

function scrapeWbsscNotices_(sourceUrls) {
  const urls = Array.isArray(sourceUrls) && sourceUrls.length ? sourceUrls : getDefaultAutoAgentConfig_().sourceUrls;
  const items = [];
  const seenLocal = {};
  const errors = [];

  for (let u = 0; u < urls.length; u++) {
    const srcUrl = String(urls[u] || '').trim();
    if (!srcUrl) continue;
    try {
      const resp = UrlFetchApp.fetch(srcUrl, {
        muteHttpExceptions: true,
        followRedirects: true,
        validateHttpsCertificates: false,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; WBSSC-SLST-Portal-Bot/12.38)'
        }
      });
      const code = resp.getResponseCode();
      if (code < 200 || code >= 400) {
        errors.push(srcUrl + ' -> HTTP ' + code);
        continue;
      }
      const html = resp.getContentText() || '';
      const reA = /<a\b[^>]*href\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))[^>]*>([\s\S]*?)<\/a>/gi;
      let m;
      while ((m = reA.exec(html)) !== null) {
        const rawHref = m[1] || m[2] || m[3] || '';
        const absUrl = normalizeAbsoluteUrl_(srcUrl, rawHref);
        const text = stripHtmlClean_(m[4] || '');
        if (!absUrl || text.length < 14) continue;
        const isNoticeLink = /\.pdf(\?|$)|notice|notification|memo|panel|interview|counselling|counseling|slst|result|merit|schedule|corrigendum|admit|vacancy|vacancies|clerk|group|nts|recruitment/i.test(absUrl + ' ' + text);
        const isNavNoise = /^(home|about us|contact us|rti|gallery|archive|sitemap|login|skip to|terms|privacy|disclaimer|back to top)$/i.test(text);
        if (!isNoticeLink || isNavNoise) continue;
        const key = makeNoticeKey_(absUrl, text);
        if (seenLocal[key]) continue;
        seenLocal[key] = true;
        items.push({
          key: key,
          sourceUrl: srcUrl,
          noticeUrl: absUrl,
          rawTitle: text.slice(0, 260)
        });
        if (items.length >= 60) break;
      }
      if (items.length >= 10) break;
    } catch (e) {
      errors.push(srcUrl + ' -> ' + String(e && e.message ? e.message : e).slice(0, 120));
    }
  }
  return { items: items, errors: errors };
}

function summarizeWbsscNoticeWithAI_(noticeItem) {
  const fallback = {
    title: '📢 WBSSC Official Notice: ' + String(noticeItem.rawTitle || '').slice(0, 88),
    body: String(noticeItem.rawTitle || '') + ' · Official PDF/Link: ' + String(noticeItem.noticeUrl || ''),
    cat: /court|hc|sc|stay|order/i.test(noticeItem.rawTitle) ? 'COURT' : (/interview|viva/i.test(noticeItem.rawTitle) ? 'INTERVIEW' : (/counsel|school|allot/i.test(noticeItem.rawTitle) ? 'COUNSELLING' : 'GENERAL')),
    priority: /urgent|slst|panel|interview|counselling|memo|schedule|result|admit|corrigendum|stay|postpone/i.test(noticeItem.rawTitle) ? 'URGENT' : 'NORMAL',
    usedAi: false
  };

  try {
    const aiCfg = getAiConfigInternal_();
    if (!aiCfg || !aiCfg.hasKey || !aiCfg.apiKey) return fallback;
    const sys = 'You are an official WBSSC SLST 2025 portal editor for West Bengal job aspirants. Return strict JSON only with keys: title (string, <=105 chars, Bengali + key English terms, starts with fitting emoji), body (string, <=340 chars, clear Bengali summary + exact action for candidates + include the official link), cat (one of GENERAL, COURT, INTERVIEW, COUNSELLING, EXAM), priority (URGENT or NORMAL). Never invent dates or memo numbers not present in the input.';
    const usr = 'New notice detected on official WBSSC portal:\nRaw Title: ' + noticeItem.rawTitle + '\nOfficial URL: ' + noticeItem.noticeUrl + '\nSource Page: ' + noticeItem.sourceUrl;
    const res = callGeminiJsonRest_(aiCfg.apiKey, aiCfg.model || 'gemini-2.5-flash', sys, usr, 1024, null);
    if (res && res.ok && res.text) {
      const cleaned = String(res.text).replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
      const parsed = JSON.parse(cleaned);
      if (parsed && parsed.title && parsed.body) {
        let bodyTxt = String(parsed.body).trim();
        if (noticeItem.noticeUrl && bodyTxt.indexOf(noticeItem.noticeUrl) === -1) {
          bodyTxt = (bodyTxt + ' · Link: ' + noticeItem.noticeUrl).slice(0, 415);
        }
        return {
          title: String(parsed.title).trim().slice(0, 118),
          body: bodyTxt.slice(0, 418),
          cat: ['GENERAL', 'COURT', 'INTERVIEW', 'COUNSELLING', 'EXAM'].indexOf(String(parsed.cat || '').toUpperCase()) >= 0 ? String(parsed.cat).toUpperCase() : fallback.cat,
          priority: String(parsed.priority || '').toUpperCase() === 'URGENT' ? 'URGENT' : 'NORMAL',
          usedAi: true
        };
      }
    }
  } catch (e) {}
  return fallback;
}

function publishBroadcastInternal_(title, body, cat, priority, doPush) {
  const sh = getOrCreateAppBroadcastsSheet_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const ts = Utilities.formatDate(new Date(), tz, 'dd MMM, hh:mm a');
  const id = 'BC-AG-' + Utilities.formatDate(new Date(), tz, 'MMddHHmmss') + '-' + Math.floor(Math.random() * 90 + 10);
  const cleanTitle = String(title || '').trim().slice(0, 120);
  const cleanBody = String(body || '').trim().slice(0, 420);
  const cleanCat = String(cat || 'GENERAL').trim().toUpperCase();
  const cleanPrio = String(priority || 'NORMAL').trim().toUpperCase() === 'URGENT' ? 'URGENT' : 'NORMAL';
  sh.appendRow([id, cleanTitle, cleanBody, cleanCat, cleanPrio, ts, 'YES']);
  try { CacheService.getScriptCache().remove('APP_BCAST_V13'); } catch (e) {}
  let pushInfo = 'Push disabled';
  if (doPush) {
    try {
      const pr = relayPushNotification_(cleanTitle, cleanBody, cleanCat, cleanPrio, {});
      const sent = (pr && pr.sent && pr.sent.length) ? pr.sent.join(', ') : 'none';
      const errs = (pr && pr.errors && pr.errors.length) ? (' | Err: ' + pr.errors.join('; ')) : '';
      pushInfo = 'Sent: ' + sent + errs;
    } catch (eP) {
      pushInfo = 'Push err: ' + String(eP && eP.message ? eP.message : eP).slice(0, 120);
    }
  }
  return { broadcastId: id, pushInfo: pushInfo };
}

function runAutonomousNoticeAgentCore_(opts) {
  const o = opts || {};
  const dryRun = Boolean(o.dryRun);
  const cfg = readAutoAgentConfig_();
  const tz = Session.getScriptTimeZone() || 'Asia/Kolkata';
  const nowStr = Utilities.formatDate(new Date(), tz, 'dd MMM yyyy, hh:mm a');

  const scraped = scrapeWbsscNotices_(cfg.sourceUrls);
  if (!scraped.items.length) {
    const errMsg = scraped.errors.length ? scraped.errors.join(' | ') : 'No notice links detected on source page.';
    if (!dryRun) saveAutoAgentState_({ lastRunAt: nowStr, lastResult: 'FETCH_WARN', lastError: errMsg, lastScanned: 0, lastNew: 0 });
    return { ok: true, dryRun: dryRun, scanned: 0, newCount: 0, publishedCount: 0, seededCount: 0, errors: scraped.errors, message: 'No notice links fetched: ' + errMsg, items: [] };
  }

  const sh = getOrCreateAutoAgentLogSheet_();
  const existingRows = sh.getLastRow() >= 2 ? sh.getRange(2, 1, sh.getLastRow() - 1, 13).getValues() : [];
  const seenKeys = {};
  for (let i = 0; i < existingRows.length; i++) {
    const k = String(existingRows[i][1] || '').trim();
    if (k) seenKeys[k] = true;
  }

  const isFirstSeed = existingRows.length === 0;
  const kwList = cfg.keywords ? cfg.keywords.split(',').map(function(x) { return x.trim().toLowerCase(); }).filter(Boolean) : [];
  const fresh = scraped.items.filter(function(it) {
    if (seenKeys[it.key]) return false;
    if (kwList.length && !isFirstSeed) {
      const hay = (it.rawTitle + ' ' + it.noticeUrl).toLowerCase();
      return kwList.some(function(kw) { return hay.indexOf(kw) !== -1; });
    }
    return true;
  });

  // First-run baseline seeding safeguard: never spam historical notices as push notifications!
  if (isFirstSeed) {
    if (!dryRun && fresh.length) {
      const seedRows = fresh.map(function(it, idx) {
        return [
          'AG-SEED-' + (idx + 1), it.key, it.sourceUrl, it.noticeUrl, it.rawTitle,
          '', '', 'BASELINE', 'NORMAL', 'SEEDED_BASELINE', '', 'Initial baseline (no push)', nowStr
        ];
      });
      sh.getRange(2, 1, seedRows.length, 13).setValues(seedRows);
      saveAutoAgentState_({ lastRunAt: nowStr, lastResult: 'SEEDED_BASELINE', lastError: '', lastScanned: scraped.items.length, lastNew: 0, seededCount: seedRows.length });
    }
    return {
      ok: true,
      dryRun: dryRun,
      firstSeed: true,
      scanned: scraped.items.length,
      newCount: 0,
      seededCount: fresh.length,
      publishedCount: 0,
      errors: scraped.errors,
      message: (dryRun ? '[Dry-Run] ' : '') + 'Indexed ' + fresh.length + ' existing notices as baseline (no spam push sent). Any NEW notice posted from now on will auto-publish + push!',
      items: fresh.slice(0, 8)
    };
  }

  const toProcess = fresh.slice(0, cfg.maxPerRun);
  const processed = [];
  let publishedCount = 0;

  for (let i = 0; i < toProcess.length; i++) {
    const it = toProcess[i];
    const ai = summarizeWbsscNoticeWithAI_(it);
    const logId = 'AG-' + Utilities.formatDate(new Date(), tz, 'MMddHHmmss') + '-' + (i + 1);
    let status = cfg.autoPublish ? 'PUBLISHED' : 'DRAFT';
    let bcastId = '';
    let pushInfo = dryRun ? 'Dry-run only' : (cfg.autoPublish ? (cfg.autoPush ? 'Pending' : 'Auto-publish (push OFF)') : 'Saved as Draft');

    if (!dryRun) {
      if (cfg.autoPublish) {
        const pub = publishBroadcastInternal_(ai.title, ai.body, ai.cat, ai.priority, cfg.autoPush);
        bcastId = pub.broadcastId;
        pushInfo = pub.pushInfo;
        publishedCount++;
      }
      sh.appendRow([
        logId, it.key, it.sourceUrl, it.noticeUrl, it.rawTitle,
        ai.title, ai.body, ai.cat, ai.priority, status,
        bcastId, pushInfo, nowStr
      ]);
    }
    processed.push({
      logId: logId,
      rawTitle: it.rawTitle,
      noticeUrl: it.noticeUrl,
      aiTitle: ai.title,
      aiBody: ai.body,
      cat: ai.cat,
      priority: ai.priority,
      status: dryRun ? 'DRY_RUN_PREVIEW' : status,
      broadcastId: bcastId,
      pushInfo: pushInfo,
      usedAi: ai.usedAi
    });
  }

  if (!dryRun) {
    saveAutoAgentState_({
      lastRunAt: nowStr,
      lastResult: toProcess.length ? ('PROCESSED_' + toProcess.length) : 'NO_NEW_NOTICES',
      lastError: scraped.errors.join(' | '),
      lastScanned: scraped.items.length,
      lastNew: toProcess.length
    });
  }

  return {
    ok: true,
    dryRun: dryRun,
    scanned: scraped.items.length,
    newCount: toProcess.length,
    publishedCount: publishedCount,
    seededCount: 0,
    errors: scraped.errors,
    message: toProcess.length
      ? ((dryRun ? '[Dry-Run] Found ' : 'Processed ') + toProcess.length + ' new WBSSC notice(s)' + (publishedCount ? (' · Auto-Published & Pushed ' + publishedCount + ' ✅') : ''))
      : ('Scanned ' + scraped.items.length + ' official links — no brand-new notices yet ✅'),
    items: processed
  };
}

// Time-driven Google Apps Script Trigger entry point
function autoWbsscNoticeAgentTrigger() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    const cfg = readAutoAgentConfig_();
    if (!cfg.enabled) return;
    runAutonomousNoticeAgentCore_({ dryRun: false });
  } catch (e) {
    saveAutoAgentState_({ lastResult: 'ERROR', lastError: String(e && e.message ? e.message : e).slice(0, 180) });
  } finally {
    try { lock.releaseLock(); } catch (eL) {}
  }
}

// Optional 1-click setup helper runnable directly from Apps Script editor
function enableAutonomousWbsscAgent() {
  const cfg = Object.assign(readAutoAgentConfig_(), { enabled: true, autoPublish: true, autoPush: true, intervalMin: 30 });
  PropertiesService.getScriptProperties().setProperty(AUTO_AGENT_CFG_PROP_, JSON.stringify(cfg));
  const trig = syncAutoAgentTrigger_(true, cfg.intervalMin);
  const firstRun = runAutonomousNoticeAgentCore_({ dryRun: false });
  Logger.log('24/7 Autonomous Agent ENABLED (Auto-Publish + Push, every 30 min): ' + JSON.stringify({ trigger: trig, firstRun: firstRun.message }));
  return { ok: true, config: cfg, trigger: trig, firstRun: firstRun };
}

function adminGetAutoAgentStatus(passcode) {
  verifyAdminPasscode_(passcode);
  const cfg = readAutoAgentConfig_();
  const st = readAutoAgentState_();
  const trigActive = hasActiveAutoAgentTrigger_();
  const sh = getOrCreateAutoAgentLogSheet_();
  const totalTracked = Math.max(0, sh.getLastRow() - 1);
  const recent = [];
  if (totalTracked > 0) {
    const startRow = Math.max(2, sh.getLastRow() - 14);
    const vals = sh.getRange(startRow, 1, sh.getLastRow() - startRow + 1, 13).getDisplayValues();
    for (let i = vals.length - 1; i >= 0; i--) {
      const r = vals[i];
      recent.push({
        logId: r[0], noticeUrl: r[3], rawTitle: r[4], aiTitle: r[5], aiBody: r[6],
        cat: r[7], priority: r[8], status: r[9], broadcastId: r[10], pushInfo: r[11], detectedAt: r[12]
      });
    }
  }
  return {
    ok: true,
    config: cfg,
    triggerActive: trigActive,
    state: st,
    totalTracked: totalTracked,
    recent: recent
  };
}

function adminConfigureAutoAgent(passcode, cfgIn) {
  verifyAdminPasscode_(passcode);
  const cur = readAutoAgentConfig_();
  const c = cfgIn || {};
  const next = {
    enabled: c.enabled !== undefined ? Boolean(c.enabled) : cur.enabled,
    intervalMin: c.intervalMin !== undefined && [15, 30, 60].indexOf(Number(c.intervalMin)) >= 0 ? Number(c.intervalMin) : cur.intervalMin,
    autoPublish: c.autoPublish !== undefined ? Boolean(c.autoPublish) : cur.autoPublish,
    autoPush: c.autoPush !== undefined ? Boolean(c.autoPush) : cur.autoPush,
    maxPerRun: c.maxPerRun !== undefined ? Math.max(1, Math.min(5, Number(c.maxPerRun) || 3)) : cur.maxPerRun,
    sourceUrls: Array.isArray(c.sourceUrls) && c.sourceUrls.length ? c.sourceUrls.map(function(x) { return String(x || '').trim(); }).filter(Boolean) : cur.sourceUrls,
    keywords: c.keywords !== undefined ? String(c.keywords || '').trim() : cur.keywords
  };
  PropertiesService.getScriptProperties().setProperty(AUTO_AGENT_CFG_PROP_, JSON.stringify(next));
  const trig = syncAutoAgentTrigger_(next.enabled, next.intervalMin);
  return {
    ok: true,
    config: next,
    trigger: trig,
    triggerActive: hasActiveAutoAgentTrigger_(),
    message: next.enabled
      ? ('✅ 24/7 Autonomous Agent ACTIVE (every ' + next.intervalMin + ' min · ' + (next.autoPublish ? (next.autoPush ? 'Auto-Publish + Push' : 'Auto-Publish only') : 'Draft Review') + ')')
      : '⏸️ 24/7 Autonomous Agent PAUSED (trigger removed)'
  };
}

function adminRunAutoAgentNow(passcode, dryRun) {
  verifyAdminPasscode_(passcode);
  return runAutonomousNoticeAgentCore_({ dryRun: Boolean(dryRun) });
}

function adminPublishAgentDraft(passcode, logId) {
  verifyAdminPasscode_(passcode);
  const targetId = String(logId || '').trim();
  if (!targetId) throw new Error('Log_ID is required.');
  const sh = getOrCreateAutoAgentLogSheet_();
  const lr = sh.getLastRow();
  if (lr < 2) throw new Error('No agent logs found.');
  const vals = sh.getRange(2, 1, lr - 1, 13).getDisplayValues();
  for (let i = 0; i < vals.length; i++) {
    if (String(vals[i][0] || '').trim() === targetId) {
      const title = vals[i][5] || ('📢 ' + vals[i][4]);
      const body = vals[i][6] || (vals[i][4] + ' · ' + vals[i][3]);
      const cat = vals[i][7] || 'GENERAL';
      const prio = vals[i][8] || 'URGENT';
      const pub = publishBroadcastInternal_(title, body, cat, prio, true);
      sh.getRange(i + 2, 10, 1, 3).setValues([['PUBLISHED', pub.broadcastId, pub.pushInfo]]);
      return { ok: true, logId: targetId, broadcastId: pub.broadcastId, pushInfo: pub.pushInfo, message: 'Published draft & sent Push ✅ (' + pub.pushInfo + ')' };
    }
  }
  throw new Error('Draft log not found: ' + targetId);
}
