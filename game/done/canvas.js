import { config } from "./config.js";

export const canvas = document.getElementById("game");
export const ctx = canvas.getContext("2d");

canvas.width = config.width;
canvas.height = config.height;
