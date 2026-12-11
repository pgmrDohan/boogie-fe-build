import{V as e,W as t}from"./utils-kiKAuf1P.js";import{o as n,v as r}from"./components-B-JnctMe.js";import{i}from"./lib-QkKoTRNM.js";import{t as a}from"./jsx-runtime-TcHjmrtG.js";import{f as o}from"./components-DqjhC5EH.js";import"./utils-Bt1c0T20.js";import{n as s,t as c}from"./flags-CrRyK1hB.js";var l=t(e(),1),u={container:`_container_1b3i6_1`,spacer:`_spacer_1b3i6_8`,title:`_title_1b3i6_12`,body:`_body_1b3i6_20`,footer:`_footer_1b3i6_29`,checkbox:`_checkbox_1b3i6_36`,button:`_button_1b3i6_52`},d=a(),f=`BOOGIE를 이용하기 전에 아래 약관을 확인해 주세요. 이 약관은 로그인 및 회원가입 전에 적용됩니다.

1. 서비스 이용
BOOGIE는 글을 작성하고 다른 사용자와 공유하는 서비스입니다. 사용자는 타인의 권리와 안전을 존중해야 합니다.

2. 금지 콘텐츠 및 행위
음란물, 아동 성착취물, 폭력·협박, 혐오·차별, 괴롭힘, 타인의 개인정보 침해, 불법 콘텐츠, 저작권 침해 및 스팸을 게시하거나 공유할 수 없습니다. BOOGIE는 부적절한 콘텐츠와 악성 사용자의 행위를 허용하지 않습니다.

3. 콘텐츠 신고
글 또는 댓글의 메뉴에서 ‘신고’를 선택하고 사유를 제출할 수 있습니다. 신고는 운영팀 신고함에 전달되며 운영팀은 신고된 콘텐츠를 검토하고 필요한 경우 삭제하거나 이용을 제한합니다.

4. 사용자 차단
다른 사용자의 글 메뉴에서 ‘사용자 차단’을 선택할 수 있습니다. 차단한 사용자의 글은 피드와 플립에서 즉시 숨겨집니다. 사용자 차단은 운영팀 신고함에도 전달되어 부적절한 콘텐츠 검토 대상이 됩니다. 설정의 ‘차단된 사용자’에서 차단을 해제할 수 있습니다.

5. 운영 조치
운영팀은 신고 접수 후 24시간 이내에 검토하고, 위반 콘텐츠 삭제 및 위반 사용자에 대한 이용 정지 등 필요한 조치를 취합니다. 반복적이거나 중대한 위반은 계정 이용 제한 사유가 됩니다.

6. 게시물의 권리와 책임
사용자는 자신이 게시한 콘텐츠에 필요한 권리를 보유해야 하며, 게시한 콘텐츠에 책임을 집니다. 서비스 제공과 운영에 필요한 범위에서 BOOGIE가 게시물을 표시하고 관리할 수 있습니다.

약관 버전: ${c}`,p=n(function(){let e=r(),[t]=i(),n=t.get(`review`)===`1`,[a,c]=(0,l.useState)(!1);return(0,d.jsxs)(`main`,{className:u.container,children:[n?(0,d.jsx)(o,{title:`이용약관`}):(0,d.jsx)(`div`,{className:u.spacer}),(0,d.jsx)(`h1`,{className:u.title,children:`BOOGIE 이용약관 (EULA)`}),(0,d.jsx)(`p`,{className:u.body,children:f}),!n&&(0,d.jsxs)(`div`,{className:u.footer,children:[(0,d.jsxs)(`label`,{className:u.checkbox,children:[(0,d.jsx)(`input`,{type:`checkbox`,checked:a,onChange:e=>c(e.target.checked)}),`[필수] 이용약관 및 콘텐츠 운영정책에 동의합니다`]}),(0,d.jsx)(`button`,{type:`button`,className:u.button,disabled:!a,onClick:()=>{s.acceptTerms(),e(t.get(`next`)??`/`,{replace:!0})},children:`동의하고 계속하기`})]})]})});export{p as default};