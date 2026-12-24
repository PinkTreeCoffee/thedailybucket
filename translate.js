// Languages for the whole site, picked at the bottom of every page and remembered on the device.
// Each line is [English, Japanese, Korean, Chinese]. English that isn't in the list stays as it is.
// To add a line, copy the English exactly as it shows on the page.
const LANGS = [['en', 'English'], ['ja', '日本語'], ['ko', '한국어'], ['zh', '中文']];
const WORDS = [
  // Menu
  ['Club Distances', 'クラブ別飛距離', '클럽별 거리', '球杆距离'],
  ['Sessions', '練習記録', '연습 기록', '练习记录'],
  ['Videos', '動画', '영상', '视频'],
  ['About', '紹介', '소개', '关于'],
  ['Follow', 'フォロー', '팔로우', '关注'],
  // Clubs
  ['Club', 'クラブ', '클럽', '球杆'],
  ['Sand wedge', 'サンド', '샌드 웨지', '沙坑杆'],
  ['Gap wedge', 'アプローチ', '갭 웨지', '间隙杆'],
  ['Pitching wedge', 'ピッチング', '피칭 웨지', '劈起杆'],
  ['9 iron', '9番アイアン', '9번 아이언', '9号铁'],
  ['8 iron', '8番アイアン', '8번 아이언', '8号铁'],
  ['7 iron', '7番アイアン', '7번 아이언', '7号铁'],
  ['6 iron', '6番アイアン', '6번 아이언', '6号铁'],
  ['5 iron', '5番アイアン', '5번 아이언', '5号铁'],
  ['4 iron', '4番アイアン', '4번 아이언', '4号铁'],
  ['7 hybrid', '7番UT', '7번 유틸', '7号铁木'],
  ['5 wood', '5番ウッド', '5번 우드', '5号木'],
  ['3 wood', '3番ウッド', '3번 우드', '3号木'],
  ['Driver', 'ドライバー', '드라이버', '一号木'],
  // Club Distances
  ['How far should you hit each club today?', '今日は各クラブで何ヤード打つ？', '오늘 클럽별로 얼마나 쳐야 할까요?', '今天每支球杆该打多远？'],
  ['My driver', 'ドライバー', '내 드라이버', '我的一号木'],
  ['The rest fills in.', '残りは自動入力', '나머지는 자동 입력', '其余自动补全'],
  ['Checking the weather…', '天気を確認中…', '날씨 확인 중…', '正在查询天气…'],
  ['No weather right now', '天気を取得できません', '지금은 날씨를 불러올 수 없어요', '暂时无法获取天气'],
  ['My yards', '自分の距離', '내 거리', '我的码数'],
  ['Range device', '弾道計測器', '측정기', '测距设备'],
  ['Weather', '天気', '날씨', '天气'],
  ['Clear', 'リセット', '초기화', '清空'],
  ['off', 'オフ', '끔', '关'],
  ['Range ball', 'レンジ球', '연습공', '练习球'],
  ['Course', 'コース', '코스', '球场'],
  ['Red', '赤', '레드', '红'], ['White', '白', '화이트', '白'], ['Blue', '青', '블루', '蓝'], ['Black', '黒', '블랙', '黑'],
  ['Now', '今', '지금', '现在'], ['Today', '今日', '오늘', '今天'],
  ['ZIP code', '米国ZIP', '미국 ZIP', '美国邮编'],
  ['Go', '検索', '검색', '查询'],
  ['Type a 5-digit US ZIP code.', '米国の5桁のZIPコードを入力してください。', '미국 우편번호 5자리를 입력하세요.', '请输入5位美国邮编。'],
  ['What changes your distance', '飛距離が変わる理由', '거리가 달라지는 이유', '影响距离的因素'],
  ['Change', '増減', '증감', '增减'],
  ['90°F and up', '32°C以上', '32°C 이상', '32°C以上'],
  ['80s', '27~32°C', '27~32°C', '27~32°C'],
  ['70s', '21~27°C', '21~27°C', '21~27°C'],
  ['60s', '16~21°C', '16~21°C', '16~21°C'],
  ['50s', '10~16°C', '10~16°C', '10~16°C'],
  ['40s', '4~10°C', '4~10°C', '4~10°C'],
  ['30s', '-1~4°C', '-1~4°C', '-1~4°C'],
  ['Below 30°F', '-1°C未満', '-1°C 미만', '低于-1°C'],
  ['Rain', '雨', '비', '下雨'],
  ['Elevation', '標高', '고도', '海拔'],
  ["adds distance because the air is thinner up high, about 1.2% for every 1,000 feet above sea level, going by Titleist's rule. It has its own button and starts on. Short shots gain a little less.", '：高いほど空気が薄くなり、ボールがよく飛びます。タイトリストの目安で、海抜300mごとに約1.2%です。専用のボタンがあり、最初はオンです。短いショットでは伸びが少し小さくなります。', ': 높을수록 공기가 옅어져 공이 더 멀리 갑니다. 타이틀리스트 기준으로 해발 300m마다 약 1.2%입니다. 전용 버튼이 있으며 처음에는 켜져 있습니다. 짧은 샷은 조금 덜 늘어납니다.', '越高，空气越稀薄，球飞得越远。按 Titleist 的经验值，海拔每升高300米约增加1.2%。有单独的按钮，默认打开。短距离击球增加得少一些。'],
  ['Total', '合計', '합계', '合计'],
  ['How it works', '使い方', '사용 방법', '使用说明'],
  ['is how far to carry each club at the driving range. Range balls fly shorter than a real ball. White takes 10 yards off each club. Red, Blue and Black take off more with longer clubs: about 5% with a wedge, 7% with a 7 iron and 10% with a driver. The small number is before weather and device. ≤ on the sand wedge means that far or less. The sand wedge only changes with the weather, not the range device.', 'は、練習場で各クラブに必要なキャリーです。レンジ球は本物のボールほど飛びません。白は各クラブから10ヤード引きます。赤・青・黒は長いクラブほど多く引き、ウェッジで約5%、7番アイアンで7%、ドライバーで10%です。小さい数字は天気と計測器の分を引く前の距離です。サンドの≤は、その距離以下という意味です。サンドは天気だけで変わり、弾道計測器では変わりません。', ': 연습장에서 클럽별로 보내야 하는 캐리입니다. 연습공은 실제 공보다 덜 나갑니다. 화이트는 클럽마다 10야드를 뺍니다. 레드, 블루, 블랙은 긴 클럽일수록 더 빼서 웨지는 약 5%, 7번 아이언은 7%, 드라이버는 10%입니다. 작은 숫자는 날씨와 측정기를 빼기 전 거리입니다. 샌드 웨지의 ≤는 그 거리 이하라는 뜻입니다. 샌드 웨지는 측정기가 아니라 날씨에만 따라 바뀝니다.', '：在练习场每支球杆需要的飞行距离。练习球比正式比赛球飞得近。白梯每支球杆减去10码。红、蓝、黑梯球杆越长减得越多：挖起杆约5%，7号铁7%，一号木10%。小号数字是扣除天气和设备之前的距离。沙坑杆的≤表示不超过这个距离。沙坑杆只随天气变化，不受测距设备影响。'],
  ['Red, White, Blue and Black', '赤・白・青・黒', '레드, 화이트, 블루, 블랙', '红、白、蓝、黑'],
  ['are how far each kind of golfer carries each club on the course with a real ball, on a solid hit. White is a simple chart with 10 yards between clubs and a 210 driver. Red is the average woman, Blue is about a 5 to 14 handicap, and Black is a scratch golfer. Those three are Shot Scope and TrackMan averages. Tap the one closest to you, or use My yards for your own.', 'は、それぞれのゴルファーがコースボールでしっかり打ったときの各クラブのキャリーです。白はクラブごとに10ヤード刻み、ドライバー210ヤードのシンプルな表です。赤は平均的な女性、青はハンディキャップ5〜14くらい、黒はスクラッチゴルファーです。この3つはShot ScopeとTrackManの平均値です。自分に一番近いものをタップするか、「自分の距離」で自分の数字を使ってください。', ': 각 수준의 골퍼가 코스에서 실제 공을 제대로 쳤을 때의 클럽별 캐리입니다. 화이트는 클럽마다 10야드 간격, 드라이버 210야드의 간단한 표입니다. 레드는 평균 여성, 블루는 핸디캡 5~14 정도, 블랙은 스크래치 골퍼입니다. 이 세 가지는 Shot Scope와 TrackMan 평균입니다. 가장 가까운 티를 누르거나 “내 거리”에 직접 입력하세요.', '：不同水平的球手在球场用正式比赛球扎实击球时，每支球杆的飞行距离。白梯是简单的表格，每支球杆相差10码，一号木210码。红梯是普通女性球手，蓝梯约为差点5到14，黑梯是零差点球手。这三种是Shot Scope和TrackMan的平均值。点选最接近你的一种，或用“我的码数”填写自己的数字。'],
  ["is for your own numbers. Type how far you carry your driver on the course and the rest fill in. Fix any club you know better and the ones around it adjust. Tap a club's name to change it. They're saved on this device only.", 'は、自分の飛距離用です。コースでのドライバーのキャリーを入力すると、残りのクラブが自動で埋まります。距離がわかるクラブを直すと、前後のクラブも調整されます。クラブ名はタップして変えられます。この端末だけに保存されます。', ': 내 거리를 넣는 곳입니다. 코스에서의 드라이버 캐리를 입력하면 나머지 클럽이 자동으로 채워집니다. 잘 아는 클럽을 고치면 주변 클럽도 함께 조정됩니다. 클럽 이름은 눌러서 바꿀 수 있습니다. 이 기기에만 저장됩니다.', '：填写你自己的距离。输入你在球场上一号木的飞行距离，其余球杆会自动补全。修改你更清楚的球杆，相邻球杆会随之调整。点按球杆名称即可修改。只保存在本设备上。'],
  ["changes your distance because a ball flies shorter in the cold and farther in the heat, about 2 yards for every 10 degrees from 75°F. It goes by the weather right now, or the coldest hour from 11 AM to 2 PM on the other days. Rain takes off 1%, which is a rule of thumb.", 'によって飛距離が変わります。ボールは寒いと飛ばず、暑いと飛びます。24°Cを基準に、約5.5°Cごとに2ヤードほどです。「今」は現在の天気、ほかの日は11時から14時で一番寒い時間が基準です。雨は目安として1%引きます。', ': 공은 추우면 덜 나가고 더우면 더 나갑니다. 24°C를 기준으로 약 5.5°C마다 2야드 정도입니다. 지금은 현재 날씨, 다른 날은 오전 11시~오후 2시 중 가장 추운 시간을 기준으로 합니다. 비는 대략 1%를 뺍니다.', '：球在寒冷时飞得近，炎热时飞得远。以24°C为基准，每约5.5°C相差约2码。“现在”用当前天气，其他日子用上午11点到下午2点最冷的一小时。下雨按经验扣除1%。'],
  ["takes off 2% because no shot tracker is perfect. A good swing shouldn't count as a miss because of the machine. It only changes the range ball column.", 'は2%引きます。完璧な計測器はないので、機械の誤差で良いショットがミスにならないようにするためです。レンジ球の列だけが変わります。', ': 완벽한 측정기는 없으므로 2%를 뺍니다. 기계 때문에 좋은 샷이 미스가 되면 안 되니까요. 연습공 열에만 적용됩니다.', '：扣除2%，因为没有完美的测距设备，好球不该因为机器误差算失误。只影响练习球一列。'],
  ['On the course?', 'コースでは？', '코스에서는?', '在球场上？'],
  ['Turn Range device off and use your tee color. The tee columns only change with the weather, elevation and wind.', '弾道計測器をオフにして、使うティーの色を見てください。ティーの列は天気、標高、風の分だけ変わります。', '측정기를 끄고 사용하는 티 색을 보세요. 티 열은 날씨, 고도, 바람에만 따라 바뀝니다.', '关闭测距设备，看你所用梯台的颜色。梯台各列只随天气、海拔和风变化。'],
  ['Weather from', '天気データ:', '날씨 데이터:', '天气数据：'],
  // Wind
  ['Which way is the wind?', '風はどちらから？', '바람이 어디서 불어오나요?', '风从哪边来？'],
  ['Face your target and tap where it comes from.', '目標を向いて、風が来る方向をタップ。', '목표를 바라보고 바람이 오는 쪽을 누르세요.', '面向目标，点按风吹来的方向。'],
  ['Set the wind for your shot', 'ショットの風向きを選ぶ', '내 샷의 바람 정하기', '设置你这一杆的风向'],
  ['yd', 'ヤード', '야드', '码'], ['Tap an arrow', '矢印をタップ', '화살표를 누르세요', '点按箭头'], ['You', '自分', '나', '你'], ['Done', '完了', '완료', '完成'],
  ['Mint Valley range', 'ミントバレー練習場', '민트 밸리 연습장', 'Mint Valley 练习场'], ['Ball height', '球の高さ', '공 높이', '球高'], ['Yards', 'ヤード', '야드', '码数'],
  ['Wind', '風', '바람', '风'],
  ['Yards per 1 mph of wind', '風速1mごとのヤード', '풍속 1m/s당 야드', '每1m/s风速的码数'],
  ['Into it', '向かい風', '맞바람', '逆风'], ['With it', '追い風', '뒷바람', '顺风'], ['Sideways', '横風', '옆바람', '侧风'],
  ['Low, 50 ft', '低い（15m）', '낮음 (15m)', '低（15米）'], ['Normal, 75 ft', '普通（23m）', '보통 (23m)', '普通（23米）'], ['High, 100 ft', '高い（30m）', '높음 (30m)', '高（30米）'],
  ['no change', '変化なし', '변화 없음', '无影响'],
  ['in your face', '正面の向かい風', '정면 맞바람', '正面逆风'], ['in your face, from the right', '右前からの風', '오른쪽 앞바람', '右前方来风'],
  ['from the right', '右からの風', '오른쪽 옆바람', '右侧来风'], ['behind you, from the right', '右後ろからの風', '오른쪽 뒷바람', '右后方来风'],
  ['behind you', '真後ろからの追い風', '바로 뒤에서 부는 바람', '正后方顺风'], ['behind you, from the left', '左後ろからの風', '왼쪽 뒷바람', '左后方来风'],
  ['from the left', '左からの風', '왼쪽 옆바람', '左侧来风'], ['in your face, from the left', '左前からの風', '왼쪽 앞바람', '左前方来风'],
  ['No wind to worry about.', '風の影響はほとんどありません。', '바람 걱정은 없습니다.', '几乎无风。'],
  ["starts off, because it's different on every hole and shot trackers don't count it. Turn it on to add it to every club, going by a normal ball. The arrows at the top show the yards for a normal ball with the wind behind you, in your face and from the side. Tap them, face your target and tap where the wind comes from, and it tells you what it does to your shot. The normal row is a tested rule for average golfers. The low and high rows are estimates from a ball flight model. Watch out for gusts. Mint Valley is already set, because its range faces just west of north.", 'は最初はオフです。ホールごとに違い、弾道計測器も風を計算しないからです。オンにすると、普通の高さの球を基準に全クラブの数字に反映されます。上の矢印は、普通の高さの球の追い風・向かい風・横風のヤードです。タップして、目標を向いて風が来る方向を選ぶと、ショットへの影響がわかります。「普通」は一般ゴルファー向けの検証済みの目安、「低い」と「高い」は弾道モデルによる推定です。突風に注意してください。ミントバレーは練習場の向き（ほぼ真北、やや西向き）がわかっているので設定済みです。', ': 처음에는 꺼져 있습니다. 홀마다 다르고 측정기도 바람을 계산하지 않기 때문입니다. 켜면 보통 높이의 공을 기준으로 모든 클럽 거리에 반영됩니다. 위의 화살표는 보통 높이의 공에 대한 뒷바람, 맞바람, 옆바람 야드입니다. 누른 다음 목표를 바라본 채 바람이 오는 방향을 누르면 샷에 미치는 영향을 알려 줍니다. 보통은 일반 골퍼를 위한 검증된 기준이고, 낮음과 높음은 탄도 모델로 계산한 추정치입니다. 돌풍에 주의하세요. 민트 밸리는 연습장 방향(정북에서 약간 서쪽)을 알고 있어 이미 설정되어 있습니다.', '：默认关闭，因为每个洞都不同，测距设备也不计算风。打开后会按普通球高算进每支球杆。顶部箭头显示普通球高在顺风、逆风和侧风时的码数。点按后面向目标并点按风吹来的方向，就会显示对你这一杆的影响。“普通”是针对一般球手的实测规则，“低”和“高”是弹道模型的估算。注意阵风。Mint Valley 练习场的朝向已知（正北略偏西），所以已经设好。'],
  // Cities
  ['Asia', 'アジア', '아시아', '亚洲'],
  ['Colwood', 'コルウッド', '콜우드', 'Colwood'], ['Chambers Bay', 'チェンバーズベイ', '체임버스 베이', 'Chambers Bay'], ['Rustic Canyon', 'ラスティックキャニオン', '러스틱 캐니언', 'Rustic Canyon'], ['Hesperia', 'ヘスペリア', '헤스페리아', 'Hesperia'], ['High Desert', 'ハイデザート', '하이 데저트', '高地沙漠'],
  ['Cog Hill', 'コグヒル', '코그 힐', 'Cog Hill'], ['Laurel Hill', 'ローレルヒル', '로럴 힐', 'Laurel Hill'], ['Bethpage', 'ベスページ', '베스페이지', 'Bethpage'],
  ['Wakasu', '若洲', '와카스', '若洲'], ['Central Fukuoka', 'セントラル福岡', '센트럴 후쿠오카', '中央福冈'], ['Club72', 'クラブ72', '클럽72', 'Club72'], ['Stone Gate', 'ストーンゲート', '스톤게이트', 'Stone Gate'],
  ['Intl ▾', '海外 ▾', '해외 ▾', '国际 ▾'],
  ['Mint Valley', 'ミントバレー', '민트 밸리', 'Mint Valley'],
  ['Longview', 'ロングビュー', '롱뷰', '朗维尤'], ['Longview, WA', 'ロングビュー', '롱뷰', '朗维尤'],
  ['Portland', 'ポートランド', '포틀랜드', '波特兰'], ['Portland, OR', 'ポートランド', '포틀랜드', '波特兰'],
  ['Seattle', 'シアトル', '시애틀', '西雅图'], ['Seattle, WA', 'シアトル', '시애틀', '西雅图'],
  ['LA', 'ロス', 'LA', '洛杉矶'], ['Los Angeles, CA', 'ロサンゼルス', '로스앤젤레스', '洛杉矶'],
  ['Chicago', 'シカゴ', '시카고', '芝加哥'], ['Chicago, IL', 'シカゴ', '시카고', '芝加哥'],
  ['DC', 'DC', '워싱턴 DC', '华盛顿'], ['Washington, DC', 'ワシントンDC', '워싱턴 DC', '华盛顿'],
  ['NY', 'NY', '뉴욕', '纽约'], ['New York, NY', 'ニューヨーク', '뉴욕', '纽约'],
  ['Tokyo', '東京', '도쿄', '东京'], ['Fukuoka', '福岡', '후쿠오카', '福冈'], ['Seoul', 'ソウル', '서울', '首尔'], ['Busan', '釜山', '부산', '釜山'],
  // Front page
  ['Carving my way to scratch,', 'スクラッチを目指して、', '스크래치 골퍼를 향해,', '向零差点迈进，'],
  ['one bucket a day.', '毎日ひとカゴ。', '하루 한 바구니씩.', '每天一筐球。'],
  ['Watch the latest', '最新動画を見る', '최신 영상 보기', '观看最新视频'],
  ['Subscribe on YouTube', 'YouTubeで登録', '유튜브 구독', '订阅 YouTube'],
  ['Latest from the range', '練習場の最新動画', '연습장 최신 영상', '练习场最新视频'],
  ['See all on YouTube', 'YouTubeですべて見る', '유튜브에서 모두 보기', '在 YouTube 查看全部'],
  ['One bucket at a time', 'ひとカゴずつ', '한 바구니씩', '一筐一筐来'],
  ['Range sessions and backyard net practice, about five days a week. A launch monitor sits behind the ball on every swing, so every video comes with the real numbers: carry, ball speed, launch and club speed.', '練習場と自宅の庭のネットで、週に5日ほど練習しています。毎スイング、ボールの後ろに弾道計測器を置いているので、どの動画にも本物の数字が出ます。キャリー、ボール初速、打ち出し角、ヘッドスピードです。', '연습장과 뒷마당 네트에서 일주일에 5일 정도 연습합니다. 스윙마다 공 뒤에 측정기를 두기 때문에 모든 영상에 실제 수치가 나옵니다. 캐리, 볼 스피드, 발사각, 클럽 스피드입니다.', '每周大约练五天，在练习场或自家后院的球网。每次挥杆球后都放着测距设备，所以每个视频都有真实数据：飞行距离、球速、起飞角和杆头速度。'],
  ['Hit a bucket and work through the bag, wedges up to driver.', 'ひとカゴ打つ。ウェッジからドライバーまで順番に。', '한 바구니를 치며 웨지부터 드라이버까지 차례로.', '打一筐球，从挖起杆一路打到一号木。'],
  ['Pull the best swing with each club and put the numbers on screen.', '各クラブのベストショットを選び、数字を画面に出す。', '클럽별 최고의 스윙을 골라 화면에 수치를 넣는다.', '挑出每支球杆最好的一杆，把数据放到画面上。'],
  ['Post it, then go hit another bucket. Repeat until scratch.', '投稿したら、またひとカゴ。スクラッチになるまで続ける。', '올리고 나서 또 한 바구니. 스크래치가 될 때까지 반복.', '发布，然后再去打一筐。直到零差点。'],
  ['In the bag', 'クラブセッティング', '사용 클럽', '我的球包'],
  ['Fairway woods', 'フェアウェイウッド', '페어웨이 우드', '球道木'],
  ['3 wood, 5 wood', '3番・5番', '3번, 5번', '3号木、5号木'],
  ['Hybrid', 'ユーティリティ', '유틸리티', '铁木杆'],
  ['Irons', 'アイアン', '아이언', '铁杆'], ['4 to 9', '4番〜9番', '4번~9번', '4号至9号'],
  ['Mizuno PW, 52°, 56°', 'Mizuno PW, 52°, 56°', 'Mizuno PW, 52°, 56°', 'Mizuno PW, 52°, 56°'],   // lofts, not temperatures
  ['Wedges', 'ウェッジ', '웨지', '挖起杆'],
  ['Follow along', 'フォローする', '함께하기', '一起关注'],
  ['New videos every day', '毎日新しい動画', '매일 새 영상', '每天更新视频'],
  ['Catch every session as it drops on your favorite app.', 'お好きなアプリで毎回の練習をチェック。', '좋아하는 앱에서 매번의 연습을 만나보세요.', '在你喜欢的应用上观看每次练习。'],
  // Sessions
  ['One bucket. Every club.', 'ひとカゴで全クラブ。', '한 바구니로 모든 클럽을.', '一筐球，打遍所有球杆。'],
  ['Balls to clear the ladder', '全クラブクリアまでの球数', '모든 클럽 클리어까지 친 공', '全部球杆达标所用球数'],
  ['The first time I cleared the bucket', '初めて全クラブをクリアした日', '처음으로 모든 클럽을 클리어한 날', '第一次全部达标'],
  ['Session library', '記録一覧', '전체 기록', '全部记录'],
  ['Highlights', 'ハイライト', '하이라이트', '精彩集锦'],
  ['Highlight video coming soon.', 'ハイライト動画は近日公開。', '하이라이트 영상이 곧 올라옵니다.', '精彩视频即将上线。'],
  ['The ladder', 'クラブ別の結果', '클럽별 결과', '各球杆成绩'],
  ['Every shot', '全ショット', '모든 샷', '每一杆'],
  ['Need', '必要', '목표', '目标'], ['Balls', '球数', '공 수', '球数'], ['Cleared', 'クリア', '클리어', '达标'], ['Miss', 'ミス', '미스', '失误'],
  ['L and R are yards off line', 'LとRは左右のずれ（ヤード）', 'L과 R은 좌우로 벗어난 야드', 'L 和 R 是左右偏离的码数'],
  ['no data', 'データなし', '데이터 없음', '无数据'], ['not yet', '未クリア', '아직', '未达标'],
  ["Couldn't load the sessions. Try again in a few minutes.", '記録を読み込めませんでした。数分後にもう一度お試しください。', '기록을 불러오지 못했습니다. 몇 분 후 다시 시도하세요.', '无法加载记录，请几分钟后再试。'],
  // Library
  ['sessions', '回の練習', '회 연습', '次练习'], ['balls hit', '打った球', '친 공', '总球数'],
  ['cleared on first ball', '1球目でクリア', '첫 공에 클리어', '第一球就达标'], ['balls to clear all 13', '全13本クリアの最少球数', '13개 모두 클리어한 최소 공', '13支全部达标的最少球数'],
  ['Date', '日付', '날짜', '日期'], ['Balls to clear', 'クリアまでの球数', '클리어까지 공', '达标球数'],
  ['Tap a session to open it.', 'タップすると詳細が開きます。', '눌러서 자세히 볼 수 있습니다.', '点按即可查看详情。'],
  ['Back to the latest', '最新に戻る', '최신으로 돌아가기', '返回最新'],
  ['By club', 'クラブ別', '클럽별', '按球杆'], ['Best', 'ベスト', '최고', '最佳'], ['When', '日付', '날짜', '日期'], ['Avg balls', '平均球数', '평균 공', '平均球数'],
  ['Best is your longest carry. Avg balls is how many it takes to clear.', 'ベストは最長キャリー、平均球数はクリアまでにかかった球数です。', '최고는 가장 긴 캐리, 평균 공은 클리어까지 걸린 공의 수입니다.', '最佳是最远飞行距离，平均球数是达标所需的球数。'],
  ['Last 5 sessions', '最近の5回', '최근 5회', '最近5次'],
  ['Blue means it cleared that day.', '青はその日にクリアしたクラブです。', '파란색은 그날 클리어한 클럽입니다.', '蓝色表示当天达标。'],
  ['A club clears when its carry reaches the number it needs that day. The sand wedge clears at 80 or under. Every other swing is a miss.', 'その日に必要なキャリーに届けばクリアです。サンドは80ヤード以下でクリア。それ以外はミスになります。', '그날 필요한 캐리에 도달하면 클리어입니다. 샌드 웨지는 80야드 이하면 클리어. 나머지는 모두 미스입니다.', '飞行距离达到当天目标即达标。沙坑杆80码或以下达标，其余都算失误。'],
  ["What it needs is the full rung minus Weather+, which covers cold, rain and the launch monitor's margin. Weather+ is my own scoring rule and takes off less for cold than", '必要な距離は、元の目標からWeather+（寒さ、雨、計測器の誤差）を引いた数字です。Weather+は自分用の採点ルールで、寒さの分は次のページより少なめです:', '목표는 원래 목표에서 Weather+(추위, 비, 측정기 오차)를 뺀 값입니다. Weather+는 제 채점 규칙이며, 추위로 빼는 양이 다음 페이지보다 적습니다:', '目标是原目标减去 Weather+（寒冷、下雨和设备误差）。Weather+ 是我自己的评分规则，寒冷扣除得比这一页少：'],
  ['All carries are range balls.', 'キャリーはすべてレンジ球です。', '모든 캐리는 연습공 기준입니다.', '所有距离均为练习球。']
];

