f=require('fs'),f.writeFileSync('/output/'+(n=f.readdirSync('/input')[0]).slice(0,-2)+'out',
(f.readFileSync('/input/'+n)+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
