const MENU_DATA = [
  {
    category: "باور فروتيلا",
    items: [
       { name: "عصير أفوكادو بيور", prices: [{ size: "L", price: 130 }, { size: "لتر", price: 250 }] },
      { name: "أفوكادو كاجو أو بندق أو لوز", prices: [{ size: "L", price: 160 }, { size: "لتر", price: 310 }] },
      { name: "أفوكادو مكسرات مشكلة", prices: [{ size: "L", price: 160 }, { size: "لتر", price: 300 }] },
      { name: "سوبر أفوكادو فروتيلا", prices: [{ size: "L", price: 140 }, { size: "لتر", price: 270 }] },
      { name: "أناناس باور الملكي", prices: [{ size: "L", price: 140 }, { size: "لتر", price: 270 }] },
      { name: "مشروب فياجرا طبيعي", prices: [{ size: "L", price: 85 }, { size: "لتر", price: 165 }] },
      { name: "سوبر فياجرا فروتيلا", prices: [{ size: "L", price: 140 }, { size: "لتر", price: 270 }] },
      { name: "أفوكادو بالكيوي", prices: [{ size: "L", price: 150 }, { size: "لتر", price: 280 }] },
      { name: "أفوكادو بالمانجو", prices: [{ size: "L", price: 130 }, { size: "لتر", price: 245 }] },
      { name: "أفوكادو بالبلح والحليب", prices: [{ size: "L", price: 130 }, { size: "لتر", price: 245 }] },
      { name: "أفوكادو بالزبادي والعسل", prices: [{ size: "L", price: 140 }, { size: "لتر", price: 250 }] },
      { name: "أفوكادو عسل", prices: [{ size: "L", price: 125 }] },
      { name: "أفوكادو فواكه قطع", prices: [{ size: "L", price: 150 }, { size: "لتر", price: 250 }] },
      { name: "بلح جرجير عسل طاقة", prices: [{ size: "L", price: 85 }, { size: "لتر", price: 160 }] },
      { name: "باور فروتيلا رويال الحصري", prices: [{ size: "L", price: 175 }, { size: "لتر", price: 340 }] }
    ]
  },
  {
    category: "عصائر فريش",
    items: [
      { name: "عصير برتقال فريش", prices: [{ size: "L", price: 50 }, { size: "لتر", price: 100 }, { size: "4 لتر", price: 400 }] },
      { name: "عصير فراولة طبيعي", prices: [{ size: "L", price: 60 }, { size: "لتر", price: 110 }, { size: "4 لتر", price: 400 }] },
      { name: "عصير جوافة بيور", prices: [{ size: "L", price: 55 }, { size: "لتر", price: 100 }, { size: "4 لتر", price: 350 }] },
      { name: "جوافة باللبن الطبيعي", prices: [{ size: "L", price: 65 }, { size: "لتر", price: 115 }] },
      { name: "عصير ليمون فريش", prices: [{ size: "L", price: 55 }, { size: "لتر", price: 95 }] },
      { name: "ليمون نعناع مثلج", prices: [{ size: "L", price: 60 }, { size: "لتر", price: 105 }] },
      { name: "ليمون باللبن", prices: [{ size: "L", price: 70 }, { size: "لتر", price: 125 }] },
      { name: "عصير بطيخ أحمر", prices: [{ size: "L", price: 60 }, { size: "لتر", price: 105 }] },
      { name: "بطيخ بالنعناع", prices: [{ size: "L", price: 65 }, { size: "لتر", price: 115 }] },
      { name: "بطيخ فراولة نعناع", prices: [{ size: "L", price: 70 }, { size: "لتر", price: 125 }] },
      { name: "بلح باللبن الطبيعي", prices: [{ size: "L", price: 65 }, { size: "لتر", price: 115 }] },
      { name: "موز باللبن", prices: [{ size: "L", price: 60 }, { size: "لتر", price: 110 }] },
      { name: "فراولة باللبن", prices: [{ size: "L", price: 70 }, { size: "لتر", price: 125 }] },
      { name: "عصير كانتالوب", prices: [{ size: "L", price: 55 }, { size: "لتر", price: 100 }] },
      { name: "عصير رمان فريش", prices: [{ size: "L", price: 70 }, { size: "لتر", price: 125 }] },
      { name: "عصير عنب موسمي", seasonal: true },
      { name: "عصير خوخ فريش", seasonal: true },
      { name: "عصير برقوق", seasonal: true },
      { name: "عصير كيوي طبيعي", seasonal: true },
      { name: "عصير تفاح فريش", seasonal: true },
      { name: "عصير أناناس طبيعي", seasonal: true },
      { name: "عصير تين شوكي", seasonal: true }
    ]
  },
  {
    category: "عالم المانجو",
    items: [
      { name: "مانجو فروتيلا سبيشال", prices: [{ size: "L", price: 70 }, { size: "لتر", price: 125 }, { size: "4 لتر", price: 480 }] },
      { name: "مانجو آيس كريم", prices: [{ size: "L", price: 95 }, { size: "لتر", price: 195 }] },
      { name: "مانجو موز عصير أو قطع", prices: [{ size: "L", price: 85 }, { size: "لتر", price: 170 }] },
      { name: "مانجو فراولة طبقات", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 150 }] },
      { name: "مانجو تفاح", prices: [{ size: "L", price: 95 }, { size: "لتر", price: 175 }] },
      { name: "مانجو أناناس", prices: [{ size: "L", price: 105 }, { size: "لتر", price: 200 }] },
      { name: "مانجو كيوي", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 195 }] },
      { name: "مانجو بطيخ", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 150 }] },
      { name: "كوب مانجو قطع فريش", prices: [{ size: "L", price: 65 }, { size: "لتر", price: 120 }] },
      { name: "مانجو جرجير", prices: [{ size: "L", price: 75 }, { size: "لتر", price: 145 }] },
      { name: "مانجو باللبن", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 150 }] },
      { name: "مانجو حب رمان", seasonal: true },
      { name: "مانجو زبادي مكسرات", prices: [{ size: "L", price: 150 }] }
    ]
  },
  {
    category: "عصائر شرقية",
    items: [
      { name: "قصب طبيعي صافي", prices: [{ size: "L", price: 30 }, { size: "لتر", price: 60 }, { size: "4 لتر", price: 220 }] },
      { name: "قصب باللبن", prices: [{ size: "L", price: 40 }, { size: "لتر", price: 80 }, { size: "4 لتر", price: 300 }] },
      { name: "قصب بالبرتقال", prices: [{ size: "L", price: 40 }, { size: "لتر", price: 80 }, { size: "4 لتر", price: 300 }] },
      { name: "قصب بالزنجبيل", prices: [{ size: "L", price: 50 }, { size: "لتر", price: 105 }] },
      { name: "قصب بالأناناس", prices: [{ size: "L", price: 50 }, { size: "لتر", price: 105 }] },
      { name: "قصب بالسوبيا", prices: [{ size: "L", price: 40 }, { size: "لتر", price: 80 }, { size: "4 لتر", price: 300 }] },
      { name: "قصب بالليمون", prices: [{ size: "L", price: 40 }, { size: "لتر", price: 80 }] },
      { name: "قصب بالجزر", prices: [{ size: "L", price: 50 }, { size: "لتر", price: 95 }] },
      { name: "قصب فانيليا", prices: [{ size: "L", price: 60 }] },
      { name: "تمر هندي طبيعي", prices: [{ size: "L", price: 40 }, { size: "لتر", price: 80 }, { size: "4 لتر", price: 300 }] },
      { name: "عناب أسواني مبرد", prices: [{ size: "L", price: 45 }, { size: "لتر", price: 100 }, { size: "4 لتر", price: 310 }] },
      { name: "خروب طبيعي مثلج", prices: [{ size: "L", price: 45 }, { size: "لتر", price: 100 }, { size: "4 لتر", price: 310 }] },
      { name: "عصير دوم طبيعي", prices: [{ size: "L", price: 45 }, { size: "لتر", price: 90 }] },
      { name: "دوم باللبن", prices: [{ size: "L", price: 60 }, { size: "لتر", price: 110 }] },
      { name: "مشروب جوز الهند التراثي", prices: [{ size: "L", price: 50 }, { size: "لتر", price: 90 }] }
    ]
  },
  {
    category: "عالم السوبيا",
    items: [
      { name: "سوبيا طبيعي كلاسيك", prices: [{ size: "L", price: 45 }, { size: "لتر", price: 90 }, { size: "4 لتر", price: 375 }] },
      { name: "سوبيا مانجو", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 160 }] },
      { name: "سوبيا بالموز", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 160 }] },
      { name: "سوبيا موكا", prices: [{ size: "L", price: 85 }, { size: "لتر", price: 170 }] },
      { name: "سوبيا فراولة", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 160 }] },
      { name: "سوبيا لوتس", prices: [{ size: "L", price: 95 }, { size: "لتر", price: 175 }] },
      { name: "سوبيا بيستاشيو رويال", prices: [{ size: "L", price: 110 }, { size: "لتر", price: 210 }] },
      { name: "سوبيا نوتيلا", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 200 }] },
      { name: "سوبيا فواكه قطع", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 200 }] }
    ]
  },
  {
    category: "عالم الطاقة",
    items: [
      { name: "بنجر بالبرتقال", prices: [{ size: "L", price: 75 }, { size: "لتر", price: 150 }] },
      { name: "بنجر بالرمان", prices: [{ size: "L", price: 85 }, { size: "لتر", price: 175 }] },
      { name: "بنجر بالفراولة", prices: [{ size: "L", price: 75 }, { size: "لتر", price: 150 }] },
      { name: "جرجير باللبن والعسل", prices: [{ size: "L", price: 60 }, { size: "لتر", price: 105 }] },
      { name: "كيوي بالبرتقال", prices: [{ size: "L", price: 125 }, { size: "لتر", price: 240 }] },
      { name: "كيوي بالأناناس", prices: [{ size: "L", price: 125 }, { size: "لتر", price: 240 }] },
      { name: "أناناس بالبرتقال", prices: [{ size: "L", price: 125 }, { size: "لتر", price: 240 }] },
      { name: "برتقال بالزنجبيل الفريش", prices: [{ size: "L", price: 90 }, { size: "لتر", price: 175 }] },
      { name: "ليمون بالزنجبيل", prices: [{ size: "L", price: 90 }, { size: "لتر", price: 175 }] },
      { name: "سوبر فيتامين سي", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 185 }] }
    ]
  },
  {
    category: "ميكسات فروتيلا",
    items: [
      { name: "ميكس بطوط", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 150 }] },
      { name: "ميكس فرافيرو", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 150 }] },
      { name: "ميكس سبونج بوب", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 150 }] },
      { name: "ميكس شيكو بانانا", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 150 }] },
      { name: "ميكس ميكي ماوس", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 150 }] },
      { name: "ميكس توم آند جيري", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 150 }] },
      { name: "ميكس أبو تريكة 22", prices: [{ size: "L", price: 95 }, { size: "لتر", price: 185 }] },
      { name: "ميكس صاروخ فروتيلا", prices: [{ size: "L", price: 95 }, { size: "لتر", price: 185 }] },
      { name: "ميكس فروتيلا الحصري", prices: [{ size: "L", price: 95 }, { size: "لتر", price: 185 }] },
      { name: "ميكس بينا كولادا", prices: [{ size: "L", price: 95 }, { size: "لتر", price: 185 }] },
      { name: "ميكس جوجل", prices: [{ size: "L", price: 95 }, { size: "لتر", price: 185 }] },
      { name: "ميكس فيتامين سي", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 155 }] },
      { name: "ميكس نص ضربة قطع", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 155 }] },
      { name: "ميكس الشيخ", prices: [{ size: "L", price: 85 }, { size: "لتر", price: 160 }] },
      { name: "ميكس فيفا", prices: [{ size: "L", price: 85 }, { size: "لتر", price: 160 }] }
    ]
  },
  {
    category: "عالم السموذي",
    items: [
      { name: "سموذي مانجو مثلج", prices: [{ price: 85 }] },
      { name: "سموذي فراولة فريش", prices: [{ price: 85 }] },
      { name: "سموذي بطيخ مبرد", prices: [{ price: 85 }] },
      { name: "سموذي توت أزرق رويال", prices: [{ price: 90 }] },
      { name: "سموذي توت أحمر", prices: [{ price: 90 }] },
      { name: "سموذي ليمون نعناع", prices: [{ price: 85 }] },
      { name: "سموذي كيوي طبيعي", prices: [{ price: 120 }] }
    ]
  },
  {
    category: "عالم الميلك شيك",
    items: [
      { name: "ميلك شيك فانيليا", prices: [{ size: "L", price: 95 }, { size: "لتر", price: 170 }] },
      { name: "ميلك شيك شوكولاتة", prices: [{ size: "L", price: 95 }, { size: "لتر", price: 170 }] },
      { name: "ميلك شيك مانجو", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 185 }] },
      { name: "ميلك شيك موكا", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 185 }] },
      { name: "ميلك شيك كراميل", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 185 }] },
      { name: "ميلك شيك أوريو", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 185 }] },
      { name: "ميلك شيك بوريو", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 185 }] },
      { name: "ميلك شيك توت أزرق", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 185 }] },
      { name: "ميلك شيك لوتس", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 185 }] },
      { name: "ميلك شيك ميكس بيري", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 185 }] },
      { name: "ميلك شيك توينكز", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 185 }] },
      { name: "ميلك شيك كيوي", prices: [{ size: "L", price: 115 }, { size: "لتر", price: 220 }] },
      { name: "ميلك شيك توت أحمر", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 185 }] },
      { name: "ميلك شيك نوتيلا", prices: [{ size: "L", price: 105 }, { size: "لتر", price: 190 }] },
      { name: "ميلك شيك بيستاشيو", prices: [{ size: "L", price: 110 }, { size: "لتر", price: 220 }] },
      { name: "ميلك شيك سيريلاك زمان", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 185 }] },
      { name: "ميلك شيك فراولة", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 185 }] }
    ]
  },
  {
    category: "عشاق الشوكولاتة",
    items: [
      { name: "مشروب أوريو كلاسيك", prices: [{ price: 110 }] },
      { name: "مشروب بوريو", prices: [{ price: 110 }] },
      { name: "مشروب جلاكسي حريري", prices: [{ price: 140 }] },
      { name: "مشروب توينكز", prices: [{ price: 110 }] },
      { name: "مشروب هوهوز", prices: [{ price: 110 }] },
      { name: "مشروب سنيكرز كراميل وفول", prices: [{ price: 140 }] },
      { name: "مشروب مارس بالكراميل", prices: [{ price: 140 }] },
      { name: "مشروب مالتيزرز المقرمش", prices: [{ price: 140 }] },
      { name: "مشروب تويكس أصابع", prices: [{ price: 140 }] },
      { name: "مشروب كادبوري ديري ميلك", prices: [{ price: 140 }] },
      { name: "مشروب كيت كات ويفر", prices: [{ price: 140 }] },
      { name: "مشروب فيريرو روشيه الملكي", prices: [{ price: 175 }] },
      { name: "مشروب كيندر بوينو", prices: [{ price: 175 }] },
      { name: "سوبر أوريو إكسترا", prices: [{ price: 165 }] },
      { name: "سوبر بوريو إكسترا", prices: [{ price: 165 }] },
      { name: "سوبر توينكز", prices: [{ price: 165 }] },
      { name: "سوبر هوهوز", prices: [{ price: 165 }] },
      { name: "التريبل شوكليت ميكس", prices: [{ price: 175 }] }
    ]
  },
  {
    category: "بوبا فروتيلا",
    items: [
      { name: "بوبا ميلك شيك بلو بيري", prices: [{ price: 130 }] },
      { name: "بوبا ميلك شيك كوفي", prices: [{ price: 130 }] },
      { name: "بوبا ميلك شيك ميكس بيري", prices: [{ price: 130 }] },
      { name: "بوبا ميلك شيك مانجو", prices: [{ price: 130 }] },
      { name: "بوبا ميلك شيك فراولة", prices: [{ price: 130 }] },
      { name: "بوبا موخيتو جيلي كولا", prices: [{ price: 115 }] },
      { name: "بوبا موخيتو باشون فروت", prices: [{ price: 115 }] },
      { name: "بوبا موخيتو ليمون نعناع", prices: [{ price: 115 }] },
      { name: "بوبا موخيتو بلو بيري", prices: [{ price: 115 }] },
      { name: "بوبا موخيتو تفاح أخضر", prices: [{ price: 115 }] }
    ]
  },
  {
    category: "عالم الموخيتو",
    items: [
      { name: "موخيتو بلو بيري", prices: [{ price: 90 }] },
      { name: "موخيتو توت أحمر", prices: [{ price: 90 }] },
      { name: "موخيتو فراولة", prices: [{ price: 90 }] },
      { name: "موخيتو تفاح أخضر", prices: [{ price: 90 }] },
      { name: "موخيتو ليمون نعناع كلاسيك", prices: [{ price: 90 }] },
      { name: "موخيتو جيلي كولا", prices: [{ price: 90 }] },
      { name: "موخيتو أناناس", prices: [{ price: 90 }] },
      { name: "موخيتو بول ميكس بيري", prices: [{ price: 130 }] }
    ]
  },
  {
    category: "عالم المكسرات والزبادي",
    items: [
      { name: "كاجو فانيليا أو شوكولاتة", prices: [{ price: 155 }] },
      { name: "بندق فانيليا أو شوكولاتة", prices: [{ price: 155 }] },
      { name: "لوز فانيليا أو شوكولاتة", prices: [{ price: 155 }] },
      { name: "سوداني فانيليا أو شوكولاتة", prices: [{ price: 115 }] },
      { name: "جوز هند فانيليا أو شوكولاتة", prices: [{ price: 105 }] },
      { name: "زبادي عسل نحل طبيعي", prices: [{ size: "L", price: 80 }, { size: "لتر", price: 165 }] },
      { name: "زبادي فراولة أو مانجو", prices: [{ size: "L", price: 95 }, { size: "لتر", price: 175 }] },
      { name: "زبادي فواكه مشكلة قطع", prices: [{ size: "L", price: 105 }, { size: "لتر", price: 200 }] },
      { name: "زبادي توت أحمر وأزرق", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 195 }] },
      { name: "زبادي بالكاجو الملكي", prices: [{ size: "L", price: 150 }, { size: "لتر", price: 290 }] },
      { name: "زبادي فواكه بالعسل", prices: [{ size: "L", price: 100 }, { size: "لتر", price: 190 }] }
    ]
  },
  {
    category: "دايت فروتيلا",
    items: [
      { name: "دايت الرشاقة", prices: [{ price: 105 }] },
      { name: "دايت فتنس رياضي", prices: [{ price: 105 }] },
      { name: "دايت راني فريش", prices: [{ price: 105 }] },
      { name: "دايت جرين الأخضر", prices: [{ price: 105 }] },
      { name: "دايت عود فرنساوي", prices: [{ price: 115 }] },
      { name: "دايت فروتيلا الأصلي", prices: [{ price: 115 }] },
      { name: "دايت جديد فروتيلا", prices: [{ price: 115 }] }
    ]
  },
  {
    category: "رضعات الغابة",
    items: [
      { name: "رضعة الأسد", prices: [{ price: 95 }] },
      { name: "رضعة القرد", prices: [{ price: 95 }] },
      { name: "رضعة الفيل", prices: [{ price: 95 }] },
      { name: "رضعة النمر", prices: [{ price: 95 }] },
      { name: "رضعة الحوت", prices: [{ price: 95 }] },
      { name: "رضعة الغزال", prices: [{ price: 95 }] },
      { name: "رضعة لبن العصفور", prices: [{ price: 95 }] }
    ]
  },
  {
    category: "فروت سالاد فروتيلا",
    items: [
      { name: "كأس كوكتيل فواكه", prices: [{ price: 70 }] },
      { name: "سوبر كوكتيل بالآيس كريم", prices: [{ price: 95 }] },
      { name: "سلطة فواكه فروتيلا (فروت سالاد)", prices: [{ price: 95 }] },
      { name: "فروت سالاد بالآيس كريم", prices: [{ price: 115 }] },
      { name: "قنبلة فروتيلا الكلاسيكية", prices: [{ price: 115 }] },
      { name: "سوبر قنبلة فروتيلا رويال", prices: [{ price: 160 }] },
      { name: "كوب كيوي قطع", seasonal: true },
      { name: "كوب بطيخ قطع مبرد", prices: [{ price: 70 }] },
      { name: "موز اسبيشال بالصوص والمكسرات", prices: [{ price: 140 }] },
      { name: "كوب فواكه مشكلة قطع", prices: [{ price: 105 }] },
      { name: "كوب أناناس قطع طبيعي", seasonal: true },
      { name: "كوب رمان حب فريش", seasonal: true }
    ]
  },
  {
    category: "عالم الآيس كريم",
    items: [
      { name: "بولة آيس كريم (أبولة)", prices: [{ price: 30 }] },
      { name: "2 بولة آيس كريم (2 أبولة)", prices: [{ price: 60 }] },
      { name: "3 بولة آيس كريم (3 أبولة)", prices: [{ price: 90 }] },
      { name: "فتة آيس كريم فروتيلا", prices: [{ price: 145 }] },
      { name: "آيس كريم أمريكي صنداي", prices: [{ price: 150 }] },
      { name: "كأس الديناصور العملاق", prices: [{ price: 155 }] },
      { name: "عرايسي آيس كريم الملكي", prices: [{ price: 155 }] }
    ]
  },
  {
    category: "الحلو من فروتيلا",
    items: [
      { name: "وافل نوتيلا بلجيكي", prices: [{ price: 105 }] },
      { name: "وافل لوتس مقرمش", prices: [{ price: 105 }] },
      { name: "وافل وايت شوكليت", prices: [{ price: 110 }] },
      { name: "وافل نوتيلا أو لوتس بالآيس كريم", prices: [{ price: 120 }] },
      { name: "وافل فواكه قطع وشوكولاتة", prices: [{ price: 140 }] },
      { name: "ميني بان كيك فروتيلا", prices: [{ size: "12 قطعة", price: 70 }, { size: "24 قطعة", price: 125 }] },
      { name: "مولتن كيك الشوكولاتة الذائبة", prices: [{ price: 100 }] },
      { name: "كيك ديسباسيتو البرازيلي", prices: [{ price: 100 }] },
      { name: "كب نوتيلا أو لوتس", prices: [{ price: 60 }] },
      { name: "قشطوطة نوتيلا فاخرة", prices: [{ price: 85 }] },
      { name: "قشطوطة لوتس", prices: [{ price: 95 }] },
      { name: "قشطوطة بيستاشيو ملكية", prices: [{ price: 125 }] },
      { name: "قشطوطة نوتيلا وأوريو", prices: [{ price: 105 }] },
      { name: "قشطوطة مكسرات محمصة", prices: [{ price: 125 }] },
      { name: "قشطوطة مانجو قطع", prices: [{ price: 105 }] },
      { name: "قشطوطة فواكه مشكلة", prices: [{ price: 105 }] },
      { name: "أرز باللبن سادة كلاسيك", prices: [{ price: 45 }] },
      { name: "أرز باللبن فرن محمر", prices: [{ price: 45 }] },
      { name: "طاجن أم علي بلدي بالسمن واللبن", prices: [{ price: 45 }] },
      { name: "أرز باللبن بالنوتيلا", prices: [{ price: 80 }] },
      { name: "أرز باللبن باللوتس", prices: [{ price: 80 }] },
      { name: "أرز باللبن بالمكسرات الفاخرة", prices: [{ price: 100 }] },
      { name: "أرز باللبن مانجو قطع", prices: [{ price: 95 }] }
    ]
  },
  {
    category: "كولد درينك",
    items: [
      { name: "آيس لاتيه مثلج", prices: [{ price: 115 }] },
      { name: "آيس بيستاشيو لاتيه رويال", prices: [{ price: 165 }] },
      { name: "آيس أمريكانو", prices: [{ size: "S", price: 80 }, { size: "M", price: 105 }] },
      { name: "آيس لوتس لاتيه", prices: [{ price: 150 }] },
      { name: "آيس سولتد كاراميل", prices: [{ price: 145 }] },
      { name: "آيس كاراميل لاتيه", prices: [{ price: 145 }] },
      { name: "آيس موكا شوكولاتة", prices: [{ price: 150 }] },
      { name: "آيس وايت موكا", prices: [{ price: 150 }] }
    ]
  },
  {
    category: "سوفت درينك",
    items: [
      { name: "ريد بول أصلي", prices: [{ price: 90 }] },
      { name: "ريد بول شوجر فري", prices: [{ price: 125 }] },
      { name: "ريد بول إسبريسو شوت", prices: [{ price: 150 }] },
      { name: "موخيتو ريد بول فراولة", prices: [{ price: 135 }] },
      { name: "موخيتو ريد بول خوخ", prices: [{ price: 135 }] },
      { name: "موخيتو ريد بول كيوي", prices: [{ price: 135 }] },
      { name: "موخيتو ريد بول بلو بيري", prices: [{ price: 135 }] }
    ]
  },
  {
    category: "العبوات العائلية",
    items: [
      { name: "عبوة قصب عائلية", prices: [{ size: "لتر", price: 60 }, { size: "4 لتر", price: 220 }] },
      { name: "عبوة قصب بالبرتقال عائلية", prices: [{ size: "لتر", price: 85 }, { size: "4 لتر", price: 315 }] },
      { name: "عبوة قصب بالسوبيا عائلية", prices: [{ size: "لتر", price: 85 }, { size: "4 لتر", price: 315 }] },
      { name: "عبوة قصب بالليمون عائلية", prices: [{ size: "لتر", price: 85 }, { size: "4 لتر", price: 315 }] },
      { name: "عبوة قصب بالآيس كريم عائلية", prices: [{ size: "لتر", price: 105 }] },
      { name: "عبوة سوبيا عائلية", prices: [{ size: "لتر", price: 90 }, { size: "4 لتر", price: 360 }] },
      { name: "عبوة سوبيا بالمانجو عائلية", prices: [{ size: "لتر", price: 140 }, { size: "4 لتر", price: 500 }] },
      { name: "عبوة سوبيا بالموز عائلية", prices: [{ size: "لتر", price: 120 }, { size: "4 لتر", price: 440 }] },
      { name: "عبوة تمر هندي عائلية", prices: [{ size: "لتر", price: 85 }, { size: "4 لتر", price: 310 }] },
      { name: "عبوة خروب عائلية", prices: [{ size: "لتر", price: 90 }, { size: "4 لتر", price: 315 }] },
      { name: "عبوة عناب عائلية", prices: [{ size: "لتر", price: 90 }, { size: "4 لتر", price: 315 }] },
      { name: "عبوة دوم عائلية", prices: [{ size: "لتر", price: 95 }, { size: "4 لتر", price: 350 }] },
      { name: "عبوة دوم باللبن عائلية", prices: [{ size: "لتر", price: 110 }, { size: "4 لتر", price: 380 }] },
      { name: "عبوة مانجو عائلية", prices: [{ size: "لتر", price: 125 }, { size: "4 لتر", price: 500 }] },
      { name: "عبوة جوافة عائلية", prices: [{ size: "لتر", price: 100 }, { size: "4 لتر", price: 360 }] },
      { name: "عبوة فراولة عائلية", prices: [{ size: "لتر", price: 110 }, { size: "4 لتر", price: 400 }] },
      { name: "عبوة برتقال عائلية", prices: [{ size: "لتر", price: 100 }, { size: "4 لتر", price: 400 }] },
      { name: "عبوة كيوي عائلية", prices: [{ size: "لتر", price: 210 }] },
      { name: "عبوة أفوكادو عائلية", prices: [{ size: "لتر", price: 260 }] },
      { name: "عبوة أناناس عائلية", prices: [{ size: "لتر", price: 250 }] },
      { name: "عبوة بلح باللبن عائلية", prices: [{ size: "لتر", price: 115 }, { size: "4 لتر", price: 440 }] },
      { name: "عبوة بطيخ عائلية", prices: [{ size: "لتر", price: 105 }, { size: "4 لتر", price: 380 }] },
      { name: "عبوة ليمون عائلية", prices: [{ size: "لتر", price: 95 }, { size: "4 لتر", price: 350 }] },
      { name: "عبوة ليمون نعناع عائلية", prices: [{ size: "لتر", price: 105 }, { size: "4 لتر", price: 360 }] },
      { name: "عبوة موز باللبن عائلية", prices: [{ size: "لتر", price: 110 }, { size: "4 لتر", price: 400 }] },
      { name: "عبوة رمان عائلية", prices: [{ size: "لتر", price: 180 }] },
      { name: "عبوة تين شوكي عائلية", prices: [{ size: "لتر", price: 95 }, { size: "4 لتر", price: 350 }] },
      { name: "عبوة برقوق عائلية", prices: [{ size: "لتر", price: 130 }] },
      { name: "عبوة عنب عائلية", prices: [{ size: "لتر", price: 130 }] },
      { name: "عبوة فيتامين سي عائلية", prices: [{ size: "لتر", price: 150 }] },
      { name: "عبوة ميكس خلاط عائلية", prices: [{ size: "لتر", price: 150 }] },
      { name: "عبوة نص ضربة عائلية", prices: [{ size: "لتر", price: 150 }] }
    ]
  },
  {
    category: "الإضافات",
    items: [
      { name: "إضافة سيرب كراميل", prices: [{ price: 35 }] },
      { name: "إضافة سيرب فانيليا", prices: [{ price: 35 }] },
      { name: "إضافة سيرب بندق", prices: [{ price: 35 }] },
      { name: "إضافة وايت كريم فاخر", prices: [{ price: 40 }] },
      { name: "مكسرات فاخرة (كاجو ولوز وبندق)", prices: [{ price: 50 }] },
      { name: "إضافة نوتيلا أصلية", prices: [{ price: 40 }] },
      { name: "قشطة بلدي طبيعية", prices: [{ price: 40 }] },
      { name: "عسل نحل طبيعي", prices: [{ price: 15 }] },
      { name: "حبيبات بوبا Boba Pearls", prices: [{ price: 40 }] }
    ]
  }
];

