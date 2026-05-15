(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"contacto_atlas_1", frames: [[0,962,1853,393],[0,0,960,960],[962,0,750,431]]}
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



(lib.CachedBmp_1 = function() {
	this.initialize(ss["contacto_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap1 = function() {
	this.initialize(ss["contacto_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap3 = function() {
	this.initialize(img.Bitmap3);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2448,1803);


(lib.Bitmap6 = function() {
	this.initialize(ss["contacto_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.an_Video = function(options) {
	this.initialize();
	this._element = new $.an.Video(options);
	this._el = this._element.create();
}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,400,300);

p._tick = _tick;
p._handleDrawEnd = _handleDrawEnd;
p._updateVisibility = _updateVisibility;
p.draw = _componentDraw;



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
	this.instance = new lib.CachedBmp_1();
	this.instance.setTransform(-459.9,-244.95,0.5,0.5);

	this.text = new cjs.Text("Ubicación Principal", "bold 80px 'Microsoft New Tai Lue'", "#006600");
	this.text.lineHeight = 107;
	this.text.lineWidth = 927;
	this.text.parent = this;
	this.text.setTransform(-464.6,-368.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-466.6,-370.9,933.2,322.5);


(lib.satelite_btn = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("satelite", "bold 40px 'Microsoft New Tai Lue'", "#FFFFFF");
	this.text.lineHeight = 54;
	this.text.lineWidth = 151;
	this.text.parent = this;
	this.text.setTransform(43.4,9.05);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#006600").s().p("AxzFkIAArHMAjnAAAIAALHg");
	this.shape.setTransform(113.975,35.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,228,71.2);


(lib.mapa_btn = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("mapa", "bold 40px 'Microsoft New Tai Lue'", "#FFFFFF");
	this.text.lineHeight = 54;
	this.text.lineWidth = 114;
	this.text.parent = this;
	this.text.setTransform(57.2,9.05);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#006600").s().p("AxzFkIAArHMAjnAAAIAALHg");
	this.shape.setTransform(113.975,35.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,228,71.2);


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

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-1630.1,alpha:1},60,cjs.Ease.quadOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2096.7,0,1990.4999999999998,322.5);


// stage content:
(lib.contacto = function(mode,startPosition,loop,reversed) {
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
	// timeline functions:
	this.frame_0 = function() {
		this.stop(); 
		
		this.map_btn.addEventListener("click", () => {
		    this.gotoAndStop(9);
		});
		
		this.satelite_btn.addEventListener("click", () => {
		    this.gotoAndStop(28);
		});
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(29));

	// Layer_5
	this.satelite_btn = new lib.satelite_btn();
	this.satelite_btn.name = "satelite_btn";
	this.satelite_btn.setTransform(480.05,328.1,1,1,0,0,0,114,35.6);
	new cjs.ButtonHelper(this.satelite_btn, 0, 1, 1);

	this.map_btn = new lib.mapa_btn();
	this.map_btn.name = "map_btn";
	this.map_btn.setTransform(210.5,328.1,1,1,0,0,0,114,35.6);
	new cjs.ButtonHelper(this.map_btn, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.map_btn},{t:this.satelite_btn}]}).wait(29));

	// Layer_3
	this.video = new lib.an_Video({'id': 'video', 'src':'videos/AnuncioClub.mp4', 'autoplay':true, 'controls':true, 'muted':false, 'loop':true, 'poster':'', 'preload':true, 'class':'video'});

	this.video.name = "video";
	this.video.setTransform(1841.65,940.65,0.3919,0.929,0,0,0,200.1,150);

	this.timeline.addTween(cjs.Tween.get(this.video).wait(29));

	// Layer_4
	this.instance = new lib.Bitmap3();
	this.instance.setTransform(96,397,0.322,0.3077);

	this.instance_1 = new lib.Bitmap6();
	this.instance_1.setTransform(97,398,1.051,1.2875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},27).wait(2));

	// Layer_2
	this.instance_2 = new lib.Symbol1();
	this.instance_2.setTransform(3450.2,686.35,1,1,0,0,0,416.8,380.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(29));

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

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.btn1},{t:this.btn2},{t:this.btn3},{t:this.btn4},{t:this.btn5}]}).wait(29));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(959,539.1,1968.1999999999998,541.4);
// library properties:
lib.properties = {
	id: 'D11CCDA48A89B54BAFE2949081899C30',
	width: 1920,
	height: 1080,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/Bitmap3.png?1778865199403", id:"Bitmap3"},
		{src:"images/contacto_atlas_1.png?1778865199381", id:"contacto_atlas_1"},
		{src:"https://code.jquery.com/jquery-3.4.1.min.js?1778865199403", id:"lib/jquery-3.4.1.min.js"},
		{src:"components/sdk/anwidget.js?1778865199403", id:"sdk/anwidget.js"},
		{src:"components/video/src/video.js?1778865199403", id:"an.Video"}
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
an.compositions['D11CCDA48A89B54BAFE2949081899C30'] = {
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
function _updateVisibility(evt) {
	var parent = this.parent;
	var detach = this.stage == null || this._off || !parent;
	while(parent) {
		if(parent.visible) {
			parent = parent.parent;
		}
		else{
			detach = true;
			break;
		}
	}
	detach = detach && this._element && this._element._attached;
	if(detach) {
		this._element.detach();
		this.dispatchEvent('detached');
		stage.removeEventListener('drawstart', this._updateVisibilityCbk);
		this._updateVisibilityCbk = false;
	}
}
function _handleDrawEnd(evt) {
	if(this._element && this._element._attached) {
		var props = this.getConcatenatedDisplayProps(this._props), mat = props.matrix;
		var tx1 = mat.decompose(); var sx = tx1.scaleX; var sy = tx1.scaleY;
		var dp = window.devicePixelRatio || 1; var w = this.nominalBounds.width * sx; var h = this.nominalBounds.height * sy;
		mat.tx/=dp;mat.ty/=dp; mat.a/=(dp*sx);mat.b/=(dp*sx);mat.c/=(dp*sy);mat.d/=(dp*sy);
		this._element.setProperty('transform-origin', this.regX + 'px ' + this.regY + 'px');
		var x = (mat.tx + this.regX*mat.a + this.regY*mat.c - this.regX);
		var y = (mat.ty + this.regX*mat.b + this.regY*mat.d - this.regY);
		var tx = 'matrix(' + mat.a + ',' + mat.b + ',' + mat.c + ',' + mat.d + ',' + x + ',' + y + ')';
		this._element.setProperty('transform', tx);
		this._element.setProperty('width', w);
		this._element.setProperty('height', h);
		this._element.update();
	}
}

function _tick(evt) {
	var stage = this.stage;
	stage&&stage.on('drawend', this._handleDrawEnd, this, true);
	if(!this._updateVisibilityCbk) {
		this._updateVisibilityCbk = stage.on('drawstart', this._updateVisibility, this, false);
	}
}
function _componentDraw(ctx) {
	if(this._element && !this._element._attached) {
		this._element.attach($('#dom_overlay_container'));
		this.dispatchEvent('attached');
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