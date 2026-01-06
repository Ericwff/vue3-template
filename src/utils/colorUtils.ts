/**
 * 使用canvas获取图片平均色
 * @param imgs
 * @param callback
 */

export function canvasImgColor(imgs: any, callback: any) {
  var imgSrc = imgs;
  console.log('🚀 ~ file: colorUtils.ts:9 ~ canvasImgColor ~ imgSrc:', imgSrc);
  // var upload:any = document.getElementById('uploadImg')
  const imgEle = document.createElement('img');
  const canvas = document.createElement('canvas');
  imgEle.crossOrigin = 'Anonymous';
  imgEle.onload = () => {
    var ctx: any = canvas.getContext('2d');
    var naturalImgSize = [imgEle.naturalWidth, imgEle.naturalHeight];
    console.log(
      '🚀 ~ file: colorUtils.ts:17 ~ canvasImgColor ~ naturalImgSize:',
      naturalImgSize
    );
    canvas.width = naturalImgSize[0];
    canvas.height = naturalImgSize[1];

    //绘制到canvas
    ctx.drawImage(imgEle, 0, 0);
    //获取imageData：rgba像素点
    var imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    var r = 1,
      g = 1,
      b = 1;
    // 取所有像素的平均值
    for (var row = 0; row < imgEle.height; row++) {
      for (var col = 0; col < imgEle.width; col++) {
        // console.log(data[((img.width * row) + col) * 4])
        if (row == 0) {
          r += imgData[imgEle.width * row + col];
          g += imgData[imgEle.width * row + col + 1];
          b += imgData[imgEle.width * row + col + 2];
        } else {
          r += imgData[(imgEle.width * row + col) * 4];
          g += imgData[(imgEle.width * row + col) * 4 + 1];
          b += imgData[(imgEle.width * row + col) * 4 + 2];
        }
      }
    }
    console.log(r, g, b);
    // 求取平均值
    r /= imgEle.width * imgEle.height;
    g /= imgEle.width * imgEle.height;
    b /= imgEle.width * imgEle.height;
    // 将最终的值取整
    r = Math.round(r);
    g = Math.round(g);
    b = Math.round(b);
    console.log(r, g, b);

    //   return [r, g, b]
    callback('rgb(' + r + ',' + g + ',' + b + ')', r, g, b);
  };
  imgEle.src = imgSrc + '?' + new Date().getTime();
  console.log(
    '🚀 ~ file: colorUtils.ts:57 ~ canvasImgColor ~ imgEle.src:',
    imgEle.src
  );
}

export function rgb2hsl(rgb: number[]) {
  var r = rgb[0] / 255,
    g = rgb[1] / 255,
    b = rgb[2] / 255,
    min = Math.min(r, g, b),
    max = Math.max(r, g, b),
    delta = max - min,
    h = 0,
    s,
    l;

  if (max == min) h = 0;
  else if (r == max) h = (g - b) / delta;
  else if (g == max) h = 2 + (b - r) / delta;
  else if (b == max) h = 4 + (r - g) / delta;

  h = Math.min(h * 60, 360);

  if (h < 0) h += 360;

  l = (min + max) / 2;

  if (max == min) s = 0;
  else if (l <= 0.5) s = delta / (max + min);
  else s = delta / (2 - max - min);

  return [h, s * 100, l * 100];
}

export function hsl2rgb(hsl: number[]) {
  var h = hsl[0] / 360,
    s = hsl[1] / 100,
    l = hsl[2] / 100,
    t1,
    t2,
    t3,
    rgb,
    val;

  if (s == 0) {
    val = l * 255;
    return [val, val, val];
  }

  if (l < 0.5) t2 = l * (1 + s);
  else t2 = l + s - l * s;
  t1 = 2 * l - t2;

  rgb = [0, 0, 0];
  for (var i = 0; i < 3; i++) {
    t3 = h + (1 / 3) * -(i - 1);
    t3 < 0 && t3++;
    t3 > 1 && t3--;

    if (6 * t3 < 1) val = t1 + (t2 - t1) * 6 * t3;
    else if (2 * t3 < 1) val = t2;
    else if (3 * t3 < 2) val = t1 + (t2 - t1) * (2 / 3 - t3) * 6;
    else val = t1;

    rgb[i] = val * 255;
  }

  return rgb;
}
