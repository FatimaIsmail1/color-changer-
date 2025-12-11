
  let colors = ["red","gray","green","yellow","pink",'blue','orange','blueviolet','back' ];
    let i = 0
function colorchanger(){
    document.getElementById("colorchanger").style. background = colors [i];
    i++;
    if (i === colors.length) i = 0;
}