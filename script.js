const canvas = document.getElementById("radarChart");
const ctx = canvas.getContext("2d");

const labels = ["需求分析", "课程设计", "沟通表达", "数据评估", "项目管理", "领导潜力"];
const current = [62, 67, 78, 58, 70, 63];
const target = [85, 85, 82, 80, 82, 78];

function pointFor(index, value, radius, centerX, centerY) {
  const angle = -Math.PI / 2 + index * (Math.PI * 2 / labels.length);
  const distance = radius * (value / 100);
  return {
    x: centerX + Math.cos(angle) * distance,
    y: centerY + Math.sin(angle) * distance
  };
}

function drawPolygon(values, color, fill) {
  ctx.beginPath();
  values.forEach((value, index) => {
    const point = pointFor(index, value, 104, 210, 160);
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.fill();
  ctx.stroke();
}

function drawRadar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "13px Microsoft YaHei, Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let level = 5; level >= 1; level -= 1) {
    ctx.beginPath();
    labels.forEach((_, index) => {
      const point = pointFor(index, level * 20, 104, 210, 160);
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.closePath();
    ctx.strokeStyle = "#dfe5ef";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  labels.forEach((label, index) => {
    const edge = pointFor(index, 100, 104, 210, 160);
    ctx.beginPath();
    ctx.moveTo(210, 160);
    ctx.lineTo(edge.x, edge.y);
    ctx.strokeStyle = "#edf1f6";
    ctx.stroke();

    const text = pointFor(index, 118, 104, 210, 160);
    ctx.fillStyle = "#687386";
    ctx.fillText(label, text.x, text.y);
  });

  drawPolygon(target, "#3d72b8", "rgba(61, 114, 184, .13)");
  drawPolygon(current, "#2f8f7b", "rgba(47, 143, 123, .20)");
}

drawRadar();
