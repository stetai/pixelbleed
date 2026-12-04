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
	const cornerSize = 42; // in percent of side length (0..50)

	var textSvg = "";
	textSvg += svgHeader(pxCols, pxRows, colour);
	textSvg += centersToSvg(pixelMat, cornerSize);
	textSvg += `\n`;
	textSvg += cornersToSvg(pixelMat, cornerSize);
	textSvg += svgFooter();

	return hrefSvg(textSvg);
}

function svgHeader(pxCols, pxRows, colour){
	const width = pxCols * 100;
	const height = pxRows * 100;

	var o = "";
	o += `<?xml version="1.0" encoding="utf-8"?>\n`;
	o += `<svg xmlns="http://www.w3.org/2000/svg" style="width: ${width}; height: ${height};" version="1.1" viewBox="0 0 ${width} ${height}">\n`;
	o += `  <g stroke="${colour}" stroke-width="1" fill="${colour}">\n`;

	return o;
}

function centersToSvg(pixelMat, cornerSize){
	const cs = cornerSize;
	var o = "";
	pixelMat.forEach(row => {row.forEach(px => {
		if (px.getState()) {
			const pos = px.getPosition();
			const x = (pos[1] + 1) * 100;
			const y = (pos[0] + 1) * 100 - cs;
			o += `    <path d="M${x} ${y} l0 -${100-2*cs} q0 -${cs} -${cs} -${cs} l-${100-2*cs} 0 q-${cs} 0 -${cs} ${cs} l0 ${100-2*cs} q0 ${cs} ${cs} ${cs} l${100-2*cs} 0 q${cs} 0 ${cs} -${cs} Z"/>\n`
		}
	})
	});

	return o;
}

/**
 * 
 * @param {*} pixelMat 
 * @param {int} cornerSize Percentage of side that corner occupies, like radius, 0..50
 * @returns 
 */
function cornersToSvg(pixelMat, cornerSize){
	const cs = cornerSize;
	var o = "";
	pixelMat.forEach(row => {row.forEach(px => {
		const pxCorners = px.getCorners();
		pxCorners.forEach(c => {
			if (c.getState()) {
				const orientation = c.getOrientation();
				const pxPos = px.getPosition();
				const pxAbsPosX = pxPos[1] * 100
				const pxAbsPosY = pxPos[0] * 100


				if (orientation === 0) {
					o += `    <path d="M${pxAbsPosX+100} ${pxAbsPosY+100} l0 -${cs} q0 ${cs} -${cs} ${cs} Z"/>\n`;
				}
				if (orientation === 1) {
					o += `    <path d="M${pxAbsPosX+100} ${pxAbsPosY    } l-${cs} 0 q${cs} 0 ${cs} ${cs} Z"/>\n`;
				}
				if (orientation === 2) {
					o += `    <path d="M${pxAbsPosX    } ${pxAbsPosY    } l0 ${cs} q0 -${cs} ${cs} -${cs} Z"/>\n`;
				}
				if (orientation === 3) {
					o += `    <path d="M${pxAbsPosX    } ${pxAbsPosY+100} l${cs} 0 q-${cs} 0 -${cs} -${cs} Z"/>\n`;
				}
			}
		})
	})
	});

	return o;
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