/*
Save-to-svg.js
Helper for writing image to svg file
*/

import Pixel from "./pixel.js";

/**
 * Write matrix of Pixel objects to svg file.
 * 
 * @param {Pixel[][]} pixelMat 
 */
export function pixelToSvg(pixelMat) {
	const pxRows = pixelMat.length;
	const pxCols = pixelMat[0].length;
	const colour = "#B00B0B";

	var textSvg = "";
	textSvg += svgHeader(pxCols, pxRows, colour);
	textSvg += centersToSvg(pixelMat);
	textSvg += `\n`;
	textSvg += cornersToSvg(pixelMat);
	textSvg += svgFooter();

	return hrefSvg(textSvg);
}

function svgHeader(pxCols, pxRows, colour){
	const width = pxCols * 100;
	const height = pxRows * 100;

	var o = "";
	o += `<?xml version="1.0" encoding="utf-8"?>\n`;
	o += `<svg xmlns="http://www.w3.org/2000/svg" style="width: ${width}; height: ${height};" version="1.1" viewBox="0 0 ${width} ${height}">\n`;
	o += `  <g stroke="${colour}" stroke-width="0.3" fill="${colour}">\n`;

	return o;
}

function centersToSvg(pixelMat){
	return `
	<path d="M200 175 l0 -50 q0 -25 -25 -25 l-50 0 q-25 0 -25 25 l0 50 q0 25 25 25 l50 0 q25 0 25 -25 Z"/>
    <path d="M100 75 l0 -50 q0 -25 -25 -25 l-50 0 q-25 0 -25 25 l0 50 q0 25 25 25 l50 0 q25 0 25 -25 Z"/>
	`;
}

function cornersToSvg(pixelMat){
	return "";
}

function svgFooter(){
	var o = "";
	o += `  </g>\n`;
	o += `</svg>\n`;

	return o;
}

function hrefSvg(textSvg) {
	var textFile = null;
	var makeTextFile = function (text) {
		var data = new Blob([text], {type: 'text/svg'});

		if (textFile !== null) { 
			// revoke object URL to avoid memory leaks 
			// if replacing a previously generated file
			window.URL.revokeObjectURL(textFile);
		}

		textFile = window.URL.createObjectURL(data);
		return textFile;
	}

	return makeTextFile(textSvg);
}

export function testSvg() {
	return hrefSvg("Hello World!");
}