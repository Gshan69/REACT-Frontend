import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const ROOT=path.dirname(fileURLToPath(import.meta.url));
const PUBLIC=path.join(ROOT,'public');
const DATA=path.join(ROOT,'data');
fs.mkdirSync(DATA,{recursive:true});
const db=new DatabaseSync(path.join(DATA,'apex-campus.sqlite'));
db.exec(`PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE COLLATE NOCASE, password_hash TEXT NOT NULL, salt TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('admin','faculty','student','alumni')), created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS students(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, student_no TEXT NOT NULL UNIQUE, department TEXT NOT NULL, semester INTEGER NOT NULL DEFAULT 1, mentor TEXT NOT NULL DEFAULT 'Faculty mentor');
CREATE TABLE IF NOT EXISTS faculty(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, employee_no TEXT NOT NULL UNIQUE, designation TEXT NOT NULL DEFAULT 'Faculty', department TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS attendance(id INTEGER PRIMARY KEY, student_id INTEGER NOT NULL REFERENCES students(user_id) ON DELETE CASCADE, subject_code TEXT NOT NULL, subject_name TEXT NOT NULL, present INTEGER NOT NULL DEFAULT 1, held_at TEXT NOT NULL DEFAULT CURRENT_DATE);
CREATE TABLE IF NOT EXISTS marks(id INTEGER PRIMARY KEY, student_id INTEGER NOT NULL REFERENCES students(user_id) ON DELETE CASCADE, subject_code TEXT NOT NULL, subject_name TEXT NOT NULL, internal INTEGER NOT NULL DEFAULT 0, external INTEGER NOT NULL DEFAULT 0, grade TEXT NOT NULL DEFAULT 'A', UNIQUE(student_id,subject_code));
CREATE TABLE IF NOT EXISTS inquiries(id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, topic TEXT NOT NULL, message TEXT NOT NULL, created_at TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'New');
CREATE TABLE IF NOT EXISTS notices(id INTEGER PRIMARY KEY, category TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL, publish_date TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS programs(id INTEGER PRIMARY KEY, school TEXT NOT NULL, title TEXT NOT NULL, level TEXT NOT NULL, description TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS applications(id INTEGER PRIMARY KEY, application_no TEXT NOT NULL UNIQUE, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL, program TEXT NOT NULL, level TEXT NOT NULL, created_at TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'Received');`);
const applicationColumns=new Set(db.prepare('PRAGMA table_info(applications)').all().map(column=>column.name));
for(const [name,definition] of [['nationality',"TEXT NOT NULL DEFAULT ''"],['intake',"TEXT NOT NULL DEFAULT ''"],['qualification',"TEXT NOT NULL DEFAULT ''"],['entrance_exam',"TEXT NOT NULL DEFAULT ''"],['consent','INTEGER NOT NULL DEFAULT 0']]){
  if(!applicationColumns.has(name))db.exec(`ALTER TABLE applications ADD COLUMN ${name} ${definition}`);
}
const now=()=>new Date().toISOString();
const NAME_RE=/^[\p{L}\p{M}]+(?:[ .’'-][\p{L}\p{M}]+)*\.?$/u;
const EMAIL_RE=/^[^\s@]+@(?:[^\s@.]+\.)+[^\s@.]{2,}$/u;
const PASSWORD_RE=/^(?=.{12,128}$)(?=.*\p{Ll})(?=.*\p{Lu})(?=.*\p{N})(?=.*[\p{P}\p{S}])[\p{L}\p{M}\p{N}\p{P}\p{S}\p{Zs}]+$/u;
const PHONE_RE=/^\+?[0-9][0-9 ().-]{5,18}[0-9]$/u;
const NATIONALITY_RE=/^[\p{L}\p{M}]+(?:[ .’'-][\p{L}\p{M}]+)*$/u;
const STUDENT_NO_RE=/^AIT\d{8}$/i;
const LABEL_RE=/^[\p{L}\p{M}\p{N} .,'’&()\/#:+\-–—]+$/u;
const INTAKE_RE=/^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} ._()&\/\-–—]{1,39}$/u;
const QUALIFICATION_RE=/^[\p{L}\p{M}\p{N} .,'’&()\/+:#%\-–—]{2,120}$/u;
const SUBJECT_CODE_RE=/^[A-Za-z0-9][A-Za-z0-9._\/-]{1,19}$/u;
function validName(value){const text=String(value||'').trim();return text.length<=120&&(text.match(/\p{L}/gu)||[]).length>=2&&NAME_RE.test(text)}
function validEmail(value){const text=String(value||'').trim();return text.length<=254&&!text.includes('..')&&EMAIL_RE.test(text)}
function validNewPassword(value){return typeof value==='string'&&PASSWORD_RE.test(value)}
function validPhone(value){const text=String(value||'').trim(),digits=(text.match(/\d/g)||[]).length;return text.length<=24&&digits>=7&&digits<=15&&PHONE_RE.test(text)}
function validNationality(value){const text=String(value||'').trim();return text.length<=80&&(text.match(/\p{L}/gu)||[]).length>=2&&NATIONALITY_RE.test(text)}
function validText(value,min=1,max=2000){const text=String(value??'').trim();return text.length>=min&&text.length<=max&&!/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/u.test(text)}
function validLabel(value,min=2,max=120){const text=String(value||'').trim();return text.length>=min&&text.length<=max&&LABEL_RE.test(text)}
function invalidInput(message){return Object.assign(new Error(message),{status:400})}
const hashPassword=(password,salt=crypto.randomBytes(16).toString('hex'))=>({salt,hash:crypto.scryptSync(password,salt,64).toString('hex')});
const makeUser=db.prepare('INSERT INTO users(name,email,password_hash,salt,role,created_at) VALUES(?,?,?,?,?,?)');
function createUser({name,email,password,role,studentNo,employeeNo,department='Computer Science & Engineering',semester=1,designation='Faculty'}){
  const {salt,hash}=hashPassword(password);
  const info=makeUser.run(name.trim(),email.trim().toLowerCase(),hash,salt,role,now());
  const id=Number(info.lastInsertRowid);
  if(role==='student'){
    db.prepare('INSERT INTO students(user_id,student_no,department,semester,mentor) VALUES(?,?,?,?,?)').run(id,studentNo||`AIT${new Date().getFullYear()}${String(id).padStart(4,'0')}`,department,Number(semester)||1,'Dr. R. K. Menon');
    const subjects=[['CS501','Design & Analysis of Algorithms',35,40,44,86,'S'],['CS503','Database Management Systems',32,39,41,79,'A'],['CS505','Computer Networks',29,38,38,72,'B'],['CS507','Theory of Computation',26,38,34,66,'B'],['CS509','Professional Communication',30,33,45,88,'S']];
    const addAttendance=db.prepare('INSERT INTO attendance(student_id,subject_code,subject_name,present,held_at) VALUES(?,?,?,?,?)');
    const addMarks=db.prepare('INSERT INTO marks(student_id,subject_code,subject_name,internal,external,grade) VALUES(?,?,?,?,?,?)');
    for(const [code,title,attended,total,internal,external,grade] of subjects){for(let i=0;i<total;i++)addAttendance.run(id,code,title,i<attended?1:0,new Date(Date.now()-(total-i)*86400000).toISOString().slice(0,10));addMarks.run(id,code,title,internal,external,grade);}
  }
  if(role==='faculty') db.prepare('INSERT INTO faculty(user_id,employee_no,designation,department) VALUES(?,?,?,?)').run(id,employeeNo||`AIT-F-${String(id).padStart(4,'0')}`,designation,department);
  return id;
}
const notices=db.prepare('SELECT COUNT(*) n FROM notices').get().n;
if(!notices){const add=db.prepare('INSERT INTO notices(category,title,body,publish_date) VALUES(?,?,?,?)');[
 ['Academic','Semester examination timetable published','The end-semester examination schedule is available in the student portal.','2026-12-14'],['Finance','Tuition fee payment deadline','Please complete semester fee payments by 20 December 2026.','2026-12-12'],['Campus','Innovation Week registrations are open','Register with your department office to join workshops and project showcases.','2026-12-10'],['Research','Undergraduate research grants','Applications for spring research grants close 08 January 2027.','2026-12-08']].forEach(n=>add.run(...n));}
const programs=db.prepare('SELECT COUNT(*) n FROM programs').get().n;
if(!programs){const add=db.prepare('INSERT INTO programs(school,title,level,description) VALUES(?,?,?,?)');[
 ['School of Engineering & Technology','Computer Science & Engineering','Undergraduate','Build strong foundations in computing, artificial intelligence, and software systems.'],['School of Engineering & Technology','Electronics & Communication Engineering','Undergraduate','Design connected devices and intelligent systems for a changing world.'],['School of Business','Master of Business Administration','Postgraduate','Develop the strategic and leadership skills to shape organisations.'],['School of Law','B.A. LL.B. (Hons.)','Integrated','Explore law, public policy, and the institutions that shape society.'],['School of Liberal Arts & Sciences','Psychology','Undergraduate','Study human behaviour through research, practice, and interdisciplinary learning.'],['School of Design','Communication Design','Undergraduate','Bring ideas to life through visual communication and digital experience.'],['School of Doctoral Studies','Ph.D. Programmes','Doctoral','Pursue original research with mentorship across emerging fields.']].forEach(x=>add.run(...x));}
function json(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data));}
async function bodyJson(req){let data='';for await(const chunk of req){data+=chunk;if(data.length>1_000_000)throw Object.assign(new Error('Request is too large.'),{status:413});}try{return data?JSON.parse(data):{};}catch{throw Object.assign(new Error('Invalid request body.'),{status:400});}}
function cookies(req){return Object.fromEntries((req.headers.cookie||'').split(';').map(p=>p.trim()).filter(Boolean).map(p=>{const i=p.indexOf('=');return [p.slice(0,i),decodeURIComponent(p.slice(i+1))]}));}
function currentUser(req){const token=cookies(req).apex_session;if(!token)return null;const tokenHash=crypto.createHash('sha256').update(token).digest('hex');const row=db.prepare('SELECT u.id,u.name,u.email,u.role,s.student_no,s.department,s.semester,s.mentor,f.employee_no,f.designation FROM sessions x JOIN users u ON u.id=x.user_id LEFT JOIN students s ON s.user_id=u.id LEFT JOIN faculty f ON f.user_id=u.id WHERE x.token_hash=? AND x.expires_at>?').get(tokenHash,Date.now());return row||null;}
function requireRole(user,roles){if(!user)throw Object.assign(new Error('Please sign in to continue.'),{status:401});if(!roles.includes(user.role))throw Object.assign(new Error('You do not have access to this area.'),{status:403});}
function safeUser(user){if(!user)return null;const {password_hash,salt,...safe}=user;return safe;}
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.ico':'image/x-icon'};
async function handle(req,res){
 const url=new URL(req.url,'http://localhost');
 try{
  if(url.pathname.startsWith('/api/')){
   const user=currentUser(req);const method=req.method;
   if(url.pathname==='/api/me'&&method==='GET')return json(res,200,{user:safeUser(user)});
   if(url.pathname==='/api/notices'&&method==='GET')return json(res,200,{notices:db.prepare('SELECT id,category,title,body,publish_date FROM notices ORDER BY publish_date DESC').all()});
   if(url.pathname==='/api/programs'&&method==='GET'){
    const catalog=JSON.parse(fs.readFileSync(path.join(PUBLIC,'programs.json'),'utf8'));
    return json(res,200,{programs:catalog.programs,feePlans:catalog.feePlans,notice:catalog.notice});
   }
   if(url.pathname==='/api/signup'&&method==='POST'){
    const b=await bodyJson(req),role=String(b.role||'').toLowerCase(),name=String(b.name||'').trim(),email=String(b.email||'').trim().toLowerCase(),password=String(b.password||''),department=String(b.department||'Computer Science & Engineering').trim(),semester=String(b.semester||'1').trim();
    if(!validName(name)||!validEmail(email)||!validNewPassword(password)||!validLabel(department)||role==='student'&&!/^(?:[1-8])$/.test(semester))throw invalidInput('Enter a valid name and email, and use a password of 12–128 characters with uppercase and lowercase letters, a number, and a symbol.');
    if(!['student','faculty','alumni'].includes(role))throw Object.assign(new Error('Choose a valid account type.'),{status:400});
    if(db.prepare('SELECT id FROM users WHERE email=?').get(email))throw Object.assign(new Error('An account with this email already exists.'),{status:409});
    const create=db.transaction(()=>createUser({name,email,password,role,department,semester,designation:b.designation||(role==='faculty'?semester:'Faculty')}));const id=create();
    return json(res,201,{message:'Your account is ready. Please sign in.',user:{id,name,email,role}});
   }
   if(url.pathname==='/api/login'&&method==='POST'){
    const b=await bodyJson(req),email=String(b.email||'').trim().toLowerCase(),password=String(b.password||''),role=String(b.role||'').toLowerCase();
    if(!validEmail(email)||password.length>128)throw Object.assign(new Error('Email, password, or account type is incorrect.'),{status:401});
    const row=db.prepare('SELECT * FROM users WHERE email=?').get(email);
    if(!row||!crypto.timingSafeEqual(Buffer.from(hashPassword(password,row.salt).hash,'hex'),Buffer.from(row.password_hash,'hex'))||role&&role!==row.role)throw Object.assign(new Error('Email, password, or account type is incorrect.'),{status:401});
    const token=crypto.randomBytes(32).toString('base64url'),tokenHash=crypto.createHash('sha256').update(token).digest('hex'),expires=Date.now()+1000*60*60*24*14;
    db.prepare('INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,?)').run(tokenHash,row.id,expires);
    res.setHeader('Set-Cookie',`apex_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=1209600${req.socket.encrypted?'; Secure':''}`);
    return json(res,200,{message:'Signed in.',user:safeUser(row),redirect:{admin:'/admin',faculty:'/faculty-login',student:'/student-login',alumni:'/alumni-login'}[row.role]});
   }
   if(url.pathname==='/api/logout'&&method==='POST'){
    const token=cookies(req).apex_session;if(token)db.prepare('DELETE FROM sessions WHERE token_hash=?').run(crypto.createHash('sha256').update(token).digest('hex'));
    res.setHeader('Set-Cookie','apex_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0');return json(res,200,{message:'Signed out.'});
   }
   if(url.pathname==='/api/dashboard'&&method==='GET'){
    requireRole(user,['admin','faculty','student','alumni']);
    if(user.role==='admin')return json(res,200,{user:safeUser(user),summary:{students:db.prepare("SELECT COUNT(*) n FROM users WHERE role='student'").get().n,faculty:db.prepare("SELECT COUNT(*) n FROM users WHERE role='faculty'").get().n,alumni:db.prepare("SELECT COUNT(*) n FROM users WHERE role='alumni'").get().n,inquiries:db.prepare("SELECT COUNT(*) n FROM inquiries WHERE status='New'").get().n}});
    if(user.role==='student'){
     const subjects=db.prepare('SELECT subject_code code,subject_name name,COUNT(*) total,SUM(present) attended FROM attendance WHERE student_id=? GROUP BY subject_code,subject_name').all(user.id);
     const marksRows=db.prepare('SELECT subject_code code,subject_name name,internal,external,grade FROM marks WHERE student_id=?').all(user.id);
     return json(res,200,{user:safeUser(user),attendance:subjects,marks:marksRows});
    }
    if(user.role==='faculty')return json(res,200,{user:safeUser(user),schedule:[{period:'09:00–10:00',code:'CS501',subject:'Design & Analysis of Algorithms',section:'Semester 5 · A',room:'Block A · 204'},{period:'10:15–11:15',code:'CS503',subject:'Database Management Systems',section:'Semester 5 · B',room:'Block A · 206'},{period:'12:00–13:00',code:'CS612',subject:'Machine Learning Fundamentals',section:'Semester 7 · A',room:'Lab 3 · Block C'}]});
    return json(res,200,{user:safeUser(user)});
   }
   if(url.pathname==='/api/records'&&method==='GET'){
    requireRole(user,['admin']);const q=`%${String(url.searchParams.get('q')||'').slice(0,80)}%`;
    const records=db.prepare(`SELECT u.id,u.name,u.email,u.role,u.created_at,s.student_no,s.department,s.semester,f.employee_no,f.designation FROM users u LEFT JOIN students s ON s.user_id=u.id LEFT JOIN faculty f ON f.user_id=u.id WHERE u.role IN ('student','faculty','alumni') AND (u.name LIKE ? OR u.email LIKE ? OR COALESCE(s.student_no,f.employee_no,'') LIKE ?) ORDER BY u.created_at DESC LIMIT 300`).all(q,q,q);
    const inquiries=db.prepare('SELECT id,name,email,topic,message,created_at,status FROM inquiries ORDER BY created_at DESC LIMIT 50').all();
    const applications=db.prepare('SELECT id,application_no,name,email,phone,program,level,nationality,intake,qualification,entrance_exam,consent,created_at,status FROM applications ORDER BY created_at DESC').all();return json(res,200,{records,inquiries,applications});
   }
   if(url.pathname==='/api/class-roster'&&method==='GET'){
    requireRole(user,['faculty']);const rows=db.prepare("SELECT u.name,s.student_no,s.department,s.semester FROM users u JOIN students s ON s.user_id=u.id WHERE u.role='student' ORDER BY u.name LIMIT 200").all();return json(res,200,{students:rows});
   }
   if(url.pathname==='/api/records'&&method==='POST'){
    requireRole(user,['admin']);const b=await bodyJson(req),role=String(b.role||''),email=String(b.email||'').trim().toLowerCase(),name=String(b.name||'').trim(),password=String(b.password||''),department=String(b.department||'Computer Science & Engineering').trim(),semester=String(b.semester||'1').trim();
    if(!['student','faculty'].includes(role)||!validName(name)||!validEmail(email)||!validNewPassword(password)||!validLabel(department)||role==='student'&&!/^(?:[1-9]|1[0-2])$/.test(semester)||role==='faculty'&&!validLabel(semester,1,60))throw invalidInput('Add a valid name, email, department, semester or designation, and an initial password of 12–128 characters with uppercase and lowercase letters, a number, and a symbol.');
    const create=db.transaction(()=>createUser({name,email,password,role,studentNo:b.studentNo,employeeNo:b.employeeNo,department,semester,designation:b.designation||(role==='faculty'?semester:'Faculty')}));
    const id=create();return json(res,201,{message:'Campus record created.',id});
   }
   const recordMatch=url.pathname.match(/^\/api\/records\/(\d+)$/);
   if(recordMatch&&method==='PATCH'){
    requireRole(user,['admin']);const id=Number(recordMatch[1]),b=await bodyJson(req),current=db.prepare("SELECT id,role FROM users WHERE id=? AND role IN ('student','faculty','alumni')").get(id);
    if(!current)throw Object.assign(new Error('Campus record not found.'),{status:404});
    const name=String(b.name||'').trim(),email=String(b.email||'').trim().toLowerCase(),department=String(b.department||'').trim();
    const semester=String(b.semester||'').trim(),designation=String(b.designation||b.semester||'Faculty').trim();
    if(!validName(name)||!validEmail(email)||!validLabel(department)||current.role==='student'&&!/^(?:[1-9]|1[0-2])$/.test(semester)||current.role==='faculty'&&!validLabel(designation,1,80))throw invalidInput('Enter a valid name, email, department, and semester or faculty designation.');
    db.prepare('UPDATE users SET name=?,email=? WHERE id=?').run(name,email,id);
    if(current.role==='student')db.prepare('UPDATE students SET department=?,semester=? WHERE user_id=?').run(department,Number(semester),id);
    if(current.role==='faculty')db.prepare('UPDATE faculty SET department=?,designation=? WHERE user_id=?').run(department,designation,id);
    return json(res,200,{message:'Campus record updated.'});
   }
   if(recordMatch&&method==='DELETE'){
    requireRole(user,['admin']);const id=Number(recordMatch[1]);if(id===user.id)throw Object.assign(new Error('You cannot remove your own administrator account.'),{status:400});
    const result=db.prepare("DELETE FROM users WHERE id=? AND role IN ('student','faculty','alumni')").run(id);if(!result.changes)throw Object.assign(new Error('Campus record not found.'),{status:404});return json(res,200,{message:'Campus record removed.'});
   }
   if(url.pathname==='/api/attendance'&&method==='POST'){
    requireRole(user,['faculty']);const b=await bodyJson(req),studentNo=String(b.studentNo||'').trim();if(!STUDENT_NO_RE.test(studentNo))throw invalidInput('Choose a valid student ID.');const student=db.prepare("SELECT user_id FROM students WHERE student_no=?").get(studentNo);if(!student)throw Object.assign(new Error('Student record not found.'),{status:404});
    const code=String(b.subjectCode||'').trim(),name=String(b.subjectName||'').trim(),internal=Number(b.internal);if(!SUBJECT_CODE_RE.test(code)||!validText(name,2,100)||!Number.isInteger(internal)||internal<0||internal>50)throw invalidInput('Enter a valid subject code, subject name, and mark from 0 to 50.');
    db.prepare('INSERT INTO attendance(student_id,subject_code,subject_name,present,held_at) VALUES(?,?,?,?,?)').run(student.user_id,code,name,b.present?1:0,now().slice(0,10));
    db.prepare('INSERT INTO marks(student_id,subject_code,subject_name,internal,external,grade) VALUES(?,?,?,?,0,?) ON CONFLICT(student_id,subject_code) DO UPDATE SET internal=excluded.internal,subject_name=excluded.subject_name').run(student.user_id,code,name,internal,internal>=40?'A':internal>=30?'B':'C');return json(res,201,{message:'Attendance and marks saved.'});
   }
   if(url.pathname==='/api/inquiries'&&method==='POST'){
    const b=await bodyJson(req),name=String(b.name||'').trim(),email=String(b.email||'').trim().toLowerCase(),topic=String(b.topic||'General').trim(),message=String(b.message||'').trim();if(!validName(name)||!validEmail(email)||!['Admissions','Academic programmes','Campus visit','Student support','Partnerships','Other','General'].includes(topic)||!validText(message,5,2000))throw invalidInput('Enter a valid name and email, choose a topic, and write a message of 5–2,000 characters.');
    db.prepare('INSERT INTO inquiries(name,email,topic,message,created_at) VALUES(?,?,?,?,?)').run(name,email,topic,message,now());return json(res,201,{message:'Thank you. Your inquiry has been recorded.'});
   }
   if(url.pathname==='/api/applications.csv'&&method==='GET'){
    requireRole(user,['admin']);
    const rows=db.prepare('SELECT application_no,name,email,phone,nationality,level,program,intake,qualification,entrance_exam,consent,created_at,status FROM applications ORDER BY created_at DESC').all();
    const columns=['application_no','name','email','phone','nationality','level','program','intake','qualification','entrance_exam','consent','created_at','status'];
    const cell=value=>{let text=String(value??'');if(/^[=+\-@\t\r]/.test(text))text=`'${text}`;return `"${text.replaceAll('"','""')}"`;};
    const csv=[columns.join(','),...rows.map(row=>columns.map(column=>cell(row[column])).join(','))].join('\r\n');
    res.writeHead(200,{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="alderbrook-applications.csv"','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    return res.end('\uFEFF'+csv);
   }
   if(url.pathname==='/api/applications'&&method==='POST'){
    const b=await bodyJson(req),name=String(b.name||'').trim(),email=String(b.email||'').trim().toLowerCase(),phone=String(b.phone||'').trim(),program=String(b.program||'').trim(),level=String(b.level||'').trim(),nationality=String(b.nationality||'').trim(),intake=String(b.intake||'').trim(),qualification=String(b.qualification||'').trim(),entranceExam=String(b.entranceExam||'').trim(),consent=b.consent==='yes'?1:0;
    const catalogue=JSON.parse(fs.readFileSync(path.join(PUBLIC,'programs.json'),'utf8'));
    const selectedProgram=catalogue.programs.find(item=>item.title===program&&item.level===level);
    if(!validName(name)||!validEmail(email)||!validPhone(phone)||!validNationality(nationality)||!INTAKE_RE.test(intake)||!QUALIFICATION_RE.test(qualification)||entranceExam&&!QUALIFICATION_RE.test(entranceExam)||!selectedProgram||!consent)throw invalidInput('Check your name, email, phone, nationality, intake, qualification, programme, and contact consent.');
    const no=`APX${new Date().getFullYear()}${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    db.prepare('INSERT INTO applications(application_no,name,email,phone,program,level,nationality,intake,qualification,entrance_exam,consent,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').run(no,name,email,phone,program,level,nationality,intake,qualification,entranceExam,consent,now());return json(res,201,{message:'Application inquiry received and saved securely.',applicationNo:no});
   }
   return json(res,404,{error:'API route not found.'});
  }
  const decoded=decodeURIComponent(url.pathname);
  const pageSlugs=new Set(["index","about","academics","admin","admissions","alumni-login","campus","contact","departments","downloads","faculty-login","faculty","faq","international","login","placements","privacy","research","scholarships","signup","student-login","terms"]);
  const requested=decoded.replace(/^\/+|\/+$/g,'');
  if(decoded==='/'){res.writeHead(302,{Location:'/index'+url.search});return res.end();}
  const legacy=requested.endsWith('.html')?requested.slice(0,-5):null;
  if(legacy!==null&&(pageSlugs.has(legacy)||legacy==='index'||legacy==='alumini-login')){
   const slug=legacy==='alumini-login'?'alumni-login':legacy;
   res.writeHead(302,{Location:'/'+slug+url.search});return res.end();
  }
  if(requested&&pageSlugs.has(requested)&&decoded.endsWith('/')){res.writeHead(302,{Location:'/'+requested+url.search});return res.end();}
  const relative=requested===''?'index.html':pageSlugs.has(requested)?requested+'.html':decoded.replace(/^\//,''),file=path.resolve(PUBLIC,relative);
  if(!file.startsWith(PUBLIC+path.sep)&&file!==path.join(PUBLIC,'index.html')){res.writeHead(403);return res.end('Forbidden');}
  let stat;try{stat=await fs.promises.stat(file);}catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});return res.end('Page not found.');}
  if(!stat.isFile()){res.writeHead(404);return res.end('Not found.');}
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin','X-Frame-Options':'DENY','Cache-Control':path.extname(file)==='.html'?'no-cache':'public, max-age=3600'});fs.createReadStream(file).pipe(res);
 }catch(error){if(!res.headersSent)json(res,error.status||500,{error:error.status?error.message:'A server error occurred.'});else res.destroy();}
}
if(process.argv.includes('--create-admin')){
 const email=process.env.ALDERBROOK_ADMIN_EMAIL,name=process.env.ALDERBROOK_ADMIN_NAME||'Alderbrook Administrator',password=process.env.ALDERBROOK_ADMIN_PASSWORD;
 if(!validEmail(email)||!validName(name)||!validNewPassword(password)){console.error('Set a valid ALDERBROOK_ADMIN_EMAIL and ALDERBROOK_ADMIN_NAME, and an ALDERBROOK_ADMIN_PASSWORD of 12–128 characters containing uppercase and lowercase letters, a number, and a symbol before running --create-admin.');process.exit(1);}
 if(db.prepare("SELECT id FROM users WHERE role='admin'").get()){console.error('An administrator account already exists.');process.exit(1);}
 createUser({name,email,password,role:'admin'});console.log(`Administrator created for ${email}. Clear the environment variables now.`);process.exit(0);
}
const server=http.createServer((req,res)=>{res.setHeader('X-Content-Type-Options','nosniff');handle(req,res);});
const port=Number(process.env.PORT||3000);server.listen(port,'127.0.0.1',()=>{console.log(`Alderbrook University portal running at http://127.0.0.1:${port}`);if(!db.prepare("SELECT id FROM users WHERE role='admin'").get())console.log('No administrator yet. Configure ALDERBROOK_ADMIN_EMAIL and ALDERBROOK_ADMIN_PASSWORD, then run: node server.mjs --create-admin');});