let lang = 'en';
try { lang = localStorage.getItem('dbLang') || 'en'; } catch (e) {}
const col = Math.max(0, LANGS.findIndex(l => l[0] === lang));
const DICT = new Map(WORDS.map(w => [w[0], w[col]]));
const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '), DAYS = 'Sun Mon Tue Wed Thu Fri Sat'.split(' ');
const M = MONTHS.join('|'), D = DAYS.join('|');
const pick = (...three) => three[col - 1];
const month = m => MONTHS.indexOf(m) + 1;
const weekday = d => pick('日月火水木金土', '일월화수목금토', '日一二三四五六')[DAYS.indexOf(d)];
const dayWord = d => col === 3 ? '周' + weekday(d) : weekday(d);
// Every other language gets metric weather: °C, mm of rain and m/s of wind. Yards stay yards.
const mm = inches => { const v = inches * 25.4; return v < 1 ? v.toFixed(1) : Math.round(v); };
const ms = mph => Math.round(mph * 0.447);
const celsius = text => text.replace(/(-?\d+)(?:–(-?\d+))?°(?!C)F?/g, (_, a, b) => {
  const c = f => Math.round((f - 32) / 1.8) + 0;
  return (b === undefined || c(a) === c(b) ? c(a) : c(a) + '~' + c(b)) + '°C';
});
const compass = d => ({ N: ['北', '북', '北'], NE: ['北東', '북동', '东北'], E: ['東', '동', '东'], SE: ['南東', '남동', '东南'], S: ['南', '남', '南'], SW: ['南西', '남서', '西南'], W: ['西', '서', '西'], NW: ['北西', '북서', '西北'] })[d][col - 1];
const windWord = s => {
  const [n, , way] = s.split(' ');   // like '3 yards farther'
  return { shorter: pick(`${n}ヤード短い`, `${n}야드 짧게`, `近${n}码`), farther: pick(`${n}ヤード長い`, `${n}야드 길게`, `远${n}码`), left: pick(`左へ${n}ヤード`, `왼쪽 ${n}야드`, `偏左${n}码`), right: pick(`右へ${n}ヤード`, `오른쪽 ${n}야드`, `偏右${n}码`) }[way] || pick('変化なし', '변화 없음', '无影响');
};
const say = s => DICT.get(s) || s;

