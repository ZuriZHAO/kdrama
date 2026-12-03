// UI messages use Chinese source text, followed by Korean and English.
const mapMessages = {
  "此处为追思场馆，请尊重祭扫家属，遵守馆方的入内及拍摄规定。": ["추모시설입니다. 유가족을 배려하고 시설의 출입 및 촬영 규정을 지켜 주세요.", "This is a memorial hall. Respect visiting families and follow the venue’s rules on access and photography."],
  "园方公告列明，剧组定于 2021 年 12 月 26 日在基督教专馆拍摄，演员为朴海镇和秦基周。播出集数待核实。": ["공원 공지에 따르면 2021년 12월 26일 기독교전용관에서 박해진과 진기주의 촬영이 예정되어 있었습니다. 방송 회차는 확인 중입니다.", "The park announced a shoot with Park Hae-jin and Jin Ki-joo in its Christian memorial hall for December 26, 2021. The episode has yet to be verified."],
  "取景地数据未能加载": ["촬영지 데이터를 불러올 수 없습니다.","Couldn’t load the location catalog."],
  "电视剧": ["드라마","TV series"],
  "电影": ["영화","Films"],
  "综艺": ["예능","Variety"],
  "首尔市": ["서울시","Seoul"],
  "釜山市": ["부산시","Busan"],
  "大邱市": ["대구시","Daegu"],
  "仁川市": ["인천시","Incheon"],
  "光州市": ["광주시","Gwangju"],
  "大田市": ["대전시","Daejeon"],
  "蔚山市": ["울산시","Ulsan"],
  "世宗市": ["세종시","Sejong"],
  "← 返回地图": ["← 지도로 돌아가기","← Back to map"],
  "清空": ["지우기","Clear"],
  "{0}取景地 · {1}截图": ["촬영지 {0}곳 · 스틸컷 {1}장","Locations: {0} · Stills: {1}"],
  "首尔特别市": ["서울특별시","Seoul"],
  "釜山广域市": ["부산광역시","Busan"],
  "大邱广域市": ["대구광역시","Daegu"],
  "仁川广域市": ["인천광역시","Incheon"],
  "光州广域市": ["광주광역시","Gwangju"],
  "大田广域市": ["대전광역시","Daejeon"],
  "蔚山广域市": ["울산광역시","Ulsan"],
  "世宗特别自治市": ["세종특별자치시","Sejong"],
  "京畿道": ["경기도","Gyeonggi"],
  "江原特别自治道": ["강원특별자치도","Gangwon"],
  "忠清北道": ["충청북도","North Chungcheong"],
  "忠清南道": ["충청남도","South Chungcheong"],
  "全北特别自治道": ["전북특별자치도","North Jeolla"],
  "全罗南道": ["전라남도","South Jeolla"],
  "庆尚北道": ["경상북도","North Gyeongsang"],
  "庆尚南道": ["경상남도","South Gyeongsang"],
  "济州特别自治道": ["제주특별자치도","Jeju"],
  "★ 已收藏": ["★ 저장됨","★ Saved"],
  "☆ 收藏地点": ["☆ 장소 저장","☆ Save location"],
  "✓ 已到访 {0}": ["✓ 방문함 {0}","✓ Visited {0}"],
  "记录到访": ["방문 기록","Mark as visited"],
  "✓ 已定位签到 {0}": ["✓ 체크인 {0}","✓ Checked in {0}"],
  "现场定位签到": ["현장 체크인","Check in here"],
  "定位误差约 {0} 米，精度不足；请到室外重试。": ["위치 오차가 약 {0}m입니다. 실외에서 다시 시도해 주세요.","Location accuracy is about {0} m. Try again outdoors."],
  "当前位置距点位约 {0} 米，尚未进入约 {1} 米的签到范围。": ["현재 촬영지에서 약 {0}m 떨어져 있습니다. 체크인 반경은 약 {1}m입니다.","You’re about {0} m away. Check in within about {1} m."],
  "本机已记录签到。点位约 {0} 米处；此记录不证明拍摄机位准确。": ["체크인을 저장했습니다. 촬영지까지 약 {0}m이며 촬영 지점의 정확성을 확인하는 기록은 아닙니다.","Check-in saved on this device, about {0} m from the pin. This does not verify the camera position."],
  "定位签到需要 HTTPS 或 localhost，并且浏览器支持位置权限。": ["위치 체크인에는 HTTPS 또는 localhost와 위치 권한이 필요합니다.","Check-in requires HTTPS or localhost and permission to use your location."],
  "定位中…": ["위치 확인 중…","Locating…"],
  "正在请求当前位置；坐标不会上传或保存。": ["현재 위치를 요청하고 있습니다. 좌표는 전송하거나 저장하지 않습니다.","Requesting your location. Coordinates stay private and are never stored."],
  "请检查浏览器的位置权限": ["브라우저 위치 권한을 확인해 주세요","Check your browser’s location permission"],
  "定位失败：{0}": ["위치 확인 실패: {0}","Location unavailable: {0}"],
  "没有符合条件的地点": ["조건에 맞는 촬영지가 없습니다","No matching locations"],
  "当前位置附近的取景地": ["내 주변 촬영지","Filming locations nearby"],
  "最近的取景地（当前位置较远）": ["가장 가까운 촬영지 (현재 위치에서 멀리 있음)","Nearest filming locations (far from you)"],
  "{0} · 约 {1} km": ["{0} · 약 {1} km","{0} · about {1} km"],
  "不支持定位": ["위치 기능 미지원","Location unavailable"],
  "附近取景地": ["주변 촬영지","Nearby locations"],
  "定位失败，重试": ["위치 확인 실패, 재시도","Retry location"],
  "上一站直线距离约 {0} km": ["이전 장소에서 직선거리 약 {0} km","About {0} km from the previous stop in a straight line"],
  "NAVER App 公交路线 ↗": ["네이버 지도 대중교통 ↗","Transit in NAVER Map ↗"],
  " · 已到访 {0}": [" · 방문일 {0}"," · Visited {0}"],
  "查看地点": ["장소 보기","View location"],
  "NAVER 地图 ↗": ["네이버 지도 ↗","NAVER Map ↗"],
  "上移{0}": ["{0} 위로 이동","Move {0} up"],
  "下移{0}": ["{0} 아래로 이동","Move {0} down"],
  "还没有收藏地点。在地点详情点击「收藏地点」即可添加行程站点。": ["저장한 장소가 없습니다. 장소 상세에서 별표를 눌러 일정을 만들어 보세요.","Save a location from its details to add your first stop."],
  "示意点": ["대략적 위치","Approximate location"],
  "地点已核实": ["장소 확인됨","Venue verified"],
  "机位已核实": ["촬영 지점 확인됨","Camera position verified"],
  "← 已选作品": ["← 선택한 작품","← Selected titles"],
  "← 全部作品": ["← 전체 작품","← All titles"],
  "韩国境外": ["해외","Outside Korea"],
  "作品": ["작품","Titles"],
  "{0} 区域": ["지역 {0}곳","Regions: {0}"],
  "{0}取景地": ["촬영지 {0}곳","Locations: {0}"],
  "{0} 部": ["작품 {0}편","Titles: {0}"],
  " · {0} 张截图": [" · 스틸컷 {0}장"," · Stills: {0}"],
  "{0} 处取景地{1}": ["촬영지 {0}곳{1}","Locations: {0}{1}"],
  "查看{0}，{1}，{2}": ["{0} 보기 · {1} · {2}","View {0}, {1}, {2}"],
  "没有找到近期更新的作品。": ["최근 업데이트된 작품이 없습니다.","No recently updated titles match."],
  "没有找到相关作品。": ["검색 결과가 없습니다.","No matching titles."],
  "{0} 处": ["{0}곳","Locations: {0}"],
  "未分组": ["미분류","Ungrouped"],
  "{0}截图 · 查看详情": ["스틸컷 {0}장 · 상세 보기","Stills: {0} · View details"],
  "查看{0}": ["{0} 보기","View {0}"],
  "这部作品还没有地点，欢迎投稿。": ["등록된 촬영지가 없습니다. 첫 장소를 제보해 주세요.","No filming locations yet. Contribute the first one."],
  "{0} 场景图片": ["{0} 스틸컷","Still from {0}"],
  "放大当前场景截图": ["현재 스틸컷 확대","Enlarge current still"],
  "暂无截图": ["스틸컷 없음","No still available"],
  "查看地点资料与导航信息": ["장소 정보 및 길 찾기","Location details and directions"],
  "← 上一场景": ["← 이전 장면","← Previous scene"],
  "下一场景 →": ["다음 장면 →","Next scene →"],
  "制作对比图": ["비교 사진 만들기","Compare photos"],
  "查看详情": ["상세 보기","View details"],
  "★ 收藏中": ["★ 저장한 장소만","★ Saved only"],
  "☆ 收藏": ["☆ 즐겨찾기","☆ Saved"],
  "作品类别": ["작품 유형","Categories"],
  "NAVER 地图": ["네이버 지도","NAVER Map"],
  "Kakao 地图": ["카카오맵","Kakao Map"],
  "第 {0} 集": ["{0}회","Episode {0}"],
  "集数与时间点待核实": ["회차 및 시간 미확인","Episode and timestamp unverified"],
  "场景图片": ["스틸컷","Scene still"],
  "场景来源：{0} ↗": ["장면 출처: {0} ↗","Scene source: {0} ↗"],
  "集数依据：{0} ↗": ["회차 출처: {0} ↗","Episode source: {0} ↗"],
  "放大查看场景图片": ["스틸컷 확대","Enlarge still"],
  "制作实拍对比图 ↗": ["현장 사진과 비교 ↗","Compare with your photo ↗"],
  "场景 {0} · {1}": ["장면 {0} · {1}","Scene {0} · {1}"],
  "最近更正": ["최근 수정","Latest correction"],
  "坐标依据待核实": ["좌표 출처 미확인","Coordinate source pending"],
  "地图点位仅用于探索地点附近，不代表精确拍摄机位。出发前请在导航地图中核对位置与开放情况。": ["주변을 둘러보기 위한 대략적인 위치입니다. 방문 전 지도에서 정확한 위치와 개방 여부를 확인해 주세요.","This pin marks the general area. Check the location and opening information before visiting."],
  "请按资料来源与现场情况核对入口、拍摄位置和开放状态。": ["자료와 현장 안내를 통해 입구, 촬영 지점, 개방 여부를 확인해 주세요.","Check the sources and on-site information for access, camera position and opening times."],
  "暂无来源，待核实": ["출처 미확인","Source pending"],
  "待核实": ["확인 대기","Unverified"],
  "补充／更正": ["추가 및 수정","Suggest an update"],
  "韩文地址": ["한국어 주소","Local address"],
  "到访提示": ["방문 안내","Visitor notes"],
  "资料来源与点位核验": ["출처와 위치 검증","Sources and location verification"],
  "点位状态": ["위치 상태","Location status"],
  "取景来源": ["촬영지 출처","Filming source"],
  "坐标依据": ["좌표 출처","Coordinate source"],
  "核验日期": ["확인 날짜","Verification date"],
  "本机已保存定位签到记录，不作为公开点位核验。": ["체크인은 이 기기에만 저장되며 공개 위치 검증에 사용되지 않습니다.","Check-ins are saved on this device and do not verify a public pin."],
  "定位签到只记录日期。示意点范围约 700 米，已核实地点范围约 300 米。": ["체크인은 날짜만 저장합니다. 대략적 위치는 반경 약 700m, 확인된 장소는 약 300m 안에서 가능합니다.","Check-ins save only the date. The radius is about 700 m for approximate pins and 300 m for verified venues."],
  "本地轮廓地图": ["로컬 윤곽 지도","Offline outline map"],
  "本地轮廓地图（街道图暂不可用）": ["로컬 윤곽 지도 (도로 지도 이용 불가)","Outline map (street map unavailable)"],
  "地图边界：Natural Earth / geoBoundaries": ["지도 경계: Natural Earth / geoBoundaries","Boundaries: Natural Earth / geoBoundaries"],
  "首尔": ["서울","Seoul"],
  "仁川": ["인천","Incheon"],
  "江陵": ["강릉","Gangneung"],
  "大田": ["대전","Daejeon"],
  "大邱": ["대구","Daegu"],
  "浦项": ["포항","Pohang"],
  "釜山": ["부산","Busan"],
  "济州": ["제주","Jeju"],
  "在此提交取景地 ↗": ["이곳에 촬영지 제보 ↗","Add a location here ↗"],
  "取消选择": ["선택 해제","deselect"],
  "加入地图": ["지도에 추가","add to map"],
  "{0}：当前视野 {1} 处，点击{2}": ["{0} · 지도에 {1}곳 · {2}","{0} · {1} in view · {2}"],
  " · 已选 ": [" · 선택 "," · Selected: "],
  " 部": ["편"," "],
  " · 可多选": [" · 복수 선택 가능"," · Select multiple"],
  "当前视野 {0} 部作品{1}": ["현재 지도에 작품 {0}편{1}","Titles in view: {0}{1}"],
  "展开": ["펼치기","Expand"],
  "收起": ["접기","Collapse"],
  "OpenFreeMap 街道地图": ["OpenFreeMap 도로 지도","OpenFreeMap street map"],
  "地图样式请求失败：{0}": ["지도 스타일 요청 실패: {0}","Map style request failed: {0}"],
  "浏览器无法保存记录，原记录未替换。": ["브라우저가 데이터를 저장하지 못했습니다. 기존 기록은 유지됩니다.","This browser could not save the data. Your previous records are intact."],
  "已导出收藏顺序、到访与签到日期；没有设备定位坐标。": ["즐겨찾기 순서와 방문 및 체크인 날짜를 내보냈습니다. 기기 좌표는 포함되지 않습니다.","Exported saved locations, order, visits and check-ins. Device coordinates are excluded."],
  "备份文件不能超过 1 MB。": ["백업 파일은 1 MB 이하여야 합니다.","Backup files must be 1 MB or smaller."],
  "其中 ": ["이 중 ","Of these, "],
  " 个已不存在的地点会跳过。": ["곳은 더 이상 존재하지 않아 건너뜁니다."," missing locations will be skipped."],
  "将导入 {0} 个收藏、{1} 条到访、{2} 条签到记录。{3}": ["즐겨찾기 {0}곳, 방문 {1}건, 체크인 {2}건을 가져옵니다. {3}","Importing {0} saved locations, {1} visits and {2} check-ins. {3}"],
  "请选择合并或替换，确认前不会更改本机记录。": ["병합 또는 교체를 선택하세요. 확인 후에 적용됩니다.","Choose merge or replace, then confirm to apply."],
  "用导入文件替换本机收藏、到访和签到记录？建议先导出备份。": ["이 기기의 기록을 가져온 파일로 교체할까요? 먼저 백업하는 것이 좋습니다.","Replace this device’s saved locations, visits and check-ins? You can export a backup first."],
  "记录已保存到当前浏览器。": ["이 브라우저에 저장했습니다.","Saved in this browser."],
  "行程链接已复制，只包含地点和顺序。": ["일정 링크를 복사했습니다. 장소와 순서만 포함되어 있습니다.","Route link copied. It contains only locations and their order."],
  "请复制下方行程链接。": ["아래 일정 링크를 복사해 주세요.","Copy the route link below."],
  "已合并到你的收藏与行程，原有记录已保留。": ["기존 기록을 유지하고 일정과 즐겨찾기를 병합했습니다.","Added to your route and saved locations. Existing records were preserved."],
  "这是行程预览，尚未加入你的收藏。": ["공유 일정 미리보기입니다. 아직 저장하지 않았습니다.","Preview of a shared route. It hasn’t been saved yet."],
  " {0} 个地点已不存在。": [" {0}곳은 더 이상 존재하지 않습니다."," Missing locations: {0}."],
  "Kdrama · 韩国影视综艺取景地地图": ["Kdrama · 한국 드라마·영화·예능 촬영지 지도","Kdrama · Korean Filming Locations"],
  "地图脚本未能加载，请查看地点列表。": ["지도를 불러오지 못했습니다. 장소 목록을 이용해 주세요.","The map could not load. Browse the location list instead."],
  "当前视野内的作品": ["현재 지도에 보이는 작품","Titles in view"],
  "清除选择": ["선택 해제","Clear selection"],
  "这一带暂无符合条件的作品，试试移动或缩小地图。": ["이 지역에는 조건에 맞는 작품이 없습니다. 지도를 이동하거나 축소해 보세요.","No matching titles here. Move the map or zoom out."],
  "正在加载街道地图": ["도로 지도 불러오는 중","Loading street map"],
  "虚线仅连接行程地点，不代表道路路线。": ["점선은 일정의 장소를 연결하며 실제 이동 경로가 아닙니다.","Dashed lines connect stops in order. Check a navigation app for directions."],
  "清除": ["지우기","Clear"],
  "半屏": ["반 화면","Half"],
  "影视综艺取景地地图": ["드라마·영화·예능 촬영지 지도","Filming locations"],
  "我的行程": ["내 일정","My route"],
  "投稿地点": ["장소 제보","Add a location"],
  "地区": ["지역","Regions"],
  "近期更新": ["최근 업데이트","Recent updates"],
  "热门作品": ["인기 작품","Popular"],
  "分组": ["그룹","Groups"],
  "集数": ["회차","Episodes"],
  "折叠": ["접기","Collapse"],
  "收起看地图": ["지도 보기","Back to map"],
  "← 上一张": ["← 이전 사진","← Previous"],
  "下一张 →": ["다음 사진 →","Next →"],
  "我的巡礼行程": ["나의 촬영지 일정","My filming route"],
  "按收藏顺序排列。可调整站点顺序；两点间显示的是直线距离，实际交通请在导航应用中确认。": ["저장한 순서대로 표시됩니다. 순서를 바꿀 수 있습니다. 거리는 직선거리이며 실제 경로는 지도 앱에서 확인하세요.","Stops appear in the order you saved them. Reorder them here and check a navigation app for travel directions."],
  "在地图查看行程": ["지도에서 일정 보기","Show route on map"],
  "分享行程": ["일정 공유","Share route"],
  "行程链接": ["일정 링크","Route link"],
  "备份与导入个人记录": ["기록 백업 및 가져오기","Back up or import records"],
  "收藏即行程站点，顺序会一起保存。到访与签到日期仅保存在本机。": ["즐겨찾기와 순서는 함께 저장됩니다. 방문 및 체크인 날짜는 이 기기에만 저장됩니다.","Your saved locations and their order make up your route. Visit and check-in dates stay on this device."],
  "导出备份": ["백업 내보내기","Export backup"],
  "导入备份文件": ["백업 파일 가져오기","Import backup file"],
  "合并，保留本机已有记录": ["기존 기록과 병합","Merge with existing records"],
  "替换本机全部记录": ["이 기기의 모든 기록 교체","Replace all records on this device"],
  "确认导入": ["가져오기 확인","Confirm import"],
  "分享的巡礼行程": ["공유된 촬영지 일정","Shared filming route"],
  "在地图查看": ["지도에서 보기","View on map"],
  "加入我的行程": ["내 일정에 추가","Add to my route"],
  "沿着韩国电视剧、电影和综艺的故事去旅行。探索取景地、地址与出行线索。": ["한국 드라마, 영화, 예능 촬영지와 주소를 찾아 여행을 계획하세요.","Explore filming locations from Korean series, films and variety shows."],
  "取景地地图": ["촬영지 지도","Filming locations map"],
  "韩国影视综艺取景地地图": ["한국 드라마·영화·예능 촬영지 지도","Korean filming locations map"],
  "当前地图视野内的作品": ["현재 지도에 보이는 작품","Titles in the current map view"],
  "济州岛": ["제주도","Jeju"],
  "全罗北道": ["전라북도","North Jeolla"],
  "江原道": ["강원도","Gangwon"],
  "界面语言": ["언어","Language"],
  "作品和取景地列表": ["작품 및 촬영지 목록","Titles and locations"],
  "列表高度": ["목록 높이","List height"],
  "Kdrama，返回地图": ["Kdrama, 지도로 돌아가기","Kdrama, return to map"],
  "搜索作品、类别、地点或城市": ["작품, 유형, 장소 또는 도시 검색","Search titles, categories, places or cities"],
  "浏览作品": ["작품 찾기","Browse titles"],
  "作品地点分类": ["작품별 장소 보기","Browse a title’s locations"],
  "折叠所有分组": ["모든 그룹 접기","Collapse all groups"],
  "展开所有分组": ["모든 그룹 펼치기","Expand all groups"],
  "关闭详情": ["상세 닫기","Close details"],
  "场景图片预览": ["스틸컷 미리보기","Scene still preview"],
  "关闭图片": ["사진 닫기","Close image"],
  "关闭行程": ["일정 닫기","Close route"],
  "导入方式": ["가져오기 방식","Import mode"],
  "关闭分享行程": ["공유 일정 닫기","Close shared route"],
  "江原道": ["강원도","Gangwon"],
  "全罗北道": ["전라북도","North Jeolla"],
  "水原": ["수원","Suwon"],
  "世宗": ["세종","Sejong"],
  "光州": ["광주","Gwangju"],
  "蔚山": ["울산","Ulsan"],
  "保宁": ["보령","Boryeong"],
  "南山公园": ["남산공원","Namsan Park"],
  "加拿大": ["캐나다","Canada"],
  "日本": ["일본","Japan"],
  "德国": ["독일","Germany"],
  "意大利": ["이탈리아","Italy"],
  "卡尔加里": ["캘거리","Calgary"],
  "班夫": ["밴프","Banff"],
  "罗马": ["로마","Rome"],
  "佛罗伦萨": ["피렌체","Florence"],
  "柏林": ["베를린","Berlin"],
  "坎莫尔": ["캔모어","Canmore"],
  "卡纳纳斯基斯": ["캐나내스키스","Kananaskis"],
  "锡耶纳": ["시에나","Siena"],
  "蒙塔尔奇诺": ["몬탈치노","Montalcino"],
  "白露里治奥": ["바뇨레조","Bagnoregio"],
  "佩鲁贾": ["페루자","Perugia"],
  "镰仓": ["가마쿠라","Kamakura"],
  "藤泽": ["후지사와","Fujisawa"],
  "江之岛": ["에노시마","Enoshima"],
  "神奈川": ["가나가와","Kanagawa"],
  "艾伯塔": ["앨버타","Alberta"],
  "魁北克城": ["퀘벡시","Québec City"],
  "老城": ["구시가지","Old Town"],
  "托斯卡纳": ["토스카나","Tuscany"],
  "全州": ["전주","Jeonju"],
  "完山区": ["완산구","Wansan-gu"],
  "八达区": ["팔달구","Paldal-gu"],
  "钟路区": ["종로구","Jongno-gu"],
  "麻浦区": ["마포구","Mapo-gu"],
  "龙山区": ["용산구","Yongsan-gu"],
  "永登浦区": ["영등포구","Yeongdeungpo-gu"],
  "中区": ["중구","Jung-gu"],
  "清河面": ["청하면","Cheongha-myeon"],
  "机张郡": ["기장군","Gijang-gun"],
  "历史取景资料，现状及开放情况待确认；请按场所规定参观。": ["과거 촬영 기록입니다. 방문 전에 현재 상태와 개방 여부를 확인하고 현장 규정을 따라 주세요.","Based on historical filming records. Check current access before visiting and follow local rules."],
  "场所现状及开放情况请在出发前确认；具体拍摄机位待核实。": ["방문 전 개방 여부를 확인해 주세요. 정확한 촬영 지점은 확인 중입니다.","Check access before visiting. The exact filming position is unverified."],
  "韩国文化信息院取景资料收录为《{0}》拍摄地点，具体集数与场景机位待核实。": ["한국문화정보원 촬영지 자료에 {0} 촬영지로 등재되어 있습니다. 회차와 정확한 촬영 지점은 미확인입니다.","The Korea Culture Information Service lists this site as a filming location for {0}. The episode and camera position are unverified."],
  "公开取景资料将{0}列为《{1}》的拍摄地点；具体集数和机位待独立核实。": ["공개 자료에 따르면 {0}에서 {1}을 촬영했습니다. 회차와 정확한 촬영 지점은 미확인입니다.","Published filming records list {0} as a location for {1}. The episode and camera position are unverified."]
};

