// Gói mã vẽ và kiểu dáng của app thành hai file mà design system (giri-design-system/project) dùng cho các trang xem trước:
//   components/bundle.js  — một script thường gán window.Giri (giri.js + cảnh nền trong world.js)
//   components/bundle.css — components.css + app.css, kèm dòng nạp phông chữ
// Chạy: npm run design-system
import { readFileSync, writeFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const out = (p, text) => { writeFileSync(new URL('../giri-design-system/project/components/' + p, import.meta.url), text); console.log(p, (text.length / 1024).toFixed(1) + ' KB'); };

const giri = read('src/lib/giri.js').replace(/^export default Giri;\s*$/m, '');
const world = read('src/lib/world.js').replace(/^import .*$/m, '').replace(/^export \{ scene \};\s*$/m, '');
if (/^\s*(import|export) /m.test(giri + world)) throw new Error('còn lệnh import/export trong mã nguồn, bundle.js sẽ không chạy được như một script thường');
out('bundle.js', '/* Giri Garden — hàm vẽ và chuyển động. Sinh từ src/lib/giri.js và src/lib/world.js, đừng sửa tay. */\n(function () {\n' + giri + '\n' + world + '\n  Giri.scene = scene;\n  window.Giri = Giri;\n})();\n');

const font = '@import url("https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@500;600;700;800&display=swap");\n\n';
out('bundle.css', font + '/* ===== components.css: các thành phần gg-* ===== */\n' + read('src/styles/components.css') + '\n/* ===== app.css: bố cục và thành phần mk-* của app ===== */\n' + read('src/styles/app.css'));
