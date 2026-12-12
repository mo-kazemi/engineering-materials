import { pageInit, fill, h, $, COURSE, podium, secLabel, SCORING } from "./app.js?v=20261212043404";

const b = await pageInit("leaderboard.html");
const app = $("#app");
const me = await b.ready();
const boards = h("div"), mine = h("div");
fill(app,
  h("p", { class: "eyebrow" }, "Semester"),
  h("h1", {}, `Top ${SCORING.leaderboardSize}`),
  h("p", { class: "muted" }, `Each section has its own leaderboard. Points come from correct poll answers (up to ${SCORING.correctBase + SCORING.speedBonus} each, faster is more) and exit tickets (${SCORING.exitTicket} each). Only the top ${SCORING.leaderboardSize} nicknames are shown; everyone else sees only their own score.`),
  boards, mine);
// Students see their own section; the instructor and signed-out visitors see all sections.
const show = me && !me.instructor && me.sec ? COURSE.sections.filter(x => x.id === me.sec) : COURSE.sections;
const hosts = {};
fill(boards, show.map(S => (hosts[S.id] = h("div"))));
for (const S of show) b.watch("board/sec-" + S.id, v => {
  fill(hosts[S.id], h("div", { class: "card tint" }, h("p", { class: "eyebrow" }, secLabel(S.id)), podium(v?.top, me?.nick),
    v?.updated ? h("p", { class: "small muted", style: "margin-top:10px" }, "Updated " + new Date(v.updated).toLocaleString()) : null));
});
if (!me) mine.append(h("p", {}, h("a", { href: "session.html?s=S1#checkin" }, "Sign in"), " to see your own rank."));
if (me && !me.instructor) b.watch("scores/" + me.uid, v => {
  fill(mine, h("div", { class: "card" }, h("p", { class: "eyebrow" }, "You"),
    v ? h("p", { style: "font-size:22px" }, h("b", {}, v.total.toLocaleString()), " points · rank ", h("b", {}, `#${v.rank}`), ` of ${v.of} in ${secLabel(me.sec)}`)
      : h("p", { class: "muted" }, "No points yet. They appear after your instructor reveals a poll.")));
});
