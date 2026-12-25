/* بيانات مطعم النخلة — أسعار بالقروش (1 جنيه = 100 قرش) */
window.SITE = {
  key: 'restaurant',
  mode: 'shop',
  name: 'مطعم النخلة',
  tagline: 'أكل بيتي ومشاوي على أصوله',
  mark: 'ن',
  currency: 'ج.م',
  prefix: 'NKL',
  deliveryFee: 2000,
  freeDeliveryOver: 25000
};

window.DATA = {
  categories: [
    { id: 'breakfast', name: 'فطار' },
    { id: 'grill', name: 'مشاوي' },
    { id: 'home', name: 'أكل بيتي' },
    { id: 'drinks', name: 'مشروبات' },
    { id: 'sweets', name: 'حلويات' }
  ],
  items: [
    { id: 'r01', cat: 'breakfast', name: 'فول مدمس', desc: 'فول بلدي بزيت حار وليمون، مع عيش بلدي', price: 2500, emoji: '🫘', unit: 'طبق' },
    { id: 'r02', cat: 'breakfast', name: 'طعمية', desc: '4 قطع طعمية مقرمشة على الطلب', price: 2000, emoji: '🧆', unit: '4 قطع' },
    { id: 'r03', cat: 'breakfast', name: 'شكشوكة', desc: 'بيض بصوص طماطم وفلفل، مع عيش', price: 4500, emoji: '🍳', unit: 'طبق' },
    { id: 'r04', cat: 'breakfast', name: 'بيض بالبسطرمة', desc: 'بيض مقلي بالبسطرمة والسمنة', price: 5500, emoji: '🥚', unit: 'طبق' },
    { id: 'r05', cat: 'breakfast', name: 'جبنة بالطماطم', desc: 'جبنة بيضاء بقطع طماطم وزيتون', price: 4000, emoji: '🧀', unit: 'طبق' },

    { id: 'r06', cat: 'grill', name: 'كفتة مشوية', desc: 'كفتة لحمة مفرومة على الفحم، مع أرز أو عيش', price: 12000, emoji: '🍢', unit: 'ربع كيلو' },
    { id: 'r07', cat: 'grill', name: 'شيش طاووق', desc: 'صدور فراخ متبلة على الفحم، مع صوص تومية', price: 13000, emoji: '🍗', unit: 'سيخ كبير' },
    { id: 'r08', cat: 'grill', name: 'ريش ضاني', desc: 'ريش ضاني مشوية، مع سلطة وخبز', price: 22000, emoji: '🥩', unit: '4 قطع' },
    { id: 'r09', cat: 'grill', name: 'فراخ مشوية نصف', desc: 'نص فرخة مشوية بالتوابل، مع أرز', price: 15000, emoji: '🍗', unit: 'نص فرخة' },
    { id: 'r10', cat: 'grill', name: 'حمام محشي', desc: 'حمام بلدي محشي أرز بالكبد', price: 18000, emoji: '🕊️', unit: 'واحدة' },

    { id: 'r11', cat: 'home', name: 'ملوخية بالفراخ', desc: 'ملوخية خضرا بالفراخ، مع أرز أبيض', price: 9500, emoji: '🥬', unit: 'طبق' },
    { id: 'r12', cat: 'home', name: 'كشري', desc: 'أرز وعدس ومكرونة بصوص طماطم وشطة', price: 4500, emoji: '🍛', unit: 'طبق' },
    { id: 'r13', cat: 'home', name: 'محشي ورق عنب', desc: 'ورق عنب محشي أرز، مع حمام أو فراخ', price: 8500, emoji: '🍃', unit: 'طبق' },
    { id: 'r14', cat: 'home', name: 'بامية باللحمة', desc: 'بامية بلدي باللحمة الضاني', price: 11000, emoji: '🍲', unit: 'طبق' },
    { id: 'r15', cat: 'home', name: 'مسقعة', desc: 'باذنجان وطماطم وفلفل بالصلصة', price: 6000, emoji: '🍆', unit: 'طبق' },
    { id: 'r16', cat: 'home', name: 'رز معمر', desc: 'رز باللبن واللحمة في الفرن', price: 7500, emoji: '🍚', unit: 'طبق' },

    { id: 'r17', cat: 'drinks', name: 'شاي', desc: 'شاي مصري ثقيل أو خفيف زي ما تحب', price: 1000, emoji: '🫖', unit: 'كوباية' },
    { id: 'r18', cat: 'drinks', name: 'قهوة تركي', desc: 'قهوة تركي على الرملة', price: 1800, emoji: '☕', unit: 'فنجان' },
    { id: 'r19', cat: 'drinks', name: 'عصير مانجا', desc: 'مانجا طبيعية باللبن', price: 3500, emoji: '🥭', unit: 'كوباية' },
    { id: 'r20', cat: 'drinks', name: 'ليمون بالنعناع', desc: 'عصير ليمون فريش بالنعناع', price: 3000, emoji: '🍋', unit: 'كوباية' },
    { id: 'r21', cat: 'drinks', name: 'مياه معدنية', desc: 'مياه معدنية 600 مل', price: 800, emoji: '💧', unit: 'زجاجة' },

    { id: 'r22', cat: 'sweets', name: 'أم علي', desc: 'أم علي باللبن والمكسرات', price: 5500, emoji: '🍮', unit: 'طبق' },
    { id: 'r23', cat: 'sweets', name: 'رز بلبن', desc: 'رز بلبن بارد بالقرفة', price: 3500, emoji: '🍚', unit: 'طبق' },
    { id: 'r24', cat: 'sweets', name: 'كنافة بالمانجا', desc: 'كنافة بالمانجا والقشطة', price: 6500, emoji: '🍰', unit: 'قطعة' }
  ]
};