const tabsEl = document.getElementById("categoryTabs");
const containerEl = document.getElementById("menuContainer");

let activeCategory = "الكل";

function renderTabs() {
  const categories = ["الكل", ...MENU_DATA.map((section) => section.category)];
  tabsEl.innerHTML = "";

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat-tab" + (cat === activeCategory ? " active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderTabs();
      renderMenu();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    tabsEl.appendChild(btn);
  });
}

function renderMenu() {
  const sectionsToShow =
    activeCategory === "الكل"
      ? MENU_DATA
      : MENU_DATA.filter((section) => section.category === activeCategory);

  containerEl.innerHTML = "";

  sectionsToShow.forEach((section) => {
    const sectionEl = document.createElement("section");
    sectionEl.className = "menu-section";

    const headerEl = document.createElement("div");
    headerEl.className = "section-header";

    const titleEl = document.createElement("h2");
    titleEl.className = "section-title";
    titleEl.textContent = section.category;

    const countEl = document.createElement("span");
    countEl.className = "section-count";
    countEl.textContent = `${section.items.length} صنف`;

    headerEl.append(titleEl, countEl);
    sectionEl.appendChild(headerEl);

    const listEl = document.createElement("ul");
    listEl.className = "items-list";

    section.items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "item-row";

      const infoEl = document.createElement("div");
      infoEl.className = "item-info";

      const nameEl = document.createElement("div");
      nameEl.className = "item-name";
      nameEl.textContent = item.name;
      infoEl.appendChild(nameEl);

      const pricesEl = document.createElement("div");
      pricesEl.className = "item-prices";

      if (item.seasonal) {
        const badge = document.createElement("span");
        badge.className = "seasonal-badge";
        badge.textContent = "حسب الموسم";
        pricesEl.appendChild(badge);
      } else {
        item.prices.forEach((entry) => {
          const chip = document.createElement("span");
          chip.className = "price-chip";

          if (entry.size) {
            const sizeSpan = document.createElement("span");
            sizeSpan.className = "price-size";
            sizeSpan.textContent = `${entry.size}:`;
            chip.appendChild(sizeSpan);
          }

          const valSpan = document.createElement("span");
          valSpan.className = "price-value";
          valSpan.textContent = `${entry.price} ج`;
          chip.appendChild(valSpan);

          pricesEl.appendChild(chip);
        });
      }

      li.append(infoEl, pricesEl);
      listEl.appendChild(li);
    });

    sectionEl.appendChild(listEl);
    containerEl.appendChild(sectionEl);
  });
}

renderTabs();
renderMenu();
