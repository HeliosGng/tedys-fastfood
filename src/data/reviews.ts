import { ReviewItem } from '../types';

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Maximilian Zabel',
    role: '3 reviews · 7 photos',
    rating: 5,
    dateEn: '4 months ago',
    dateSq: '4 muaj më parë',
    foodType: 'service',
    textEn: 'A very pleasant atmosphere and super friendly, attentive, and efficient service. We especially appreciated how easily and understandingly our special dietary needs, such as food intolerances, were accommodated. We felt completely at ease and will gladly return!',
    textSq: 'Atmosferë shumë e këndshme dhe shërbim tepër miqësor, i vëmendshëm dhe efikas. Vlerësuam veçanërisht sa lehtë dhe me mirëkuptim u përshtatën për nevojat tona të veçanta ushqimore. U ndjemë krejtësisht rehat dhe do të kthehemi me kënaqësi!',
    likes: 8
  },
  {
    id: 'rev-2',
    author: 'The Honest Local Guide',
    role: 'Local Guide · 203 reviews · 8,465 photos',
    rating: 5,
    dateEn: '2 years ago',
    dateSq: '2 vite më parë',
    foodType: 'grill',
    textEn: 'Amazing bbq food in Tirana. Grilled chicken was juicy, pita and salad were great too.',
    textSq: 'Ushqim fantastik zgare në Tiranë. Pula e pjekur ishte e lëngshme, pita dhe sallata ishin të shkëlqyera gjithashtu.',
    likes: 14
  },
  {
    id: 'rev-3',
    author: 'W Robertson',
    role: 'Local Guide · 464 reviews · 461 photos',
    rating: 5,
    dateEn: 'Edited 3 years ago',
    dateSq: 'Redaktuar 3 vite më parë',
    foodType: 'pizza',
    textEn: 'Very good service and food. Went with plenty of friends and enjoyed the food. Inexpensive and tasty. Good pizza!.. Recommended !!',
    textSq: 'Shërbim dhe ushqim shumë i mirë. Shkuam me shumë miq dhe e shijuam ushqimin. Çmime të lira dhe shumë e shijshme. Picë e mirë!.. E rekomanduar!!',
    likes: 1
  },
  {
    id: 'rev-4',
    author: 'Franko Lici',
    role: 'Local Guide · 39 reviews · 11 photos',
    rating: 5,
    dateEn: '10 months ago',
    dateSq: '10 muaj më parë',
    foodType: 'pizza',
    textEn: 'Delicious Pizza 🍕 You need to try it. Friendly Service and normal Price.',
    textSq: 'Picë e shijshme 🍕 Duhet ta provoni patjetër. Shërbim miqësor dhe çmime normale.',
    likes: 5
  },
  {
    id: 'rev-5',
    author: 'Juho Tommola',
    role: 'Local Guide · 48 reviews · 3 photos',
    rating: 5,
    dateEn: '8 years ago',
    dateSq: '8 vite më parë',
    foodType: 'service',
    textEn: 'We stopped here in Tirana on our way to the airport and boy was that the right decision. Eating here didn\'t break the bank (at the time, their burger and fries went for 350 ALL / 2.80€). There was no English menu so we just grabbed a burger.',
    textSq: 'Ndaluam këtu në Tiranë rrugës për në aeroport dhe ishte vendimi i duhur! Nuk shpenzuam shumë (burgeri dhe patatet ishin 350 ALL / 2.80€).',
    likes: 1,
    ownerReply: {
      dateEn: '7 years ago',
      dateSq: '7 vite më parë',
      textEn: 'Thank You very much Juho Tommola For your review! Hope When You come back in Albania visit us again! Till then all the Best!',
      textSq: 'Faleminderit shumë Juho Tommola për vlerësimin tuaj! Shpresojmë që kur të ktheheni në Shqipëri të na vizitoni sërish! Gjithë të mirat!'
    }
  },
  {
    id: 'rev-6',
    author: 'dana dannaa',
    role: '3 reviews',
    rating: 5,
    dateEn: '1 year ago',
    dateSq: '1 vit më parë',
    foodType: 'crepes',
    textEn: 'Amazing food, prices are good and the portions are perfect. Gyros were delicious, recommend getting crepes afterwards:)',
    textSq: 'Ushqim i mrekullueshëm, çmimet janë të mira dhe porcionet perfekte. Girot ishin të shijshme, rekomandoj të merrni krepa më pas :)',
    likes: 7
  },
  {
    id: 'rev-7',
    author: 'sara likaj',
    role: 'Local Guide · 40 reviews · 21 photos',
    rating: 4,
    dateEn: 'Edited 3 years ago',
    dateSq: 'Redaktuar 3 vite më parë',
    foodType: 'skepasti',
    textEn: 'Yummmmy fast food with fresh ingredients and the cooking staff is generous with the food portions. I\'d recommend the souvlakis and skepasti.',
    textSq: 'Fast food shumë i shijshëm me përbërës të freskët dhe stafi i kuzhinës është bujar me porcionet. Rekomandoj sufllaqet dhe skepastitë.',
    likes: 12
  },
  {
    id: 'rev-8',
    author: 'Fahad Abou Amra',
    role: 'Local Guide · 14 reviews · 3 photos',
    rating: 5,
    dateEn: '1 year ago',
    dateSq: '1 vit më parë',
    foodType: 'service',
    textEn: 'This is the best restaurant in the world the food and service were amazing I couldn\'t stop eating and ordering.',
    textSq: 'Restoranti më i mirë në botë, ushqimi dhe shërbimi ishin të mrekullueshme, nuk ndaloja dot së ngrëni dhe së porosituri.',
    likes: 6
  },
  {
    id: 'rev-9',
    author: 'Alkida Suloti',
    role: '3 reviews',
    rating: 5,
    dateEn: '2 years ago',
    dateSq: '2 vite më parë',
    foodType: 'grill',
    textEn: 'This fast food grill is amazing. It\'s been a long time for me as a customer here and everything is incredible. They rarely make mistakes so they are a super place for food. They surely are a 5 star fast food.',
    textSq: 'Ky fast food & zgarë është fantastik. Jam kliente këtu prej shumë kohësh dhe çdo gjë është e jashtëzakonshme. Janë me siguri një fast food me 5 yje.',
    likes: 9
  },
  {
    id: 'rev-10',
    author: 'Andre M',
    role: 'Local Guide · 86 reviews · 13 photos',
    rating: 5,
    dateEn: '3 years ago',
    dateSq: '3 vite më parë',
    foodType: 'souflaki',
    textEn: 'The place to go for something quick to eat. Have been there 5 times and it was good every time. Good souflaki and super fast service. Clean. Friendly staff.',
    textSq: 'Vendi ideal për të ngrënë diçka shpejt. Kam qenë 5 herë dhe çdo herë ka qenë shkëlqyeshëm. Sufllaqe e mirë dhe shërbim super i shpejtë. Pastër dhe staf miqësor.',
    likes: 10
  },
  {
    id: 'rev-11',
    author: 'Vjogen Stërgu',
    role: 'Local Guide · 44 reviews · 41 photos',
    rating: 5,
    dateEn: '5 years ago',
    dateSq: '5 vite më parë',
    foodType: 'service',
    textEn: 'Friendly service, accurate door delivery, delicious food, cheap prices. Our favorite fast-food! Great job, guys!',
    textSq: 'Shërbim miqësor, dërgesë e saktë në derë, ushqim i shijshëm, çmime të lira. Fast-foodi ynë i preferuar! Punë e shkëlqyer djema!',
    likes: 16
  },
  {
    id: 'rev-12',
    author: 'Doris Karapici',
    role: 'Local Guide · 747 reviews · 4,284 photos',
    rating: 5,
    dateEn: '8 years ago',
    dateSq: '8 vite më parë',
    foodType: 'souflaki',
    textEn: 'Delicious souvlakis and other fast foods. Very fast, good prices. If you\'re near this area would highly recommend. Good job!!!',
    textSq: 'Sufllaqe shumë të shijshme dhe produkte të tjera fast foodi. Shumë shpejt, çmime të mira. E rekomandoj fort nëse jeni pranë zonës. Punë e mbarë!!!',
    likes: 11,
    ownerReply: {
      dateEn: '8 years ago',
      dateSq: '8 vite më parë',
      textEn: 'Thank you very much Doris Karapici!',
      textSq: 'Faleminderit shumë Doris Karapici!'
    }
  },
  {
    id: 'rev-13',
    author: 'Ola Carkanji',
    role: '2 reviews',
    rating: 5,
    dateEn: '6 months ago',
    dateSq: '6 muaj më parë',
    foodType: 'service',
    textEn: '😋😋 Food: 5 · Service: 5',
    textSq: '😋😋 Ushqimi: 5 · Shërbimi: 5',
    likes: 2
  },
  {
    id: 'rev-14',
    author: 'Μαρία Άντζελα Μπάρδι (Maria Anxhela Bardhi)',
    role: 'Local Guide · 81 reviews · 142 photos',
    rating: 5,
    dateEn: '2 years ago',
    dateSq: '2 vite më parë',
    foodType: 'service',
    textEn: 'Good prices, lovely food.',
    textSq: 'Çmime të mira, ushqim shumë i këndshëm.',
    likes: 4
  },
  {
    id: 'rev-15',
    author: 'Ornand Bushi',
    role: 'Local Guide · 27 reviews · 188 photos',
    rating: 4,
    dateEn: '5 years ago',
    dateSq: '5 vite më parë',
    foodType: 'service',
    textEn: 'Good place to eat fast food.',
    textSq: 'Vend i mirë për të ngrënë fast food.',
    likes: 3
  },
  {
    id: 'rev-16',
    author: 'Troy W.',
    role: 'Local Guide · 45 reviews · 80 photos',
    rating: 5,
    dateEn: 'Edited 7 years ago',
    dateSq: 'Redaktuar 7 vite më parë',
    foodType: 'service',
    textEn: 'Great for a quick bite. And clean.',
    textSq: 'Shkëlqyeshëm për diçka të shpejtë. Dhe shumë pastër.',
    likes: 1,
    ownerReply: {
      dateEn: '7 years ago',
      dateSq: '7 vite më parë',
      textEn: 'Thank you very much for your review Troy W.',
      textSq: 'Faleminderit shumë për vlerësimin tuaj Troy W.'
    }
  },
  {
    id: 'rev-17',
    author: 'Denis',
    role: 'Local Guide · 31 reviews · 158 photos',
    rating: 5,
    dateEn: '1 year ago',
    dateSq: '1 vit më parë',
    foodType: 'service',
    textEn: 'Excellent food. Food: 5 · Service: 5',
    textSq: 'Ushqim i shkëlqyer. Ushqimi: 5 · Shërbimi: 5',
    likes: 4
  },
  {
    id: 'rev-18',
    author: 'Gezim Hekurani',
    role: '1 review',
    rating: 5,
    dateEn: '8 years ago',
    dateSq: '8 vite më parë',
    foodType: 'service',
    textEn: 'Great place to visit!',
    textSq: 'Vend fantastik për t\'u vizituar!',
    likes: 2,
    ownerReply: {
      dateEn: '6 years ago',
      dateSq: '6 vite më parë',
      textEn: 'Hope to see you soon in our place Hekuran!',
      textSq: 'Shpresojmë t\'ju shohim së shpejti tek lokali ynë Hekuran!'
    }
  },
  {
    id: 'rev-19',
    author: 'stephan luver',
    role: '1 review',
    rating: 5,
    dateEn: '8 years ago',
    dateSq: '8 vite më parë',
    foodType: 'service',
    textEn: 'Great staff!!!',
    textSq: 'Staf i mrekullueshëm!!!',
    likes: 1,
    ownerReply: {
      dateEn: '6 years ago',
      dateSq: '6 vite më parë',
      textEn: 'Thank You Stephan!',
      textSq: 'Faleminderit Stephan!'
    }
  },
  {
    id: 'rev-20',
    author: 'G Videomaker',
    role: 'Local Guide · 29 reviews · 112 photos',
    rating: 4,
    dateEn: '3 months ago',
    dateSq: '3 muaj më parë',
    foodType: 'souflaki',
    textEn: 'Every time I return to Albania I always try the sufllaqe (pita). I\'ve tried some better ones, but I liked this one quite a bit too. I ate my meal sitting on chairs, but at the back exit there\'s a quiet garden, and if you want, you can go there in peace. Prices are normal for the area.',
    textSq: 'Sa herë kthehem në Shqipëri provoj gjithmonë sufllaqet. Më pëlqeu mjaft edhe kjo. Në daljen e pasme ka një kopsht të qetë ku mund të uleni në paqe. Çmimet janë normale për zonën.',
    likes: 7
  },
  {
    id: 'rev-21',
    author: 'Dalila Buturas',
    role: '9 reviews',
    rating: 5,
    dateEn: '1 year ago',
    dateSq: '1 vit më parë',
    foodType: 'pizza',
    textEn: 'Delicious pizza, better than in Italy, friendly and welcoming staff, and a cozy atmosphere. If you\'re in Tirana, you absolutely must eat at Tedy\'s. You\'ll be thrilled. Respect!',
    textSq: 'Picë e shijshme, më e mirë se në Itali, staf miqësor e mikpritës dhe atmosferë komode. Nëse jeni në Tiranë, duhet patjetër të hani tek Tedy\'s. Respekt!',
    likes: 15
  },
  {
    id: 'rev-22',
    author: 'Roberta Martelloni',
    role: 'Local Guide · 8 reviews · 38 photos',
    rating: 5,
    dateEn: '1 year ago',
    dateSq: '1 vit më parë',
    foodType: 'pizza',
    textEn: 'Excellent service I ate there practically every day and the pizza was delicious as an Italian I give it 5 stars!!',
    textSq: 'Shërbim i shkëlqyer, kam ngrënë aty pothuajse çdo ditë dhe pica ishte e mrekullueshme, si italiane i jap 5 yje!!',
    likes: 13
  },
  {
    id: 'rev-23',
    author: 'Alfonso Milanese',
    role: '4 reviews',
    rating: 5,
    dateEn: '3 years ago',
    dateSq: '3 vite më parë',
    foodType: 'service',
    textEn: 'One of the best places I\'ve ever eaten. The food is excellent and delicious.',
    textSq: 'Një nga vendet më të mira ku kam ngrënë ndonjëherë. Ushqimi është i shkëlqyer dhe shumë i shijshëm.',
    likes: 6
  },
  {
    id: 'rev-24',
    author: 'Eleni Balla',
    role: '1 review',
    rating: 5,
    dateEn: '3 years ago',
    dateSq: '3 vite më parë',
    foodType: 'pizza',
    textEn: 'Clean place and very good service. As a fast food that specializes in gyros, I was surprised that the pizzas were incredible.',
    textSq: 'Vend i pastër dhe shërbim shumë i mirë. Si fast food i specializuar në giro, u befasova që picat ishin të jashtëzakonshme.',
    likes: 8
  },
  {
    id: 'rev-25',
    author: 'Helena Renlund',
    role: '8 reviews · 3 photos',
    rating: 4,
    dateEn: '2 years ago',
    dateSq: '2 vite më parë',
    foodType: 'souflaki',
    textEn: 'Good food that the kids liked, we adults had one in pita bread with chicken, delicious.',
    textSq: 'Ushqim i mirë që u pëlqeu fëmijëve, ne të rriturit morëm sufllaqe me pulë në pitë, shumë e shijshme.',
    likes: 4
  },
  {
    id: 'rev-26',
    author: 'mithushan pakalavan',
    role: 'Local Guide · 11 reviews · 5 photos',
    rating: 5,
    dateEn: '2 years ago',
    dateSq: '2 vite më parë',
    foodType: 'service',
    textEn: 'Great place, I recommend it!',
    textSq: 'Vend fantastik, e rekomandoj!',
    likes: 3
  },
  {
    id: 'rev-27',
    author: 'Spyros Zgkouris',
    role: '1 review',
    rating: 5,
    dateEn: '2 years ago',
    dateSq: '2 vite më parë',
    foodType: 'grill',
    textEn: 'Perfectly flavored meat.',
    textSq: 'Mish i marinuar dhe me shije perfekte.',
    likes: 5
  },
  {
    id: 'rev-28',
    author: 'Pavel Kubart',
    role: '6 reviews · 1 photo',
    rating: 5,
    dateEn: '1 year ago',
    dateSq: '1 vit më parë',
    foodType: 'service',
    textEn: 'Absolutely great.',
    textSq: 'Absolutisht fantastike.',
    likes: 3
  },
  {
    id: 'rev-29',
    author: 'alex leksi',
    role: '1 review',
    rating: 5,
    dateEn: '8 years ago',
    dateSq: '8 vite më parë',
    foodType: 'service',
    textEn: 'Wonderful staff & very delicious food!!!!!',
    textSq: 'Staf i mrekullueshëm dhe ushqim shumë i shijshëm!!!!!',
    likes: 2,
    ownerReply: {
      dateEn: '8 years ago',
      dateSq: '8 vite më parë',
      textEn: 'You are welcome! Thank you!',
      textSq: 'Mirë se të vini! Faleminderit!'
    }
  },
  {
    id: 'rev-30',
    author: 'Dorela Hysa',
    role: '5 reviews',
    rating: 5,
    dateEn: '6 years ago',
    dateSq: '6 vite më parë',
    foodType: 'service',
    textEn: 'Great service, great food 🥳',
    textSq: 'Shërbim i shkëlqyer, ushqim i mrekullueshëm 🥳',
    likes: 2,
    ownerReply: {
      dateEn: '6 years ago',
      dateSq: '6 vite më parë',
      textEn: 'Thank you Dorela for your rating!',
      textSq: 'Faleminderit Dorela për vlerësimin!'
    }
  },
  {
    id: 'rev-31',
    author: 'gjergji zguri',
    role: '1 review · 1 photo',
    rating: 5,
    dateEn: '8 years ago',
    dateSq: '8 vite më parë',
    foodType: 'service',
    textEn: 'With much love!',
    textSq: 'Me shumë dashuri!',
    likes: 3
  },

  // --- Rating-only (Blank text) 4 & 5 Star Reviews ---
  {
    id: 'rev-32',
    author: 'Ali',
    role: '4 reviews · 8 photos',
    rating: 5,
    dateEn: '1 week ago',
    dateSq: '1 javë më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-33',
    author: 'Görkem Ünal',
    role: 'Local Guide · 133 reviews · 321 photos',
    rating: 5,
    dateEn: '3 years ago',
    dateSq: '3 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-34',
    author: 'Marvin Trepça',
    role: '5 reviews · 1 photo',
    rating: 5,
    dateEn: '8 months ago',
    dateSq: '8 muaj më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-35',
    author: 'Ariel Vasili',
    role: 'Local Guide · 35 reviews · 5 photos',
    rating: 5,
    dateEn: '10 months ago',
    dateSq: '10 muaj më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-36',
    author: 'Lizz',
    rating: 5,
    dateEn: '11 months ago',
    dateSq: '11 muaj më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-37',
    author: 'fiona qato10',
    rating: 5,
    dateEn: '1 year ago',
    dateSq: '1 vit më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-38',
    author: 'NIKOS',
    role: 'Local Guide · 12 reviews · 29 photos',
    rating: 5,
    dateEn: '1 year ago',
    dateSq: '1 vit më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-39',
    author: 'Floriana Zadeja',
    role: '3 reviews · 3 photos',
    rating: 5,
    dateEn: '2 years ago',
    dateSq: '2 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-40',
    author: 'vila haxho',
    role: '2 reviews',
    rating: 5,
    dateEn: '2 years ago',
    dateSq: '2 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-41',
    author: 'Marlin Shpata',
    role: '2 reviews',
    rating: 5,
    dateEn: '2 years ago',
    dateSq: '2 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-42',
    author: 'bes',
    role: '1 review',
    rating: 5,
    dateEn: '2 years ago',
    dateSq: '2 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-43',
    author: 'akash khawle',
    role: '4 reviews · 3 photos',
    rating: 5,
    dateEn: '2 years ago',
    dateSq: '2 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-44',
    author: 'Anodelk Klea',
    rating: 5,
    dateEn: '3 years ago',
    dateSq: '3 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-45',
    author: 'kamberi izet',
    role: 'Local Guide · 21 reviews · 1,971 photos',
    rating: 5,
    dateEn: '4 years ago',
    dateSq: '4 vite më parë',
    textEn: '',
    textSq: '',
    likes: 1
  },
  {
    id: 'rev-46',
    author: 'ermal vaka',
    role: '1 review',
    rating: 5,
    dateEn: '4 months ago',
    dateSq: '4 muaj më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-47',
    author: 'Amarildo Myrtezai',
    role: '4 reviews',
    rating: 5,
    dateEn: '5 months ago',
    dateSq: '5 muaj më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-48',
    author: 'S',
    role: '1 review',
    rating: 5,
    dateEn: '1 year ago',
    dateSq: '1 vit më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-49',
    author: 'Ideal Relax',
    role: '9 photos',
    rating: 5,
    dateEn: '1 year ago',
    dateSq: '1 vit më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-50',
    author: 'B&B Tirana Vila 21',
    role: 'Local Guide · 11 reviews · 19 photos',
    rating: 5,
    dateEn: '3 years ago',
    dateSq: '3 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-51',
    author: 'Elio Mustafa',
    rating: 5,
    dateEn: '4 years ago',
    dateSq: '4 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-52',
    author: 'Vasw',
    role: '1 review',
    rating: 5,
    dateEn: '4 years ago',
    dateSq: '4 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-53',
    author: 'Rea Musa',
    role: '9 reviews',
    rating: 5,
    dateEn: '4 years ago',
    dateSq: '4 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-54',
    author: 'Ahmad Almuhamad',
    rating: 5,
    dateEn: '4 years ago',
    dateSq: '4 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-55',
    author: 'alptekin polat',
    role: 'Local Guide · 96 reviews · 53 photos',
    rating: 5,
    dateEn: '5 years ago',
    dateSq: '5 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-56',
    author: 'Nikolin',
    role: 'Local Guide · 73 reviews · 62 photos',
    rating: 5,
    dateEn: '5 years ago',
    dateSq: '5 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-57',
    author: 'Enes Peça',
    role: 'Local Guide · 11 reviews · 17 photos',
    rating: 5,
    dateEn: '6 years ago',
    dateSq: '6 vite më parë',
    textEn: '',
    textSq: ''
  },
  {
    id: 'rev-58',
    author: 'Dalia Cizeikiene',
    role: '2 reviews',
    rating: 4,
    dateEn: '6 years ago',
    dateSq: '6 vite më parë',
    textEn: '',
    textSq: ''
  }
];

export const REVIEW_TAGS = [
  { id: 'all', labelEn: 'All Reviews', labelSq: 'Të Gjitha', count: REVIEWS_DATA.length },
  { id: 'souflaki', labelEn: 'Souflaki & Pita', labelSq: 'Sufllaqe & Pitë', count: REVIEWS_DATA.filter(r => r.foodType === 'souflaki').length },
  { id: 'pizza', labelEn: 'Pizza', labelSq: 'Pica', count: REVIEWS_DATA.filter(r => r.foodType === 'pizza').length },
  { id: 'grill', labelEn: 'Grill & Chicken', labelSq: 'Zgara & Pulë', count: REVIEWS_DATA.filter(r => r.foodType === 'grill').length },
  { id: 'crepes', labelEn: 'Crepes', labelSq: 'Krepa', count: REVIEWS_DATA.filter(r => r.foodType === 'crepes').length },
  { id: 'skepasti', labelEn: 'Skepasti', labelSq: 'Skepasti', count: REVIEWS_DATA.filter(r => r.foodType === 'skepasti').length },
  { id: 'service', labelEn: 'Service & Vibe', labelSq: 'Shërbimi & Ambienti', count: REVIEWS_DATA.filter(r => r.foodType === 'service').length }
];