const mapLanguage = (() => {
  const requested = new URL(location.href).searchParams.get('lang');
  let saved;
  try { saved = localStorage.getItem('kdrama-language'); } catch {}
  return [requested, saved].find(value => ['zh', 'ko', 'en'].includes(value)) || 'zh';
})();

function tr(message, ...values) {
  const options = Object.hasOwn(mapMessages, message) ? mapMessages[message] : null;
  const format = options && mapLanguage !== 'zh' ? options[mapLanguage === 'ko' ? 0 : 1] : message;
  return values.length ? format.replace(/\{(\d+)\}/g, (_, index) => values[index] ?? '') : format;
}

function workTitle(work) {
  if (!work) return '';
  if (mapLanguage === 'ko') return work.original || work.title;
  if (mapLanguage === 'en') return work.titleEn || work.original || work.title;
  return work.title;
}

function placeName(place) {
  if (mapLanguage === 'en') return place.nameEn || place.romanized || place.ko || place.name;
  return mapLanguage === 'ko' ? place.ko || place.name : place.name;
}

function areaLabel(text) {
  if (!text) return '';
  const episode = /^第 (\d+) 集$/.exec(text);
  if (episode) return tr('第 {0} 集', episode[1]);
  return text.split(/( · |／)/).map(part => part === '／' && mapLanguage !== 'zh' ? ' / ' : tr(part)).join('');
}

