# 60–90 second demo video — storyboard & shot list

Submit a video even if the hackathon doesn’t require one: judges often watch it before trying the live link. Keep it **60–90 seconds**, 1080p, horizontal 16:9 unless the form says otherwise.

## Storyline

| Time | Beat | What’s on screen | What you say / caption |
| --- | --- | --- | --- |
| 0:00–0:06 | Hook | Main result or before/after split | “{{PERSONA}} hate {{PAINFUL_TASK}}. This is {{PROJECT_NAME}}.” |
| 0:06–0:16 | Problem | The messy workaround (optional 3s B-roll) or slide | “Today it takes {{TIME}} and {{FRUSTRATION}}.” |
| 0:16–0:30 | Core flow | Real app: input → click primary CTA → result appears | “You {{USER_ACTION}} — and {{RESULT}}.” |
| 0:30–0:45 | Second highlight | Second feature / edge case / export / share | “You can also {{SECOND_FEATURE}}. It {{SECOND_OUTCOME}}.” |
| 0:45–0:58 | Under the hood | Simple architecture diagram or terminal/API call | “We use {{STACK_OR_SPONSOR_API}} to {{TECH_ACHIEVEMENT}}.” |
| 0:58–1:10 | Team + CTA | Team names, live URL, demo QR code or button | “Try it at {{LIVE_DEMO_URL}}. We’re {{TEAM_NAME}}.” |

## Screen-recording checklist

- **Record the live app**, not localhost with dev overlays. Hide bookmarks bar, close unrelated tabs, silence notifications.
- **Use a clean browser profile / incognito** at a 1440×900 or 1920×1080 window at 100% zoom.
- **Pre-fill data.** Record the happy path with known good input first, then a second take with a different sample if time allows.
- **Move slowly and deliberately.** Pause 1 second after clicks so the viewer sees the result; use the mouse pointer (not keyboard-only) for clarity.
- **Zoom in on small text** with a 1.5× punch-in while keeping the whole app visible for context.
- **Keep the live URL on screen** for at least the last 4 seconds, large enough to read.

## Structure for a 90-second cut (if you have time)

1. **Cold open (5s):** show the finished output / wow moment with a one-line caption.
2. **Context (10s):** who it’s for and what they do today.
3. **Demo part 1 (25s):** core flow end-to-end.
4. **Demo part 2 (20s):** highlight feature or real-world scenario.
5. **Tech (15s):** architecture sketch + sponsor tech in 2 sentences.
6. **Close (15s):** team, what’s next, live URL + call to action.

## Editing & export

- Record one narration take first, then layer screen recordings on top of it. It’s faster than cutting video to match audio.
- Add **large captions** for the problem statement, key result, tech stack and URL — many judges watch on mute.
- Cut all loading waits and false starts. Jump cuts are fine.
- Export **1080p MP4 (H.264, AAC)**, under 200 MB (most platforms cap at 1–2 GB, but uploads are faster when smaller).
- **Name the file** `{{project-name}}-demo.mp4`.

## Narration template

> “{{PERSONA}} spend {{TIME}} on {{PAINFUL_TASK}} every week. We built {{PROJECT_NAME}} to fix that. You {{USER_ACTION}}, and {{RESULT}} — in {{TIME}}. It also {{SECOND_FEATURE}}, so you can {{SECOND_BENEFIT}}. Under the hood, {{STACK_OR_SPONSOR_TECH}} handles {{CORE_MECHANISM}}. We’re {{TEAM_NAME}} — try it live at {{LIVE_DEMO_URL}}.”

## Handling a live-demo failure (pre-recorded safety net)

- Keep a **backup recording** of the working flow, but label it honestly if you show it.
- Have a **demo mode** in the app (sample data, cached result) triggered by `?demo=1` or a “Try sample” button.
- If a live API call fails during the pitch, narrate what should happen and switch to the cached result rather than refreshing repeatedly.
