// Đề Toán 12 - Mã đề 2008 (12 câu trắc nghiệm, 4 câu đúng/sai, 6 câu trả lời ngắn, có đáp án và lời giải)
// Nạp file này SAU data.js và TRƯỚC app.js.
(function () {
  if (typeof EXAM_META === 'undefined' || typeof EXTRACTED_EXAMS === 'undefined' || typeof SOLUTIONS === 'undefined') {
    console.error('exam2008.js phải được nạp sau data.js');
    return;
  }
  EXAM_META[2008] = {"idCode": "2008", "release": "21/12/2026", "title": "Đề Toán 12 - Mã đề 2008", "hasKey": true};
  EXTRACTED_EXAMS[2008] = [
  {
    "id": 1,
    "qCode": "M2008-I1",
    "type": "mcq",
    "part": 1,
    "text": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông tâm $O$, cạnh bên $SA$ vuông góc với mặt phẳng $(ABCD)$ (hình vẽ bên). Góc giữa đường thẳng $SC$ và mặt phẳng $(ABCD)$ là góc nào sau đây?",
    "options": [
      "A. $\\widehat{SAC}$.",
      "B. $\\widehat{SCB}$.",
      "C. $\\widehat{SCD}$.",
      "D. $\\widehat{SCA}$."
    ],
    "answer": "D",
    "svg": "<img src=\"data:image/png;base64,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\" alt=\"Hình chóp S.ABCD\" style=\"max-width:100%;height:auto;\">"
  },
  {
    "id": 2,
    "qCode": "M2008-I2",
    "type": "mcq",
    "part": 1,
    "text": "Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1=5$ và công sai $d=3$. Số hạng $u_{12}$ bằng",
    "options": [
      "A. $36$.",
      "B. $38$.",
      "C. $41$.",
      "D. $35$."
    ],
    "answer": "B"
  },
  {
    "id": 3,
    "qCode": "M2008-I3",
    "type": "mcq",
    "part": 1,
    "text": "Thời gian tập thể dục mỗi ngày của 50 học sinh lớp 12B được thống kê trong bảng sau. Khoảng biến thiên của mẫu số liệu ghép nhóm trên là",
    "options": [
      "A. $15$.",
      "B. $75$.",
      "C. $70$.",
      "D. $60$."
    ],
    "answer": "B",
    "svg": "<table style=\"border-collapse:collapse;margin:0 auto;font-size:14px;\"><thead><tr><th style=\"border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc;font-weight:600;\">Thời gian (phút)</th><th style=\"border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc;font-weight:600;\">[0; 15)</th><th style=\"border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc;font-weight:600;\">[15; 30)</th><th style=\"border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc;font-weight:600;\">[30; 45)</th><th style=\"border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc;font-weight:600;\">[45; 60)</th><th style=\"border:1px solid #cbd5e1;padding:6px 12px;background:#f8fafc;font-weight:600;\">[60; 75)</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:6px 12px;text-align:center;font-weight:600;\">Số học sinh</td><td style=\"border:1px solid #cbd5e1;padding:6px 12px;text-align:center;\">6</td><td style=\"border:1px solid #cbd5e1;padding:6px 12px;text-align:center;\">11</td><td style=\"border:1px solid #cbd5e1;padding:6px 12px;text-align:center;\">15</td><td style=\"border:1px solid #cbd5e1;padding:6px 12px;text-align:center;\">12</td><td style=\"border:1px solid #cbd5e1;padding:6px 12px;text-align:center;\">6</td></tr></tbody></table>"
  },
  {
    "id": 4,
    "qCode": "M2008-I4",
    "type": "mcq",
    "part": 1,
    "text": "Cho hai hàm số $f(x)$, $g(x)$ liên tục trên $\\mathbb{R}$. Khẳng định nào sau đây đúng?",
    "options": [
      "A. $\\int[f(x)+2g(x)]\\,dx=\\int f(x)\\,dx+2\\int g(x)\\,dx$.",
      "B. $\\int[f(x)-2g(x)]\\,dx=2\\int g(x)\\,dx-\\int f(x)\\,dx$.",
      "C. $\\int 2f(x)g(x)\\,dx=2\\int f(x)\\,dx\\cdot\\int g(x)\\,dx$.",
      "D. $\\int 3[f(x)]^2\\,dx=3\\left(\\int f(x)\\,dx\\right)^2$."
    ],
    "answer": "A"
  },
  {
    "id": 5,
    "qCode": "M2008-I5",
    "type": "mcq",
    "part": 1,
    "text": "Đạo hàm của hàm số $y=e^{3x-2}$ là",
    "options": [
      "A. $y'=(3x-2)e^{3x-3}$.",
      "B. $y'=3e^{3x}$.",
      "C. $y'=3e^{3x-2}$.",
      "D. $y'=e^{3x-2}$."
    ],
    "answer": "C"
  },
  {
    "id": 6,
    "qCode": "M2008-I6",
    "type": "mcq",
    "part": 1,
    "text": "Cho hình hộp $ABCD.A'B'C'D'$ (hình vẽ bên). Khẳng định nào sau đây đúng?",
    "options": [
      "A. $\\overrightarrow{A'B'}+\\overrightarrow{A'D'}+\\overrightarrow{A'A}=\\overrightarrow{B'D}$.",
      "B. $\\overrightarrow{A'B'}+\\overrightarrow{A'D'}+\\overrightarrow{A'A}=\\overrightarrow{A'C}$.",
      "C. $\\overrightarrow{A'B'}+\\overrightarrow{A'D'}+\\overrightarrow{A'A}=\\overrightarrow{CA'}$.",
      "D. $\\overrightarrow{A'B'}+\\overrightarrow{A'D'}+\\overrightarrow{A'A}=\\overrightarrow{A'C'}$."
    ],
    "answer": "B",
    "svg": "<img src=\"data:image/png;base64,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\" alt=\"Hình hộp ABCD.A'B'C'D'\" style=\"max-width:100%;height:auto;\">"
  },
  {
    "id": 7,
    "qCode": "M2008-I7",
    "type": "mcq",
    "part": 1,
    "text": "Đồ thị của hàm số $y=\\dfrac{x^2+3x+3}{x+1}$ có hai điểm cực trị. Đường thẳng đi qua hai điểm cực trị đó có phương trình là",
    "options": [
      "A. $y=2x+3$.",
      "B. $y=2x-3$.",
      "C. $y=x+2$.",
      "D. $y=-2x+3$."
    ],
    "answer": "A"
  },
  {
    "id": 8,
    "qCode": "M2008-I8",
    "type": "mcq",
    "part": 1,
    "text": "Cho hàm số bậc ba $y=f(x)$ có bảng biến thiên như hình bên. Hàm số đã cho nghịch biến trên khoảng nào dưới đây?",
    "options": [
      "A. $(-\\infty;-2)$.",
      "B. $(1;+\\infty)$.",
      "C. $(-2;1)$.",
      "D. $(-6;21)$."
    ],
    "answer": "C",
    "svg": "<img src=\"data:image/png;base64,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\" alt=\"Bảng biến thiên\" style=\"max-width:100%;height:auto;\">"
  },
  {
    "id": 9,
    "qCode": "M2008-I9",
    "type": "mcq",
    "part": 1,
    "text": "Tập nghiệm của bất phương trình $\\log_3(x-2)<2$ là",
    "options": [
      "A. $(2;11)$.",
      "B. $(11;+\\infty)$.",
      "C. $(-\\infty;11)$.",
      "D. $(2;9)$."
    ],
    "answer": "A"
  },
  {
    "id": 10,
    "qCode": "M2008-I10",
    "type": "mcq",
    "part": 1,
    "text": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(2;-1;4)$ và $\\vec{b}=(1;3;-2)$. Tọa độ của vectơ $\\vec{a}+\\vec{b}$ là",
    "options": [
      "A. $(3;2;6)$.",
      "B. $(1;-4;6)$.",
      "C. $(2;-3;-8)$.",
      "D. $(3;2;2)$."
    ],
    "answer": "D"
  },
  {
    "id": 11,
    "qCode": "M2008-I11",
    "type": "mcq",
    "part": 1,
    "text": "Đồ thị của hàm số $y=\\dfrac{3x+2}{x-4}$ có tiệm cận đứng là đường thẳng",
    "options": [
      "A. $x=-4$.",
      "B. $y=3$.",
      "C. $x=3$.",
      "D. $x=4$."
    ],
    "answer": "D"
  },
  {
    "id": 12,
    "qCode": "M2008-I12",
    "type": "mcq",
    "part": 1,
    "text": "Họ tất cả các nguyên hàm của hàm số $f(x)=\\cos x$ là",
    "options": [
      "A. $\\cos x+C$.",
      "B. $-\\sin x+C$.",
      "C. $\\sin x+C$.",
      "D. $-\\cos x+C$."
    ],
    "answer": "C"
  },
  {
    "id": 13,
    "qCode": "M2008-II1",
    "type": "tf",
    "part": 2,
    "text": "Nhà máy A chuyên sản xuất một loại sản phẩm để cung cấp cho nhà máy B, mỗi tháng sản xuất tối đa 70 tấn. Hai nhà máy thỏa thuận: nếu trong một tháng B đặt mua $x$ tấn sản phẩm $(0<x\\le70)$ và A bán đúng $x$ tấn đó thì giá bán mỗi tấn là $p(x)=140-0{,}01x^2$ (triệu đồng). Chi phí để A sản xuất $x$ tấn sản phẩm trong một tháng là $C(x)=60+32x$ (triệu đồng), gồm 60 triệu đồng chi phí cố định và 32 triệu đồng cho mỗi tấn sản phẩm. Nhà nước đánh thuế $t$ triệu đồng trên mỗi tấn sản phẩm A bán ra $(0\\le t<108)$. Lợi nhuận sau thuế của A trong một tháng bằng doanh thu trừ đi chi phí sản xuất và tiền thuế.",
    "subQuestions": [
      {
        "subId": "a",
        "text": "Khi chưa có thuế $(t=0)$, nếu trong một tháng A bán cho B 20 tấn sản phẩm thì lợi nhuận của A là 2020 triệu đồng.",
        "answer": true
      },
      {
        "subId": "b",
        "text": "Khi chưa có thuế $(t=0)$, lợi nhuận lớn nhất mà A thu được trong một tháng là 4320 triệu đồng.",
        "answer": false
      },
      {
        "subId": "c",
        "text": "Khi $t=33$, để lợi nhuận sau thuế trong một tháng lớn nhất thì A bán cho B 50 tấn sản phẩm, và lợi nhuận sau thuế lớn nhất đó là 2440 triệu đồng.",
        "answer": true
      },
      {
        "subId": "d",
        "text": "Giả sử với mỗi mức thuế $t\\in[0;108)$, nhà máy A luôn chọn sản lượng bán ra $x\\in(0;70]$ để lợi nhuận sau thuế trong một tháng là lớn nhất. Khi đó, số tiền thuế lớn nhất mà Nhà nước thu được từ A trong một tháng (khi $t$ thay đổi) xấp xỉ 2600 triệu đồng.",
        "answer": false
      }
    ]
  },
  {
    "id": 14,
    "qCode": "M2008-II2",
    "type": "tf",
    "part": 2,
    "text": "Trong không gian $Oxyz$, cho hình hộp $ABCD.A'B'C'D'$ có $A(0;-2;-2)$, $B(-2;2;-1)$, $C(-2;0;3)$, $A'(4;4;-2)$. Gọi $M$ là trung điểm của cạnh $AA'$.",
    "subQuestions": [
      {
        "subId": "a",
        "text": "$\\overrightarrow{AB}=(-2;4;1)$.",
        "answer": true
      },
      {
        "subId": "b",
        "text": "Tọa độ điểm $D$ là $D(-4;4;4)$.",
        "answer": false
      },
      {
        "subId": "c",
        "text": "$\\cos\\left(\\overrightarrow{MB},\\overrightarrow{MC'}\\right)=\\dfrac{1}{3}$.",
        "answer": true
      },
      {
        "subId": "d",
        "text": "Gọi $K$ là điểm thay đổi trên trục $Ox$ và đặt $Q=2\\left|\\overrightarrow{KA}+\\overrightarrow{KB}+\\overrightarrow{KC}\\right|+3\\left|\\overrightarrow{KB}+\\overrightarrow{KC'}\\right|$. Giá trị nhỏ nhất của $Q$ bằng 26.",
        "answer": true
      }
    ],
    "svg": "<img src=\"data:image/png;base64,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\" alt=\"Hình hộp ABCD.A'B'C'D' có M là trung điểm AA'\" style=\"max-width:100%;height:auto;\">"
  },
  {
    "id": 15,
    "qCode": "M2008-II3",
    "type": "tf",
    "part": 2,
    "text": "Cho hàm số $y=\\dfrac{2x-6}{x+1}$.",
    "subQuestions": [
      {
        "subId": "a",
        "text": "Đồ thị hàm số cắt trục hoành tại điểm $(3;0)$ và cắt trục tung tại điểm $(0;-6)$.",
        "answer": true
      },
      {
        "subId": "b",
        "text": "Giá trị nhỏ nhất của hàm số trên đoạn $[0;3]$ bằng $0$.",
        "answer": false
      },
      {
        "subId": "c",
        "text": "Tập xác định của hàm số là $\\mathbb{R}\\setminus\\{-1\\}$.",
        "answer": true
      },
      {
        "subId": "d",
        "text": "Đạo hàm của hàm số là $y'=\\dfrac{-8}{(x+1)^2}$, $\\forall x\\ne-1$.",
        "answer": false
      }
    ]
  },
  {
    "id": 16,
    "qCode": "M2008-II4",
    "type": "tf",
    "part": 2,
    "text": "Người ta quan sát một quần thể vi khuẩn A đang tăng trưởng, tại thời điểm bắt đầu quan sát có 500 vi khuẩn. Sau 1 ngày và sau 4 ngày kể từ khi bắt đầu quan sát, số lượng vi khuẩn của quần thể A lần lượt là 517 và 868. Gọi $P(t)$ là số lượng vi khuẩn của quần thể A tại thời điểm $t$ ngày kể từ khi bắt đầu quan sát $(0\\le t\\le15)$. Biết tốc độ tăng trưởng của quần thể A là $P'(t)=at+bt^2$ (vi khuẩn/ngày), với $a$, $b$ là các hằng số.",
    "subQuestions": [
      {
        "subId": "a",
        "text": "$a=15$ và $b=2$.",
        "answer": false
      },
      {
        "subId": "b",
        "text": "Sau 8 ngày kể từ khi bắt đầu quan sát, quần thể A có 2560 vi khuẩn.",
        "answer": false
      },
      {
        "subId": "c",
        "text": "Thời điểm đầu tiên số lượng vi khuẩn của quần thể A vượt quá 5000 thuộc khoảng $(11;12)$ (ngày).",
        "answer": true
      },
      {
        "subId": "d",
        "text": "Tại thời điểm $t=4$, trong môi trường xuất hiện thêm quần thể vi khuẩn B gồm 600 vi khuẩn. Gọi $Q(u)$ là số lượng vi khuẩn của quần thể B tại thời điểm $u$ ngày kể từ khi B xuất hiện, biết $Q'(u)=60e^{0{,}5u}$ (vi khuẩn/ngày). Thời điểm đầu tiên hai quần thể A và B có số lượng vi khuẩn bằng nhau thuộc khoảng $(11;12)$ (tính theo $t$ ngày kể từ khi bắt đầu quan sát quần thể A).",
        "answer": true
      }
    ]
  },
  {
    "id": 17,
    "qCode": "M2008-III1",
    "type": "short",
    "part": 3,
    "text": "Trong không gian, chọn hệ trục tọa độ $Oxyz$ cho trước, đơn vị đo là kilômét. Ra đa phát hiện một máy bay chiến đấu $X$ chuyển động thẳng đều (vận tốc và hướng không đổi) từ điểm $A(350;120;12)$ đến điểm $B$ trong 40 phút. Nếu máy bay tiếp tục giữ nguyên vận tốc và hướng bay thì sau 20 phút kể từ lúc ở $B$, máy bay ở vị trí $C(1850;1020;222)$. Biết tọa độ điểm $B$ là $(a;b;c)$, tính $S=a+2b-5c$.",
    "answer": "2030"
  },
  {
    "id": 18,
    "qCode": "M2008-III2",
    "type": "short",
    "part": 3,
    "text": "Cho một tấm bìa hình tam giác đều $ABC$ có cạnh bằng 60 cm, tâm $O$; $A'$, $B'$, $C'$ lần lượt là trung điểm của các cạnh $BC$, $CA$, $AB$. Trên các đoạn thẳng $OA$, $OB$, $OC$ lần lượt lấy các điểm $M$, $N$, $P$ sao cho $OM=ON=OP$. Người ta cắt bỏ ba hình tứ giác $AC'MB'$, $BA'NC'$, $CB'PA'$ (phần tô đậm như hình vẽ), sau đó gập ba tam giác $A'NP$, $B'PM$, $C'MN$ dọc theo các nếp gấp $NP$, $PM$, $MN$ sao cho ba điểm $A'$, $B'$, $C'$ trùng nhau tại một điểm $S$, tạo thành khối tứ diện $S.MNP$. Khi $OM$ thay đổi, thể tích lớn nhất của khối tứ diện đó bằng bao nhiêu $\\text{cm}^3$ (làm tròn kết quả đến hàng đơn vị)?",
    "answer": "644",
    "svg": "<img src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAkUAAADpCAAAAAAPVByhAAA6GElEQVR42u19d0CT1/r/c97skISQsPdeIkNBFEFcUHHPuqq2asdte3t7+7v3dty2t7XztrffDjusq+5dt7hxgAooigNBFBBl75mEJO97fn8AykhCAglofJ+/IOu855zPefZ5HoSBJpr6SAS9BDTRKKKJRhFNNIpoogkAAJhPxFOoVEwWojeD5kV9Ierg0t31tLFI86I+0cM9RyFcRDMjmhf1hRUd8/M+W0jRzIhGUR+oOCN8JJukQUSjqA9EbncYFC0qltGbQaOo95SbPcbZnpVSSTMjGkW9Z0W7BrlTHEZRM70ZtI3Wa8pM9TnMrm7kqOnNoFHUW2raJlHnYCQqKQjg0bY+jaLeUUbpX8MJgE9XF8h49HbQKOoNYeW+aG8mAhAw1RS9G7R23SuqXZ3hJACAJjerzNwW2kqjUdQbKqwJUckBoLJ0jOReI70dTymhgT3/GGOEEADGGBCitWsaRb2HEkUjiNau+0hUcaFM6k2H9Gm9qC9U9u6kiZP3N9KqNc2L+kAld5uosvtyIb0ZfVYNWjAGYDPQM4giggAAWp4ZQTUoWl+lRk1LR3DQs4ciHodFkiz6GkGfqeBltzes6v/6IILz7PEiKrU03OZSxjQpzY76uJCrr38fRMDfxP1/IAceRXk75HMGU+eTHS1pGPWJVGcwAKApqN8F2sDbaOpdWaP9xBOlm+7Qidd9I9Z4+P2+CnP7H0TA+GSA5375e/SCC3YsumgfYEEzo74Qcko7niJw5KFnD0Xy71KmD+MAIcm6EeZC0DDqC0mj4dKO7CBp/8NogFFEJa63n2ULgKWKdHmwFY2iPjEjyfiomlPl0YJnTS8qWV8zzY1AgNEYv2NpMloz6j1hJUaM4WtirxSo8bOFIurE7ZBAJmAA0m485+ADGkW9p6LTjRiQaED4+cCi6O5WZYI1xgCAVbEhJ07KaRj1mu4fqgWgZJUhrsxnS6I1r8uaENBWLATzpjpue0Bb+73XcJPX5jbe+LDqBWn/jz2gXsdbSZLhgvZ0a1Vg1P6TTnRMtrcU9L+1nwjqAtb7DkANn4HMUpP/ffeSyRbQ/gTMh5817Aukrf3eatcYY0wgNBCB7QGUaPjkhfAY/iMQAekyte6XKhoOveUHBIPJYhDoGdOuK7bXx1qjjocp2m3/dfoiSB/OJUkOjGI5cCgiN12IDGFDh1lTkqnUz5U0GHoNouKUM9cV+JlCUc5xzhgr3HHOWD0uKu0M7XrsLVW/P2XCpNMDwcwHDEXKQ/ciPbt4NiiLydxNJbS139tzeb6JLD3b9AzxInxuu3iSGHcBjDJseOpe+nJjb4kBAKxnSbuu216eYN9twpia67b+lppmRr0iV2cmMEqanx0U4aRU3zA+dIML5RFbsaeWBkSv6FaBWhTy5/+V4mcFRWVrqqY64e7TxeoZPhuv0NZ+b6jpf7XYZUX4qpVlz0hMn9yeM9pPY9CQks5l/1ZGQ6IX7H1L1jRHSdD/Ar9bXYWfCRRd/ZMzzhprmitWDxt6LpG+KGs4FWwRLJHYsYesCv9pVy1+BlDUvDkvzltLwIwSzJGuyaOrXxtKqm13ZwWDhIEivnL5/nw/p9gMBIqolLPuUXysZaLKwXH5e+poWBhImTudljTLhQxAoz7nfHFVhc0dRZXry59z1hq7x2iS044c2to3jOTrS5e5VKiEBABKeLX8vZv9CqMBQBF55FpYGAe0zlLtOrNhTTkNDIMoI9E/TlCuFjIAgPHS83c/uNmf53AAUFSwUxlvjbXPESvH++9PVdDMyBBWtLLhr86oQsVFAACCj2ZlfNKfumX/o0i5/ta4IJ1+emw5R7iqmA6nGWDlH0+LjuCixra8UST6dMKFNWUYmy+K0s/ajBSBzgkqh4/KPNREg0N/TfN3xcuOCOTt2cfI+vuJm7f1X5JNv6OocWv+OPceIoaYOUn8ez5t7eutae69NmkYB0EThR7B6KPB3+6txmaKInLfGd9IPvQwPVVAfMUGOnlWXyrcbrFYAgAtFKP9JeT7lu3Hh+qweaLo4b6WBMcekxcwNd1/72VawdaP1OtuLxrMQgAUsB8tLZqyQvL+kX4KAvQzitRHbgQHsaDHuZG2sS17q2mA6EW5+21niFr/7FCSjpjxD8F/UvrHid2/KMI5O1RxEj1sB6ycFLLzRBPNjPQg1drype4MBAAUo2PtImLZv6iv+idZq39R1LipcJK/XheAKYvZNmsLaAVbD7p1witO0LZowo5rSyx/Oe+ngv7wmPQviq6etBouAL2mpQyJvHGKtvZ7pobfyt7wao0nyYRiRqfNfWP20f/e7wcY9SuKGjcWTXTTMy8YsxY4/ESH03qmS0fDYvkIAEApE3SpDCr6f6N2fvvA9N7H/kQRue9SeDgX9JyT2mlqw3ra2u+RFa1tedmm9c8WuZDXOciNXL8YtunHUpPDqD9RVLSrMdZe7ysKmBjnefgqnTzbg/54+OLYmLZWqYqGbionCvjfsI27TZ7I3o8oUu7Oih7MAr1hoXaYh38oplGkk8o3shZZtSsMDd3fR2Hf+Px4phmbDYquH+aPszJA1cPKyNCrSc00jHQpCbuvTYpoN++bNfkYUcTnws8um5il9x+KFDvvxnobVOYLC+YIVhXSsX0dVLiNO0/c/k+zUlPVGTT+jbp/XlFis0ARPn/CaSSvGyQwRbW/1uHPR9b+6Lu76misaKWWTXlLAh9l2bRQGs8osfiFor9nmDT3sd9QVL+tJs6pe5pseeaFTBkAAJJfv3ClhOwMMTzVZWs2be1rpZytDvPFPX6K++6CByvumNKD218oIk9dCYngdVWtEZZf+ubHIgwA6NxXn15Wdv2Wx4yG3+jkWa2s6PfaV5x7Lj6HhP+ZmfGNKVWD/kJRwUZ5vE13MYd87dk1D1UIsQpTKgWjvVhd3ifH+R9Pp2P7Wij5xNAJFh1f0FKlE4m+nnzIlJk2/YQi1d6b4V5MDVa++oFYnt+CoCXJ2TZA2M09RlnGs7b2Y+rnU0UNO5pn2HVgRRQ4sLTB6L3o1Ydq8NONInz9AGu0VBMYlPz5niQFRHadmDXIqvsX1eNjTx6ma9FoIuro0RFTOnZrILEXW5tQ8/3Q5YPdJoNR/6CodsODyX6aBDhRrXKVFNVBXWJQVS1LA0OmuNMcNt2lFWwNVLoWL+9U2xqDN1erbhS5QvrhflM53/oFRdSV83bDNKbJMu9UEeLbxeo0YTCD4Gp6GKXPyNzEBhoz3e2VxJuTQjv1QlOBM0u7ij3hX+JPzpnIbdQvKKpcWzbZSaMpwSgXWwxmqMquh4mbbV018WMMs11WXVPSzKgrlf3GXG7b6ZVqSleDPWLJR5zPc0xjqPUHilSHM4eGar4MiwlfK29BxX5pQE2hQKrRaCXtJyp3VtCo6bqovxct9enc87yHZkTEojfzvi82iaXSHyh6uLU5TvNlWNRYJmSyWfsLoqRVDSzNVx2x+rnAPfRV2a50+7DLNFFnvaGA7GGvX5m//+Pip5QXKf/InTBYM0KI8lw1IZLURjgRctJai1CnJAsEPxTR4bRO1LKzaIpnZ1akfqjqwQHJ+8fwXV+W4KcSRVeSJFFCzQkhskohQ2HvP2w4r/oB6Uxo4cjKwRF3TzTTyOnIoFO2+i3p0vQb93htCDl/P+yP/6vETyGKmnbkR2u+DItwXrZ1cRkVtMBJcaV8sOyhSsuS8acKVt2lM/k7UMMf8uU23VLSevwa8v9xyOod9UZfSZN3tiIPnAwca6FZtUaBQQRFUZGIYowZh7BWoaUMTti+6QNbGjyP6OK58Gh+90LPPcMo+Lel/3WayDVyUWyT86Lyw7LRtlofGpMYMKYwYEpHIxRMJvgk3qSTZx/z9/9r/ptz90Vl68GNgr+y+DDd2GkipkaR6tCVwSHaM/YxxgCtLT91maCU63N162hr/9FybM+aHtQdMpQ1t+fvovHv1L+VaWQYmRpFt7dQk617sK/UuRfKdRupWBE3+PB5uqtsG5Xs4M611rBK9hw9uqMRy5aXvHnduFqmiVEk314w2oOhc2oEtf+LFd/eoXSfPv4cq3X0Vdm2U7cva3yYBumltuPpo+8w/7kw7927RvWcmBZFOP24NMZSl9aHEJGbeK/hYkoD0nmO1BFRV+jYfivlrJP8RUOLYZKU6mUrIcGXs659blQntmlR1LCheLLukle44ebeYgpw0plCnbEyjGY4rculY/sA0LKu6EUPDcGi6hYL/XYT8f439eDamqfF0iePpfuHcLTuPAJV442L6c0yAJ7sN/eoES48QivfUnvFbd3qZkeDCG4muk7U1Oq7tIWvJ09Awk/KV9rPFxvN3md8YsL5Fn71YGGQVq0IkSVJ6xNL/UdVNDKmfyTKSzv/QCDSntrAcMpMHurGfOZbXLf8O3PFCE02/ZVDMRF6OoKQOCD5T3sfDnoKUERuPhwRr7kQKEIgLzi5Llk5/vU3z+e2cD6PT4iyL806XQ4WHKQ5Hx1boiuNUZbPOorwybUBr9hq0iGTT44eqi8ukINNcqK7F9tIq2lCiYbvHYSxEs22F67PP5XR7PLalCDO6nPPZd3FQISFLk7ZeuW8R8JgR43sCyvHpiTGzRU84zCqX13/suZ7H42UAUuDZig/eNcynoeedBQ1/Xz7eX9md1MAgbr+UsotFJow1YUFFamCyVX3AIBCDrMnn92f9IPL0HhnrgYFCfPn5vwWMYjxTMOIOpIeG6157xWUQWbVXPz+CptI46ymCVGUmuIUrqlnTEtx5okiTsRLI61ZgEC0qGL4DgpAkWcrJXgTYvPWnT52OnaEv6A701YGjd2/31nyTLOiio2cl6Wa3zLQKUvMU37wxQ9eBHqiUVS3pfhlF9SVDUFzwdkL9ZYLE4ZZIkAAwB0PKgoBpH4W/YoTQvzB/5eTsiHpeND4MCmBOjMkTEy/tDou4llWsMn9NxaHadFmWjDTQBhlr/noGxdATwiKcBtCOs1364XoEV1ZEVV392Sm3HfxNP9HvnrUCiYQUgdHWnMQAkZgwIyTB1O/d00IdeyS20a5zFr969dO3YYGeFaAdX+9aJZY6y4YGKrnvF2QKP7Q+YngRVhRr8AA2ELCqFFKH52T+8fwSDHu7B2qvZSSA6HTJzkx2radUjPb0TR04spEXzcEAAjZzJ914c+TvzkMiXPvpCBhcuzFs2kd8xoUVSqKACCsLAikLOdZEeYNJ/X6vHd8takyFHAM8yEj++8aNzM/skMDjyJlaeoxDg81XQt83/WL+/8Jbnuklt03ogIel7xCgJUFmcfLLGMXREkfL0PFLS/ndgG1JP1AhEOrpYoQZ2xU3rYTp4+PjxgsIB4DiZIk5KwK6eC4Ldt2pDrKMq94+kxfZv6il14Qmjcryj1mHa91ipgwEEWAnL9/Zb3j6333PvYVRapLq6gpE6xAfuyEoqZAwm+f0aW9lnFWjzEEDYWnLzZKlyUMEXbQmtV/rnxpaXtw2mb+ne3Rbo++wR302UsX/zh3PHDsEDtGu4KElTGpSQeWWT76Bbe/X2V/7Fy4dWXxCpvG5iCueYNIsfrBP320WlUUX2goHJDfL6/+6DKLjwYYRdc/Yn8dwkRgMbJaUN0y3bXteRr2lc1yf8RD1A23TtwkA8fM9mF1srzyd5CDHx0tIu7YyTyHRxIRAcPba/rhxIs/OsePcGC3iUDMnZm1LTb00Uqi29f9mAzP+Ttymm1uxHmwzFugpe/zny3SOsVmi851ivWCUdDXr33mOqKv3sc+oqh588MV/kwEgMSTJVdcndoeh7pw2qmtZwxCLZVpF+4SIbMn2DM7a8Gq3Q/nhzz2tgrfnhPcKQCCkGj+jKt7j288OnSsh0UrJpWDovYecX9s69bILRiAalpELEgbamnerKhxrXy59rRRlczC0vDYOor514evrxrex+PXRxRdPT84rJUfch3BZoln28PUbKyc7QgYEFDK3GsnqkVjFkaJiS6WFJWZ6DyxQzUaFBjQ1UeEEG9k5KvbDp1OjI0MFyICMFbPzlwzYtQj7KkhuLkC72MkiGDkSL5ZgwifTBoxzkLrdiuaeRa9MC7Q4orv3vo5sm/ukz6iqErp3cZiEYBfu8WtPnpjeAgHAHDt/ROXWhxfTggTdnciNm4seC+w4yHQFBxCwPL9z8ILW9OTfCYGO7IQUA7Tflnj59r+/jVZ0k11ddO7s4RoETJvg796A7VEqv1teUPvkEC8Wb7xnTVBfbJu+4YidbZqhHVHn2KbvrNeNt4Og7r22plbKGjMXHeWpv1VNceOteryOlayumEJIR/vuQePn/vJIXakGxdRo5NOXLVts/ZbzlFTnWuyTp8MCmMRZs2JgDqQnhClwyOkaLDo3Q/zvlRt+eK/bn05gn1DkbKUErT+AoUfg1m1LTfOjykvO3+hyGLYgjG2DM0PKF3BlnR9o+aqm0f3I4UQ7/mptzef23t88ERvoeWC/B+DPdoUsAq7ye4Ir/2P6DNzv2hUthUttNKlojb20tRC7C9V27zfthkwXsT25jaRLACAuvpHSb/qa6eFkSgj/UyD1ZS5I4RaE2GRc3efc/qb0Z9rcqYixBsalr9nf8a5EcMj/aNOHZ9rhRAA1CiG8QkEXsxStZmDSL05a2GoLltK3tLbn0YWH5estFoqQQOEIkYQ6/QQDwQAt++Nb41M4KbbP94ZX70vU+26LH4QX1cytYa3Rg458tx0jSFrBAzvdxekb7yW6jAz6NI6ywhHPkKQ0RBhAQAyzDNzeQZ5WywXWemUC5jRaxjZryj+jLWk997HvqEIDRp89ZpISLTIT7d3w6lYv76Ae+Ukihg704WhXda2yLmaMqqEy6+uDtcWZ0bI1WVa4skTv1orri8etmyOCFSpMpARyqZTvFEW5g2iljUVb3v0oAEzer+PwZ/+9UPBHBEaEBSB3Uffr7kbxrt5tW5pWxmUTb8WY7kiZkmMSFfqCr5wND5KgxxHY2ds/vNVrWcOIdbUSXnrk8tJSKseOpjIKbJIY1vczGr69yyheTscLx4cNLun8A7q/RKghO/+9W/Lib11YvcRRch7Zfa9unqHv/i15wNVKjBIPp8m1D2l0j9S/SM0Ps/yy5tidHgvECL8vqp68UwLLr/nx66dNYNSQ+SkEBEybxDVrJItc9TNijDuSxo1MU34z38Tk3r5E32NgCDGoEAAeOyqETARNyxEqFtNUR5Kj4zRyD+R3+zTMjVT95C2U3PvU65BHCIGt+lMZp4ZQh47Hz2mB0ZBgWNfNpMY9+8Pv7PvZe5j35VSRBAE8YgVNNQils9fvHp4ltw/WfNctCg/i38Z01OeDFoUI+STMtw6dofRzZVKNzJf7CnHU4U9OH3ax2l/efhxZu+uHxvZtKFSzji6WjnxdH9KdvBuQrA25ily7NkHy7OUDCvfVwPPCFH7r08O60nYqLA7u0+jMJc8f+Pj3l3gNzKKSnc2TPYtKlbq/lTFWduZToRWzadnztKUz3redcfNZ6Xy7P2N/EXWPX1IhXXUKdaLGVm+OzX1615VoTUuipQHLwYMs6ytVen+GGvMO766BlblVeg+EvWFao/xjVuekdYOivVFi/17jLpXqvua34FsPp108pveXOA3Loru7sPjpEyypYc7LY7/mKbTgVazYr3uVqctTUBNDEo8J3vidrxBZnxg30x0nyrq8VOFfa9JhJy+HJ+4tX6AeZFsX25UIEvM7uliFGJydFqt5P2fe2o7LALLCcwdT1zl2YZ9x3OMjaPm3aVTPXq2nQrJvg+FnP8T8fuxRjyQKKIy91uMsaQc+C26JkSqcU/+MYelxPoynb4RGMRRRg87d/xJa+1wd8Vf3zuYZ1Qc4Uu7fOf0fLGcKjZGJBEF/dvyw8NNeABRVLul9DlXAjvzS3RJmoL0ip44CIqLuHhR11ZUqAPYwJ7jvPZJa+TYTJUcem1FojH5Ue0f8hf16B+PmyljjIZG/h3+c9LQxzfmrcZzyZ4RAgArzv0mrHXaTVtPvzu2pyx7h9eyfg32187FzzfxEKi9xuzY72NtQkzUGHy8mzHg+i1nh8yNcOAbyYl1PmVEDE8vABhlODSv8tePhaMM09SNiKLyrTVznACAAXk6ip6lHhJIe7RIUWz87qvu2gOsGQqEADMnXt4+LpZjMpdjxe5qQ893YQMGwA+Lzk55Ldw4BTmqflW/7Nyf1+w4f8c/f2MTZJAT23goUu7KHNHWM6ZWuyOnZnf1Ut+en5D1IuGh49FIQAiAdJ7+y1o/N5OtZ842g7sdKFoVNSw/NS6YbYxnUO/OnjhEv4PCNo52gphvyVf99L6nIcg1HopyjzBGSgEAGPw6rYtPnkoeEqtHHgsKC2LqUMEpIR8BYDLyXOoFG76pDuqw90oN5EUob301ADCtA8aO5BnlGUr2cOfoV9+CsjVWLXTOm8U7RW+7dhaRlIIBFBAsjbtiNBQ17b4TE8DCGDDPq1qJtShGhTuVz7vpM1mky8umVrpLEMJA2cz87++hfqaqRcOZZPBXUv+swSyJX8IUb7ZR9JSWA9nTQvUTjZQj30jxRCT5R/F67l8dOs2gIbMGcwmVk7uVhlGMhSKcftR6nCUFANjCN6NaqeUkXqudEqEf70AApLZgSFWNnQABAFYOiTp22FFsIl7Ui00hgSUJGDPHk2UkXffWOtuX9WNFmLTjGes0IZ8P3/2Jv9yh42vyrK+bFlhkM6MW25qOF9XsLJ3nSgAGwAy+8pY2q2Ik18tZ37mS1xn+mo9hfqVvq5WH2VNu7RwV/uTUorH18Rg3zYttrEwV+ebidz30Y7UqSsoy3vkZ/tm731su6nhDx/6ln9zetSv95Wvp/O6S00j+IvJ0imf4o86w6rva3J92CX56X8Ns+eEDLY2IqpTMtuxQVcD4+9uq4Ikh33d/eSeAbbRMlYzjvvF6FrColhkz9RyN+sRjZVLH1oYopz5ewnZ7k7VNgzPQSCMXbJdNcGwP4zGQUpvzGhmQC0TYpe6o1vhOA9kORayK992X8eQ0ckSjfY2HIWhcVfe6l55aX5FRUQQo/hPOfzt1nTkjs2UAYjPq1KZCkWLPtcjgdulDClmaq1bLFQYlr3BeDth5S6PPgATRo1o0ttNhzRMUTkNGzJjDF9KjR+hbBqVIadx2VcTEdyo/utohNPAA8xGQVxTzBaZC0c3D/FhJOysibS01ooW8kFhhSNYB8prbeECjtJIhG0b7L1Gx4SmnnrzYvjGoeqtsrr2+bpsqNdu4+RmM+YvufJzxaCfVCqH04d201d4xHBOhqHHn/dHej6aLLcXVjRrgUvDd59kGhRQYi4Zuv6hBWlEP2Y/7qlPsiZZbzLLPDHk8KTpKb7urmTKyiYF4f5t+9dNzV9tSvapzIGndH+vE34QyTGPpk+dP2Q0TPNpHzOHnlii7cWL5tuznvQyzpkSv1d/SEHNrust4fG8Iq0NG7dv1lo35oah4A/slqd6fNn7eJ5J+Wn/gFm/Bq/YAAEU5toE8a2dbiSaRbQwUlW+pedHzcdk8zGDW1XdnOrdOWMfbG3ZeiBiBgwYTpfGuusPvYPbUa9tHx7DNLYNffejmtBD9Z2XUTpZUI+CWqkaLOceL4OuIOBYCaCGHzxZqu21jBBSRp674twXQ2oiroQVs/ZaSvwQbutWWozWFqtVNneSwyjXuj/0BjubGiu5tkuqs7tB1UbARvGYYSMxEAFUHZFT1pTy3sSRASyUFAFBKjtHew88IKCrY3TLethNqrDX0Ibp6KTROG39G2tzEml/F2JLR6d+E1F2jJvPMixkpN91/a7ABp46CPsYTm1QtdXUtcqshTARF39ZZSJiQVsRmk/auDAB1baLCsc5Gm6rfdxTJNmeOD+5k22MHflM3iUZ5TnbX8hBKEjeTWh9E3ty1/rASh3ZyjVNWM75fG+plXlWKs046xRtWMbdXx4jCuKVBxEcAqTeqrt1rYC8cxASQLpD7eOceapJOudM8K5yJoOH8Q6/M8gShyXhR1ilhpGVn3uPEf9DUlRmPcrfV0gim5VKR/NwgXy0MueVszlyHzi+VqPw6WZuYDB968bS9WVUplq1/8C8fQ8LMmMEzvNpDU3GVQll5K34UC0HueqbQReA6ng0Arh8rCxN/whPfDC2S+bIQAEP8L6QitBr0fUZRw7biqV5der+I2AXdsh2ZntqCSw9+ylJu8LHXEnRU7Drj2qX/e3JzF8RRwpnZv0eZU58ZnHrIf4ZBJTxUPD3rXVAUVjXUkq5CBHD9+xs1DCHPdgQLYLKllzuPwWIhBIDKb/160WXxQjHyaFUrRGMx0pEu31cU4ZTzvjHCbr7qwib9VBwAqi79rgJkmVE8zRxZtCBlc3DnlKnbXes9YZXf+D0HXazMhxXVrFcuszUERLiZq1+dYnylmqy7fbXpixEsBGVyj0DncHdHDgC4zEft+yQr3vynYuqysMchT6S7FkJfUVS+t2Zyt+kSqLHzvcZiZK0lCNt0/9SWEibJPKCaFWGvSaih0WN3Hlvc6ToWCUQX1GJWXOqemBFmY+3jU2dGjDFIW1Y18nRU2FCRDbUtmOnJRUB9mYytBABKAIDR0RYMBhMBoA55MLjmzK7zLm/NNaAOSx9RpDyYHBjG7cqKmILmzlb+73iRRuVXXpm8LcthXL3Mlrp8ZeKMAKmmDKhlqZuGh3YEGBZYdD12arf49Ws9XM2FFZVtZiy2NuhIKBo5vO4rjBuxECFouVKUk1YDjt96IIBQpmSEHwN5sxCARIOUUOQf+Q1PWR7G6r+M2fyD1DibruIMC33qlNRjQJBn9ztP1eAUIysyDp9gJywKqql3pg7t2nl58kTv7mINDZm26phXB2mlkttLEer8e5gcfykp3cZMrH185MqUSMOCq/J6VueThWsqlFRLlmyuDYD652tcBDYBTARAfEghBmoDj4YhKjJ+Tfeft8iwvMm+oUh+OHuYH7MrK6J4nuk1qseTKt3QvCSgu+pbl7f7kDxsUawlEgLAi6N2HPn5wuJIp24nirH4DuooICsqLLvrnZQk4d6mEDOx9ot2WswxUMlTNrXlqDXJ1RwxQtCw9Ug1BVXEKCmBeGPGBfKQxI6NABAT69BwFPd3baamvxlgoKHSJxThjB38OEl3LsPgKO41PYp/KY/dHjWkm5CXPTiz577PpJkOCLXU1ahZtu4fxOw78e6UmYFdxRry+sCzo5OgoNKne1YfVo1OP35siehpAgulIKDteoeKoihO+9apttx8cYiBOp6iSYygokxFZj9oHDRdBFB1qhpLfB14tgQCYjmgx7JL+w/jqvQNKa6vTbc0NL2lTyiq214y15XQlEykfnw9Ft/ZxZjVNU1WWXlp/Q3J/Lm+bESWX79ToGL4j/CPCR22Y+/JFyZ5WnSeBQruNPMaJZPQ5C+ZfmvD8LCnqZFjY2YdFeFAIAC4+ZDJDpO0TTNnp/XzYgNcS80qSvVQZgVw7qcaVi1FJEwQATh+qwaBLbs130m/zA15wf715KyXBhveFKQvKCJTUtyGCDSBiEGQj26BkBeKpod2FvLq2puHEtGEGVGWCOH8DekRU22z9p55OVo0b8SuQz9cnB3t1PnzCAAe82EFpfF+FuUXu+dP96cptq+8+33ZikVCAKj5/vioaJ+2NOemDZVvefYsUkglk4kAau5n369RNfKbGADOQqafkwV3sAgAuL66+U73Y1hxcdMl3wWL+L1IGu8LiorX1c5z1zQkKe7Aj5HPtDn2nZ0hd87uaRj8wmgxQgBFKy+9Pk2MBvn96ydJGMP9nxM3JX30XEK4U5dlLK/xbP9NNbbR2CmdOSVzy+gxnKeHGVnP31F6eoYQQH04vWbmVIu27btwYNBs3Q7HpkYZVlc/CPNiIkj7toRCLAcbkolgyG8MK26ba8fQZWi+v3MTb+o73r1y3fYBRcoDN8MHsTWxItJBrHp0H5AYM7pTNyJ5ydHtD91fmurARACg3JC4bKIVAhQauvO6rwihoBUJG84lJSwIEHcUa3jv2feC2qRVHTgzNeZSOk/7ZaO/29NTKRTdcaLqVQBwL4nF4LcXB6/f1jRXcxNOSkESPIQAzlwqbGmpKPjSSQBgGeVoxRH7ll1kIWC79va2PlWWvDbb8+14i959vw8oyjmMoqUas1oooaCw2q1NpHXWcVTl6bvTxM8vCOC2Pu+dJLvRUgAAxFTUqQEAcccEH9p9KGPO+I4qNZKdtfvArhUsD5huGuU8JqOTTp+b/RSVT7/EcsqucmLItvmWVQva5oTPJEWM1+BwLG1WN+TKOHH2gOBoipKw9wn2ZgHAkFAOAgTlwO1Dpd3G/O3bOQsX9/p+aO9R1Lz19nNBTI15+pjFu/6wtf2mstNFaaoma+9hGDMvsr06Nly4P8eF0WZAtJsQ0iUx+/Z+dWL+SNfHgvH5o3vj4jgIAJpzkJawLmU5PX9jhN/TE0576F198qafRVr+O2f93dp02qoN1IuPggFYpgay0Y6DgNp2uanhjkriKmUDvDgBW3g5MglAAJzWZSPBrtdbSVUkrc4OfWkqD/q99j6+eloSJdSSYEcw61rL6SiuWXo81pTrHhzbWRM8a7zdY7eOHMRtVRFIxHzUHN3rrejdp/8dPz/gUaVw52UfbvD3JBCAvIDUMlmsjBh5+OBr4qcFRJQ6XL2jnqrbO1n5MKi1fZ6y/PDl59odjsqHNTmNlOLuO14MhB7mCr2CCE93BgBE4MeaT3u3Z8qtt9UlmnL3bhDMetuTMQDdZGo2lS10J0ALjLioNdsx63O3/9fWhAoUJaf+vGP/l3be0+6h9GgVQY1VAvtH+R6IPTz8+OazV+JmBbb5LlDCqROnbUUAQMmY2gxXzJlxdeOYoU+LtV9fJPASlsjOKobdbBAwAABkl3celc9k5tdYeLER1H6Rl6viSiwUAICWTXZzZQJCnUJeHZRU3EsU4aILv+T7vR3PGYj+aNTpi55DLbSBCOy5GANAw/7s9sawZHnm9gucSYsH87oY8W3XN65kDgrgdYghMydG7tmxM3nR6LagiOX81BMJIgCgsFTrQ6vc47dtc7d7SnjR/QccgSRlXOIChzTswwYAyPhXptIl7daNa+Hf2AOoKd8w5BDh4cBAAEFBOjXnFsqhV1vZcH/NXoslS90ZA9Lx8+Eu2Tw77QnjTvw6FQCZctBtjiMCAFx3b/dhVfSc6K5uUan61mgLAKg5JJvYqRo/Qtavjtp/8OujLw53ZCIANHaRmA8A0EyFae0Pi3Fc2t748U+Jtd/kJ2aFHNruMZRdwIzkAwCcyFXCwx9dBDaOLACw/krCBIS0hrw6UhXZm6uxZPmJTTkhL07lwoB0H1bsujZsCFcrKwJ7XkGjFVTsan7DAwFA8/0zWyu8Zk3ufkcvJvjGTSEPV51MjR7XpQQmQoE+MVsvvTNt5mAbhIB4u/Xu8kOll/ZOBZTjlN/W+nk+HeG08hARI3bfrWWWilSmKwsBgDWvHoPTW2OtuHwAYNvrv7nFvblJ1HR77warRa+69tke6SWKso5yY610PLcFs6AJw+mL4dEiBPKqS1uuWy2b6q2BR3i89cu2ZjtITo1Z7NE9nM+KCbq47si5eZM8LBFq+3Zys45Dh8mY9MtJ9oKnAEOqulPujWIb0aKgxto7uMaZiwAmZ54DTuMlXxs+MtBxWKjqhUaU/NOD0DfijMC5e4eihgMFY70Z2lkRICiRAZnGXeCByJq0oyeJCQuGavRooRiHk7dvE+Rfh4k0vI3AauLQnXt/TkmI9+QgAFAzUL7OU0cJJmRuHen/FFj7TecfMG7aCCZN458rsMNpDk4EAs+vD/Ckh47dfHWsm4EmQrHBKGooXLvHcslrRqkZ2SsUkef3WY8R6QARMAiZGojFE8O49fmJuxtCF43RFidG3l5AEVpLTiFk/1bcxuNfXZ4zxIlAJbkBNhSha95YNTT68N7XnoJwGtPhfbWI6f+RiLJmfYlVPAQAyHY5wAivnZ9dXh4oMGh3ZQbWDlSXndiYP+TVccYpEdErFFXsaZiqu5gVU1hNARGO5Xmnt973fXGWI0NH3zzdIWeEAr+I3XfuwoxZftLTX769gLTQWUIcM2fd3jEy+slPnhWMAABgA0Khjx0/CAGI/x7y88GH8+PsTKjdNV/fs1n64lIXI/Hs3qCIPJ3qE8bRJVewyLmmhULqyos7r4jnLAjsG+IRMyHywN7d52ZPcmWvHSJztCV0sUG1++hNewMcnnhehLr90f4/Y5zHuoMf5M/2MZWtiYuSvysb9tp4o9WqYXxi+Hfyvype7K+Tf2B+QXaYe+31jT+Xj/7HQldWX5vlIF5olODe4Vy3hvTmG+LxPdT0cb6ZEubGfIqzHpFVjE3BsXypjf6l/TaVL9Zbw6m7vfJHztxPhrKMtkS9QJF87cmYMZqldlsNKIQY168q8YFV14L+8pcAjhE4M0LiqBDGteO11RnVtpEWrUNpqzgl4F8uGiF5mhs4IsagUNX5ZI613vcwNqgX6CkB1cV7V1wd+sULVkYUmL2QaNeP8qI1pMkCUlYrSAtrJlUlA/mthl3HFIKEeU4shACKakkAYLiIEILqciUAYAdrBoKaMiUAYIEzFwFZ0KoheogQQHFr1Xs7WwJB0wMlAGCbsNAjW68q1HDv+Bx+jUwFiGTbaOLJmAoPSz7t+FRflUUodIXnrk+vLw2w0A9HpKOe2njTjZ3bpcuWuBpV6TIcRY1b8p/31aSZEI1pF0p9lzsprl1U1OU1Qz1DfSOH+e1wBiI3HmsGoMTvjeIBnFlfBgDkG7MkABdWFwOAOvgDfwSN314lAQB+jmAi2LVbAQCwdJEI4O77lRhANfd1q2nDt39VBTWHJ/Cyb2RILJuJIUNcNVzlo4Qzc/6IGvx0X5VFln+N+vZg4bw4/VyP2JGvDy7I4vM/lMa+OM7IGpfBKCKTL3mE8zVpt5Qk/nr9rfu23IR8mai4GYBlzULQGpVlMB+pkZjJBIBWtQUzWRigNXkEIeJxijnFUT9WPFmMti8QEm8OwoApYpTsyLjBzdmbMv8mRRqs/cBR+/90toanmhAj4r8b97xfOEkf20SlluoTjK3L2rLbcekbtsaW9gajqGxz+VLNGfsYkfzo1Ov+EsABto23gRJMmerIsmMiIF6eTwEAw5oLAPHDVAAAEksAGB2iAgDg2CIAi49bE/4dmAhgyUwSAEAsBAD/lWoAAJElNFzeTNoqWWF8QJdkfsGsyNy0UisNzAizE67sfvoLYyGP9/3++O3c28Nsetz1yiZuz2E0VdGRVc0j/xHJMvq6GIoi5eGMsCEczZY2ahTG1GfEWikID09BJlN+fg9jziA+AkA2No+NWpHosYUrFD7+m+HQwfKVSh//zW3vF1Ny8vvyGP9y6UgxQB2fTQJhhxUaV0TlOe339T4u8LTDiDMvZM3h9xbM6rGSYVFTzwyr7tYfh23emelgArPDUBTdOcAcZ63FW8PIrheP2HrHp7IOOMG+DPDcu+X2shgp0TmVU5+/Nb3Rcm/9n8S0mdZyNqKgSeZnywRlOctC45JgdWxy0oXpPHjKCaHAT712/pC3dLBQ994Xt/TEYNQPj/9RMeEl09QyMBBF8m03Jg5ia6k3TDzE7CDxpahSFQtUDIAY14PnP30pwcMoD15z9adU79nhXDULY8y6W+XPluGcwsFabrNTkhn560L9nv6rskj0xshvT99ZNMlR51zKempgXX/9j6O2r7xiZRr/h4H+osurWDNdtHmOGVc9vW3ycgMbWf6ttWikg5j3T1XaSvsuiHHJji8Kw18OYbQOzT6fylcXFpwUz/HU8tOUU/EF+8Gcp//CNUL2w0UZiUoriS6pdj55RIQOmaYqPPRp7vAP5whNdKwMQ1HdyozJ4do8x4QsLdCJI08TyO3dWzOAMMfXu/xMgUDK6+MRUNxe8yteMNehnQmyLtwUKCpZ4VO8tZf3EmfcjrIzh3v7SBjpWHQ409ZKxyomX9CFoppr321kv/7/glimWg2DJBp59qxflFArK6osVgIZ5p6M5rTdF8MUK9TqYMrHi6d79kmq1aT+kOUzcxjrUeVaZR3vxSCCzaG0V0snAyZs3ejsAGZACE0O/Pnoe3Pn+GplR7qqxquK922uHv3SCBMWVDGIF934tm6en/bTn18Wag18lNY81qX9Q5iyDA6oSUxvcbLotcFEnV25kpq/0Id4pI4xqrfBPDETUboaQhBe+Wc9fFhmUUQEWcWENe5MVdhqU7KT0sYO1SK+C7d8eyL0b68HmHIlDOFFTftvjPdhamNFWFFpzcMAQXZqu8clZzHFDhZ6HvupdLp/LyPIVedW3xo2NoTbATFkVZVFi6oH3zQlTLizNdzfPIo9Iosxrp6JP+fM19JDFmMLzadbfubIYddXJpv4NBnAi6jU1eyZWnv9Mhqu32pGVlywKBEO7ZixikHiZVV6MU/g0Cuplrt+bdWYOf6dwHv3VrGQwxD35GdzqDlvN8hMCmMhZDXIsyzpLumicUJn06YO0gSU3D0/Z0a9OsvZxGfJABRVr7w2UbsKh1TNYidLCRcYVh62XfzJbGcXxfk7yEZgsJItu7hqi/XMeNuOGEKokRgUJLTsCUWYLbmcPdzeXMpgI66XpzAltVmiKRiflDnLp7vS1HBh1XbR/GWRfFOvgf4SDSed8YjUqloDJQwFAApjyhN10fUwxQyytjnza+7CQQayo+q9e3JCZw9idNJ/MHh6IcC4x6Zoavf4DTs8bcFMCKEh7m67/7i5dGT3msQtbEH3M5W/73DRyDkjxabPkdGfFxWuLJoZpKMYLsYYY8AAoEnnFXk4PEguIuwNETD48rbfaydN15BAgCkK69FqjWGfdTXElWk2ZbARz8+7OSm7zrGrko33Fc7vmqQmO75+i2jR0giLfmDGeqNIvWVfcJy41w+EOS726vRMyk6o98loPv/TQbvpE+yg9912hGRqY5Sl+RRTR0yXQMuspCpLh86KjnJX9QvWnRf2zu5fb456ZYZTv1gXeqPo6kr5LO8+9OTDyM5TkH2lnG+rp7mQv/v3a8PnRHJxH1o2IduSNAc/M2p6hZBVkHv12Rzk1KnAh2xb80JJx1nWJq3dYT93eQS/fzI+9UVR47rk0bF963qDRR6S6vN3BPb63Ocls37ZQMbP9O5jL0mBKDUvRorMqM8M4nh5CVPSmsXSDpKqfot6bkc5kbdpdc6o16Y69ZebQ18Und/AneHU18HYzu7klew6O8seRXXjoTVH3J4f3/dEM0npVWkw15y6FSHCIUhad/SewOZxmY/ajdABRY2n1u6RLHoxjN9vp0dPFBWvvJkQ3vfYJmHjJr1/vlRg14OQubfzl/sxM8M50NcGhJgjvX4zyIlhVk2vEC/Av+XijWo7cftprNzAnPcIRZk7f78bt3yaYz9OWj8UqfZt85kqMcJwWOjpVJuaBc66KpmSF3/bxpk21RUZoYkltlaeV0aKzKsDH2I6BNrdPFXKdWzTMcs3WzzfhqKaY7/vdl64NITXn2JcPxTl/1w2y59hnAHtnPnXM2QiK60GeNnxn8+HzIi2xEbphErY3LkR6M40MxghUYCr7NwNyr7VkVu+TfS8JQIAfGPTmrJRryf0czKDXiiSbzoSMc7SOANiJPUSl1zMF2uTavlr1lXEzg1kYSO10xWxksujxMjMmhMjpqe/6PLFcqkNAwFUbJfOEiGA6lOrjtgsWxTM7+fp6uW7zjgoHC2ljDQipgRjnE+kVD18TtNlTsXF3fvdZkRIjYUhwGRkxKWTLwjBzAghf3vXA3sKFo6TIATARgBwdf/RpmkTogT9nm+uDy+q+/VSvFGzUxh2Hqzb6dX2km4KYP2eX1ND546wAOP19cZc0dU7kbYEMjsccQP8yPSMRgcxKt/hNklYm/j7XvclS0I5/c939UHRsT/spjkgY/ZrB6GHY0nyQ6ZDFxv82s5V9ZOm+xBGHQtsa5N5Q/lmhyJAhF2g873j5Uzn6p3hY3K2/l419vWJ1gNxXPRAUfGPd2aFsow8LsfVQZ12nbDtGOaXZXy/1256nA0YF0SYKb1+K8LMrP02HIkC3OWnMzl1R0PqNxxzWb5wgFxjPaNItXt7YILY2ONisPUSZGdUCR63Ai07tDYtbH44H2Njj2WlTlGEi8AcYcRwDxDdvHQ7T362Ysry+IHKM+8ZRbdX1s/xM4GljIWe0orzuRa2rREhMu+PdZXPzfAmsAkmaX83zd+bZYYoAoQkQfwDWarShjdfGcweKEu0RxSp1iaOGi0AE+wtsJzcWtJvN9hbEgjkJ9fvFU6bYINNMRC2YKWWx5idtd+GI47kQBUGzw+8B05m92Dpy0tuHbaNloBJpAHF9Ld0Obm+eI4tgrTN90PHhXBMMxBQkTFJ259zMUNDDQCQNK60mjfRfgAVP92ml/JEYkbWlPlibKrhCcW1xHv+UoDr6ujxzqZbBvb1b3Cw98ve5qhiq1HO5hLrhf4cgkQDND9NvKjxYQsiMXBcRNXbDzXh7B0cbEIUqxqSAAC71Z1CJhxG3lJWaOHuKARQF9arMINp6WwmepL6/oPm0IVS2/slDWKHAUrs1IQi+YNTlaHW9TfcJnLuN2PILmCY8AEQUIgCYNUnY1POEzdS0HSnRQgFKXfdGQBXpG9YmwcrQvjice7nfgS6ljbT8QnSiwReq0oSBtcX7lLOcr3ezE4IM63Hru7IbaVFgok9HbJ9WSqhH4e8skMRHMpHquYLCjMRaIRrtexGsr/IRV0X6PoESTQebpIE+BPCS7dnzXOoFc0OM20Fl0bXZJXL7MEckCv5LFMN0uKVIndM4Of9WPlOLB8AXJq45qJcs2vn7z45XcCq8ZMOlNqnCUWopMqThRAFbM74CCVHamIFQmDFGTXWhYXgeMF8B1NZ47zpo0iBGG+/+O9oPgIA3gTzic9y4slfMp04LbEDNiWNec0qyl5eVnCaESXlO7jZm1oLfXj2SCbBRECeONNiMt0I8Z3dpIzcgx4xrU39WOZQlaaV7stEE8WH6pvKnFkD9QiaeBGZ29RwFhdkR4wV90PUgDpjZZNW4opRnXy4xHQOHQQAcLs8XNqhBql50M165BZ28Z60dOC8YZp4kTJd5uEoFbIrypT98AQ5mVFhRbUUQBk1zNT9p2VqdxaYG9V4cYSTWy4XOVoOGIw08SJ1hVVcJG7a+puzr+krI8oO2gQMS6lTMQGN8jW1dqgiHMwORVRdJB9i3Y8TQZZPFC+qlwXZsDjSQewyBTb5A9x+OMLeX3CzBsB5hrOpl4GJ61tTNhuyZdhMUNR8VcQCm4Ss/TwmPEkoyq4NECOE1FQ/OEIVp728CT7zVh0GobXJx3MTZckBACD3srm4i6C5kEcASpBe4zMG7Bk04fdWLWrkKGqPs0JMzyOvZXqeY5cp6pT9ovAGx2VejJai+srNnoR5YIgqu81WKFjgFVThxX6CUETm5LIyGYJ6VfW8BEtTD9941MOfB45+eeWq/rhNL3l5T3KBO6tQXu/NNg8U4cL84Ip6ARIk2Hqzn6TMEFmEN7CQpdXEALHJlf5LVfOGsQGyM/Ii+2NbUYjt1Qf1TKZnrKeZuK6RPTecECFAcSPsBu4puqOIGBSIEAkEi2l6GVNzepAfBwHwyXp1/yy6w8RmNbC5hLk4jAh3AAAEYGMzgFPqjiLUbt2b/qGKTmWNEABAJcEoyBP2S+I5QgIwK58j6rfdMkyi9d/zlJb5WGAAqBJPsKpUcPt32Wky4poOpNukuJGytGUiqKyhKJ4Dl95fGkW9MTDaeAOmmQSNIpqedSLoJaCJRhFNNIpoolFEE000imiiUUQTjSKaaBTRRBONIppoFNFEo4gmGkU00USjiCYaRTTRKKKJRhFNNGmh/w+JNAX7GSUDmAAAAABJRU5ErkJggg==\" alt=\"Tấm bìa tam giác đều và khối tứ diện S.MNP\" style=\"max-width:100%;height:auto;\">"
  },
  {
    "id": 19,
    "qCode": "M2008-III3",
    "type": "short",
    "part": 3,
    "text": "Cho hình lăng trụ $ABC.A'B'C'$ có khoảng cách từ $A$ đến các đường thẳng $BB'$ và $CC'$ lần lượt bằng $2\\sqrt{2}$ và $4$, khoảng cách từ $C$ đến đường thẳng $BB'$ bằng $2\\sqrt{6}$. Hình chiếu vuông góc của $A$ lên mặt phẳng $(A'B'C')$ là trung điểm $M$ của cạnh $B'C'$ và $A'M=2\\sqrt{6}$. Tính khoảng cách giữa hai đường thẳng $AM$ và $BC$.",
    "answer": "4"
  },
  {
    "id": 20,
    "qCode": "M2008-III4",
    "type": "short",
    "part": 3,
    "text": "Một công ty sản xuất hai loại thực phẩm $X$ và $Y$. Mỗi hộp thực phẩm loại $X$ chứa 4 đơn vị chất dinh dưỡng $A$, 3 đơn vị chất dinh dưỡng $B$ và 1 đơn vị chất dinh dưỡng $C$. Mỗi hộp thực phẩm loại $Y$ chứa 1 đơn vị chất dinh dưỡng $A$, 2 đơn vị chất dinh dưỡng $B$ và 1 đơn vị chất dinh dưỡng $C$. Giá một hộp loại $X$ là 250 nghìn đồng, giá một hộp loại $Y$ là 140 nghìn đồng. Một người cần mua hai loại thực phẩm trên sao cho tổng lượng chất dinh dưỡng trong các hộp mua về chứa tối thiểu 16 đơn vị chất $A$, 30 đơn vị chất $B$ và 11 đơn vị chất $C$. Tìm chi phí nhỏ nhất (đơn vị: nghìn đồng) mà người đó phải trả.",
    "answer": "2180"
  },
  {
    "id": 21,
    "qCode": "M2008-III5",
    "type": "short",
    "part": 3,
    "text": "Tuân và Minh thi đấu một trận bóng bàn theo thể thức tối đa 7 séc; người nào thắng trước 4 séc thì giành chiến thắng chung cuộc và trận đấu kết thúc. Mỗi séc đấu không có kết quả hòa. Xác suất Tuân thắng mỗi séc là 0,6 và kết quả các séc độc lập với nhau. Tính xác suất để Tuân giành chiến thắng chung cuộc (kết quả làm tròn đến hàng phần trăm).",
    "answer": "0.71"
  },
  {
    "id": 22,
    "qCode": "M2008-III6",
    "type": "short",
    "part": 3,
    "text": "Cho đa giác đều $A_1A_2\\ldots A_{36}$ nội tiếp đường tròn $(O;2)$. Chọn ngẫu nhiên đồng thời ba đỉnh trong 36 đỉnh của đa giác. Biết xác suất để ba đỉnh được chọn là ba đỉnh của một tam giác vuông có diện tích bằng một số nguyên là $\\dfrac{a}{b}$, với $a,b\\in\\mathbb{N}^*$ và $\\dfrac{a}{b}$ là phân số tối giản. Tính $a+b$.",
    "answer": "604"
  }
];
  Object.assign(SOLUTIONS, {
  "M2008-I1": {
    "topic": "Góc giữa đường thẳng và mặt phẳng",
    "sol": "Vì $SA\\perp(ABCD)$ nên $AC$ là hình chiếu vuông góc của $SC$ lên $(ABCD)$. Do đó góc giữa $SC$ và $(ABCD)$ là $\\widehat{SCA}$. Đáp án <b>D</b>."
  },
  "M2008-I2": {
    "topic": "Cấp số cộng",
    "sol": "$u_{12}=u_1+11d=5+11\\cdot3=38$. Đáp án <b>B</b>."
  },
  "M2008-I3": {
    "topic": "Thống kê ghép nhóm",
    "sol": "Khoảng biến thiên $R=$ đầu mút trên lớn nhất $-$ đầu mút dưới nhỏ nhất $=75-0=75$. Đáp án <b>B</b>."
  },
  "M2008-I4": {
    "topic": "Nguyên hàm",
    "sol": "Nguyên hàm có tính chất tuyến tính: $\\int[f(x)+2g(x)]dx=\\int f(x)dx+2\\int g(x)dx$. Phương án B sai dấu, còn C và D sai vì không có quy tắc nguyên hàm của tích hay của bình phương. Đáp án <b>A</b>."
  },
  "M2008-I5": {
    "topic": "Đạo hàm hàm mũ",
    "sol": "$(e^{u})'=u'e^{u}$ nên $y'=(3x-2)'e^{3x-2}=3e^{3x-2}$. Đáp án <b>C</b>."
  },
  "M2008-I6": {
    "topic": "Quy tắc hình hộp",
    "sol": "Trong hình hộp, $\\overrightarrow{A'A}=\\overrightarrow{C'C}$ và $\\overrightarrow{A'B'}+\\overrightarrow{A'D'}=\\overrightarrow{A'C'}$ (quy tắc hình bình hành). Suy ra tổng đã cho bằng $\\overrightarrow{A'C'}+\\overrightarrow{C'C}=\\overrightarrow{A'C}$. Đáp án <b>B</b>."
  },
  "M2008-I7": {
    "topic": "Cực trị hàm phân thức",
    "sol": "$y'=\\frac{x^2+2x}{(x+1)^2}=0\\Leftrightarrow x=0$ hoặc $x=-2$. Hai điểm cực trị là $(0;3)$ và $(-2;-1)$. Hệ số góc của đường thẳng đi qua hai điểm này là $\\frac{3-(-1)}{0-(-2)}=2$, nên phương trình là $y=2x+3$. Đáp án <b>A</b>."
  },
  "M2008-I8": {
    "topic": "Tính đơn điệu từ bảng biến thiên",
    "sol": "Từ bảng biến thiên, $y'<0$ trên khoảng $(-2;1)$ nên hàm số nghịch biến trên $(-2;1)$. Đáp án <b>C</b>."
  },
  "M2008-I9": {
    "topic": "Bất phương trình logarit",
    "sol": "Điều kiện $x>2$. $\\log_3(x-2)<2\\Leftrightarrow x-2<3^2=9\\Leftrightarrow x<11$. Kết hợp điều kiện được $(2;11)$. Đáp án <b>A</b>."
  },
  "M2008-I10": {
    "topic": "Tọa độ vectơ trong Oxyz",
    "sol": "$\\vec{a}+\\vec{b}=(2+1;\\,-1+3;\\,4+(-2))=(3;2;2)$. Đáp án <b>D</b>."
  },
  "M2008-I11": {
    "topic": "Tiệm cận",
    "sol": "Mẫu bằng $0$ tại $x=4$ còn tử khác $0$ ($3\\cdot4+2=14$), nên tiệm cận đứng là $x=4$. Đáp án <b>D</b>."
  },
  "M2008-I12": {
    "topic": "Nguyên hàm",
    "sol": "$\\int\\cos x\\,dx=\\sin x+C$. Đáp án <b>C</b>."
  },
  "M2008-II1": {
    "topic": "Ứng dụng đạo hàm: lợi nhuận và thuế",
    "sol": "Doanh thu $=x\\cdot p(x)=140x-0{,}01x^3$. Lợi nhuận sau thuế $f(x)=(108-t)x-0{,}01x^3-60$.<br>a) <b>Đúng</b>: với $t=0$, $x=20$: $20\\cdot(140-4)-60-32\\cdot20=2720-700=2020$.<br>b) <b>Sai</b>: $f(x)=108x-0{,}01x^3-60$, $f'(x)=108-0{,}03x^2=0\\Rightarrow x=60$, lợi nhuận lớn nhất $=6480-2160-60=4260$ (không phải 4320).<br>c) <b>Đúng</b>: với $t=33$, $f(x)=75x-0{,}01x^3-60$, $f'(x)=0\\Rightarrow x=50$ và $f(50)=3750-1250-60=2440$.<br>d) <b>Sai</b>: sản lượng tối ưu $x=\\sqrt{\\frac{108-t}{0{,}03}}\\le60$ (thuộc $(0;70]$), tiền thuế $T(t)=t\\sqrt{\\frac{108-t}{0{,}03}}$. $T^2=\\frac{t^2(108-t)}{0{,}03}$ đạt lớn nhất tại $t=72$, khi đó $T=72\\sqrt{1200}\\approx2494$ (không phải 2600)."
  },
  "M2008-II2": {
    "topic": "Tọa độ không gian (hình hộp)",
    "sol": "a) <b>Đúng</b>: $\\overrightarrow{AB}=(-2-0;\\,2+2;\\,-1+2)=(-2;4;1)$.<br>b) <b>Sai</b>: $\\overrightarrow{AD}=\\overrightarrow{BC}=(0;-2;4)$ nên $D(0;-4;2)$.<br>c) <b>Đúng</b>: $\\overrightarrow{AA'}=(4;6;0)$, $M(2;1;-2)$, $C'=C+\\overrightarrow{AA'}=(2;6;3)$. Khi đó $\\overrightarrow{MB}=(-4;1;1)$, $\\overrightarrow{MC'}=(0;5;5)$ và $\\cos=\\frac{10}{3\\sqrt2\\cdot5\\sqrt2}=\\frac13$.<br>d) <b>Đúng</b>: gọi $G$ là trọng tâm tam giác $ABC$, $G\\left(-\\frac43;0;0\\right)\\in Ox$; $N$ là trung điểm $BC'$, $N(0;4;1)$. Khi đó $Q=6KG+6KN\\ge6GN$ (dấu bằng khi $K\\equiv G$), mà $GN=\\frac{13}{3}$ nên $Q_{\\min}=26$."
  },
  "M2008-II3": {
    "topic": "Khảo sát hàm số phân thức",
    "sol": "a) <b>Đúng</b>: $y=0\\Leftrightarrow x=3$; $x=0\\Rightarrow y=-6$.<br>b) <b>Sai</b>: $y'=\\frac{8}{(x+1)^2}>0$ nên hàm số đồng biến trên $[0;3]$ và $\\min=y(0)=-6$ (không phải 0).<br>c) <b>Đúng</b>: tập xác định $\\mathbb{R}\\setminus\\{-1\\}$.<br>d) <b>Sai</b>: $y'=\\frac{2(x+1)-(2x-6)}{(x+1)^2}=\\frac{8}{(x+1)^2}$, không phải $\\frac{-8}{(x+1)^2}$."
  },
  "M2008-II4": {
    "topic": "Ứng dụng nguyên hàm, đạo hàm trong thực tế",
    "sol": "Từ $P'(t)=at+bt^2$ suy ra $P(t)=500+\\frac a2t^2+\\frac b3t^3$. Từ $P(1)=517$ và $P(4)=868$: $\\frac a2+\\frac b3=17$ và $8a+\\frac{64b}{3}=368$, giải được $a=30$, $b=6$. Vậy $P(t)=500+15t^2+2t^3$.<br>a) <b>Sai</b>: $a=30$, $b=6$ (15 và 2 là hệ số của $P(t)$).<br>b) <b>Sai</b>: $P(8)=500+15\\cdot64+2\\cdot512=2484$.<br>c) <b>Đúng</b>: $P(11)=4977<5000<P(12)=6116$ và $P$ đồng biến nên thời điểm đầu tiên vượt 5000 thuộc $(11;12)$.<br>d) <b>Đúng</b>: $Q(u)=600+\\int_0^u60e^{0{,}5s}ds=480+120e^{0{,}5u}$. Hai quần thể bằng nhau khi $P(t)=Q(t-4)$. Tại $t=11$: $P=4977>Q(7)\\approx4454$; tại $t=12$: $P=6116<Q(8)\\approx7032$. Do đó thời điểm đầu tiên thuộc $(11;12)$ (khoảng $11{,}46$)."
  },
  "M2008-III1": {
    "topic": "Vectơ và chuyển động thẳng đều",
    "sol": "Máy bay chuyển động thẳng đều, từ $A$ đến $B$ mất 40 phút và từ $B$ đến $C$ mất 20 phút nên $\\overrightarrow{BC}=\\frac12\\overrightarrow{AB}$, suy ra $\\overrightarrow{AC}=\\frac32\\overrightarrow{AB}$. Do đó $\\overrightarrow{AB}=\\frac23\\overrightarrow{AC}=\\frac23(1500;900;210)=(1000;600;140)$ và $B(1350;720;152)$. Vậy $S=1350+2\\cdot720-5\\cdot152=2030$."
  },
  "M2008-III2": {
    "topic": "Thể tích khối tứ diện (cực trị)",
    "sol": "Tam giác đều $ABC$ cạnh $60$ có $OA\\'=r=10\\sqrt3$. Đặt $OM=ON=OP=x$ $(0<x<r)$. Tam giác $MNP$ đều cạnh $x\\sqrt3$, tâm $O$, diện tích $\\frac{3\\sqrt3}{4}x^2$. Khoảng cách từ $A\\'$ đến $NP$ là $r-\\frac x2$ nên $SN^2=A\\'N^2=x^2-rx+r^2$. Khi gập, $S$ nằm trên đường thẳng qua $O$ vuông góc với $(MNP)$ nên chiều cao $SO=\\sqrt{SN^2-x^2}=\\sqrt{r(r-x)}$. Thể tích $V=\\frac{\\sqrt3}{4}x^2\\sqrt{r(r-x)}$. Khảo sát $x^4(r-x)$ được lớn nhất tại $x=\\frac{4r}{5}=8\\sqrt3$, khi đó $V_{\\max}=\\frac{1440}{\\sqrt5}\\approx644$ (cm³)."
  },
  "M2008-III3": {
    "topic": "Khoảng cách giữa hai đường thẳng chéo nhau",
    "sol": "Vì $AM\\perp(A'B'C')$ nên $AM\\perp B'C'$, mà $BC\\parallel B'C'$ nên $AM\\perp BC$. Chọn hệ tọa độ: $M(0;0;0)$ là gốc, $B'C'$ nằm trên trục $x$, $(A'B'C')$ là mặt phẳng $Oxy$, $A(0;0;h)$, $B'(-m;0;0)$, $C'(m;0;0)$, $A'(p;q;0)$ với $p^2+q^2=A'M^2=24$. Khi đó $\\overrightarrow{AA'}=(p;q;-h)$, các điểm $B=B'-\\overrightarrow{AA'}$ và $C=C'-\\overrightarrow{AA'}$ cùng có tung độ $-q$ và cao độ $h$, nên $BC$ nằm trên đường thẳng $y=-q$, $z=h$. Do đó khoảng cách giữa $AM$ (trục $z$) và $BC$ bằng $|q|$. Dùng các điều kiện $d(A,BB')=2\\sqrt2$, $d(A,CC')=4$, $d(C,BB')=2\\sqrt6$ giải ra $m=h=2\\sqrt2$, $p=-2\\sqrt2$, $q=-4$. Vậy khoảng cách bằng $4$."
  },
  "M2008-III4": {
    "topic": "Quy hoạch tuyến tính nguyên",
    "sol": "Gọi $x$, $y$ là số hộp loại $X$, $Y$ (số nguyên không âm) với $4x+y\\ge16$, $3x+2y\\ge30$, $x+y\\ge11$ và chi phí $T=250x+140y$ (nghìn đồng). Nghiệm thực nhỏ nhất ở $(0{,}4;14{,}4)$ cho $2116$ nhưng số hộp phải là số nguyên. Xét các điểm nguyên gần biên: $(0;16)\\to2240$, $(1;14)\\to2210$, $(2;12)\\to2180$, $(3;11)\\to2290$, $(4;9)\\to2260$. Chi phí nhỏ nhất là $2180$ nghìn đồng tại $x=2$, $y=12$."
  },
  "M2008-III5": {
    "topic": "Xác suất (thắng trước 4 séc)",
    "sol": "Tuân thắng chung cuộc khi thắng đủ 4 séc trước Minh. Nếu Tuân thua $k$ séc ($k=0,1,2,3$) thì xác suất là $C_{3+k}^{k}\\cdot0{,}6^4\\cdot0{,}4^k$ (séc cuối cùng là séc Tuân thắng). Tổng: $0{,}6^4\\left(1+4\\cdot0{,}4+10\\cdot0{,}4^2+20\\cdot0{,}4^3\\right)=0{,}1296\\cdot5{,}48\\approx0{,}7102$. Làm tròn được $0{,}71$."
  },
  "M2008-III6": {
    "topic": "Xác suất (đa giác đều nội tiếp)",
    "sol": "Số cách chọn 3 đỉnh là $C_{36}^3=7140$. Tam giác vuông nội tiếp có cạnh huyền là đường kính; có $18$ đường kính. Với đường kính $A_iA_{i+18}$ và đỉnh thứ ba cách $A_i$ là $j$ cung nhỏ ($j=1,\\dots,17$ về mỗi phía, mỗi cung ứng với $10^\\circ$), hai cạnh góc vuông là $4\\sin5^\\circ j$ và $4\\cos5^\\circ j$ nên diện tích $S=4\\sin(10^\\circ j)$. $S$ nguyên chỉ khi $j=3,9,15$ (ứng với $S=2,4,2$). Mỗi đường kính có $3\\cdot2=6$ đỉnh thứ ba thỏa mãn nên có $18\\cdot6=108$ tam giác. Xác suất $=\\frac{108}{7140}=\\frac{9}{595}$, suy ra $a+b=9+595=604$."
  }
});
})();
