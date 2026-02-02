import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

// =====================
// BRAND FONTS & COLORS
// =====================

const BRAND_STYLE = `
:root{
  --bg:#E7DDD4;
  --green:#7BAE7F;
  --dark:#495d4c;
  --cream:#FAF9F5;
  --accent:#C8A97E;
}
body{
  margin:0;
  background:var(--bg);
  color:var(--dark);
}
.font-logo{font-family:'Paytone One', cursive;}
.font-title{font-family:'Paytone One', sans-serif;}
.font-subtitle{font-family:'Quicksand', sans-serif;}
.font-text{font-family:'JetBrains Mono', monospace; line-height:1.6;}
.card{
  background:var(--cream);
  border-radius:18px;
  box-shadow:0 6px 16px rgba(0,0,0,.06);
}
`;

// =====================
// DATA
// =====================

const MENU_MAIN = [
  { id: "viet", name: "Matcha Việt", sweet: 40, bitter: 50, nutty: 30 },
  { id: "semi", name: "Matcha Semi", sweet: 50, bitter: 60, nutty: 20 },
  { id: "coldwhisk", name: "Coldwhisk", sweet: 75, bitter: 30, nutty: 30 },
  { id: "dua", name: "Dừa Trắng", sweet: 45, bitter: 40, nutty: 60 },
  { id: "chuoi", name: "Chuối Vàng", sweet: 70, bitter: 50, nutty: 50 },
  { id: "man", name: "Mận Đỏ", sweet: 60, bitter: 45, nutty: 20 },
];

const MENU_RD = [
  { id: "pistachio", name: "Pistachio", sweet: 50, bitter: 40, nutty: 80 },
  { id: "oreo", name: "Oreo", sweet: 65, bitter: 45, nutty: 40 },
  { id: "chocolate", name: "Chocolate (nóng)", sweet: 80, bitter: 50, nutty: 70 },
  { id: "caramen", name: "Caramen", sweet: 75, bitter: 35, nutty: 55 },
  { id: "yuzu", name: "Yuzu", sweet: 45, bitter: 55, nutty: 20 },
];

// =====================
// SCORE LOGIC
// =====================

function scoreDrink(drink, taste) {
  return (
    100 - Math.abs(taste.sweet - drink.sweet)
      - Math.abs(taste.bitter - drink.bitter)
      - Math.abs(taste.nutty - drink.nutty)
  );
}

function rankMenu(menu, taste) {
  return [...menu]
    .map((m) => ({ ...m, score: scoreDrink(m, taste) }))
    .sort((a, b) => b.score - a.score);
}

// =====================
// MAIN
// =====================

