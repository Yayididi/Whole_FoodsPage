(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"nosotros_atlas_1", frames: [[0,0,960,960],[0,1518,900,500],[0,962,1200,554],[902,1518,900,500]]},
		{name:"nosotros_atlas_2", frames: [[0,0,1430,1073],[0,1075,1200,857]]},
		{name:"nosotros_atlas_3", frames: [[0,0,1866,1232]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.CachedBmp_4 = function() {
	this.initialize(ss["nosotros_atlas_3"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap1 = function() {
	this.initialize(ss["nosotros_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap2 = function() {
	this.initialize(ss["nosotros_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap4 = function() {
	this.initialize(ss["nosotros_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap5 = function() {
	this.initialize(ss["nosotros_atlas_2"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap6 = function() {
	this.initialize(ss["nosotros_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap7 = function() {
	this.initialize(ss["nosotros_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.Tween7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bitmap4();
	this.instance.setTransform(-362.15,-295.6,0.8047,1.1825);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-362.1,-295.6,724.2,591.3);


(lib.Tween6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bitmap2();
	this.instance.setTransform(-362.15,-295.6,0.5065,0.551);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-362.1,-295.6,724.2,591.3);


(lib.Tween5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bitmap2();
	this.instance.setTransform(-362.15,-295.6,0.5065,0.551);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-362.1,-295.6,724.2,591.3);


(lib.Tween2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.CachedBmp_4();
	this.instance.setTransform(-466.6,-244.95,0.5,0.5);

	this.text = new cjs.Text("SOBRE NOSOTROS", "bold 80px 'Microsoft New Tai Lue'", "#006600");
	this.text.textAlign = "center";
	this.text.lineHeight = 107;
	this.text.lineWidth = 927;
	this.text.parent = this;
	this.text.setTransform(-1,-368.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-466.6,-370.9,933,742);


(lib.btn5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Contacto ", "70px 'Microsoft Sans Serif'", "#FFFFFF");
	this.text.lineHeight = 81;
	this.text.lineWidth = 289;
	this.text.parent = this;
	this.text.setTransform(2,2);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1).to({color:"#009900"},0).wait(1).to({color:"#FFFFFF"},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,293,83.6);


(lib.btn4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Nosotros ", "70px 'Microsoft Sans Serif'", "#FFFFFF");
	this.text.lineHeight = 81;
	this.text.lineWidth = 289;
	this.text.parent = this;
	this.text.setTransform(2,2);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1).to({color:"#009900"},0).wait(1).to({color:"#FFFFFF"},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,293,83.6);


(lib.btn3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Proyectos", "70px 'Microsoft Sans Serif'", "#FFFFFF");
	this.text.lineHeight = 81;
	this.text.lineWidth = 332;
	this.text.parent = this;
	this.text.setTransform(2,2);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1).to({color:"#009900"},0).wait(1).to({color:"#FFFFFF"},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,336.2,89.4);


(lib.btn2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Servicios", "70px 'Microsoft Sans Serif'", "#FFFFFF");
	this.text.lineHeight = 81;
	this.text.lineWidth = 294;
	this.text.parent = this;
	this.text.setTransform(2,2);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1).to({color:"#009900"},0).wait(1).to({color:"#FFFFFF"},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,297.8,83.3);


(lib.btn1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bitmap1();
	this.instance.setTransform(10.05,1.55,0.1453,0.1376);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AoyHhQjpjIgBkZQABkYDpjIQDpjHFJAAQFKAADpDHQDqDIAAEYQAAEZjqDIQjpDHlKgBQlJABjpjHg");
	this.shape.setTransform(79.65,67.95);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#00FF48").s().p("AoyHhQjpjIgBkZQABkYDpjIQDpjHFJAAQFKAADpDHQDqDIAAEYQAAEZjqDIQjpDHlKgBQlJABjpjHg");
	this.shape_1.setTransform(79.65,67.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).to({state:[{t:this.shape_1},{t:this.instance}]},1).to({state:[{t:this.shape},{t:this.instance}]},1).to({state:[{t:this.shape},{t:this.instance}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,159.3,135.9);


(lib.Tween9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bitmap5();
	this.instance.setTransform(-362.15,-295.6,0.6035,0.6899);

	this.instance_1 = new lib.Tween7("synched",0);
	this.instance_1.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-362.1,-295.6,724.2,591.3);


(lib.Symbol1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_60 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(60).call(this.frame_60).wait(1));

	// Layer_1
	this.instance = new lib.Tween2("synched",0);
	this.instance.setTransform(-572.8,370.9);
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:432.85,alpha:1},60,cjs.Ease.quadOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1039.4,0,1938.7,742);


(lib.Tween12 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bitmap6();
	this.instance.setTransform(-362.15,-295.6,0.6035,1.0672);

	this.instance_1 = new lib.Tween9("synched",0);
	this.instance_1.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-362.1,-295.6,724.2,591.3);


(lib.Tween11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bitmap6();
	this.instance.setTransform(-362.15,-295.6,0.6035,1.0672);

	this.instance_1 = new lib.Tween9("synched",0);
	this.instance_1.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-362.1,-295.6,724.2,591.3);


(lib.Tween13 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bitmap7();
	this.instance.setTransform(-362.15,-295.6,0.8047,1.1825);

	this.instance_1 = new lib.Tween12("synched",0);
	this.instance_1.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-362.1,-295.6,724.2,591.3);


(lib.Symbol2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Tween5("synched",0);
	this.instance.setTransform(-552.85,372.6);

	this.instance_1 = new lib.Tween6("synched",0);
	this.instance_1.setTransform(-552.85,372.6);
	this.instance_1.alpha = 0;

	this.instance_2 = new lib.Tween7("synched",0);
	this.instance_2.setTransform(-549.85,370.6);
	this.instance_2._off = true;

	this.instance_3 = new lib.Bitmap5();
	this.instance_3.setTransform(-912,75,0.6035,0.6899);

	this.instance_4 = new lib.Tween9("synched",0);
	this.instance_4.setTransform(-549.85,370.6);
	this.instance_4._off = true;

	this.instance_5 = new lib.Bitmap6();
	this.instance_5.setTransform(-912,75,0.6035,1.0672);

	this.instance_6 = new lib.Tween11("synched",0);
	this.instance_6.setTransform(-549.85,370.6);
	this.instance_6._off = true;

	this.instance_7 = new lib.Tween12("synched",0);
	this.instance_7.setTransform(-549.85,370.6);
	this.instance_7.alpha = 0;

	this.instance_8 = new lib.Bitmap7();
	this.instance_8.setTransform(-912,75,0.8047,1.1825);

	this.instance_9 = new lib.Tween13("synched",0);
	this.instance_9.setTransform(-549.85,370.6);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},39).to({state:[{t:this.instance_1}]},13).to({state:[{t:this.instance_2}]},7).to({state:[{t:this.instance_2}]},51).to({state:[{t:this.instance_2}]},15).to({state:[{t:this.instance_2},{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},58).to({state:[{t:this.instance_4}]},4).to({state:[{t:this.instance_4},{t:this.instance_5}]},4).to({state:[{t:this.instance_6}]},52).to({state:[{t:this.instance_7}]},3).to({state:[{t:this.instance_7},{t:this.instance_8}]},3).to({state:[{t:this.instance_9}]},44).to({state:[{t:this.instance_7}]},3).wait(3));
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({startPosition:0},0).to({_off:true,alpha:0},13).wait(248));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(59).to({_off:false},0).wait(51).to({startPosition:0},0).to({alpha:0},15).wait(1).to({startPosition:0},0).to({_off:true},58).wait(116));
	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(184).to({_off:false},0).to({alpha:0},4).wait(4).to({startPosition:0},0).to({_off:true},52).wait(56));
	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(244).to({_off:false},0).to({_off:true,alpha:0},3).wait(53));
	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(294).to({_off:false},0).to({_off:true,alpha:0},3).wait(3));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-915,75,727.3,593.3);


// stage content:
(lib.nosotros = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn2.on('click', function(){
		/*
		Loads the URL in a new browser window.
		*/
		window.open('servicios.html', '_self');
		});
		
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn3.on('click', function(){
		/*
		Loads the URL in a new browser window.
		*/
		window.open('proyectos.html', '_self');
		});
		
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn1.on('click', function(){
		/*
		Loads the URL in a new browser window.
		*/
		window.open('index.html', '_self');
		});
		
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn4.on('click', function(){
		/*
		Loads the URL in a new browser window.
		*/
		window.open('nosotros.html', '_self');
		});
		
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn5.on('click', function(){
		/*
		Loads the URL in a new browser window.
		*/
		window.open('contacto.html', '_self');
		});
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Layer_1
	this.btn5 = new lib.btn5();
	this.btn5.name = "btn5";
	this.btn5.setTransform(1717.5,95.1,1,1,0,0,0,146.5,41.8);
	new cjs.ButtonHelper(this.btn5, 0, 1, 2, false, new lib.btn5(), 3);

	this.btn4 = new lib.btn4();
	this.btn4.name = "btn4";
	this.btn4.setTransform(1323.95,95.1,1,1,0,0,0,146.5,41.8);
	new cjs.ButtonHelper(this.btn4, 0, 1, 2, false, new lib.btn4(), 3);

	this.btn3 = new lib.btn3();
	this.btn3.name = "btn3";
	this.btn3.setTransform(623.15,97.9,1,1,0,0,0,168.1,44.6);
	new cjs.ButtonHelper(this.btn3, 0, 1, 2, false, new lib.btn3(), 3);

	this.btn2 = new lib.btn2();
	this.btn2.name = "btn2";
	this.btn2.setTransform(204.4,95.2,1,1,0,0,0,148.9,41.6);
	new cjs.ButtonHelper(this.btn2, 0, 1, 2, false, new lib.btn2(), 3);

	this.btn1 = new lib.btn1();
	this.btn1.name = "btn1";
	this.btn1.setTransform(964.1,95.95,1,1,0,0,0,79.7,68);
	new cjs.ButtonHelper(this.btn1, 0, 1, 2, false, new lib.btn1(), 3);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(50,50,50,0)").ss(1,1,1).p("EBRjACLQAAEajqDHQjpDHlKAAQlKAAjpjHQjqjHAAkaQAAkYDqjHQDpjHFKAAQFKAADpDHQDqDHAAEYgEhRJAMcIgZABIAA5PIAZAA");
	this.shape.setTransform(521.85,81.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#006600").s().p("EiV/AQLIAAnGIAA5PIAAgBMEr/AAAMAAAAgWgAojosQjpDHAAEaQAAEYDpDHQDqDHFJAAQFKAADpjHQDpjHAAkYQAAkajpjHQjpjHlKAAQlJAAjqDHg");
	this.shape_1.setTransform(962.475,103.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.btn1},{t:this.btn2},{t:this.btn3},{t:this.btn4},{t:this.btn5}]}).wait(1));

	// Layer_2
	this.instance = new lib.Symbol1();
	this.instance.setTransform(488.4,644.7,1,1,0,0,0,416.8,380.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_3
	this.instance_1 = new lib.Symbol2();
	this.instance_1.setTransform(2396.25,650.9,1,1,0,0,0,382.1,399.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-7.8,539.1,1930.3,467.4);
// library properties:
lib.properties = {
	id: 'CB00896C4311FF4B8B8D2761D214A063',
	width: 1920,
	height: 1080,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/nosotros_atlas_1.png?1778540491962", id:"nosotros_atlas_1"},
		{src:"images/nosotros_atlas_2.png?1778540491962", id:"nosotros_atlas_2"},
		{src:"images/nosotros_atlas_3.png?1778540491962", id:"nosotros_atlas_3"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['CB00896C4311FF4B8B8D2761D214A063'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;