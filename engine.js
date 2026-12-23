// Returns Radar — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==2 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  if(!a||b>a)throw Error('Invalid orders');
  let p=b/a,z=1.96;
  return [100*p,a,100*(p+z*z/(2*a)-z*Math.sqrt(p*(1-p)/a+z*z/(4*a*a)))/(1+z*z/a)]
}
if(typeof module!=='undefined')module.exports=score
