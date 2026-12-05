(function(){
  function fmt(n){
    if(n>=1e9)return (n/1e9).toFixed(1)+" مليار";
    if(n>=1e6)return (n/1e6).toFixed(1)+" مليون";
    return Math.round(n).toLocaleString("en-US");
  }
  // Moore's law estimator: N = 2300 * 2^((year-1971)/2)
  var y=document.getElementById("year");
  if(y){
    var out=document.getElementById("moore-out"),yl=document.getElementById("year-label");
    var upd=function(){
      var n=2300*Math.pow(2,(y.value-1971)/2);
      yl.textContent=y.value;
      out.textContent=fmt(n)+" ترانزستور";
    };
    y.addEventListener("input",upd);upd();
  }
  // Data-center energy calculator
  var kw=document.getElementById("kw"),pue=document.getElementById("pue");
  if(kw&&pue){
    var total=document.getElementById("total"),over=document.getElementById("over");
    var calc=function(){
      var k=Math.max(0,parseFloat(kw.value)||0),p=Math.max(1,parseFloat(pue.value)||1);
      var it=k*8760;
      total.textContent=Math.round(it*p).toLocaleString("en-US");
      over.textContent=Math.round(it*(p-1)).toLocaleString("en-US");
    };
    kw.addEventListener("input",calc);pue.addEventListener("input",calc);calc();
  }
})();
