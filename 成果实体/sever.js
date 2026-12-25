<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ClassFlow · 课堂签到与弹幕</title>
<style>
/* ===== 主题：沿用浅色青蓝配色 ===== */
:root{
  --dark:#0E2F3A; --teal:#0F6E8C; --teal2:#1497A8; --accent:#F27A4E;
  --gold:#E0A82E; --light:#F2F7F8; --card:#FFFFFF; --ink:#1B2B32;
  --mute:#5A6B73; --line:#D5E2E6; --ok:#2E8B57; --bad:#C0392B;
  --bg:#f3f7f8; --shadow:0 1px 2px rgba(14,47,58,.04);
}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{background:var(--bg);color:#17323b;font-family:"PingFang SC","Microsoft YaHei",system-ui,-apple-system,"Segoe UI",sans-serif;font-size:14px;line-height:1.7}
button,input,select{font-family:inherit}
a{color:var(--teal);text-decoration:none}
a:hover{text-decoration:underline}
.hidden{display:none !important}

/* ===== 顶部导航 ===== */
.site-nav{background:#fff;border-bottom:1px solid #e3ecee}
.site-nav-inner{max-width:1160px;margin:0 auto;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
.site-brand{display:flex;align-items:center;gap:11px;margin:0}
.brand-mark{width:42px;height:42px;border-radius:12px;background:linear-gradient(135deg,#0E2F3A,#1497A8);color:#fff;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:800;letter-spacing:.5px;box-shadow:0 6px 16px rgba(15,110,140,.22)}
.brand-name{font-size:19px;font-weight:800;color:#0E2F3A;letter-spacing:.3px;line-height:1.15}
.brand-name small{display:block;font-size:11px;font-weight:500;color:#7a8b92;letter-spacing:2px;margin-top:2px}
.site-status{display:flex;align-items:center;gap:8px;font-size:12px;color:#5b6b73;flex-wrap:wrap}
.dot{width:8px;height:8px;border-radius:50%;background:#2E8B57;box-shadow:0 0 0 3px rgba(46,139,87,.14)}
.dot.off{background:#c0392b;box-shadow:0 0 0 3px rgba(192,57,43,.14)}
.site-menu{border-top:1px solid #eef4f5;background:linear-gradient(135deg,#0E2F3A,#0F6E8C)}
.site-menu-inner{max-width:1160px;margin:0 auto;padding:0 20px;display:flex;gap:4px;overflow-x:auto}
.site-menu a{color:rgba(255,255,255,.78);font-size:13.5px;padding:10px 18px;white-space:nowrap;border-bottom:2px solid transparent;transition:.15s}
.site-menu a:hover{color:#fff;text-decoration:none;background:rgba(255,255,255,.07)}
.site-menu a.active{color:#fff;font-weight:700;border-bottom-color:#F27A4E;background:rgba(255,255,255,.09)}

/* ===== 布局与卡片 ===== */
.home{max-width:1160px;margin:0 auto;padding:26px 20px 130px}
.view{display:none}
.view.active{display:block}
.card{background:#fff;border:1px solid #dfe8ea;border-radius:14px;padding:16px 18px;margin:12px 0;box-shadow:var(--shadow)}
.card-head{display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap}
.card-head h2{font-size:15px;margin:0;color:#12586b}
.card-head .spacer{flex:1}
.pill{font-size:11.5px;font-weight:600;padding:2px 10px;border-radius:999px;background:#e3f2ee;color:#1F6B5C}
.pill.warn{background:#fdf0e3;color:#a35a12}
.pill.info{background:#e8eefb;color:#35539b}
.text{font-size:13px;line-height:1.75;color:#49606a;margin:0}
.note{font-size:12px;line-height:1.7;color:#7a8b92;margin:8px 0 0}
.actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px}
.mono{font-family:ui-monospace,Consolas,monospace;font-size:12px;background:#e4eef1;color:#0b5a72;padding:1px 5px;border-radius:4px}

.btn{border:1px solid var(--teal);background:var(--teal);color:#fff;border-radius:8px;padding:7px 15px;font-size:13px;cursor:pointer;transition:.15s;white-space:nowrap}
.btn:hover{background:#0b5a72;border-color:#0b5a72}
.btn.ghost{background:#fff;color:var(--teal)}
.btn.ghost:hover{background:var(--light);border-color:var(--teal)}
.btn.danger{background:#fff;color:#8a3b31;border-color:rgba(192,57,43,.4)}
.btn.danger:hover{background:#fdecec;border-color:#8a3b31}
.btn:disabled{opacity:.5;cursor:not-allowed}
.btn.sm{padding:4px 11px;font-size:12px}

.score-box{margin-top:10px;padding:10px 12px;border:1px solid #e1edef;border-radius:10px;background:#f4f8f9;color:#49606a;font-size:13px}
.score-box strong{margin-left:5px;color:#12586b;font-size:20px}

/* 访问地址 */
.lan-list{display:flex;flex-direction:column;gap:8px;margin-top:4px}
.lan-item{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#f2f8f9;border:1px solid #e1edef;border-radius:10px;padding:8px 12px}
.lan-url{font-family:ui-monospace,Consolas,monospace;font-size:14px;font-weight:700;color:#0b5a72;word-break:break-all;flex:1 1 auto}

/* 统计格 */
.stat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-top:6px}
.stat{background:linear-gradient(180deg,#fff,#f7fbfc);border:1px solid #e1edef;border-radius:11px;padding:12px 14px}
.stat b{display:block;font-size:24px;color:#12586b;line-height:1.3}
.stat span{font-size:12px;color:#7a8b92}
.stat.ok b{color:#2E8B57}
.stat.acc b{color:#F27A4E}

/* 表单 */
.field{display:block;font-size:13px;color:var(--mute);margin-bottom:12px}
.field>span{display:block;margin-bottom:6px;font-weight:700;color:var(--dark)}
.field input,.field select{width:100%;border:1px solid var(--line);border-radius:8px;padding:9px 10px;font-size:13px;background:#fff;color:var(--ink)}
.field input:focus,.field select:focus{outline:none;border-color:#3FA796;box-shadow:0 0 0 3px rgba(63,167,150,.16)}
.inline-form{display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap}
.inline-form .field{flex:1 1 220px;margin-bottom:0}

/* 弹幕输入条 */
.dm-compose{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:6px 0 4px}
.dm-compose input{flex:1 1 260px;border:1px solid var(--line);border-radius:999px;padding:10px 16px;font-size:14px;background:#fbfdfe;color:var(--ink)}
.dm-compose input:focus{outline:none;border-color:#3FA796;box-shadow:0 0 0 3px rgba(63,167,150,.14)}
.dm-tools{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px;font-size:12px;color:#7a8b92}
.chip{border:1px solid var(--line);background:#fff;color:#49606a;border-radius:999px;padding:4px 11px;font-size:12px;cursor:pointer}
.chip.on{background:#e7f4f0;color:#1F6B5C;border-color:#a8d8c8;font-weight:700}

/* 列表 */
.list{margin-top:8px;max-height:330px;overflow:auto;border:1px solid #e8f0f2;border-radius:10px}
.dm-row{display:flex;align-items:flex-start;gap:10px;padding:8px 12px;border-bottom:1px solid #eef4f5;font-size:13px}
.dm-row:last-child{border-bottom:0}
.dm-nick{color:var(--teal);font-weight:700;white-space:nowrap;min-width:64px}
.dm-text{flex:1;word-break:break-word;color:#17323b}
.dm-time{font-size:11px;color:#9aa9ae;white-space:nowrap}
.empty{padding:26px 12px;text-align:center;color:#9aa9ae;font-size:13px}

/* 表格 */
.table-scroll{overflow:auto;border:1px solid #e8f0f2;border-radius:10px;margin-top:8px}
table.tbl{border-collapse:collapse;width:100%;font-size:13px;min-width:640px}
.tbl th,.tbl td{padding:9px 12px;text-align:left;border-bottom:1px solid #eef4f5;white-space:nowrap}
.tbl th{background:#f4f8f9;color:#12586b;font-weight:700;font-size:12px}
.tbl tr:last-child td{border-bottom:0}
.tbl .me{background:#f0faf6}
.tag{display:inline-block;padding:1px 9px;border-radius:999px;font-size:11.5px;font-weight:700}
.tag.in{background:#e3f2ee;color:#1F6B5C}
.tag.out{background:#e8eefb;color:#35539b}
.tag.none{background:#f2f5f6;color:#7a8b92}

/* 弹幕墙 */
.wall{position:relative;height:min(62vh,520px);min-height:320px;border-radius:14px;overflow:hidden;background:linear-gradient(160deg,#0E2F3A,#0F6E8C 55%,#1497A8);box-shadow:0 12px 34px rgba(14,47,58,.2);border:1px solid rgba(15,110,140,.3)}
.wall-label{position:absolute;top:14px;left:18px;z-index:2;color:rgba(255,255,255,.72);font-size:12px;letter-spacing:2px;pointer-events:none}
.wall-count{position:absolute;top:14px;right:18px;z-index:2;color:rgba(255,255,255,.72);font-size:12px;pointer-events:none}
.wall-layer{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.wall-empty{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.55);font-size:14px;pointer-events:none}
.dm-item{position:absolute;left:100%;white-space:nowrap;font-size:16px;font-weight:700;padding:5px 16px;border-radius:999px;box-shadow:0 6px 18px rgba(7,30,40,.25);animation:dmMove linear forwards;will-change:transform}
@keyframes dmMove{from{transform:translateX(0)}to{transform:translateX(calc(-100vw - 100%))}}
.wall-layer .dm-item{animation-name:dmMoveWall}
@keyframes dmMoveWall{from{transform:translateX(0)}to{transform:translateX(calc(-100% - var(--wall-w, 1000px)))}}

/* 全局飘屏层 */
.dm-float{position:fixed;left:0;right:0;bottom:74px;height:112px;pointer-events:none;z-index:9600;overflow:hidden}

/* 模态框 */
.modal{position:fixed;inset:0;background:rgba(8,24,32,.58);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;z-index:9500;padding:18px}
.modal-card{background:#fff;border-radius:16px;width:min(520px,100%);max-height:88vh;display:flex;flex-direction:column;overflow:hidden;border:1px solid rgba(15,110,140,.14);box-shadow:0 24px 70px rgba(7,30,40,.35)}
.modal-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 20px;background:linear-gradient(135deg,#0E2F3A,#0F6E8C);color:#fff;flex:none}
.modal-title{margin:0;font-size:16px;font-weight:700}
.modal-close{border:0;background:rgba(255,255,255,.16);color:#fff;width:30px;height:30px;border-radius:50%;font-size:20px;line-height:1;cursor:pointer}
.modal-close:hover{background:rgba(255,255,255,.3)}
.modal-body{padding:18px 20px 22px;overflow:auto;min-height:0}
.modal-foot{padding:12px 20px;border-top:1px solid var(--line);display:flex;gap:8px;justify-content:flex-end;background:#fbfdfe;flex:none}

/* dock */
.dock{position:fixed;right:18px;bottom:18px;z-index:9000;display:flex;gap:8px;align-items:center}
.tools{display:flex;align-items:center;gap:4px;background:#fff;border:1px solid var(--line);border-radius:999px;padding:6px;box-shadow:0 12px 30px rgba(14,47,58,.16)}
.tool{position:relative;display:flex;align-items:center;gap:6px;border:0;background:transparent;color:var(--dark);border-radius:999px;padding:6px 11px;font-size:13px;cursor:pointer;transition:.15s}
.tool:hover{background:var(--light);color:var(--teal)}
.tool.on{background:#e7f4f0;color:#1F6B5C;font-weight:700}
.tool .ico{width:20px;height:20px;border-radius:6px;background:#0F6E8C;color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center;font-weight:700}

/* toast */
.toast-wrap{position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:9900;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none}
.toast{background:#0E2F3A;color:#fff;padding:9px 18px;border-radius:999px;font-size:13px;box-shadow:0 8px 24px rgba(7,30,40,.28);animation:toastIn .2s ease-out}
.toast.warn{background:#a35a12}
.toast.ok{background:#1F6B5C}
@keyframes toastIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}

.help-line{display:flex;gap:10px;padding:9px 0;border-bottom:1px dashed #e3ecee;font-size:13px;color:#49606a}
.help-line:last-child{border-bottom:0}
.help-line b{color:#12586b;white-space:nowrap;min-width:96px}
code{font-family:ui-monospace,Consolas,monospace;background:#e4eef1;color:#0b5a72;padding:1px 5px;border-radius:4px;font-size:12px}

@media(max-width:640px){
  .site-menu a{padding:10px 13px;font-size:13px}
  .home{padding:18px 12px 130px}
  .card{padding:14px}
  .dock{right:10px;bottom:10px}
  .tool{padding:6px 9px;font-size:12px}
  .dm-float{bottom:66px;height:88px}
}
</style>
</head>
<body>

<header class="site-nav">
  <div class="site-nav-inner">
    <h1 class="site-brand"><span class="brand-mark">CF</span><span class="brand-name">ClassFlow<small>课 堂 互 动</small></span></h1>
    <div class="site-status"><span class="dot" id="connDot"></span><span id="connText">正在连接…</span><span class="pill info" id="roomPill">课堂 --</span></div>
  </div>
  <nav class="site-menu" aria-label="页面导航">
    <div class="site-menu-inner">
      <a href="#home" data-view="home" class="active">首页</a>
      <a href="#checkin" data-view="checkin">签到记录</a>
      <a href="#wall" data-view="wall">弹幕墙</a>
      <a href="#help" data-view="help">使用说明</a>
    </div>
  </nav>
</header>

<main class="home">

  <!-- ============ 首页 ============ -->
  <section class="view active" id="view-home">
    <section class="card">
      <div class="card-head"><h2>身份</h2><span class="pill warn" id="meBadge">未选择</span><div class="spacer"></div><span class="note" id="meClock"></span></div>
      <p class="text" id="meText">请选择身份进入课堂：即可进行签到 / 签退 / 发弹幕，弹幕会实时飘屏显示。</p>
      <div class="score-box hidden" id="meScoreBox">累计弹幕：<strong id="meDmCount">0</strong> 条<span id="mePointNote"></span>
        <p class="note" id="meAttend">尚未签到</p>
      </div>
      <div class="actions">
        <button type="button" class="btn" id="btnEnter">选择身份进入课堂</button>
        <button type="button" class="btn hidden" id="btnCheckin">签到</button>
        <button type="button" class="btn hidden" id="btnCheckout">签退</button>
        <button type="button" class="btn ghost hidden" id="btnLeave">退出课堂</button>
      </div>
      <p class="note" id="courseStatus" aria-live="polite"></p>
    </section>

    <section class="card">
      <div class="card-head"><h2>课堂访问地址</h2><span class="pill" id="lanBadge">读取中</span></div>
      <div class="lan-list" id="lanList"></div>
      <p class="note" id="lanNote"></p>
    </section>

    <section class="card">
      <div class="card-head"><h2>课堂签到概览</h2><span class="pill" id="checkinBadge">读取中</span><div class="spacer"></div><a class="btn ghost sm" href="#checkin" data-view="checkin">查看明细</a></div>
      <div class="stat-grid" id="checkinStats"></div>
      <p class="note" id="checkinNote"></p>
    </section>

    <section class="card">
      <div class="card-head"><h2>弹幕互动</h2><span class="pill" id="dmBadge">已开启</span><div class="spacer"></div><a class="btn ghost sm" href="#wall" data-view="wall">打开弹幕墙</a></div>
      <p class="text">发送弹幕到课堂，所有打开本课堂页面的设备都会实时看到飘屏。</p>
      <div class="dm-compose">
        <input id="dmInput" type="text" maxlength="200" placeholder="输入弹幕，回车发送" autocomplete="off">
        <button type="button" class="btn" id="btnSend">发送弹幕</button>
      </div>
      <div class="dm-tools">
        <span>飘屏速度</span>
        <button type="button" class="chip" data-speed="16">慢</button>
        <button type="button" class="chip on" data-speed="10">中</button>
        <button type="button" class="chip" data-speed="6">快</button>
        <span style="margin-left:8px">共 <b id="dmTotal" style="color:#12586b">0</b> 条弹幕</span>
      </div>
      <div class="list" id="dmList"><div class="empty">暂无弹幕，来发第一条吧</div></div>
    </section>
  </section>

  <!-- ============ 签到记录 ============ -->
  <section class="view" id="view-checkin">
    <section class="card">
      <div class="card-head"><h2>签到统计</h2><span class="pill" id="attBadge">课堂统计</span></div>
      <div class="stat-grid" id="attStats"></div>
    </section>
    <section class="card">
      <div class="card-head"><h2>签到明细</h2><span class="pill info" id="attRoom">课堂 --</span><div class="spacer"></div><button type="button" class="btn ghost sm" id="btnRefresh">刷新</button></div>
      <div class="table-scroll"><table class="tbl"><thead><tr><th>序号</th><th>昵称</th><th>学号</th><th>签到时间</th><th>签退时间</th><th>在场时长</th><th>状态</th></tr></thead><tbody id="attBody"></tbody></table></div>
      <p class="note">同一学号每天仅保留一条记录；签到与签退时间以设备本地时间为准。</p>
    </section>
  </section>

  <!-- ============ 弹幕墙 ============ -->
  <section class="view" id="view-wall">
    <section class="card">
      <div class="card-head"><h2>弹幕墙</h2><span class="pill" id="wallBadge">实时飘屏</span><div class="spacer"></div>
        <button type="button" class="btn ghost sm" id="btnDemo">放入演示弹幕</button>
        <button type="button" class="btn ghost sm" id="btnWallClear">清空弹幕</button>
      </div>
      <div class="wall" id="wall">
        <div class="wall-label">CLASSFLOW · LIVE</div>
        <div class="wall-count" id="wallCount">0 条弹幕</div>
        <div class="wall-layer" id="wallLayer"></div>
        <div class="wall-empty" id="wallEmpty">暂无弹幕 · 回到首页发送一条，或点「放入演示弹幕」</div>
      </div>
      <div class="dm-compose" style="margin-top:14px">
        <input id="wallInput" type="text" maxlength="200" placeholder="在弹幕墙上发一条，回车发送" autocomplete="off">
        <button type="button" class="btn" id="btnWallSend">发送弹幕</button>
      </div>
      <p class="note">弹幕墙会循环回放本课堂最近的弹幕；新弹幕到达时立即插入飘屏。</p>
    </section>
  </section>

  <!-- ============ 使用说明 ============ -->
  <section class="view" id="view-help">
    <section class="card">
      <div class="card-head"><h2>使用说明</h2><span class="pill">3 步开始</span></div>
      <div class="help-line"><b>1. 进入课堂</b><span>点击「选择身份进入课堂」，填写昵称、学号和课堂号。同一课堂号的设备会共享弹幕与签到数据。</span></div>
      <div class="help-line"><b>2. 签到 / 签退</b><span>首页点「签到」记录到场，下课点「签退」记录离场；可在「签到记录」页查看全课堂明细与在场时长。</span></div>
      <div class="help-line"><b>3. 发弹幕</b><span>首页或弹幕墙输入框回车即可发送，彩色弹幕会从右向左飘过屏幕，右下角工具条可开关飘屏。</span></div>
      <div class="help-line"><b>局域网使用</b><span>在本目录运行 <code>node server.js</code>，同一网络的同学访问 <code>http://你的IP:8080</code> 即可实时互通；服务器会把数据存到同目录 <code>data.json</code>。</span></div>
      <div class="help-line"><b>直接打开</b><span>不启动服务器也可以双击本文件使用：数据保存在浏览器本地，同一浏览器的多个标签页之间实时同步。</span></div>
      <div class="help-line"><b>数据清空</b><span>「弹幕墙」页的「清空弹幕」会清除本课堂全部弹幕；服务器模式下会同时通知所有设备。</span></div>
    </section>
  </section>

</main>

<!-- 右下角浮动工具条 -->
<div class="dock"><div class="tools">
  <button type="button" class="tool on" id="toolDm" aria-pressed="true"><span class="ico">弹</span>弹幕</button>
  <button type="button" class="tool" id="toolSend"><span class="ico">发</span>发弹幕</button>
  <button type="button" class="tool" id="toolTop"><span class="ico">↑</span>顶部</button>
</div></div>

<div class="dm-float" id="floatLayer"></div>
<div class="toast-wrap" id="toastWrap"></div>

<!-- 身份模态框 -->
<div class="modal hidden" id="entryModal">
  <div class="modal-card">
    <div class="modal-head"><h3 class="modal-title">选择身份进入课堂</h3><button type="button" class="modal-close" id="entryClose" aria-label="关闭">×</button></div>
    <div class="modal-body">
      <p class="text" style="margin-bottom:14px">填写昵称与学号即可开始签到和发弹幕；<b>课堂号相同</b>的设备会互相看到弹幕和签到记录。</p>
      <label class="field"><span>昵称</span><input id="fNick" type="text" maxlength="20" placeholder="例如：小明" autocomplete="off"></label>
      <label class="field"><span>学号</span><input id="fSid" type="text" maxlength="40" placeholder="例如：2026001" autocomplete="off"></label>
      <label class="field"><span>课堂号</span><input id="fRoom" type="text" maxlength="30" placeholder="例如：CLASS01" autocomplete="off"></label>
      <p class="note">仅用于课堂互动展示，不收集任何学校、教师或课程名称信息。</p>
    </div>
    <div class="modal-foot"><button type="button" class="btn ghost" id="entryCancel">取消</button><button type="button" class="btn" id="entryOk">进入课堂</button></div>
  </div>
</div>

<script>
(function(){
  "use strict";
  var $ = function(id){ return document.getElementById(id); };
  var esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){
    return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]; }); };
  var pad = function(n){ return n < 10 ? "0" + n : "" + n; };
  var clock = function(t){ var d = new Date(t); return pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds()); };
  var today = function(t){ var d = new Date(t || Date.now()); return d.getFullYear() + "-" + pad(d.getMonth()+1) + "-" + pad(d.getDate()); };
  var uid = function(){ return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); };

  /* ---------------- 状态 ---------------- */
  var STORE = "classflow_lite_v1";
  var state = { danmaku: [], checkins: [] };
  var identity = null;
  var serverMode = false;
  var dmEnabled = true;
  var speed = 10;
  var wallPlaying = false;

  function loadLocal(){
    try {
      var raw = localStorage.getItem(STORE);
      var o = raw ? JSON.parse(raw) : null;
      if(o && typeof o === "object"){
        state.danmaku = Array.isArray(o.danmaku) ? o.danmaku : [];
        state.checkins = Array.isArray(o.checkins) ? o.checkins : [];
      }
      var i = localStorage.getItem(STORE + "_id");
      identity = i ? JSON.parse(i) : null;
    } catch(e){}
  }
  function saveLocal(){
    try {
      localStorage.setItem(STORE, JSON.stringify(state));
      if(identity) localStorage.setItem(STORE + "_id", JSON.stringify(identity));
    } catch(e){}
  }
  function room(){ return identity ? identity.room : $("fRoom").value.trim().toUpperCase() || "CLASS01"; }
  function mergeDanmaku(items){
    if(!Array.isArray(items)) return false;
    var seen = {}, changed = false;
    state.danmaku.forEach(function(r){ seen[r.id] = true; });
    items.forEach(function(r){
      if(r && r.id && !seen[r.id]){ seen[r.id] = true; state.danmaku.push(r); changed = true; }
    });
    if(state.danmaku.length > 500) state.danmaku = state.danmaku.slice(-500);
    return changed;
  }
  function checkinKey(r){ return r.student_id + "#" + (r.room || "") + "#" + r.date; }
  function mergeCheckins(items){
    if(!Array.isArray(items)) return false;
    var index = {}, changed = false;
    state.checkins.forEach(function(r, i){ index[checkinKey(r)] = i; });
    items.forEach(function(r){
      if(!r || !r.student_id) return;
      var k = checkinKey(r);
      if(index[k] === undefined){ index[k] = state.checkins.push(r) - 1; changed = true; }
      else {
        var cur = state.checkins[index[k]];
        if((!cur.checkout_at && r.checkout_at) || (r.checkout_at && r.checkout_at !== cur.checkout_at)){
          state.checkins[index[k]] = r; changed = true;
        }
      }
    });
    return changed;
  }
  function myRecord(){
    if(!identity) return null;
    var k = identity.student_id + "#" + identity.room + "#" + today();
    return state.checkins.filter(function(r){ return checkinKey(r) === k; })[0] || null;
  }
  function roomRows(){
    var r = room();
    return state.checkins.filter(function(x){ return x.room === r; }).sort(function(a,b){ return (b.checkin_at||0) - (a.checkin_at||0); });
  }
  function roomDanmaku(){
    var r = room();
    return state.danmaku.filter(function(x){ return x.room === r; });
  }

  /* ---------------- 数据层：服务器优先，本地兜底 ---------------- */
  var bc = null, lanInfo = null;
  try { if(window.BroadcastChannel) bc = new BroadcastChannel("classflow_lite"); } catch(e){}
  function broadcast(msg){ if(bc) { try { bc.postMessage(msg); } catch(e){} } }
  function api(path, body){
    return fetch(path, body === undefined ? {} : {
      method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(body)
    }).then(function(res){
      if(!res.ok) return res.json().catch(function(){ return null; }).then(function(d){
        throw new Error((d && d.error) || ("HTTP " + res.status));
      });
      return res.json();
    });
  }
  function initData(){
    return api("/api/state").then(function(data){
      serverMode = true;
      mergeDanmaku(data.danmaku); mergeCheckins(data.checkins);
      saveLocal();
      openStream();
      setConn(true, "课堂服务器已连接");
      return api("/api/lan").then(function(info){ lanInfo = info; }).catch(function(){ lanInfo = null; });
    }).catch(function(){
      serverMode = false;
      setConn(true, "本地演示模式");
      // 本地多标签同步
      if(bc) bc.onmessage = function(e){
        var m = e.data; if(!m) return;
        if(m.type === "danmaku" && mergeDanmaku([m.item])){ onDanmaku(m.item, true); saveLocal(); renderAll(); }
        if(m.type === "checkins" && mergeCheckins([m.item])){ saveLocal(); renderAll(); }
        if(m.type === "clear"){ state.danmaku = m.room ? state.danmaku.filter(function(r){ return r.room !== m.room; }) : []; saveLocal(); engine.clear(); renderAll(); }
      };
      window.addEventListener("storage", function(e){
        if(e.key !== STORE || !e.newValue) return;
        try {
          var o = JSON.parse(e.newValue);
          var before = state.danmaku.length;
          mergeDanmaku(o.danmaku); mergeCheckins(o.checkins);
          var items = state.danmaku.slice(before);
          items.forEach(function(r){ onDanmaku(r, true); });
          renderAll();
        } catch(err){}
      });
    });
  }
  function openStream(){
    if(!window.EventSource) return;
    var es = new EventSource("/api/events");
    es.onmessage = function(e){
      var m; try { m = JSON.parse(e.data); } catch(err){ return; }
      if(m.type === "danmaku" && mergeDanmaku([m.item])){ saveLocal(); onDanmaku(m.item, true); renderAll(); }
      else if(m.type === "checkins" && mergeCheckins([m.item])){ saveLocal(); renderAll(); }
      else if(m.type === "clear"){ state.danmaku = m.room ? state.danmaku.filter(function(r){ return r.room !== m.room; }) : []; saveLocal(); engine.clear(); renderAll(); }
      else if(m.type === "state"){ mergeDanmaku(m.state.danmaku); mergeCheckins(m.state.checkins); saveLocal(); }
    };
    es.onerror = function(){ setConn(false, "连接中断，正在重连…"); };
    es.onopen = function(){ setConn(true, "课堂服务器已连接"); };
  }
  function setConn(ok, text){
    $("connDot").className = "dot" + (ok ? "" : " off");
    $("connText").textContent = text;
  }
  function pushDanmaku(item){
    mergeDanmaku([item]);
    if(serverMode){
      api("/api/danmaku", item).catch(function(err){
        state.danmaku = state.danmaku.filter(function(r){ return r.id !== item.id; });
        saveLocal(); renderAll();
        toast("弹幕发送失败：" + err.message, "warn");
      });
    } else {
      saveLocal(); broadcast({type:"danmaku", item:item});
    }
    onDanmaku(item, false);
    renderAll();
  }
  function pushCheckin(record){
    mergeCheckins([record]);
    if(serverMode){
      api("/api/checkin", record).catch(function(err){ toast("签到同步失败：" + err.message, "warn"); });
    } else {
      saveLocal(); broadcast({type:"checkins", item:record});
    }
    renderAll();
  }
  function clearDanmaku(){
    if(serverMode) api("/api/clear", {room: room()}).catch(function(){});
    else { broadcast({type:"clear", room: room()}); }
    state.danmaku = state.danmaku.filter(function(r){ return r.room !== room(); });
    engine.clear(); renderAll();
  }

  /* ---------------- 弹幕飘屏引擎 ---------------- */
  var STYLES = [
    {color:"#fff", background:"#0F6E8C"}, {color:"#FFE66D", background:"#613B7A"},
    {color:"#B9F7D5", background:"#174F3E"}, {color:"#FFD1DC", background:"#762B45"},
    {color:"#C8E7FF", background:"#244A73"}, {color:"#F5D0FE", background:"#54285E"}
  ];
  var FONTS = ['"Microsoft YaHei",sans-serif', "KaiTi,STKaiti,serif", "SimHei,sans-serif", "Arial,sans-serif"];
  var lastStyle = {};
  var engine = {
    layers: [
      {el: $("floatLayer"), wall: false},
      {el: $("wallLayer"), wall: true}
    ],
    lanes: {},
    clear: function(){
      this.layers.forEach(function(l){ l.el.innerHTML = ""; });
      this.lanes = {};
      var we = $("wallEmpty"); if(we) we.classList.remove("hidden");
    },
    visible: function(l){
      if(!dmEnabled) return false;
      if(l.wall) return $("view-wall").classList.contains("active");
      return !$("view-wall").classList.contains("active");
    },
    fire: function(l, text, nick){
      var el = l.el, rect = el.getBoundingClientRect();
      var h = l.wall ? Math.max(rect.height - 40, 60) : 96;
      var laneCount = l.wall ? Math.max(Math.floor(h / 42), 3) : 4;
      var key = l.wall ? "w" : "f";
      if(!this.lanes[key]) this.lanes[key] = [];
      var lanes = this.lanes[key], now = Date.now();
      var free = [];
      for(var i = 0; i < laneCount; i++){ if(!lanes[i] || lanes[i] <= now) free.push(i); }
      var lane = free.length ? free[Math.floor(Math.random() * free.length)] : Math.floor(Math.random() * laneCount);
      var choices = STYLES.filter(function(s){ return s.color !== lastStyle.color; });
      var st = choices[Math.floor(Math.random() * choices.length)] || STYLES[0];
      var fc = FONTS.filter(function(f){ return f !== lastStyle.font; });
      var font = fc[Math.floor(Math.random() * fc.length)] || FONTS[0];
      lastStyle = {color: st.color, font: font};
      var item = document.createElement("span");
      item.className = "dm-item";
      item.textContent = text;
      item.style.color = st.color;
      item.style.backgroundColor = st.background;
      item.style.fontFamily = font;
      item.style.top = (l.wall ? 34 : 4) + lane * (h / laneCount) + "px";
      var dur = (speed + Math.random() * 2) * (l.wall ? 1.15 : 1);
      item.style.animationDuration = dur.toFixed(2) + "s";
      if(l.wall) item.style.setProperty("--wall-w", Math.round(rect.width) + "px");
      el.appendChild(item);
      lanes[lane] = now + dur * 1000 * 0.42;
      item.addEventListener("animationend", function(){ if(item.parentNode) item.parentNode.removeChild(item); });
      var we = $("wallEmpty"); if(l.wall && we) we.classList.add("hidden");
    },
    push: function(text, nick){
      if(!text || !dmEnabled) return;
      this.layers.forEach(function(l){ if(engine.visible(l)) engine.fire(l, text, nick); });
    }
  };

  /* 弹幕墙循环回放 */
  function wallLoop(){
    window.setInterval(function(){
      if(!wallPlaying || !dmEnabled || !$("view-wall").classList.contains("active")) return;
      var rows = roomDanmaku();
      if(!rows.length) return;
      var r = rows[Math.floor(Math.random() * Math.min(rows.length, 40))] || rows[0];
      if(r) engine.fire({el:$("wallLayer"), wall:true}, r.content, r.nickname);
    }, 1600);
  }
  function onDanmaku(item, incoming){
    if(item && item.content) engine.push(item.content, item.nickname);
    if(incoming && item && item.content) toast(item.nickname + "：" + item.content.slice(0, 24));
  }

  /* ---------------- 渲染 ---------------- */
  function toast(msg, kind){
    var d = document.createElement("div");
    d.className = "toast" + (kind ? " " + kind : "");
    d.textContent = msg;
    $("toastWrap").appendChild(d);
    setTimeout(function(){ if(d.parentNode) d.parentNode.removeChild(d); }, 2600);
  }
  function duration(a, b){
    if(!a || !b || b < a) return "--";
    var m = Math.floor((b - a) / 60000);
    return m >= 60 ? (Math.floor(m/60) + " 小时 " + (m%60) + " 分") : (m + " 分钟");
  }
  function renderIdentity(){
    var r = room();
    $("roomPill").textContent = "课堂 " + r;
    $("attRoom").textContent = "课堂 " + r;
    if(identity){
      $("meBadge").textContent = "学生";
      $("meBadge").className = "pill";
      $("meText").textContent = identity.nickname + "同学，欢迎你进入课堂 " + r;
      $("meScoreBox").classList.remove("hidden");
      var mine = roomDanmaku().filter(function(x){ return x.student_id === identity.student_id; }).length;
      $("meDmCount").textContent = mine;
      $("mePointNote").textContent = " · 学号 " + identity.student_id;
      var rec = myRecord();
      $("meAttend").textContent = rec
        ? ("今日 " + clock(rec.checkin_at) + " 签到" + (rec.checkout_at ? " · " + clock(rec.checkout_at) + " 签退（在场 " + duration(rec.checkin_at, rec.checkout_at) + "）" : " · 尚未签退"))
        : "今日尚未签到";
      $("btnEnter").textContent = "重新绑定";
      $("btnCheckin").classList.toggle("hidden", !!(rec && rec.checkin_at));
      $("btnCheckout").classList.toggle("hidden", !(rec && rec.checkin_at && !rec.checkout_at));
      $("btnLeave").classList.remove("hidden");
    } else {
      $("meBadge").textContent = "未选择";
      $("meBadge").className = "pill warn";
      $("meText").textContent = "请选择身份进入课堂：即可进行签到 / 签退 / 发弹幕，弹幕会实时飘屏显示。";
      $("meScoreBox").classList.add("hidden");
      $("btnEnter").textContent = "选择身份进入课堂";
      $("btnCheckin").classList.add("hidden");
      $("btnCheckout").classList.add("hidden");
      $("btnLeave").classList.add("hidden");
    }
  }
  function copyText(text, done){
    function fallback(){
      try{
        var ta = document.createElement("textarea");
        ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.left = "-9999px";
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta); done(!!ok);
      } catch(e){ done(false); }
    }
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function(){ done(true); }, fallback);
    else fallback();
  }
  function renderLan(){
    var badge = $("lanBadge"), list = $("lanList"), note = $("lanNote");
    var isFile = /^file:/.test(location.protocol);
    var lanUrls = serverMode && lanInfo && Array.isArray(lanInfo.urls) ? lanInfo.urls : [];
    var urls = lanUrls.length ? lanUrls.slice() : [location.href.split("#")[0]];
    badge.textContent = lanUrls.length ? "可用" : (isFile ? "本地文件" : "本地页面");
    badge.className = "pill" + (lanUrls.length ? "" : " warn");
    list.innerHTML = urls.map(function(u){
      return '<div class="lan-item"><span class="lan-url">' + esc(u) + '</span>' +
        '<button type="button" class="btn ghost sm lan-copy" data-url="' + esc(u) + '">复制</button></div>';
    }).join("");
    note.textContent = lanUrls.length
      ? ("学生访问地址由服务器自动生成；复制后发到班级群，在同一 Wi-Fi 下打开即可共享课堂 " + room() + " 的弹幕与签到数据。多个地址时选与手机同网段的那个。")
      : (isFile ? "当前为本地文件，数据保存在此浏览器；运行 node server.js 后可获得局域网访问地址，供同学一起签到发弹幕。"
                : "当前为静态页面，数据保存在浏览器本地；启动 node server.js 后即可让局域网多设备实时互通。");
  }
  function renderStats(){
    var rows = roomRows(), inCount = rows.filter(function(r){ return r.checkin_at; }).length;
    var outCount = rows.filter(function(r){ return r.checkout_at; }).length;
    var my = myRecord();
    var cards = [
      {n: rows.length, l: "已签到人数", c: ""},
      {n: outCount, l: "已签退人数", c: "ok"},
      {n: rows.length - outCount, l: "当前在场", c: "acc"},
      {n: my && my.checkin_at ? clock(my.checkin_at) : "--", l: "我的签到", c: ""}
    ];
    var html = cards.map(function(c){ return '<div class="stat ' + c.c + '"><b>' + esc(c.n) + '</b><span>' + c.l + '</span></div>'; }).join("");
    $("checkinStats").innerHTML = html;
    $("attStats").innerHTML = html;
    $("checkinBadge").textContent = rows.length ? ("已签到 " + rows.length + " 人") : "暂无签到";
    $("checkinNote").textContent = my
      ? ("你已签到" + (my.checkout_at ? "并签退，在场 " + duration(my.checkin_at, my.checkout_at) : "，下课后记得点「签退」") + "。")
      : "进入课堂后点「签到」即可记录到场时间。";
  }
  function renderTable(){
    var rows = roomRows(), body = $("attBody");
    if(!rows.length){ body.innerHTML = '<tr><td colspan="7"><div class="empty">暂无签到记录</div></td></tr>'; return; }
    body.innerHTML = rows.map(function(r, i){
      var me = identity && r.student_id === identity.student_id;
      var tag = r.checkout_at ? '<span class="tag out">已签退</span>' : (r.checkin_at ? '<span class="tag in">已签到</span>' : '<span class="tag none">--</span>');
      return '<tr' + (me ? ' class="me"' : '') + '><td>' + (i+1) + '</td><td>' + esc(r.nickname) + (me ? ' <span class="pill">我</span>' : '') + '</td><td>' + esc(r.student_id) + '</td>' +
        '<td>' + (r.checkin_at ? clock(r.checkin_at) : "--") + '</td><td>' + (r.checkout_at ? clock(r.checkout_at) : "--") + '</td>' +
        '<td>' + duration(r.checkin_at, r.checkout_at) + '</td><td>' + tag + '</td></tr>';
    }).join("");
  }
  function renderDanmaku(){
    var rows = roomDanmaku();
    $("dmTotal").textContent = rows.length;
    $("wallCount").textContent = rows.length + " 条弹幕";
    var recent = rows.slice(-60).reverse();
    $("dmList").innerHTML = recent.length ? recent.map(function(r){
      return '<div class="dm-row"><span class="dm-nick">' + esc(r.nickname) + '</span><span class="dm-text">' + esc(r.content) + '</span><span class="dm-time">' + clock(r.created_at) + '</span></div>';
    }).join("") : '<div class="empty">暂无弹幕，来发第一条吧</div>';
    if(rows.length) $("wallEmpty").classList.add("hidden");
  }
  function renderAll(){ renderIdentity(); renderStats(); renderTable(); renderDanmaku(); renderLan(); }

  /* ---------------- 交互 ---------------- */
  function showView(name){
    ["home","checkin","wall","help"].forEach(function(v){ $("view-"+v).classList.toggle("active", v === name); });
    document.querySelectorAll(".site-menu a").forEach(function(a){ a.classList.toggle("active", a.getAttribute("data-view") === name); });
    wallPlaying = (name === "wall");
    if(name !== "wall") engine.clear();
    if(name === "wall" && roomDanmaku().length) $("wallEmpty").classList.add("hidden");
    window.scrollTo(0, 0);
  }
  document.querySelectorAll("[data-view]").forEach(function(a){
    a.addEventListener("click", function(e){ e.preventDefault(); showView(a.getAttribute("data-view")); });
  });
  $("lanList").addEventListener("click", function(e){
    var b = e.target.closest ? e.target.closest(".lan-copy") : null;
    if(!b) return;
    copyText(b.getAttribute("data-url"), function(ok){
      b.textContent = ok ? "已复制" : "复制失败";
      setTimeout(function(){ b.textContent = "复制"; }, 1200);
    });
  });
  function openEntry(){
    $("fNick").value = identity ? identity.nickname : "";
    $("fSid").value = identity ? identity.student_id : "";
    $("fRoom").value = room();
    $("entryModal").classList.remove("hidden");
    setTimeout(function(){ $("fNick").focus(); }, 50);
  }
  function closeEntry(){ $("entryModal").classList.add("hidden"); }
  $("btnEnter").addEventListener("click", openEntry);
  $("entryClose").addEventListener("click", closeEntry);
  $("entryCancel").addEventListener("click", closeEntry);
  $("entryModal").addEventListener("click", function(e){ if(e.target === this) closeEntry(); });
  $("entryOk").addEventListener("click", function(){
    var nick = $("fNick").value.trim(), sid = $("fSid").value.trim(), r = $("fRoom").value.trim().toUpperCase();
    if(!nick){ toast("请填写昵称", "warn"); return; }
    if(!sid){ toast("请填写学号", "warn"); return; }
    if(!r){ toast("请填写课堂号", "warn"); return; }
    identity = {nickname: nick, student_id: sid, room: r};
    saveLocal(); closeEntry(); renderAll();
    toast("已进入课堂 " + r, "ok");
  });
  $("btnLeave").addEventListener("click", function(){
    if(!window.confirm("退出当前课堂身份？（签到与弹幕记录会保留）")) return;
    identity = null;
    try { localStorage.removeItem(STORE + "_id"); } catch(e){}
    renderAll(); toast("已退出课堂");
  });
  function checkin(){
    if(!identity){ openEntry(); toast("请先进入课堂", "warn"); return; }
    var rec = myRecord();
    if(rec && rec.checkin_at){ toast("今天已经签到过了", "warn"); return; }
    var now = Date.now();
    pushCheckin({student_id: identity.student_id, nickname: identity.nickname, room: identity.room, date: today(now), checkin_at: now, checkout_at: null});
    toast("签到成功 · " + clock(now), "ok");
  }
  function checkout(){
    if(!identity){ openEntry(); return; }
    var rec = myRecord();
    if(!rec || !rec.checkin_at){ toast("请先签到", "warn"); return; }
    if(rec.checkout_at){ toast("今天已经签退过了", "warn"); return; }
    rec.checkout_at = Date.now();
    pushCheckin(rec);
    toast("签退成功 · 在场 " + duration(rec.checkin_at, rec.checkout_at), "ok");
  }
  $("btnCheckin").addEventListener("click", checkin);
  $("btnCheckout").addEventListener("click", checkout);
  $("btnRefresh").addEventListener("click", function(){
    if(serverMode) api("/api/state").then(function(d){ mergeDanmaku(d.danmaku); mergeCheckins(d.checkins); saveLocal(); renderAll(); toast("已刷新", "ok"); });
    else { renderAll(); toast("已刷新（本地数据）"); }
  });
  function needIdentity(){
    if(!identity){ openEntry(); toast("请先选择身份进入课堂", "warn"); return false; }
    return true;
  }
  function send(text, input){
    if(!needIdentity()) return;
    text = String(text || "").trim();
    if(!text){ toast("请输入弹幕内容", "warn"); return; }
    var item = {id: uid(), nickname: identity.nickname, student_id: identity.student_id, room: identity.room, content: text.slice(0, 200), created_at: Date.now()};
    pushDanmaku(item);
    if(input) input.value = "";
  }
  $("btnSend").addEventListener("click", function(){ send($("dmInput").value, $("dmInput")); });
  $("dmInput").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); send(this.value, this); } });
  $("btnWallSend").addEventListener("click", function(){ send($("wallInput").value, $("wallInput")); });
  $("wallInput").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); send(this.value, this); } });

  document.querySelectorAll("[data-speed]").forEach(function(b){
    b.addEventListener("click", function(){
      speed = Number(b.getAttribute("data-speed"));
      document.querySelectorAll("[data-speed]").forEach(function(x){ x.classList.toggle("on", x === b); });
      toast("飘屏速度已调整");
    });
  });
  $("toolDm").addEventListener("click", function(){
    dmEnabled = !dmEnabled;
    this.classList.toggle("on", dmEnabled);
    this.setAttribute("aria-pressed", String(dmEnabled));
    $("dmBadge").textContent = dmEnabled ? "已开启" : "已关闭";
    $("dmBadge").className = "pill" + (dmEnabled ? "" : " warn");
    if(!dmEnabled) engine.clear();
    toast(dmEnabled ? "弹幕飘屏已开启" : "弹幕飘屏已关闭");
  });
  $("toolSend").addEventListener("click", function(){
    showView("home");
    setTimeout(function(){ $("dmInput").focus(); }, 60);
  });
  $("toolTop").addEventListener("click", function(){ window.scrollTo({top:0, behavior:"smooth"}); });
  $("btnDemo").addEventListener("click", function(){
    if(!needIdentity()) return;
    var demo = ["这段讲得很清楚！", "这个地方没听懂，能再说一遍吗", "签到完成", "弹幕飘起来了～", "前排占座", "这题我会！", "课堂氛围拉满", "记笔记中…"];
    demo.forEach(function(t, i){
      setTimeout(function(){
        pushDanmaku({id: uid(), nickname: "同学" + (i+1), student_id: "demo-" + (i+1), room: identity.room, content: t, created_at: Date.now()});
      }, i * 420);
    });
    toast("已放入 " + demo.length + " 条演示弹幕", "ok");
  });
  $("btnWallClear").addEventListener("click", function(){
    if(!window.confirm("确定清空本课堂的全部弹幕吗？此操作不可撤销。")) return;
    clearDanmaku(); $("wallEmpty").classList.remove("hidden"); toast("弹幕已清空");
  });

  /* 时钟 */
  function tick(){ $("meClock").textContent = new Date().toLocaleTimeString("zh-CN", {hour12:false}); }
  window.setInterval(tick, 1000); tick();
  window.setInterval(renderStats, 20000);

  /* 启动 */
  loadLocal();
  renderAll();
  wallLoop();
  initData().then(function(){ renderAll(); });
  var hash = (location.hash || "").replace("#", "");
  if(["home","checkin","wall","help"].indexOf(hash) >= 0) showView(hash);
})();
</script>
</body>
</html>
