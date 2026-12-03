(() => {
  const $ = id => document.getElementById(id);
  const cfg = window.UFAR_SUPABASE_CONFIG || {};
  const configured = cfg.url && cfg.anonKey &&
    !cfg.url.includes("YOUR_PROJECT_ID") &&
    !cfg.anonKey.includes("YOUR_SUPABASE");
  let client = null;
  let currentUser = null;
  const localPrefix = "ufar-";

  function msg(text, error = false) {
    const el = $("portal-message");
    if (el) { el.textContent = text; el.classList.toggle("portal-error", error); }
  }
  function syncMsg(text, error = false) {
    const el = $("portal-sync-message");
    if (el) { el.textContent = text; el.classList.toggle("portal-error", error); }
  }
  function showAuth(user, role = "student") {
    currentUser = user || null;
    $("student-dashboard").hidden = !user;
    $("portal-access").classList.toggle("is-authenticated", !!user);
    $("portal-auth").hidden = !!user;
    $("portal-user").hidden = !user;
    $("portal-status").textContent = user ? "Մուտք գործած է" : "Միացված չէ";
    if (user) {
      $("portal-user-email").textContent = user.email || "";
      $("portal-user-role").textContent = role === "admin" ? "Ադմինիստրատոր" : "Ուսանող";
      $("portal-admin").hidden = role !== "admin";
      if (role === "admin") loadUsers();
    } else {
      $("portal-admin").hidden = true;
    }
  }
  function collectLocalData() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(localPrefix)) data[key] = localStorage.getItem(key);
    }
    return data;
  }
  function restoreLocalData(data) {
    if (!data || typeof data !== "object") return;
    Object.entries(data).forEach(([key, value]) => {
      if (key.startsWith(localPrefix) && typeof value === "string") localStorage.setItem(key, value);
    });
    // Reload so the existing calculator modules read the restored account data.
    location.reload();
  }
  async function getRole(userId) {
    const { data, error } = await client.from("profiles").select("role").eq("id", userId).maybeSingle();
    if (error) throw error;
    return data?.role || "student";
  }
  async function syncCloud() {
    if (!currentUser) return;
    syncMsg("Համաժամեցվում է…");
    try {
      const localData = collectLocalData();
      const { data: remote, error: readError } = await client.from("student_data")
        .select("data, updated_at").eq("user_id", currentUser.id).maybeSingle();
      if (readError) throw readError;
      if (!remote) {
        const { error } = await client.from("student_data").upsert({
          user_id: currentUser.id, data: localData, updated_at: new Date().toISOString()
        });
        if (error) throw error;
        syncMsg("Տվյալները պահվեցին ամպում։");
        return;
      }
      const localHasData = Object.keys(localData).some(k => !["ufar-lang", "ufar-theme"].includes(k));
      const remoteHasData = remote.data && Object.keys(remote.data).length > 0;
      if (remoteHasData && !localHasData) {
        restoreLocalData(remote.data);
        return;
      }
      // Merge local keys over remote keys, preserving both sets.
      const merged = { ...(remote.data || {}), ...localData };
      const { error } = await client.from("student_data").upsert({
        user_id: currentUser.id, data: merged, updated_at: new Date().toISOString()
      });
      if (error) throw error;
      syncMsg("Համաժամեցումն ավարտվեց։");
    } catch (e) {
      syncMsg("Համաժամեցման սխալ․ " + (e.message || "անհայտ սխալ"), true);
    }
  }
  async function loadUsers() {
    const target = $("portal-users");
    if (!target || !client) return;
    target.textContent = "Բեռնվում է…";
    const { data, error } = await client.from("profiles")
      .select("id, email, role, created_at").order("created_at", { ascending: false }).limit(200);
    if (error) { target.textContent = "Չհաջողվեց բեռնել օգտատերերին․ " + error.message; return; }
    target.replaceChildren();
    if (!data?.length) { target.textContent = "Գրանցված հաշիվներ դեռ չկան։"; return; }
    const table = document.createElement("table");
    table.className = "portal-user-table";
    const head = document.createElement("tr");
    ["Էլ․ փոստ", "Դեր", "Գրանցման ամսաթիվ"].forEach(t => {
      const th = document.createElement("th"); th.textContent = t; head.append(th);
    });
    table.append(head);
    data.forEach(row => {
      const tr = document.createElement("tr");
      [row.email || row.id, row.role, row.created_at ? new Date(row.created_at).toLocaleDateString() : "—"].forEach(value => {
        const td = document.createElement("td"); td.textContent = value; tr.append(td);
      });
      table.append(tr);
    });
    target.append(table);
  }
  async function init() {
    if (!configured || !window.supabase?.createClient) {
      msg("Համակարգը դեռ կարգավորված չէ։ Բացիր SETUP_HY.md ֆայլը և լրացրու portal-config.js ֆայլը։");
      $("portal-status").textContent = "Կարգավորման կարիք կա";
      return;
    }
    client = window.supabase.createClient(cfg.url, cfg.anonKey);
    const { data: { session } } = await client.auth.getSession();
    if (session?.user) {
      try { showAuth(session.user, await getRole(session.user.id)); await syncCloud(); }
      catch (e) { msg("Հաշվի տվյալների սխալ․ " + e.message, true); showAuth(null); }
    }
    client.auth.onAuthStateChange(async (_event, session) => {
      if (!session?.user) { showAuth(null); return; }
      try { showAuth(session.user, await getRole(session.user.id)); await syncCloud(); }
      catch (e) { syncMsg(e.message, true); }
    });
  }
  $("portal-auth-form").addEventListener("submit", async e => {
    e.preventDefault();
    if (!client) return msg("Նախ կարգավորիր Supabase-ը՝ SETUP_HY.md ուղեցույցով։", true);
    const email = $("portal-email").value.trim();
    const password = $("portal-password").value;
    const { error } = await client.auth.signInWithPassword({ email, password });
    msg(error ? error.message : "Մուտքը հաջողվեց։");
  });
  $("portal-register").onclick = async () => {
    if (!client) return msg("Նախ կարգավորիր Supabase-ը՝ SETUP_HY.md ուղեցույցով։", true);
    const email = $("portal-email").value.trim(), password = $("portal-password").value;
    if (!email || password.length < 8) return msg("Մուտքագրիր վավեր էլ․ փոստ և առնվազն 8 նիշանոց գաղտնաբառ։", true);
    const { error } = await client.auth.signUp({ email, password });
    msg(error ? error.message : "Գրանցման հարցումն ուղարկվեց։ Ստուգիր էլ․ փոստդ՝ հաստատման համար։");
  };
  $("portal-reset").onclick = async () => {
    if (!client) return msg("Նախ կարգավորիր Supabase-ը՝ SETUP_HY.md ուղեցույցով։", true);
    const email = $("portal-email").value.trim();
    if (!email) return msg("Նախ լրացրու էլ․ փոստի դաշտը։", true);
    const { error } = await client.auth.resetPasswordForEmail(email, {
      redirectTo: location.origin + location.pathname
    });
    msg(error ? error.message : "Գաղտնաբառի վերականգնման հղումն ուղարկվեց էլ․ փոստին։");
  };
  $("portal-logout").onclick = async () => { if (client) await client.auth.signOut(); };
  $("portal-sync").onclick = syncCloud;
  $("portal-refresh-users").onclick = loadUsers;
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && currentUser) syncCloud();
  });
  init().catch(e => msg("Կարգավորման սխալ․ " + e.message, true));
})();