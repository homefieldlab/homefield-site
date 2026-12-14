---
title: "Every feature request is a problem in disguise"
description: "How a simple feature request at Socialie turned into Magic Tracking, and why I've looked for the problem behind every request since."
summary: "How a simple feature request at Socialie turned into Magic Tracking, and why I've looked for the problem behind every request since."
kind: "Field note"
pillar: "Product practice"
date: 2026-12-14
draft: false
cta:
  heading: "Write down the problem first"
  body: "The one-page problem brief I used every time a customer brought me a feature request. Six questions, before you look for a tool or build anything."
  label: "Get the problem brief"
  href: "/resources/problem-brief"
---

In the very early days of Socialie, we were focused on helping sports leagues send out their highly valuable content in a secure, organized way. It had to be easy for league and team staff, and a great experience for the athletes receiving it. We spent a lot of time on how that worked.

Then we got it into people's hands, and the next logical thing they asked for was, "We want to know when our athletes post our content."

So we built a feature around that. Athletes had to post from inside Socialie. Because we were using the social platforms' APIs, we knew in real time when someone hit the post button, and therefore could track every time an athlete posted our content.

But then we followed the data and looked at what was actually happening. A lot of athletes were finding a way around it. They just wanted to open Instagram and post, or open Twitter and post, and they didn't want to go through authentication, which is always a little messy. So they'd screenshot the photo in the Socialie app and post the screenshot. In one early week, that was a third of everything players posted. Very cringy to see.

So we had to rethink how to give athletes a great experience while still giving our customers the data they were asking for.

The answer was letting athletes download the content. Save it to their phone, open their apps, and post natively, the way they'd been posting for years.

Then the next question was how we'd still track it for the customer. So we built a system called Magic Tracking. It looked at what athletes were posting to their social accounts and checked whether it matched something the customer had sent them through Socialie.

That was one of our biggest game changers. Athletes could post the way they were used to, and the amount of content they posted skyrocketed, about 20x in the first two months of that season. And customers could still see every channel their content was posted to. It was a full-circle moment. We were serving the leagues and teams, and giving athletes a great experience at the same time.

The request was "tell us when athletes post." The real problem was knowing the content was being used, without making athletes change how they post. We only found that because we watched what athletes actually did. Those screenshots told us more than any feature request could.

After that, I looked for the problem behind every request. When people work around something you built, they're showing you what they really need.

You don't need a product team to work this way. The next time someone asks for a new tool or feature, figure out the problem before you go looking for a solution. I put the questions I asked into a one-page [problem brief](/resources/problem-brief).

If there's something you've been trying to figure out, [let me know](mailto:kristin@homefieldlab.com).