function sceneDescription(scene, place) {
  const description = scene?.description || '';
  if (mapLanguage !== 'zh') {
    const work = seriesById[place.workId];
    const template = '韩国文化信息院取景资料收录为《{0}》拍摄地点，具体集数与场景机位待核实。';
    if (description.startsWith('韩国文化信息院取景资料收录为《')) return tr(template, workTitle(work));
    if (description.startsWith('公开取景资料将') && description.endsWith('具体集数和机位待独立核实。')) {
      return tr('公开取景资料将{0}列为《{1}》的拍摄地点；具体集数和机位待独立核实。', placeName(place), workTitle(work));
    }
  }
  return tr(description);
}

// The template is localized once, before dynamic map content is rendered.
document.documentElement.lang = mapLanguage === 'zh' ? 'zh-CN' : mapLanguage;
if (mapLanguage !== 'zh') {
  document.title = tr(document.title);
  const description = document.querySelector('meta[name="description"]');
  description.content = tr(description.content);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode, key = node.nodeValue.trim();
    if (key && Object.hasOwn(mapMessages, key)) node.nodeValue = node.nodeValue.replace(key, tr(key));
  }
  for (const el of document.querySelectorAll('[aria-label], [placeholder], [title]')) {
    for (const attr of ['aria-label', 'placeholder', 'title']) {
      const key = el.getAttribute(attr);
      if (key && Object.hasOwn(mapMessages, key)) el.setAttribute(attr, tr(key));
    }
  }
}