// Lines with a number, a date or a place in them.
function metres(ft) { const h = Math.round(ft.replace(',', '') / 3.281 / 10) * 10; return pick(`標高${h}m`, `고도 ${h}m`, `海拔${h}米`); }   // elevation
const PATTERNS = [
  [new RegExp(`^(${D})$`), (_, d) => dayWord(d)],
  [new RegExp(`^(${M}) (\\d+)$`), (_, m, d) => month(m) + '/' + d],
  [new RegExp(`^(${D}), (${M}) (\\d+), (\\d+)$`), (_, w, m, d, y) => pick(`${y}年${month(m)}月${d}日（${weekday(w)}）`, `${y}년 ${month(m)}월 ${d}일 (${weekday(w)})`, `${y}年${month(m)}月${d}日 ${dayWord(w)}`)],
  [/^(\d+) of (\d+)$/, (_, a, b) => a + ' / ' + b],
  [/^Elevation, ([\d,]+) ft$/, (_, ft) => metres(ft)],
  [/^Weather right now (?:in|at) (.+) ▾$/, (_, p) => pick(`${say(p)}の今の天気`, `${say(p)}의 현재 날씨`, `${say(p)}当前天气`) + ' ▾'],
  [/^Weather for today, 11 to 2, (?:in|at) (.+) ▾$/, (_, p) => pick(`${say(p)}の今日11〜14時の天気`, `${say(p)}의 오늘 11~14시 날씨`, `${say(p)}今天11至14点天气`) + ' ▾'],
  [new RegExp(`^Weather for (${D}), (${M}) (\\d+) (?:in|at) (.+) ▾$`), (_, w, m, d, p) => pick(`${say(p)}の${month(m)}/${d}（${weekday(w)}）の天気`, `${say(p)}의 ${month(m)}/${d}(${weekday(w)}) 날씨`, `${say(p)}${month(m)}/${d}（${dayWord(w)}）天气`) + ' ▾'],
  [/^Now: (.+)$/, (_, t) => pick('今: ', '지금: ', '现在：') + t],
  [/^11 AM to 2 PM: (.+)$/, (_, t) => pick('11〜14時: ', '11~14시: ', '11至14点：') + t],
  [/^([\d,]+) ft: (.+)$/, (_, ft, n) => `${metres(ft)}: ${n}`],
  [/^Elevation: ([\d,]+) ft, (.+)$/, (_, ft, n) => `${metres(ft)}: ${n}`],
  [/^dry$/, () => pick('雨なし', '비 없음', '无雨')],
  [/^raining$/, () => pick('雨', '비', '有雨')],
  [/^([\d.]+) in rain$/, (_, n) => pick(`雨${mm(n)}mm`, `비 ${mm(n)}mm`, `降雨${mm(n)}mm`)],
  [/^(.+°C) rain$/, (_, t) => t + pick(' 雨', ' 비', ' 雨')],
  [/^([+-]?\d+) yd$/, (_, n) => n + pick('ヤード', '야드', '码')],
  [/^wind (\d+) mph from (\w+)$/, (_, n, d) => pick(`${compass(d)}の風${ms(n)}m`, `${compass(d)}풍 ${ms(n)}m/s`, `${compass(d)}风${ms(n)}m/s`)],
  [/^Wind (\d+) mph from (\w+)$/, (_, n, d) => pick(`${compass(d)}の風 ${ms(n)}m`, `${compass(d)}풍 ${ms(n)}m/s`, `${compass(d)}风 ${ms(n)}m/s`)],
  [/^Wind (\d+) mph$/, (_, n) => pick(`風速 ${ms(n)}m`, `풍속 ${ms(n)}m/s`, `风速 ${ms(n)}m/s`)],
  [/^(\d+) mph (.+)$/, (_, n, s) => `${ms(n)}${pick('m', 'm/s', 'm/s')} ${say(s)}`],
  [/^Your shot: (.+)$/, (_, s) => pick('ショット: ', '내 샷: ', '你这一杆：') + say(s)],
  [/^(?:([+-]\d+) yards?)?(?:, )?(?:(\d+) (left|right))?$/, (_, y, n, way) => [y && y + pick('ヤード', '야드', '码'), n && windWord(`${n} yards ${way}`)].filter(Boolean).join(pick('、', ', ', '，'))],
  [/^Mint Valley range: (.+)$/, (_, s) => pick('ミントバレー練習場: ', '민트 밸리 연습장: ', 'Mint Valley 练习场：') + say(s)],
  [/^Normal ball: (\d+) yards? shorter into it, (\d+) farther with it, (\d+) sideways$/, (_, a, b, c) => pick(`普通の高さ: 向かい風で${a}ヤード短く、追い風で${b}ヤード長く、横風で${c}ヤード流れる`, `보통 높이: 맞바람 ${a}야드 짧게, 뒷바람 ${b}야드 길게, 옆바람 ${c}야드 밀림`, `普通球高：逆风近${a}码，顺风远${b}码，侧风偏${c}码`)],
  [/^Normal ball: (.+)$/, (_, s) => pick('普通の高さ: ', '보통 높이: ', '普通球高：') + s.split(', ').map(windWord).join(pick('、', ', ', '，'))],
  [/^Clubs cleared in (\d+) balls$/, (_, n) => pick(`本クリア、${n}球`, `개 클리어, 공 ${n}개`, `支达标，用了${n}球`)],
  [/^First driver: (\d+) yards, cleared$/, (_, n) => pick(`最初のドライバー: ${n}ヤード、クリア`, `첫 드라이버: ${n}야드, 클리어`, `第一杆一号木：${n}码，达标`)],
  [/^Couldn't load the weather for (.+)\.$/, (_, p) => pick(`${say(p)}の天気を読み込めませんでした。`, `${say(p)}의 날씨를 불러오지 못했습니다.`, `无法加载${say(p)}的天气。`)],
  [/^Couldn't find ZIP code (\d+)\.$/, (_, z) => pick(`ZIPコード${z}が見つかりません。`, `우편번호 ${z}을(를) 찾을 수 없습니다.`, `找不到邮编${z}。`)]
];
function translate(text) {
  const t = text.trim();
  if (DICT.has(t)) return DICT.get(t);
  if (/°(?!C)/.test(t)) return translate(celsius(t));
  for (const [re, fn] of PATTERNS) if (re.test(t) && !(t.includes(' · ') && !/ ▾$/.test(t))) return t.replace(re, fn);
  if (t.includes(' · ')) {
    const lead = t.match(/^(Now|11 AM to 2 PM): (.+)$/);
    if (lead) return translate(lead[1] + ': x').replace(/x$/, '') + translate(lead[2]);
    return t.split(' · ').map(translate).join(' · ');
  }
  return t;
}
function swap(node) {
  if (node.nodeType === 3) {
    if (!node.parentElement) return;   // already replaced by something newer
    if (!/[A-Za-z°]/.test(node.data) || node.parentElement.closest('script, style, .langs')) return;
    const from = node.data.trim(), to = translate(from);
    if (to !== from) node.data = node.data.replace(from, () => to);
  } else if (node.nodeType === 1) {
    if (node.placeholder) node.placeholder = translate(node.placeholder);
    node.childNodes.forEach(swap);
  }
}

// The language links at the bottom of the page.
const bar = document.createElement('span');
bar.className = 'langs';
bar.innerHTML = LANGS.map(([id, name], k) => `<button type="button" lang="${id}" data-lang="${id}"${k === col ? ' aria-pressed="true"' : ''}>${name}</button>`).join('');
bar.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  try { localStorage.setItem('dbLang', b.dataset.lang); } catch (err) {}
  location.reload();
});
document.querySelector('footer .wrap').append(bar);

if (col) {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  swap(document.body);
  // Text the page writes later (weather, tables, sessions) gets translated as it lands.
  new MutationObserver(list => list.forEach(m => m.type === 'characterData' ? swap(m.target) : m.addedNodes.forEach(swap)))
    .observe(document.body, { childList: true, characterData: true, subtree: true });
}
// Going back to a page the browser kept: show it in the language picked since.
addEventListener('pageshow', e => {
  if (!e.persisted) return;
  try { if ((localStorage.getItem('dbLang') || 'en') !== lang) location.reload(); } catch (err) {}
});
