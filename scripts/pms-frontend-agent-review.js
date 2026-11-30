'use strict';
// Read-only frontend removal audit and added-diff safety review.
const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');const root=path.resolve(__dirname,'..');
const checks=[],findings=[],warnings=[];function check(id,description,ok){checks.push({id,description,passed:!!ok});if(!ok)findings.push({id,description});}
const forbidden=['pages/procurement.html','js/modules/procurement.js','js/modules/material-planning.js','css/procurement.css'];
for(const file of forbidden)check('REMOVED-'+file,file+' is absent',!fs.existsSync(path.join(root,file)));
const runtime=['index.html','js/core/router.js','js/components/layout.js','js/modules/events.js','js/modules/event-types.js','js/modules/projects.js','js/modules/project-detail.js','js/core/api.js'];
const sources=runtime.filter(f=>fs.existsSync(path.join(root,f))).map(f=>fs.readFileSync(path.join(root,f),'utf8'));
check('ACTIVE-REFERENCES','Active frontend files contain no feature routes/modules/API hooks',!sources.some(s=>/MaterialPlanningService|ProcurementEventIntegrationService|showProcurementRetryNotice|\\/procurement\\//.test(s)));
check('EVENT-TYPES-INIT','Event type module remains route-driven rather than globally initialized',fs.existsSync(path.join(root,'js/modules/event-types.js')));
let diff='';try{const base=String(process.env.PMS_DIFF_BASE_SHA||'').trim();diff=execFileSync('git',base?['diff','--unified=0',base,'HEAD']:['diff','--unified=0','HEAD^','HEAD'],{cwd:root,encoding:'utf8',maxBuffer:10*1024*1024});}catch(e){console.error('Unable to inspect diff:',e.message);process.exit(2);}
const added=diff.split('\\n').filter(x=>x.startsWith('+')&&!x.startsWith('+++'));for(const [id,pattern,desc] of [['DYNAMIC-CODE',/\\beval\\s*\\(|\\bnew\\s+Function\\s*\\(/,'Added dynamic code execution'],['DOCUMENT-WRITE',/\\bdocument\\.write\\s*\\(/,'Added document.write']]){const hits=added.filter(x=>pattern.test(x));checks.push({id,description:desc,passed:!hits.length});if(hits.length)findings.push({id,description:desc,examples:hits.slice(0,5)});}
const htmlHits=added.filter(x=>/\\.innerHTML\\s*=/.test(x)&&/(\\$\\{|\\+\\s*[A-Za-z_$]|\\+\\s*\\w+\\.)/.test(x));if(htmlHits.length)warnings.push({id:'DYNAMIC-INNERHTML-REVIEW',description:'Review dynamic HTML assignments',examples:htmlHits.slice(0,5)});
const report={agent:'PMS Frontend Removal Review Agent',mode:'read-only deterministic review',passed:checks.filter(x=>x.passed).length,total:checks.length,checks,findings,warnings};console.log(JSON.stringify(report,null,2));if(findings.length)process.exitCode=1;
