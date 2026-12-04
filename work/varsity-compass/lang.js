// বাংলা is the page's own language; ?lang=en rewrites visible text with the phrases below.
(function(){
const en=new URLSearchParams(location.search).get('lang')==='en';
const btn=document.getElementById('lang');
btn.textContent=en?'বাংলা':'English';
if(!btn.onclick)btn.onclick=()=>location.search=en?'':'?lang=en';
if(!en)return;
const P=`ভার্সিটি=Varsity
কম্পাস=Compass
ভার্সিটি কম্পাস — বাংলাদেশের প্রাইভেট ইউনিভার্সিটি গাইড=Varsity Compass: Bangladesh private university guide
ইউনিভার্সিটি=University
আমার জন্য সেরা=Best for me
তুলনা=Compare
খরচ ক্যালকুলেটর=Cost calculator
ডার্ক মোড=Dark mode
সঠিক ইউনিভার্সিটি বেছে নিন, আন্দাজে নয়, হিসাব করে=Choose the right university with numbers, not guesses
খরচ, বিষয়, লোকেশন আর ওয়েভার এক জায়গায়। আপনার বাজেট দিন, আমরা সাজিয়ে দেখাবো কোনটি আপনার জন্য মানানসই।=Costs, subjects, locations and waivers in one place. Enter your budget and we rank what suits you.
আমার জন্য সেরা খুঁজুন=Find my best match
সব ইউনিভার্সিটি দেখুন=See all universities
বিষয় / ডিগ্রি=Subject / degree
তথ্য সংগ্রহ=Data collected
ডিসে ২০২৬=Dec 2026
ইউনিভার্সিটি খুঁজুন=Find a university
ফি = সম্পূর্ণ ৪ বছরের আনুমানিক খরচ (ওয়েভার ছাড়া)। ভর্তির আগে অফিসিয়াল সাইটে মিলিয়ে নিন।=Fee = approximate cost of the whole 4-year programme, before waivers. Check the official site before admission.
সার্চ=Search
নাম, এলাকা বা সাবজেক্ট (ইংরেজিতে)=Name, area or subject
তথ্যের উৎস=Data source
শুধু অফিসিয়াল ফি=Official fees only
সাজান=Sort
আমাদের স্কোর=Our score
কম খরচ আগে=Cheapest first
বেশি খরচ আগে=Most expensive first
সর্বোচ্চ বাজেট=Maximum budget
সীমা নেই=No limit
শর্টলিস্ট=Shortlist
শুধু ❤ চিহ্নিত=Only ❤ marked
সব বিষয়=All subjects
সব শহর=All cities
টি ইউনিভার্সিটি পাওয়া গেছে= universities found
এই ফিল্টারে কিছু পাওয়া যায়নি। বাজেট বাড়ান বা ফিল্টার কমান।=Nothing matches. Raise the budget or remove a filter.
বিস্তারিত=Details
তুলনায় আছে=In comparison
তুলনায়=In comparison
শুরু=From
স্কোর=Score
যোগাযোগ করুন=Contact the university
ফি অজানা=Fee unknown
অফিসিয়াল সাইটে দেখুন=See the official site
অফিসিয়াল সাইট=Official site
অফিসিয়াল=Official
আনুমানিক=Estimate
সব=All
নাম=Name
তথ্য বদলালেই ফলাফল নিজে থেকে বদলে যাবে।=Results update as soon as you change an answer.
আমার জন্য সেরা কোনটি?=Which one is best for me?
আপনার নাম=Your name
ঐচ্ছিক=Optional
কোন বিষয় চান=Subject you want
মোট টিউশন বাজেট (টাকা)=Total tuition budget (BDT)
আপনার শহর / পছন্দের শহর=Your city / preferred city
পছন্দের এলাকা (ঢাকা হলে)=Preferred area (if Dhaka)
যেকোনো=Any
কখন ভর্তি হতে চান=When you want to join
জানুয়ারি=January
সেপ্টেম্বর=September
(মে)=(May)
আপনার কাছে বেশি জরুরি=What matters most
ভারসাম্য=Balance
সুনাম ও মানে এগিয়ে=Strong reputation
সুনাম ও মান=Reputation
কম খরচ=Low cost
বাসার কাছে=Close to home
পড়তে আপনার জন্য সবচেয়ে মানানসই:=: your closest match is
ম্যাচ=Match
ভর্তি সেশন:=Intake:
সঠিক ডেডলাইন অফিসিয়াল সাইটে দেখুন।=Check the exact deadline on the official site.
আপনার GPA অনেক প্রোগ্রামের ন্যূনতম যোগ্যতার নিচে হতে পারে, ভর্তি যোগ্যতা আগে যাচাই করুন।=Your GPA may be below the minimum for many programmes. Check eligibility first.
কোনো ফলাফল নেই।=No results.
বাজেটের মধ্যে,=Within budget,
বাঁচবে= saved
বাজেটের চেয়ে=Over budget by
বেশি=more
এই বিষয়ের ফি জানা নেই=Fee for this subject is unknown
আপনার পছন্দের এলাকায়=In your preferred area
থাকার খরচ যোগ হতে পারে=living costs may be added
শহরে=city
ফি আনুমানিক=Fee is estimated
ওয়েভার (৪০% বা ১০০%) যাচাই করুন=waiver (40% or 100%): please check
ভিত্তিক ওয়েভার প্রযোজ্য হতে পারে=based waiver may apply
আপনার জন্য কতটা ভালো?=How good is it for you?
বাজেটের বাইরে=Out of budget
ফি না জেনে বলা কঠিন=Hard to judge without the fee
খুব ভালো পছন্দ=Very good choice
ভালো পছন্দ=Good choice
মোটামুটি=Fair
টির মধ্যে অবস্থান= options, ranked
"আমার জন্য সেরা" ট্যাবে তথ্য বদলালে এই হিসাবও বদলাবে।=Change your answers in "Best for me" and this updates.
আমাদের তালিকায় এই বিষয় এখানে নেই।=This subject is not in our list for this university.
বাজেট=Budget
পাশাপাশি তুলনা=Side-by-side comparison
কার্ডের "তুলনা" বাটন চেপে সর্বোচ্চ ৪টি যোগ করুন। সবুজ ঘর = সেই সারিতে সেরা।=Add up to 4 with the Compare button. Green cell = best in that row.
প্রিন্ট=Print
এখনো কিছু যোগ করা হয়নি। "ইউনিভার্সিটি" ট্যাব থেকে যোগ করুন।=Nothing added yet. Add from the University tab.
সরান=Remove
লোকেশন=Location
বিষয় সংখ্যা=Number of subjects
আছে, ফি অজানা=Offered, fee unknown
সর্বনিম্ন প্রোগ্রাম ফি=Lowest programme fee
পূর্ণ খরচ ক্যালকুলেটর=Full cost calculator
টিউশনের সাথে থাকা-খাওয়াসহ ৪ বছরে কত লাগবে। জীবনযাত্রার অঙ্কগুলো অনুমান, নিজের মতো বদলান।=Four years of tuition plus living costs. Living amounts are guesses; change them.
ওয়েভার / স্কলারশিপ=Waiver / scholarship
বাসা ভাড়া / মাস=Rent / month
খাওয়া / মাস=Food / month
যাতায়াত / মাস=Transport / month
বই ও অন্যান্য / মাস=Books and other / month
কোর্সের মেয়াদ (মাস)=Course length (months)
৪ বছরে আনুমানিক মোট=Estimated 4-year total
টিউশন ও ফি=Tuition and fees
ওয়েভার সাশ্রয়=Waiver saving
থাকা, খাওয়া ও অন্যান্য=Living and other costs
গড়ে প্রতি মাসে=Average per month
ওয়েভার সাধারণত শুধু টিউশন অংশে প্রযোজ্য, তাই আসল সাশ্রয় কিছুটা কম হতে পারে।=Waivers usually apply to tuition only, so the real saving may be lower.
তে এই বিষয়ের নির্ভরযোগ্য ফি পাওয়া যায়নি।=: no reliable fee found for this subject.
থাকা-খাওয়াসহ অন্যান্য:=Living and other costs:
৪ বছরের মোট খরচ (সারাংশ)=4-year total cost (summary)
আলাদা আলাদা ফি-এর তালিকা সংগ্রহ করা যায়নি।=A list of separate fees was not collected.
আলাদা আলাদা ফি=Separate fees
ধরন=type
ফি-এর=Fee
পরিমাণ=Amount
প্রোগ্রামভিত্তিক ফি (টাকা)=Fees by programme (BDT)
সাবজেক্ট ও ক্রেডিট=Subjects and credits
টি সাবজেক্ট= subjects
সাবজেক্ট=Subject
মোট ফি (টাকা)=Total fee (BDT)
জানা নেই=Unknown
অফিসিয়াল তালিকা সংগ্রহ করা যায়নি, এটি যাচাইহীন।=The official list was not collected; this is unverified.
ক্রেডিট ট্রান্সফার=Credit transfer
অন্য বিশ্ববিদ্যালয়ে যেতে চাইলে কত ক্রেডিট গৃহীত হবে তা সেই বিশ্ববিদ্যালয় ঠিক করে।=If you move elsewhere, the receiving university decides how many credits it accepts.
ট্রান্সফারের নিয়ম সংগ্রহ করা যায়নি, ভর্তি অফিসে জিজ্ঞেস করুন।=Transfer rules were not collected; ask the admission office.
কোর্স কোড সংগ্রহ করা যায়নি।=Course codes were not collected.
কোর্স কোড বা কোর্সের নাম খুঁজুন=Search course code or title
কোড বা কোর্সের নাম খুঁজুন=Search code or course title
কোর্স খুঁজুন=Search courses
কোর্স কোড=Course codes
টি কোর্স= courses
কোর্স=Course
কোড=Code
অফিসিয়াল কারিকুলাম=Official curriculum
Google Maps-এ খুলুন=Open in Google Maps
সূত্র=Source
বন্ধ করুন=Close
বিষয়=Subject
মোট=Total
উৎস=Source
ক্রেডিট=Credits
প্রতি=per
প্রোগ্রাম=Programme
টিউশন=Tuition
অন্যান্য=Other
ভর্তি=Admission
শহর=City
সর্বোচ্চ ৪টি তুলনা করা যাবে=You can compare up to 4
তথ্য সম্পর্কে সতর্কতা:=About this data:
তথ্য ২০২৬ সালের ডিসেম্বরে ওয়েব সার্চ থেকে সংগ্রহ করা; এই পেজ লাইভ আপডেট হয় না।=Collected from the web in December 2026; this page does not update live.
মানে=means
ডিজাইন ও তৈরি:=Designed and built by:
লোগোগুলো নিজ নিজ বিশ্ববিদ্যালয়ের সম্পত্তি; এটি কোনো বিশ্ববিদ্যালয়ের অফিসিয়াল সাইট নয়।=Logos belong to their universities. This is not an official university site.
কম্পিউটার সায়েন্স=Computer Science
সিভিল ইঞ্জিনিয়ারিং=Civil Engineering
ইংরেজি=English
অর্থনীতি=Economics
আইন=Law
ফার্মেসি=Pharmacy
আর্কিটেকচার=Architecture
মিডিয়া ও সাংবাদিকতা=Media and Journalism
টেক্সটাইল=Textile
ঢাকা=Dhaka
চট্টগ্রাম=Chattogram
সিলেট=Sylhet
রাজশাহী=Rajshahi
বসুন্ধরা / উত্তর=Bashundhara / North
বাড্ডা / গুলশান=Badda / Gulshan
তেজগাঁও / ফার্মগেট=Tejgaon / Farmgate
মোহাম্মদপুর / ধানমন্ডি=Mohammadpur / Dhanmondi
সাভার / আশুলিয়া=Savar / Ashulia
মিরপুর=Mirpur
পূর্বাচল=Purbachal
উত্তরা=Uttara`;
const D=P.split('\n').map(l=>{const i=l.indexOf('=',l.startsWith('ফি = ')?5:0);return[l.slice(0,i),l.slice(i+1)]}).sort((a,b)=>b[0].length-a[0].length);
const digits=s=>s.replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c));
const tr=s=>{if(!/[ঀ-৲]/.test(s))return s;for(const[a,b]of D)s=s.split(a).join(b);return digits(s).replace(/।/g,'.')};
function walk(n){
 if(n.nodeType===3){const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}
 if(n.nodeType!==1||n.id==='lang'||/^(SCRIPT|STYLE)$/.test(n.tagName))return;
 // options without a value attribute would otherwise change what the script reads
 if(n.tagName==='OPTION'&&!n.hasAttribute('value'))n.value=n.textContent;
 for(const a of['placeholder','aria-label','title']){const v=n.getAttribute(a);if(v&&tr(v)!==v)n.setAttribute(a,tr(v))}
 n.childNodes.forEach(walk);
}
// data notes, addresses, fee labels and rules come from en.js; add them before the first pass
D.push(...Object.entries(window.LANG_MORE||{}));D.sort((a,b)=>b[0].length-a[0].length);
document.documentElement.lang='en';
const alertBn=window.alert;window.alert=m=>alertBn(tr(m));
document.title=tr(document.title);
walk(document.body);
new MutationObserver(m=>m.forEach(r=>{r.type==='characterData'?walk(r.target):r.addedNodes.forEach(walk)}))
 .observe(document.body,{subtree:true,childList:true,characterData:true});
})();