export default function TinhMatchaWebsite() {
  useEffect(() => {
    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href = "https://fonts.googleapis.com/css2?family=Caveat+Brush&family=Paytone+One&family=Quicksand:wght@400;600&family=JetBrains+Mono:wght@400;600&display=swap";
    document.head.appendChild(fontLink);

    const styleTag = document.createElement("style");
    styleTag.innerHTML = BRAND_STYLE;
    document.head.appendChild(styleTag);

    return () => {
      document.head.removeChild(fontLink);
      document.head.removeChild(styleTag);
    };
  }, []);

  const [step, setStep] = useState(0);
  const [taste, setTaste] = useState({ sweet: 50, bitter: 50, nutty: 50 });
  const [drinkLevel, setDrinkLevel] = useState(null);
  const [showDeal, setShowDeal] = useState(false);

  const rankedMain = rankMenu(MENU_MAIN, taste);
  const rankedRD = rankMenu(MENU_RD, taste);

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-10 font-text">
      <h1 className="font-logo text-center text-4xl mb-2">Tịnh matcha</h1>
      <p className="font-subtitle text-center mb-6">Chọn matcha hợp gu của bạn</p>

      {step === 0 && (
        <Card className="max-w-xl mx-auto p-1">
          <CardContent className="space-y-5 p-5">
            <h2 className="font-title text-xl">Gu vị của bạn</h2>
            <div>
              <p>Ngọt: {taste.sweet}%</p>
              <Slider value={[taste.sweet]} onValueChange={([v]) => setTaste({ ...taste, sweet: v })} />
            </div>
            <div>
              <p>Đắng: {taste.bitter}%</p>
              <Slider value={[taste.bitter]} onValueChange={([v]) => setTaste({ ...taste, bitter: v })} />
            </div>
            <div>
              <p>Bùi: {taste.nutty}%</p>
              <Slider value={[taste.nutty]} onValueChange={([v]) => setTaste({ ...taste, nutty: v })} />
            </div>
            <Button onClick={() => setStep(1)}>Tiếp tục</Button>
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <Card className="max-w-xl mx-auto">
          <CardContent className="space-y-4 p-5">
            <h2 className="font-title text-xl">Bạn có hay uống matcha không?</h2>
            <Button onClick={() => { setDrinkLevel("regular"); setStep(2); }}>Có, uống thường xuyên</Button>
            <Button variant="outline" onClick={() => { setDrinkLevel("new"); setStep(2); }}>Ít / chưa uống</Button>
            <Button variant="ghost" onClick={() => setStep(0)}>← Quay lại</Button>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card className="max-w-xl mx-auto">
          <CardContent className="space-y-4 p-5">
            <h2 className="font-title text-xl">Gợi ý cho bạn</h2>

            <p className="font-subtitle font-semibold">Phù hợp nhất</p>
            <p> ‧₊˚ 🍵 ⋅{rankedMain[0].name}⋅ 🍵 ⋆˙⟡</p>

            <p className="font-subtitle font-semibold">Có thể bạn sẽ thích</p>
            <ul className="list-disc pl-5">
              {rankedMain.slice(1, 3).map((m) => <li key={m.id}>{m.name}</li>)}
            </ul>

            <div className="bg-[#E9E1D7] p-4 rounded leading-relaxed">
              <p className="font-subtitle font-semibold">Món R&D – Tịnh đang test</p>
              <ul className="list-disc pl-5">
                {rankedRD.slice(0, 3).map((m) => <li key={m.id}>{m.name}</li>)}
              </ul>
              <p className="text-xs italic mt-2">
                Món này Tịnh đang test công thức, chưa bán tại quán – nếu bạn thấy thích thích, thử tìm tên món này ở ShopeeFood xem nhé
              </p>
            </div>

            {drinkLevel === "regular" && (
              <p className="text-sm italic leading-relaxed">Matcha mặc định là Satoen. Bạn có thể đổi dòng matcha Nhật cao cấp ở highlight Instagram của Tịnh.</p>
            )}

            <div className="flex gap-2">
              <Button onClick={() => window.open("https://www.instagram.com/tinh.matchalatte/", "_blank")}>Nhắn Tịnh để đặt món</Button>
              <Button variant="outline" onClick={() => setShowDeal(true)}>Lấy deal giảm giá tại đây</Button>
            </div>

            <Button variant="ghost" onClick={() => setStep(0)}>← Chọn lại gu</Button>
          </CardContent>
        </Card>
      )}

      {showDeal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-[var(--cream)] p-6 rounded-xl max-w-sm w-full leading-relaxed">
            <h2 className="font-title text-lg mb-2">Ưu đãi hiện có</h2>
            <ul className="list-disc pl-5 text-sm">
              <li>Freeship dưới bán kính 3km (Thanh Xuân, Hà Nội)</li>
              <li>Giảm 10% → Mua 4 cốc (không áp dụng với Việt)</li>
              <li>Tặng bao lì xì collab Mộtnháymắt</li>
              <li>Bill trên 20 cốc → inbox để nhận ưu đãi tới 30%</li>
            </ul>
            <Button className="mt-4" onClick={() => setShowDeal(false)}>Đóng</Button>
          </div>
        </div>
      )}
    </div>
  );
}
