/*
Save-to-svg.js
Helper for writing image to svg file
*/

import Pixel from "./pixel";

/**
 * Write matrix of Pixel objects to svg file.
 * 
 * @param {Pixel[][]} pixelMat 
 */
export function pixelToSvg(pixelMat) {
	
	svgHeader();
	centersToSvg(pixelMat);
	cornersToSvg(pixelMat);
	svgFooter();

	downloadSvg(text);
}

function svgHeader(){
}

function downloadSvg(text){
	var FileSaver = require('file-saver');
	var blob = new Blob(["text"], {type: "text/plain;charset=utf-8"});
	FileSaver.saveAs(blob, "pixelbleed_icon.txt");
}

export function testSvg() {
	downloadSvg("Hello World!");
}