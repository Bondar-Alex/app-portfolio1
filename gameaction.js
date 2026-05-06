export default function ga(e, canvas) {
  const rect = canvas.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  //  checkClick(x, y);
  console.log(x, y);
}
