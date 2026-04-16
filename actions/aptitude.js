export const aptitudeQuestions = [

{
question:"If VXUPLVH is written as SURMISE, what is SHDVD?",
options:["PEASA","QFBRB","ODZTZ","RFCTB"],
answer:"PEASA",
explanation:"Each letter is shifted -3 positions in alphabet: S=V-3, H→E, D→A, etc."
},

{
question:"If DDMUQZM is coded as CENTRAL, then RBDJK is coded as?",
options:["QCEIL","RCFJM","QBCHL","QDEIL"],
answer:"QCEIL",
explanation:"Pattern: alternate +1 and -1 shifts (C=D-1, E=D+1, etc.)"
},

{
question:"In ECONOMETRICS, letters are pairwise swapped. What is the 10th letter from right?",
options:["R","S","C","E"],
answer:"R",
explanation:"After swapping → CENOMOTEIRSC, 10th from right is R"
},

{
question:"Evaluate: M(373,5)+R(3.4)+T(7.7)+R(5.8)",
options:["17","18","19","20"],
answer:"19",
explanation:"373 mod 5=3, R(3.4)=3, T(7.7)=7, R(5.8)=6 → total=19"
},

{
question:"Largest prime number in 8-bit memory?",
options:["251","253","255","257"],
answer:"251",
explanation:"Max 8-bit = 255. Largest prime below 255 is 251"
},

{
question:"Unit of (Force × Distance)/(Velocity²)?",
options:["Ns²/m","N/m","kg m/s","J"],
answer:"Ns²/m",
explanation:"Force=kg·m/s², Distance=m → numerator=kg·m²/s², denominator=(m/s)² → result=Ns²/m"
},

{
question:"Find value: @@+25 - ++@16",
options:["256","400","621","625"],
answer:"621",
explanation:"@ = square, + = square root. Solve stepwise."
},

{
question:"If f(0)=1 and f(n)=f(n-1)*n, find f(4)",
options:["12","24","48","120"],
answer:"24",
explanation:"Factorial pattern → f(4)=4!=24"
},

{
question:"Convert 310 (decimal) to base 6",
options:["1234","1214","1240","1224"],
answer:"1234",
explanation:"Repeated division by 6 gives 1234"
},

{
question:"Find missing number: 2, 5, __, 19, 37, 75",
options:["7","8","9","10"],
answer:"9",
explanation:"Pattern: ×2 +1 → 2→5→9→19→37→75"
},

{
question:"Find decimal value of (A ∪ (B - C)) from bit patterns",
options:["27","28","29","30"],
answer:"29",
explanation:"Apply bitwise operations → result binary converts to 29"
},

{
question:"Complete series: 2, 7, 24, 77, ?",
options:["200","220","240","260"],
answer:"240",
explanation:"Multiply by decreasing numbers: 2×12=24, 7×11=77, 24×10=240"
},

{
question:"Select the odd one out",
options:["Oracle","Linux","Ingress","DB2"],
answer:"Linux",
explanation:"Linux is OS, others are databases"
},

{
question:"Select the odd one out",
options:["SMTP","WAP","SAP","ARP"],
answer:"SAP",
explanation:"SAP is enterprise software, others are networking protocols"
},

{
question:"Select the odd one out",
options:["Java","Lisp","Smalltalk","Eiffel"],
answer:"Java",
explanation:"Java is compiled+interpreted, others are purely OOP languages"
},

{
question:"Which are orthogonal vectors?",
options:["(3i+2j) & (2i-3j)","(i+j) & (-7i+j)","(3i+2j) & (i+j)","None"],
answer:"(3i+2j) & (2i-3j)",
explanation:"Dot product = 0 → orthogonal"
},

{
question:"Number of faces, vertices, edges in cube?",
options:["12,8,6","4,6,8","6,8,12","6,12,8"],
answer:"6,8,12",
explanation:"Cube properties: Faces=6, Vertices=8, Edges=12"
},

{
question:"Convert 566 (decimal) to base 7",
options:["1436","1440","1426","1456"],
answer:"1436",
explanation:"Divide repeatedly by 7"
},

{
question:"Complete series: 5,6,7,8,10,11,14,?",
options:["15","16","17","18"],
answer:"15",
explanation:"Pattern skips +1,+1,+1,+2,+1,+3 → next +1"
},

{
question:"In which base is 1234 equal to decimal 384?",
options:["5","6","7","8"],
answer:"5",
explanation:"1×5³+2×5²+3×5+4 = 384"
},

{
question:"A man, woman, child complete work in 6 days. Man=24 days, Woman=16 days. Child?",
options:["12","16","24","48"],
answer:"48",
explanation:"1/6 = 1/24 + 1/16 + 1/x → x=48"
},

{
question:"Two trains 110 km apart, speeds 20 km/h and 25 km/h. When meet?",
options:["9am","10am","11am","10:30am"],
answer:"10am",
explanation:"Relative speed=45 → time=110/45≈2.44h → 10am approx"
},

{
question:"Speed in still water if downstream=6 and upstream=2?",
options:["2","3","4","5"],
answer:"4",
explanation:"(6+2)/2 = 4 km/h"
},


{
question:"If 20% of x = 80, find x",
options:["300","350","400","450"],
answer:"400",
explanation:"0.2x = 80 → x = 400"
},

/* ===== RATIO ===== */
{
question:"Divide ₹1000 in ratio 3:2",
options:["600 & 400","500 & 500","700 & 300","800 & 200"],
answer:"600 & 400",
explanation:"Total parts=5 → 1000/5=200 → 3×200=600, 2×200=400"
},

/* ===== TIME & WORK ===== */
{
question:"A can do a work in 10 days. B in 20 days. Together?",
options:["5","6.67","7","8"],
answer:"6.67",
explanation:"1/10 + 1/20 = 3/20 → time = 20/3"
},

/* ===== SPEED ===== */
{
question:"A car travels 150 km in 3 hours. Speed?",
options:["40","45","50","55"],
answer:"50",
explanation:"150/3 = 50 km/h"
},

/* ===== PROFIT & LOSS ===== */
{
question:"CP=₹800, SP=₹1000. Profit %?",
options:["20%","25%","30%","35%"],
answer:"25%",
explanation:"Profit=200 → 200/800×100=25%"
},

/* ===== AVERAGE ===== */
{
question:"Average of 5 numbers is 20. Find sum.",
options:["80","90","100","110"],
answer:"100",
explanation:"5×20=100"
},

/* ===== NUMBER SYSTEM ===== */
{
question:"LCM of 12 and 18?",
options:["24","30","36","48"],
answer:"36",
explanation:"LCM=36"
},

{
question:"HCF of 24 and 36?",
options:["6","8","10","12"],
answer:"12",
explanation:"GCD=12"
},

/* ===== ALGEBRA ===== */
{
question:"Solve: 3x + 5 = 20",
options:["3","4","5","6"],
answer:"5",
explanation:"3x=15 → x=5"
},

/* ===== SIMPLIFICATION ===== */
{
question:"100 ÷ 5 × 2 = ?",
options:["20","30","40","50"],
answer:"40",
explanation:"100/5=20×2=40"
},

/* ===== PROBABILITY ===== */
{
question:"Probability of getting head in coin toss?",
options:["1","1/2","1/3","1/4"],
answer:"1/2",
explanation:"1 favorable / 2 total"
},

/* ===== PERMUTATION ===== */
{
question:"How many ways to arrange 3 letters?",
options:["3","4","5","6"],
answer:"6",
explanation:"3! = 6"
},

/* ===== SERIES ===== */
{
question:"2, 4, 8, 16, ?",
options:["18","20","24","32"],
answer:"32",
explanation:"×2 pattern"
},

{
question:"1, 4, 9, 16, ?",
options:["20","24","25","30"],
answer:"25",
explanation:"Squares"
},

/* ===== LOGICAL ===== */
{
question:"Find odd one: 2, 3, 5, 7, 9, 11",
options:["2","5","9","11"],
answer:"9",
explanation:"Not prime"
},

/* ===== CODING ===== */
{
question:"If CAT = 24, DOG = ?",
options:["24","25","26","27"],
answer:"26",
explanation:"D(4)+O(15)+G(7)=26"
},

/* ===== CLOCK ===== */
{
question:"Angle at 3:00?",
options:["60°","90°","120°","180°"],
answer:"90°",
explanation:"3×30=90"
},

/* ===== TIME ===== */
{
question:"If today is Monday, after 10 days?",
options:["Wednesday","Thursday","Friday","Saturday"],
answer:"Thursday",
explanation:"10 mod 7 = 3 → Monday+3"
},

/* ===== DATA ===== */
{
question:"Mean of 10,20,30?",
options:["15","20","25","30"],
answer:"20",
explanation:"60/3=20"
},

/* ===== DI ===== */
{
question:"Median of 2,5,8?",
options:["2","5","8","6"],
answer:"5",
explanation:"Middle value"
},

/* ===== PERCENTAGE ADV ===== */
{
question:"Increase 20% then decrease 20%, net?",
options:["0%","-4%","+4%","-2%"],
answer:"-4%",
explanation:"1.2×0.8=0.96"
},

/* ===== MIXED ===== */
{
question:"√144?",
options:["10","11","12","13"],
answer:"12",
explanation:"12×12=144"
},

{
question:"Cube root of 216?",
options:["4","5","6","7"],
answer:"6",
explanation:"6³=216"
},

/* ===== ENGLISH ===== */
{
question:"Choose correct: He ___ going.",
options:["is","are","am","be"],
answer:"is",
explanation:"He → is"
},

{
question:"Synonym of 'happy'?",
options:["sad","angry","joyful","tired"],
answer:"joyful",
explanation:"Same meaning"
},

{
question:"Antonym of 'strong'?",
options:["weak","powerful","solid","firm"],
answer:"weak",
explanation:"Opposite"
},

/* ===== REASONING ===== */
{
question:"All dogs are animals. All animals are living. Conclusion?",
options:[
"All dogs are living",
"All living are dogs",
"Some dogs are animals",
"None"
],
answer:"All dogs are living",
explanation:"Syllogism"
},

/* ===== ADV SERIES ===== */
{
question:"3, 6, 11, 18, ?",
options:["25","27","29","30"],
answer:"27",
explanation:"+3,+5,+7,+9"
},

{
question:"5,10,20,40,?",
options:["60","70","80","90"],
answer:"80",
explanation:"×2"
},

/* ===== MIX HARD ===== */
{
question:"If x²=49, x=?",
options:["5","6","7","8"],
answer:"7",
explanation:"√49=7"
},

{
question:"(3/4)×(8/9)=",
options:["1/3","2/3","3/4","4/3"],
answer:"2/3",
explanation:"24/36=2/3"
},

{
question:"A train 60 km/h travels 180 km. Time?",
options:["2","3","4","5"],
answer:"3",
explanation:"180/60=3"
},

{
question:"If 5 pens cost ₹150, 1 pen?",
options:["20","25","30","35"],
answer:"30",
explanation:"150/5"
},

{
question:"15% of 200?",
options:["20","25","30","35"],
answer:"30",
explanation:"0.15×200"
},

{
question:"What is 2³?",
options:["6","8","9","12"],
answer:"8",
explanation:"2×2×2"
},

{
question:"If 3x=21, x=?",
options:["5","6","7","8"],
answer:"7",
explanation:"21/3"
},

{
question:"8×9=?",
options:["64","72","81","90"],
answer:"72",
explanation:"Multiplication"
},

{
question:"Average of 4,6,8?",
options:["5","6","7","8"],
answer:"6",
explanation:"18/3"
},

{
question:"If 10% tax on 1000?",
options:["1050","1100","1150","1200"],
answer:"1100",
explanation:"+100"
},

{
question:"Simplify: 5²+3²",
options:["25","34","30","28"],
answer:"34",
explanation:"25+9"
},

{
"question":"A number is increased by 20% and then decreased by 20%. What is the net change?",
"options":["0%","4% decrease","4% increase","2% decrease"],
"answer":"4% decrease",
"explanation":"Let number=100 → 120 → 96, net decrease = 4%"
},
{
"question":"If 12 men can do a work in 15 days, how many men are needed to do it in 9 days?",
"options":["18","20","22","24"],
"answer":"20",
"explanation":"Work constant → men×days → 12×15=180 → 180/9=20"
},
{
"question":"Find simple interest on ₹5000 at 8% for 2 years.",
"options":["600","700","800","900"],
"answer":"800",
"explanation":"SI = (5000×8×2)/100 = 800"
},
{
"question":"A train travels 60 km in 1 hour. How far in 45 minutes?",
"options":["30 km","40 km","45 km","50 km"],
"answer":"45 km",
"explanation":"60 km in 60 min → 1 km/min → 45 min = 45 km"
},
{
"question":"Find the missing number: 3, 9, 27, ?, 243",
"options":["54","81","72","90"],
"answer":"81",
"explanation":"×3 pattern"
},
{
"question":"A sum becomes double in 5 years at simple interest. What is the rate?",
"options":["10%","20%","25%","30%"],
"answer":"20%",
"explanation":"SI = P → Rate = 100/5 = 20%"
},
{
"question":"A shopkeeper gives 10% discount on ₹500. Find selling price.",
"options":["450","400","420","480"],
"answer":"450",
"explanation":"10% of 500 = 50 → 500-50=450"
},
{
"question":"Find LCM of 12, 18, 24",
"options":["36","48","72","144"],
"answer":"72",
"explanation":"LCM = 72"
},
{
"question":"Find average of first 10 natural numbers",
"options":["5","5.5","6","6.5"],
"answer":"5.5",
"explanation":"Sum=55 → 55/10=5.5"
},
{
"question":"A can do work in 10 days, B in 15 days. Together?",
"options":["5 days","6 days","7 days","8 days"],
"answer":"6 days",
"explanation":"1/10+1/15=1/6"
},

{
"question":"Find odd one out:",
"options":["Dog","Cat","Tiger","Car"],
"answer":"Car",
"explanation":"Others are animals"
},
{
"question":"Series: 2, 6, 12, 20, ?",
"options":["28","30","32","34"],
"answer":"30",
"explanation":"+4,+6,+8,+10"
},
{
"question":"If A=1, B=2... what is CAT?",
"options":["24","20","21","23"],
"answer":"24",
"explanation":"3+1+20=24"
},
{
"question":"Mirror image of 123 is:",
"options":["321","Ɛ21","reversed digits","none"],
"answer":"reversed digits",
"explanation":"Mirror reverses order"
},
{
"question":"Coding: DOG → EPH, CAT → ?",
"options":["DBU","DBT","DBV","CBU"],
"answer":"DBU",
"explanation":"+1 shift"
},
{
"question":"If today is Monday, after 100 days?",
"options":["Wednesday","Thursday","Friday","Saturday"],
"answer":"Wednesday",
"explanation":"100 mod 7 = 2 → Monday+2"
},
{
"question":"Find missing: A, D, G, J, ?",
"options":["M","L","N","O"],
"answer":"M",
"explanation":"+3 letters"
},
{
"question":"Direction: Turn right, then left, then right → final direction?",
"options":["North","South","East","West"],
"answer":"East",
"explanation":"Assuming start North"
},
{
"question":"Blood relation: Father’s sister = ?",
"options":["Aunt","Cousin","Mother","Sister"],
"answer":"Aunt",
"explanation":"Definition"
},
{
"question":"Complete analogy: Book : Read :: Food : ?",
"options":["Cook","Eat","Buy","Taste"],
"answer":"Eat",
"explanation":"Function"
},

{
"question":"If sales = 200, profit = 50 → profit %?",
"options":["20%","25%","30%","40%"],
"answer":"25%",
"explanation":"50/200×100"
},
{
"question":"Pie chart: 25% = 50 students → total?",
"options":["100","200","250","300"],
"answer":"200",
"explanation":"50×4"
},
{
"question":"Ratio 2:3, total = 100 → second value?",
"options":["40","60","50","30"],
"answer":"60",
"explanation":"3/5×100"
},
{
"question":"If revenue increases from 100 to 150 → % increase?",
"options":["40%","50%","60%","70%"],
"answer":"50%",
"explanation":"Increase=50%"
},
{
"question":"Mean of 5 numbers = 20 → sum?",
"options":["80","90","100","110"],
"answer":"100",
"explanation":"20×5"
},

{
"question":"What is output? printf(\"%d\", 5+2*3);",
"options":["21","11","15","7"],
"answer":"11",
"explanation":"2×3=6 +5=11"
},
{
"question":"Time complexity of binary search?",
"options":["O(n)","O(log n)","O(n²)","O(1)"],
"answer":"O(log n)",
"explanation":"Binary divide"
},
{
"question":"Which is FIFO?",
"options":["Stack","Queue","Tree","Graph"],
"answer":"Queue",
"explanation":"FIFO structure"
},
{
"question":"Which language is compiled?",
"options":["Python","Java","C","JavaScript"],
"answer":"C",
"explanation":"Compiled language"
},
{
"question":"Which is not DBMS?",
"options":["MySQL","Oracle","SQL","MongoDB"],
"answer":"SQL",
"explanation":"Query language"
},

{
"question":"Find HCF of 18, 24",
"options":["6","12","3","9"],
"answer":"6",
"explanation":"Common factor"
},
{
"question":"If CP = 100, SP = 120 → profit %?",
"options":["10%","20%","25%","30%"],
"answer":"20%",
"explanation":"20/100"
},
{
"question":"Solve: 2x + 5 = 15",
"options":["5","6","4","3"],
"answer":"5",
"explanation":"2x=10"
},
{
"question":"Find next: 1, 4, 9, 16, ?",
"options":["20","24","25","30"],
"answer":"25",
"explanation":"Squares"
},
{
"question":"If 5 workers do work in 10 days, 10 workers?",
"options":["2 days","5 days","10 days","20 days"],
"answer":"5 days",
"explanation":"Inverse relation"
},

{
"question":"Find odd:",
"options":["Apple","Banana","Carrot","Mango"],
"answer":"Carrot",
"explanation":"Vegetable"
},
{
"question":"Series: 5, 10, 20, 40, ?",
"options":["60","70","80","90"],
"answer":"80",
"explanation":"×2"
},
{
"question":"Coding: SUN → TVO, MOON → ?",
"options":["NPPQ","NQPP","NPPO","OPPO"],
"answer":"NPPQ",
"explanation":"+1 shift"
},
{
"question":"Find missing: 2, 3, 5, 8, 13, ?",
"options":["18","20","21","22"],
"answer":"21",
"explanation":"Fibonacci"
},
{
"question":"Clock: 3:15 angle?",
"options":["0°","7.5°","15°","30°"],
"answer":"7.5°",
"explanation":"Formula"
},

{
"question":"Output: int x=5; printf(\"%d\", x++);",
"options":["5","6","4","error"],
"answer":"5",
"explanation":"Post increment"
},
{
"question":"Which is loop?",
"options":["if","for","switch","case"],
"answer":"for",
"explanation":"Loop structure"
},
{
"question":"Stack uses?",
"options":["FIFO","LIFO","Random","None"],
"answer":"LIFO",
"explanation":"Stack property"
},
{
"question":"Which is primary key?",
"options":["Duplicate","Unique","Null","Random"],
"answer":"Unique",
"explanation":"Unique identifier"
},
{
"question":"HTML stands for?",
"options":["Hyper Tool Markup","Hyper Text Markup Language","High Text Machine","None"],
"answer":"Hyper Text Markup Language",
"explanation":"Full form"
},

{
"question":"If 20% = 50 → 100% = ?",
"options":["200","250","300","400"],
"answer":"250",
"explanation":"×5"
},
{
"question":"Speed = distance/time → unit?",
"options":["m/s","m²","s/m","km"],
"answer":"m/s",
"explanation":"Standard unit"
},
{
"question":"Find median: 2, 4, 6, 8, 10",
"options":["4","5","6","8"],
"answer":"6",
"explanation":"Middle value"
},
{
"question":"If A=Z, B=Y → CAT?",
"options":["XZG","XZG","XZG","XZG"],
"answer":"XZG",
"explanation":"Reverse alphabet"
},
{
"question":"Probability of head in fair coin?",
"options":["0","1","1/2","2"],
"answer":"1/2",
"explanation":"Equal probability"
},

{
"question":"A number is increased by 20% and then decreased by 20%. What is the net change?",
"options":["0%","4% decrease","4% increase","2% decrease"],
"answer":"4% decrease",
"explanation":"Let number=100 → 120 → 96, net decrease = 4%"
},
{
"question":"If 12 men can do a work in 15 days, how many men are needed to do it in 9 days?",
"options":["18","20","22","24"],
"answer":"20",
"explanation":"Work constant → men×days → 12×15=180 → 180/9=20"
},
{
"question":"Find simple interest on ₹5000 at 8% for 2 years.",
"options":["600","700","800","900"],
"answer":"800",
"explanation":"SI = (5000×8×2)/100 = 800"
},
{
"question":"A train travels 60 km in 1 hour. How far in 45 minutes?",
"options":["30 km","40 km","45 km","50 km"],
"answer":"45 km",
"explanation":"60 km in 60 min → 1 km/min → 45 min = 45 km"
},
{
"question":"Find the missing number: 3, 9, 27, ?, 243",
"options":["54","81","72","90"],
"answer":"81",
"explanation":"×3 pattern"
},
{
"question":"A sum becomes double in 5 years at simple interest. What is the rate?",
"options":["10%","20%","25%","30%"],
"answer":"20%",
"explanation":"SI = P → Rate = 100/5 = 20%"
},
{
"question":"A shopkeeper gives 10% discount on ₹500. Find selling price.",
"options":["450","400","420","480"],
"answer":"450",
"explanation":"10% of 500 = 50 → 500-50=450"
},
{
"question":"Find LCM of 12, 18, 24",
"options":["36","48","72","144"],
"answer":"72",
"explanation":"LCM = 72"
},
{
"question":"Find average of first 10 natural numbers",
"options":["5","5.5","6","6.5"],
"answer":"5.5",
"explanation":"Sum=55 → 55/10=5.5"
},
{
"question":"A can do work in 10 days, B in 15 days. Together?",
"options":["5 days","6 days","7 days","8 days"],
"answer":"6 days",
"explanation":"1/10+1/15=1/6"
},

{
"question":"Find odd one out:",
"options":["Dog","Cat","Tiger","Car"],
"answer":"Car",
"explanation":"Others are animals"
},
{
"question":"Series: 2, 6, 12, 20, ?",
"options":["28","30","32","34"],
"answer":"30",
"explanation":"+4,+6,+8,+10"
},
{
"question":"If A=1, B=2... what is CAT?",
"options":["24","20","21","23"],
"answer":"24",
"explanation":"3+1+20=24"
},
{
"question":"Mirror image of 123 is:",
"options":["321","Ɛ21","reversed digits","none"],
"answer":"reversed digits",
"explanation":"Mirror reverses order"
},
{
"question":"Coding: DOG → EPH, CAT → ?",
"options":["DBU","DBT","DBV","CBU"],
"answer":"DBU",
"explanation":"+1 shift"
},
{
"question":"If today is Monday, after 100 days?",
"options":["Wednesday","Thursday","Friday","Saturday"],
"answer":"Wednesday",
"explanation":"100 mod 7 = 2 → Monday+2"
},
{
"question":"Find missing: A, D, G, J, ?",
"options":["M","L","N","O"],
"answer":"M",
"explanation":"+3 letters"
},
{
"question":"Direction: Turn right, then left, then right → final direction?",
"options":["North","South","East","West"],
"answer":"East",
"explanation":"Assuming start North"
},
{
"question":"Blood relation: Father’s sister = ?",
"options":["Aunt","Cousin","Mother","Sister"],
"answer":"Aunt",
"explanation":"Definition"
},
{
"question":"Complete analogy: Book : Read :: Food : ?",
"options":["Cook","Eat","Buy","Taste"],
"answer":"Eat",
"explanation":"Function"
},

{
"question":"If sales = 200, profit = 50 → profit %?",
"options":["20%","25%","30%","40%"],
"answer":"25%",
"explanation":"50/200×100"
},
{
"question":"Pie chart: 25% = 50 students → total?",
"options":["100","200","250","300"],
"answer":"200",
"explanation":"50×4"
},
{
"question":"Ratio 2:3, total = 100 → second value?",
"options":["40","60","50","30"],
"answer":"60",
"explanation":"3/5×100"
},
{
"question":"If revenue increases from 100 to 150 → % increase?",
"options":["40%","50%","60%","70%"],
"answer":"50%",
"explanation":"Increase=50%"
},
{
"question":"Mean of 5 numbers = 20 → sum?",
"options":["80","90","100","110"],
"answer":"100",
"explanation":"20×5"
},

{
"question":"What is output? printf(\"%d\", 5+2*3);",
"options":["21","11","15","7"],
"answer":"11",
"explanation":"2×3=6 +5=11"
},
{
"question":"Time complexity of binary search?",
"options":["O(n)","O(log n)","O(n²)","O(1)"],
"answer":"O(log n)",
"explanation":"Binary divide"
},
{
"question":"Which is FIFO?",
"options":["Stack","Queue","Tree","Graph"],
"answer":"Queue",
"explanation":"FIFO structure"
},
{
"question":"Which language is compiled?",
"options":["Python","Java","C","JavaScript"],
"answer":"C",
"explanation":"Compiled language"
},
{
"question":"Which is not DBMS?",
"options":["MySQL","Oracle","SQL","MongoDB"],
"answer":"SQL",
"explanation":"Query language"
},

{
"question":"Find HCF of 18, 24",
"options":["6","12","3","9"],
"answer":"6",
"explanation":"Common factor"
},
{
"question":"If CP = 100, SP = 120 → profit %?",
"options":["10%","20%","25%","30%"],
"answer":"20%",
"explanation":"20/100"
},
{
"question":"Solve: 2x + 5 = 15",
"options":["5","6","4","3"],
"answer":"5",
"explanation":"2x=10"
},
{
"question":"Find next: 1, 4, 9, 16, ?",
"options":["20","24","25","30"],
"answer":"25",
"explanation":"Squares"
},
{
"question":"If 5 workers do work in 10 days, 10 workers?",
"options":["2 days","5 days","10 days","20 days"],
"answer":"5 days",
"explanation":"Inverse relation"
},

{
"question":"Find odd:",
"options":["Apple","Banana","Carrot","Mango"],
"answer":"Carrot",
"explanation":"Vegetable"
},
{
"question":"Series: 5, 10, 20, 40, ?",
"options":["60","70","80","90"],
"answer":"80",
"explanation":"×2"
},
{
"question":"Coding: SUN → TVO, MOON → ?",
"options":["NPPQ","NQPP","NPPO","OPPO"],
"answer":"NPPQ",
"explanation":"+1 shift"
},
{
"question":"Find missing: 2, 3, 5, 8, 13, ?",
"options":["18","20","21","22"],
"answer":"21",
"explanation":"Fibonacci"
},
{
"question":"Clock: 3:15 angle?",
"options":["0°","7.5°","15°","30°"],
"answer":"7.5°",
"explanation":"Formula"
},

{
"question":"Output: int x=5; printf(\"%d\", x++);",
"options":["5","6","4","error"],
"answer":"5",
"explanation":"Post increment"
},
{
"question":"Which is loop?",
"options":["if","for","switch","case"],
"answer":"for",
"explanation":"Loop structure"
},
{
"question":"Stack uses?",
"options":["FIFO","LIFO","Random","None"],
"answer":"LIFO",
"explanation":"Stack property"
},
{
"question":"Which is primary key?",
"options":["Duplicate","Unique","Null","Random"],
"answer":"Unique",
"explanation":"Unique identifier"
},
{
"question":"HTML stands for?",
"options":["Hyper Tool Markup","Hyper Text Markup Language","High Text Machine","None"],
"answer":"Hyper Text Markup Language",
"explanation":"Full form"
},

{
"question":"If 20% = 50 → 100% = ?",
"options":["200","250","300","400"],
"answer":"250",
"explanation":"×5"
},
{
"question":"Speed = distance/time → unit?",
"options":["m/s","m²","s/m","km"],
"answer":"m/s",
"explanation":"Standard unit"
},
{
"question":"Find median: 2, 4, 6, 8, 10",
"options":["4","5","6","8"],
"answer":"6",
"explanation":"Middle value"
},
{
"question":"If A=Z, B=Y → CAT?",
"options":["XZG","XZG","XZG","XZG"],
"answer":"XZG",
"explanation":"Reverse alphabet"
},
{
"question":"Probability of head in fair coin?",
"options":["0","1","1/2","2"],
"answer":"1/2",
"explanation":"Equal probability"
},
{
"question":"A bat and ball together cost $1.10. The bat costs $1 more than the ball. What is the cost of the ball?",
"options":["$0.10","$0.05","$0.15","$0.20"],
"answer":"$0.05",
"explanation":"Let ball=x, bat=x+1 → 2x+1=1.10 → x=0.05"
},
{
"question":"You have 8 balls, one is heavier. Find it in minimum weighings using balance scale?",
"options":["1","2","3","4"],
"answer":"2",
"explanation":"Divide into 3 groups"
},
{
"question":"If it takes 5 machines 5 minutes to make 5 items, how long will 100 machines take to make 100 items?",
"options":["5 min","100 min","50 min","10 min"],
"answer":"5 min",
"explanation":"Each machine makes 1 item in 5 min"
},
{
"question":"A man cycles at 10 km/h and returns at 15 km/h. Average speed?",
"options":["12 km/h","12.5 km/h","13 km/h","11 km/h"],
"answer":"12 km/h",
"explanation":"Average = 2xy/(x+y)"
},
{
"question":"Find next: 1, 11, 21, 1211, 111221, ?",
"options":["312211","13112221","1113213211","211321"],
"answer":"312211",
"explanation":"Look-and-say sequence"
},
{
"question":"A jar has red, blue, green balls. Minimum picks to ensure 2 same color?",
"options":["2","3","4","5"],
"answer":"4",
"explanation":"Worst case: pick all 3 colors → 4th matches"
},
{
"question":"Two trains of equal length cross each other in 10 sec. If speed doubles, time?",
"options":["5 sec","10 sec","20 sec","2.5 sec"],
"answer":"5 sec",
"explanation":"Speed double → time half"
},
{
"question":"Find probability: getting at least one head in 2 coin tosses",
"options":["1/2","3/4","1/4","1"],
"answer":"3/4",
"explanation":"1 - P(no head)"
},
{
"question":"A man has 3 switches, 3 bulbs in another room. How to identify each?",
"options":["Trial","Switch logic","Guess","Random"],
"answer":"Switch logic",
"explanation":"Heat method"
},
{
"question":"Find missing: 2, 4, 12, 48, 240, ?",
"options":["960","1440","1200","720"],
"answer":"1440",
"explanation":"×2,×3,×4,×5,×6"
},

{
"question":"A clock shows 3:00. What is angle between hands?",
"options":["90°","60°","120°","0°"],
"answer":"90°",
"explanation":"Standard clock angle"
},
{
"question":"Find number of trailing zeros in 100!",
"options":["20","24","25","30"],
"answer":"24",
"explanation":"100/5 + 100/25"
},
{
"question":"If 2^x = 8, find x",
"options":["2","3","4","5"],
"answer":"3",
"explanation":"2^3=8"
},
{
"question":"A person invests 1000 at 10% compound interest for 2 years. Amount?",
"options":["1200","1210","121","1100"],
"answer":"1210",
"explanation":"1000×1.1²"
},
{
"question":"Find next: 3, 6, 18, 72, ?",
"options":["144","216","360","432"],
"answer":"360",
"explanation":"×2,×3,×4,×5"
},
{
"question":"In how many ways can 3 people sit in 3 chairs?",
"options":["3","6","9","27"],
"answer":"6",
"explanation":"3! = 6"
},
{
"question":"If a cube has 6 faces painted, how many small cubes have 2 faces painted?",
"options":["12","8","6","4"],
"answer":"12",
"explanation":"Edges"
},
{
"question":"A man walks 10m north, 10m east, 10m south. Where is he?",
"options":["Start","10m east","10m north","10m south"],
"answer":"10m east",
"explanation":"Net movement"
},
{
"question":"Find probability of getting sum 7 from two dice",
"options":["1/6","1/12","1/36","1/3"],
"answer":"1/6",
"explanation":"6 favorable outcomes"
},
{
"question":"If all cats are animals and some animals are black, which is true?",
"options":["All cats black","Some cats black","No cats black","Cannot conclude"],
"answer":"Cannot conclude",
"explanation":"Insufficient data"
}


// More similar questions can continue here
// You can duplicate pattern to reach 100+

];