import type { HelpContent } from "./types";

export const en: HelpContent = {
  audiences: {
    CEO: {
      title: "CEO",
      summary: "Owns the learning centre and sees every branch, every number and every setting.",
      startHere:
        "You see everything: the money, every branch, every staff member and every setting. Start with the home page to read the day's numbers, then Finance and Reports for the month. Settings, Staff and Integrations are yours to set up once and adjust rarely.",
    },
    BRANCH_MANAGER: {
      title: "Branch manager",
      summary:
        "Runs one branch day to day: leads, groups, students, payments and the branch's finances.",
      startHere:
        "Your day runs through Leads, Groups and Students. You can also record payments, enter expenses, see your branch's finance figures and compute payroll. Switch branches in the header if you manage more than one.",
    },
    ADMIN: {
      title: "Admin",
      summary:
        "Works the front desk: answers leads, fills groups, registers students and takes payments.",
      startHere:
        "Most of your work is in Leads, Groups and Students, plus the payment button in the header. You can also run exams, send SMS, give coins and look after courses, rooms and schools in Settings.",
    },
    CASHIER: {
      title: "Cashier",
      summary: "Takes payments, prints receipts, records expenses and watches who owes money.",
      startHere:
        "Use the payment button in the header for every payment. The home page shows debtors and payments due soon; Finance holds expenses, income and payroll; Reports shows the month's payments.",
    },
    TEACHER: {
      title: "Teacher",
      summary:
        "Teaches groups: marks attendance, sets grades and homework, shares materials and runs video lessons.",
      startHere:
        "Everything you need is on your group's page: attendance, grades, homework, materials, tests, coins and the video lesson. Start with the article “Teaching a group”; it follows one lesson from start to finish.",
    },
    STUDENT: {
      title: "Student",
      summary:
        "Uses a personal link, without a password, to join lessons and follow progress, homework and payments.",
      startHere:
        "Your learning centre sends you a personal link. Open it on a phone or computer and keep it: it is your page for video lessons, homework, materials, marks and payments. Nothing to install and no password to remember.",
    },
  },
  articles: {
    gettingStarted: {
      title: "Getting started",
      summary: "Signing in, finding your way around and the controls every page shares.",
      sections: {
        signIn: {
          title: "Signing in",
          body: [
            "Your administrator adds you to Kampus with your phone number. Open Kampus in a browser on a computer, tablet or phone; nothing needs to be installed. **Your first sign-in is with a code from Telegram.** After it you choose a password, and from then on your phone number and password are enough.",
            {
              steps: [
                "On the sign-in page type your phone number in the form +998 90 123 45 67 and press **Get a code in Telegram**.",
                "In Telegram open the bot the page names, press **Start**, then **Share my number**. This is needed only the first time, and the number must be the one on your staff card.",
                "The bot sends a six-digit code to that chat. Type it on the sign-in page and press **Confirm**.",
                "Kampus offers you to choose a password. Save one, or press **Not now** and choose it later under your name → My account.",
              ],
            },
            "**Phone number and password.** Once you have a password, type your phone number and password and press **Sign in**. If the password is wrong, the page says so; after several wrong attempts in a row, sign-in pauses for a short while. A password opens nothing before your first sign-in with Telegram: the page then asks you to get a code. The Telegram code keeps working afterwards, whenever you prefer it.",
            "To sign out, open your name in the top right corner and choose **Sign out**. Do this on shared computers.",
            {
              note: "Forgot your password? Sign in with a code from Telegram, open your name → My account and set a new one; the old password is not asked for. If Kampus does not know your number yet, the page asks who you are after the code and sends a request to your centre; you come in once a manager has let you in.",
            },
          ],
        },
        layout: {
          title: "The layout",
          body: [
            "The dark sidebar on the left lists the modules you may use: Home, Leads, Teachers, Groups, Students, Exams, Settings, Finance and Reports. People with fewer rights see fewer items. On a phone the sidebar hides behind the menu button in the top left.",
            "The header carries the controls that work on every page: the search box, the **Payment** button, the branch selector, the language, the notifications bell and your name.",
            "Lists share the same habits everywhere: a search box filters as you type, column headers sort when clicked, filters sit above the table and long lists are paged at the bottom. Many lists have an **Excel** button that downloads what you see.",
          ],
        },
        search: {
          title: "Finding a student, lead or group",
          body: [
            "Type two or more letters of a name, or part of a phone number, into the search box in the header. Students, leads and groups that match appear as you type. Press Enter or click a result to open it.",
            "The search covers only the branches you have access to. Within a page, use that page's own search box to filter its list.",
          ],
        },
        branchAndLanguage: {
          title: "Branch and language",
          body: [
            "Every course, room, group and student belongs to a branch. The branch selector in the header decides which branch the pages show. People who may see the whole organisation can also pick **All branches**.",
            "The language button switches between Uzbek, Russian and English. The choice is yours alone and stays for your next visit. Dates, money and Excel files follow the language you pick.",
            "The theme button next to it offers **Light**, **Dark** and **Same as the device**: the last one follows your phone or computer, so the app turns dark in the evening when the device does. The choice is kept on this device, also on the sign-in page and the students' pages; receipts and badges always print light.",
            "On a phone the header shows the branch and language buttons as icons only; press one to see the names. Pages, counters and charts move a little when they open: a page settles into place, the figures on Home roll in, a name you press travels to the heading of its page, and the star in the logo turns while the next page loads. If you prefer a still screen, switch on **Reduce motion** in your phone's or computer's accessibility settings and Kampus stops all of it at once.",
          ],
        },
        notifications: {
          title: "Notifications",
          body: [
            "The bell in the header shows how many notices you have not read: a payment received, a new lead from a web form, students who owe money today, birthdays. Click the bell for the latest ones, or **View all notifications** for the full list with an unread filter.",
          ],
        },
        summary: {
          title: "Your daily summary",
          body: [
            "The first time you open Kampus each day, a panel opens in the lower right corner with a summary made for you. The director sees the whole centre, a branch manager sees their branch, a teacher sees their own groups. Nobody sees figures from a page they may not open.",
            "It starts with the **Conclusion**: three to five short lines about what matters most, each marked as good news, something to watch or a problem. Below it are the figures it was written from. The office sees payments received, lessons held, absences, students not marked, new leads and leads nobody contacted, new students, students who left and debtors; a centre with several branches also gets one line per branch. A teacher sees today's lessons, lessons held, who was absent, students not marked, homework to check and students who stopped coming. Press a figure's name to open the page where you can act on it.",
            {
              steps: [
                "Choose **Yesterday**, **Today** or **7 days** at the top.",
                "If you both manage and teach, switch between **Centre** and **My groups**.",
                "Press **Understood** to close the summary. It does not open by itself again that day.",
                "Switch off **Open by itself once a day** if you would rather open it yourself.",
                "A page opened from the phone app comes without the summary over it; the button in the corner opens it.",
              ],
            },
            {
              note: "Kampus always counts the figures itself. With an Anthropic key in Settings → Integrations → AI assistant, the conclusion is written by Claude from those figures and then kept: it is written again only after the figures change, at most once in half an hour for today and once in three hours for the other periods. Without a key, Kampus writes plain lines by its own rules.",
            },
          ],
        },
        assistantButton: {
          title: "The assistant button",
          body: [
            "The round button with a sparkle in the lower right corner is on every page. Press it to open the panel again: **Summary** shows your summary, **Ask** lets you ask a question without leaving the page you are on. A ring around the button means today's summary has not been opened yet.",
            "In **Ask**, type a question or press one of the suggestions. The office can ask who owes money or what came in this month. A teacher can ask which lessons they have today, which homework waits to be checked or who was absent in their groups, and can have a warm-up for a lesson or a message to parents drafted. The assistant sees only what your role may see and never changes data.",
            "The conversation is the same one as on the **Assistant** page in the sidebar; **Open as a page** takes you there. Press Esc or the round button to close the panel.",
          ],
        },
        roles: {
          title: "Who may do what",
          body: [
            "Your role decides what you see and what you may change. The CEO sees everything; a branch manager runs one branch; an admin works with leads, groups, students and payments; a cashier takes payments and keeps the finances; teachers see only their own groups.",
            "If you open a page your role may not use, it says **No access**. Ask your administrator if you need the right; roles are set under Settings → Roles.",
          ],
        },
        views: {
          title: "Teacher view and the switch",
          body: [
            "If you teach and also hold another role, for example Teacher and Branch manager, the header carries a switch with your two roles on it. **Teacher** shows only what a teacher needs: your next lesson with the video button, the day's lessons, the homework to check, and your own groups and students. The other side, named after your other role, shows everything that role may use: leads, payments, finance, reports and settings.",
            {
              steps: [
                "Press **Teacher** on the switch. Kampus opens Today, and the menu shrinks to Today, Checking, Groups and Students; the pages you rarely need wait under **More**.",
                "Press the other side, for example **Branch manager**, to get everything back. It opens Home.",
                "Your choice is kept on your account: the next time you sign in, on any device, Kampus opens the way you left it. On a phone the switch sits in a row of its own under the header.",
              ],
            },
            "In the teacher view you act as a teacher: you see the groups you teach, not the whole branch, and the office's pages and buttons are away. If you open one of those pages from a link, it tells you so and offers **Switch to …** right there. Nobody gains rights through the switch; it only puts some of your own aside.",
            {
              note: "The teacher view shows the groups where you are set as the teacher. If your lessons are missing, switch to your other role, open the group, press Edit and choose yourself under Teachers. People with one role have no switch: a teacher always gets the short teacher menu.",
            },
          ],
        },
        account: {
          title: "Your account and its safety",
          body: [
            "Open your name in the top right corner and choose **My account**. The page holds your password, the Telegram sign-in code and the devices you are signed in on.",
            {
              steps: [
                "**Password.** When an administrator creates your account or resets your password, that password is temporary: your first sign-in takes you to a page where you choose your own. You can change it here at any time, and every other device is signed out when you do.",
                "**Sign-in code by Telegram.** With the switch on, every sign-in asks for a six-digit code sent to your Telegram chat after the password. It needs your chat to be added under Settings → Bot notifications. Recommended for the CEO, cashiers and administrators.",
                "**Devices.** The list shows where you are signed in. **Sign out everywhere else** ends every session but this one; use it when a phone or computer is lost. A sign-in from a new device or address is reported to your Telegram.",
              ],
            },
            {
              note: "Administrators can switch the Telegram code on for a colleague and sign them out of all devices from the staff form under Settings → Staff.",
            },
            "**Ask to delete my account**, at the bottom of the page, asks your centre to close your account. Everyone who manages staff gets a notice in the bell and archives you under Settings → Staff; from then on you cannot sign in. Your name stays on the centre's past records: the lessons you taught, the payments you took and your salary. **I changed my mind** takes the request back. If such a notice reaches you about a colleague, open Settings → Staff and archive them.",
          ],
        },
        mySalary: {
          title: "Your salary",
          body: [
            "Teachers and other paid staff find **My salary** under their name in the top right corner. It shows the month's figures the way the accountant's payroll computes them: the fixed salary if you have one, each group with its rule (a percent of the course price per student, a fee per lesson held, or a fee per student) and the amount so far, then the bonuses, fines and advances recorded this month.",
            "The amount is a running estimate until the accountant opens and approves the month's payroll; the page says which it is. The arrows show earlier months. If the page says no salary rule is set, ask the administrator to fill in the salary method on your staff card or to add you to a group as its teacher.",
          ],
        },
        help: {
          title: "Using this help",
          body: [
            "Open **Help** at the bottom of the sidebar at any time. Pick your role to see the articles written for you, or search: type what you want to do, for example “refund” or “day off”, and the matching sections are listed. Each article has a link to the page it describes.",
            "Many topics also open with a short video that shows the same steps being done on screen: press the play button on the dark card and it plays in place, with the words spoken and written under the picture. **How-to videos** on the Help home lists them all. The sign-in page has one about signing in. Videos appear only where your centre's server has them.",
          ],
        },
      },
    },
    dashboard: {
      title: "Home page",
      summary: "The day's figures, the room schedule and the money, on one screen.",
      sections: {
        setup: {
          title: "Setting up a new centre",
          body: [
            "When a centre is new, the home page opens with **Set up your centre**: branches, courses, rooms, staff, groups, students, payment methods, the Telegram bot and online payments, each with a tick once it is there and an **Open** button that takes you to the right page. The card counts what is done and disappears by itself when every step is ticked.",
            "Only people who may change the centre's settings see it. **Hide** puts it away; the switch *Show the setup checklist on the home page* in Settings → General brings it back.",
          ],
        },
        kpis: {
          title: "The twelve numbers",
          body: [
            "The home page opens with twelve cards: active leads, groups, remaining debt, debtors, payments due soon, active students, students in groups, students in trial lessons, students who left this month, teachers, upcoming exams and new group admissions.",
            "The numbers are hidden behind asterisks when the page opens, so that nobody reads them over your shoulder. Press **Show numbers** to reveal them. Click any card to open the list behind it, already filtered: the debtors card opens the students list with the debtor filter on.",
            "The figures are for the branch chosen in the header. The utilisation badge shows how much of the centre's room time is in use and links to the centre statistics report.",
          ],
        },
        schedule: {
          title: "Room schedule",
          body: [
            "Below the cards is a grid of rooms against the working hours set in Settings → General. Each group's lessons appear in its room at its time; groups without a room sit in the last row. A lesson outside the working hours, for example one at 20:30 when the day ends at 20:00, widens the grid so it is still shown; the timetable does the same. Switch weekdays with the tabs and the time step between 30 and 60 minutes.",
            "Use it to find a free room and time for a new group, or to see who is teaching right now. Rooms are added under Settings → Rooms; a group gets its room in its schedule.",
          ],
        },
        forecast: {
          title: "Revenue forecast",
          body: [
            "People who may see finance also get **Revenue forecast**: what this month should bring in, computed the way fees are charged (every active membership, its price or discount, pro-rated by the lessons it is in), against what has already been paid for the month, with a progress bar and the percentage collected. The next month is shown the same way, with any prepayments already received. Six bars compare charged and collected month by month, and a table splits this month, what is collected and next month by course, and by branch when there are several. The numbers stay hidden until **Show numbers** is pressed, like the cards above.",
          ],
        },
        finance: {
          title: "Finance at a glance",
          body: [
            "People who may see finance get a third block: income by payment method for the chosen year and month, and a bar per month for the whole year. It is the same data as the Finance page, in short form. Pick the year, the month or **Whole year**, and a payment type to narrow it.",
          ],
        },
      },
    },
    leads: {
      title: "Leads",
      summary:
        "From a first phone call to a student in a group: boards, columns, forms and sources.",
      sections: {
        board: {
          title: "The lead board",
          body: [
            "A lead is a person who asked about a course but has not joined a group yet. Leads live on a board as cards in columns, for example New, Called, Came to a trial lesson, Enrolled. Each branch has its own boards; pick one with the **Board** selector.",
            "The first time, create a board with **New board** and add the columns your front desk works through with **Add column**. Column names can be changed later; a column can be deleted only when it is empty.",
            "The filters above the board narrow the cards by lesson time, teacher and days. Switch on **Archive** to see archived leads.",
          ],
        },
        addLead: {
          title: "Adding a lead",
          body: [
            {
              steps: [
                "Press **Add lead** in the column the lead belongs to, or the button at the top of the board.",
                "Enter the name and at least one phone number. **Add a phone number** takes a second one.",
                "Choose where the lead came from (**Source**), and if known the preferred teacher, days and lesson time. These help you pick a group later.",
                "Set a status (New, Contacted, Could not reach, Lost) and a temperature (Hot, Warm, Cold), and write a comment with what was agreed.",
                "Press **Save**. The card appears in the column.",
              ],
            },
            "Leads that came through a web form are marked on the card and already carry the source you set up for the form.",
          ],
        },
        workLeads: {
          title: "Working the board",
          body: [
            "Drag a card to another column when the conversation moves on, or open the card's menu and choose **Move to**. The menu also edits, archives or deletes the lead. Archiving keeps the record and hides it; deleting removes it for good.",
            "To send the same SMS to everyone in a column, open the column's menu and choose **SMS to the whole column**. Pick a template or write the text; each lead's name is filled in. Messages are sent only when the SMS gateway is set up; otherwise they are recorded, not delivered.",
            "The **Excel** button downloads the board as you see it, with the filters applied.",
          ],
        },
        followUp: {
          title: "Following up: owner, next contact and the call list",
          body: [
            "Every lead can have an **Owner**, the person who works it, and a **Next contact** date. A lead you add yourself is yours unless you pick someone else; leads from web forms and amoCRM wait for an owner. On the card a red badge shows how many days a planned contact is overdue and an amber one says it is due today.",
            {
              steps: [
                "Open **Calls today** above the board. It lists the leads whose next contact is today or overdue, with the owner, the planned date and the last outcome. Filter by owner (**Mine**, **Unassigned** or a colleague) or switch to upcoming dates and leads without a date.",
                "From a row choose **Call and log**, or **Log a contact** for a message or a visit. Pick how it went: Will come, Thinking it over, No answer, Not interested, Wrong number.",
                "The outcome proposes the lead's new status and a next date (tomorrow after no answer, two or three days later while they think it over); change either before saving. Leave the date empty when no further call is planned.",
              ],
            },
            "**History** in the row's menu shows every contact and who recorded it. Each morning from nine, owners with calls due get a notice in the bell and, when their Telegram chat is listed under Bot notifications, a message naming the leads; leads without an owner are announced to everyone who may work leads in the branch.",
          ],
        },
        trials: {
          title: "Trial lessons",
          body: [
            "Many leads want to sit in on one lesson before paying. On the card's menu choose **Book a trial**, pick a group of the lead's branch and the day, and add a note for the teacher if there is one to add. The card then shows a **Trial** badge with the date; the menu offers **Cancel trial** while the visit is still ahead.",
            'On that day the visitor appears on the teacher\'s **Today** page under the group\'s lesson, in a separate "Trial visitors" block with **Came** and **Didn\'t come** buttons. The teacher marks the visit; the office sees the outcome on the card (came, missed) and decides what to do next: a lead that came is added to the group as usual, which closes the trial as "became a student"; one that missed gets a call.',
            "An online group's visitor gets their own link: next to the **Trial** badge press **Copy the visitor's lesson link** and send it to them (a lead who wrote to the Telegram bot receives it there by itself, and the inbox keeps a copy). On the day of the visit the link opens a small page that lets them into the video lesson as soon as the teacher starts it; joining marks the visit as **Came**. On any other day the page only shows the date and time.",
            "**Reports → Leads** counts the month's trials and shows, per source, how many new leads came in, how many trials they had, how many visitors came and how many became students, so you can see which advertising brings people who actually show up.",
          ],
        },
        toGroup: {
          title: "Turning leads into students",
          body: [
            {
              steps: [
                "Tick the leads that agreed to join, with the checkbox on each card.",
                "Press **Add to group** and choose the group and the join date. Choose the status New or Trial depending on whether they still have a trial lesson ahead.",
                "Press **Save**. A student record is created for each lead, the student is added to the group and the lead is marked as converted.",
              ],
            },
            "If a student later leaves a group, their row menu on the group page offers **Return to leads**, which puts them back on the board.",
          ],
        },
        waitlist: {
          title: "Waiting list",
          body: [
            "When someone wants a course but no group has a free seat, or the right time, put them on the **Waiting list**: from the lead card's menu (**Add to waiting list**) or from the list page with **Add**, with the branch, the course, the preferred days and time and a note. The list keeps people in the order they were added; the number shows each person's place for their course.",
            "When a group of that course opens or a seat frees up, open the group and choose **Offer seats to the waiting list** in its menu. Kampus shows the free seats (the smallest room on the schedule minus the current members), who is next in line and whether the **Waiting list offer** SMS is switched on under Settings → General → Auto SMS; on confirm the first people get a text with the group's days, time and start date (and a Telegram message when they are a linked student) and are marked **Offered**. Then **Enrol in a group** on the entry adds the person to the group (a lead is converted, a new person becomes a student); **Declined** and **Remove** close the entry, **Back to waiting** returns it to the queue.",
          ],
        },
        inbox: {
          title: "Inbox",
          body: [
            "People who write to your Telegram bot without being a student become leads. **Inbox** on the lead board lists their chats, newest message first; the number on the button is how many chats have something unread.",
            {
              steps: [
                "Share the link shown at the top of the Inbox (your bot with the centre's code) on Instagram and your website; the public page shows it as **Write to us in Telegram**.",
                "A first message creates a lead in the first column of the branch's first board under the source **Telegram**, with the person's Telegram name; a phone number typed in the chat is added to the lead.",
                "Open the chat, read it and write your answer: it goes to the person's Telegram. **Open lead** jumps to the card on the board.",
                "**Close chat** hides a finished conversation; it reopens by itself when the person writes again.",
              ],
            },
            "The bot greets a new chat once and then waits for a person. Chats of students and parents connected from their page never become leads.",
          ],
        },
        sources: {
          title: "Sources",
          body: [
            "The **Sources** button opens the list of places leads come from: Instagram, Telegram, a friend, a banner. Each source shows how many leads it brought and how many became students, so you can see what advertising works. Create sources here before using them on cards; a source that is no longer used can be switched off without losing its history.",
            "**Referral programme.** Every student has an invite code, shown on their personal page and on their profile in Kampus. A friend who fills in the public form through the student's link, or a lead or student on whom the office picks **Invited by**, is tied to that student. When the friend joins a group, the student is credited once: the coins of the **Referral** coin rule and, if Settings → General names a bonus, that amount on their balance as a bonus payment. Leads from invite links take the centre's **Friend** source when it has one. **Reports → Referral programme** shows who invited whom in a month and what it earned them.",
            "**Public page.** Settings → General → Public page switches on a page with your courses and prices, the timetable of the groups that are running or recruiting, your teachers and the sign-up form, in the visitor's language. It opens at the root of your own address (Settings → Organisations) and at the link shown next to the page address on the server's address, so it can go in your Instagram bio. The sign-up form is one of your lead forms (the first active one unless you pick another), so every visitor who signs up lands on the leads board; a student's invite link (?ref=) works on it too.",
          ],
        },
        forms: {
          title: "Web forms",
          body: [
            "Under Settings → Forms you can create a public form that anyone can fill in on your website or from a link: name and phone number, nothing else. Each submission becomes a lead in the column you chose, with the source you chose, and the people who work with leads get a notification. Click a form's row to copy its link.",
          ],
        },
      },
    },
    groups: {
      title: "Groups",
      summary:
        "Creating groups with a schedule and teachers, adding students and everything on the group page.",
      sections: {
        list: {
          title: "The groups list",
          body: [
            "Groups lists every group of the branch with its course, teacher, days, time, number of students and dates. The tabs split them by status: active, archived, trial and frozen. Filter by course, teacher, days, time or room, or search by name. **Excel** downloads the list.",
            "Click a group's name to open its page.",
          ],
        },
        create: {
          title: "Creating a group",
          body: [
            {
              steps: [
                "Press **New group**.",
                "Give it a name and choose the course. The course brings its monthly price, its length and its grading system; set a different grading system only if this group is graded differently.",
                "Choose the days: odd days (Mon, Wed, Fri), even days (Tue, Thu, Sat), every day or a custom set. Set the start and end time and the room. Switch on **Different time or room per day** when the days do not start at the same time, for example Monday 20:30 and Friday 16:30: every lesson day then gets its own row with a start, an end and a room. For such days choose **Custom** and tick them.",
                "Add up to three teachers. For each one choose the role (main teacher, assistant, co-teacher) and how they are paid for this group: a percent of the course price, a fee per lesson or a fee per student.",
                "Set the start date. Leave the end date empty to let Kampus compute it from the course length.",
                "Press **Save**. Kampus plans every lesson between the two dates, skipping the branch's days off.",
              ],
            },
            "Changing the days or times of a group that is already running keeps the lessons behind it: the form asks **New times start from** (today unless you pick an earlier day to correct a mistake), lessons before that day stay as they were with their attendance and grades, and the lessons from that day on follow the new days and times. Tick **Tell the students and parents on Telegram** to send everyone the new times.",
          ],
        },
        detail: {
          title: "The group page",
          body: [
            "The left card shows the course, price, grading system, branch, length, schedule, teachers, active students and lessons held. Under it is the video lesson card, see “Teaching a group”.",
            "The buttons at the top: **Edit** opens the same form as creating; **More** holds support teachers, changing the teacher, giving the group a day off, moving it to another branch, finishing it and archiving it.",
            "To the right are the group's students, and below them the tabs: attendance, grades, homework, materials, tests, knowledge analysis, exams, discounts, coins, comments, notes and history. A group that sells lesson packages also has a **Packages** tab.",
            "**Lesson packages.** In the group form set **Billing** to *Lesson packages* when students pay for a number of lessons instead of a month. On the Packages tab add the packages (a name, how many lessons, the price) and press **Sell a package** to sell one to a student: the price is taken as an ordinary payment with its receipt, and the lessons are added to the student's credits. Every lesson the student is marked present at uses one credit; the member list, the student's page and their own page show how many are left. A student who attends with no credits left owes those lessons, and the next package covers them first. The student gets a Telegram line when one lesson is left.",
          ],
        },
        members: {
          title: "Students in the group",
          body: [
            "Press **Add student** to add one: find an existing student by name or phone, or create a new one on the spot. Set the join date, and a custom monthly price if this student pays a different amount. **Charged from** is optional: leave it empty to charge from the join date, or set a later day for a student who comes over from another system where the earlier months are already settled; it can be changed later from the row menu. **Add from Excel** takes many at once; download the template first.",
            "Each student's row has a status: New, Trial, Active, Frozen, Removed or Graduated. New and trial students are not charged yet. **Activate students** turns every new and trial student active in one go; from then on their monthly fee is charged.",
            "The row menu holds the day-to-day actions: **Payment** opens the payment dialog for this group; **Change status**; **Graduate**; **Move to another group**, which closes the membership here and opens one there; **Remove from group**, which asks for the reason; **Return to leads**; **Message (SMS)**. Removed students stay in the history and can be shown with the **Removed** switch; balances appear with the **Balances** switch.",
          ],
        },
        tabs: {
          title: "What the tabs are for",
          body: [
            "**Attendance** and **Grades**: a month per tab, students in rows and lessons in columns. **Homework** and **Materials**: what students see on their personal page. **Syllabus**: the course's topics in order, which ones this group has covered and which comes next. **Tests** and **Knowledge analysis**: tests given to the group and how students did by topic. **Exams**: the group's exams, with a button to add one. **Discounts**: a lower monthly price for a student for a number of months. **Coins**: the ranking and giving coins. **Comments**: notes about individual students. **Notes**: notes about the group. **History**: every change, who made it and when.",
            "**Syllabus** also carries the lesson content students study by themselves (**Content** on a topic): text, a YouTube video or an uploaded video, files and links, written once for the course. Students get a topic after the lesson that covers it; the selector on the row opens it earlier (now or from a date) for this group only.",
            "**Self-check exercises** live on a topic (under **Content**) or on a homework (**Exercises** on the card): multiple choice, true or false, fill the gap, match, put in order and short answer, each with its key. Students do them from their page as often as they like, Kampus checks them at once and keeps the best go, and you see who tried and how it went.",
            "Each topic also has **Words for the trainer** (under **Content**): one word per line as term — translation — example. Once the topic is open, students learn them as flashcards on their page with spaced repetition: a word they knew comes back after 1, 3, 7, 14 and 30 days; a missed word returns at once. Seven days of practice in a row earn the vocabulary-streak coins (Settings → Coins) and a badge.",
            "**Students' progress**, under the topics, shows each student's way through the course: the share of topics complete, exercises done with the average score, attendance and homework, and one square per topic (complete, in progress, missed, not covered yet). A topic counts as complete once its lesson has been held and the student did its exercises and handed in its homework; with neither, attending is enough. The same figures are on the student's page under **Progress**, on the student's own page and in the parents' weekly Telegram report.",
            "The teacher's view of attendance, grades, homework, materials and coins is described step by step in “Teaching a group”.",
          ],
        },
        changes: {
          title: "Days off, teacher changes and finishing",
          body: [
            "**Change times**, next to the schedule on the group page, opens only the days, times and rooms of the group; **Edit** holds the same fields with everything else. Use it when the group moves for good, for example from Tuesday, Thursday and Saturday at 19:30 to Monday at 20:30 and Friday at 16:30. The groups list, the timetable, Today, the students' pages and the reminders all follow each day's own time. For one lesson only, use the day off below.",
            "**Give a day off** removes one date's lesson for this group, for example a teacher's trip, and can tell the students and parents at once by Telegram and SMS (the SMS switches are in Settings → General → Auto SMS). Pick a new date and time to move the lesson instead of dropping it. The month's cancelled and moved lessons are listed above the attendance grid, where a day off can be undone. Branch-wide holidays go to Settings → Days off instead and apply to every group.",
            "When Settings → General has **Students may move or cancel their own 1:1 lessons** on, the only student of a group can move or cancel an upcoming lesson from their own page up to the set number of hours before it starts. Such changes appear in the same list as **Moved by the student** or **Cancelled by the student**, and you are told by Telegram like the students are.",
            "Teachers set their **Hours open for 1:1 booking** on their own account page (the office can do it on the teacher's page): weekly windows in which a 1:1 student may book an extra lesson or move one from their page. The free times shown to the student are those windows minus every lesson you already give; with no windows, students may pick any free time inside the centre's hours. Booked lessons appear as extra lessons in the group's grid, at most two ahead per student.",
            "**Change teacher** replaces the outgoing teacher with a new one from today; the new teacher's share of the pay counts from today, the old one's until yesterday. **Support teachers** attaches extra teachers who may mark attendance and see the group without a pay share.",
            "**Finish group** when the course is over: every active student becomes a graduate and the remaining lessons are removed. The graduates report lists them. **Archive** hides a group that was abandoned; its lessons and history stay. Archived groups are listed under the Archived tab.",
            "**Offer seats to the waiting list** texts the people waiting for the group's course in this branch, as many as the group has free seats, and marks them offered (see Leads → Waiting list).",
          ],
        },
        timetable: {
          title: "Timetable and clashes",
          body: [
            "When a group's schedule is saved, Kampus checks the other current groups of the centre: the same room at an overlapping time on the same day, or the same teacher in two places at once. The dialog lists what clashes (day, time, room or teacher, the other group) and the save waits; change the time, room or teacher, or press **Save anyway** when the overlap is intended, for example a shared hall. **Timetable** in the main menu shows a week of one room or one teacher: pick the branch, switch between rooms and teachers, and click a block to open the group. Teachers see their own week.",
          ],
        },
      },
    },
    today: {
      title: "Your day on a phone",
      summary:
        "Today opens with your next lesson and its video button, then the lessons of the day with one-tap attendance, the homework waiting for you and your students; Kampus installs on a phone like an app.",
      sections: {
        day: {
          title: "What Today shows",
          body: [
            "Teachers land on **Today** after signing in. It lists the lessons of the day for the groups you teach or support, in order of time, with the course, the room and the topic. A lesson without a topic shows the next topic of the course syllabus with a **Use it** button; marking attendance takes it anyway. The arrows at the top move a day back or forward; the office sees every group of the branch here.",
            "On another day, and for the office, the page ends with the **next lesson** after now and the **debtors in your groups** with what they owe. A friendly word after the lesson helps; payments are taken by the office.",
          ],
        },
        desk: {
          title: "Your next lesson on top",
          body: [
            "For a teacher, today's page starts with a dark card for the lesson under way or the next one: when it starts (in how many minutes, tomorrow, or the day), its time, the group and its students. It counts down while the page is open.",
            {
              steps: [
                "Press **Start video lesson** on the card to open the group's call; the students get their link at once. When a call is already open, the button says **Join the lesson**.",
                "**Students' links** opens each student's personal link to copy or send. **Open the group** goes to the group page with attendance, homework, materials and grades.",
                "**Homework to check** beside it counts the answers waiting for you and names the first few; **Check homework** opens the checking queue.",
                "**Coming up** lists your next lessons. **My students** shows each student with their last five marked lessons as dots: green came, red absent, yellow excused.",
              ],
            },
            "On a phone the four pages of your day, Today, Checking, Groups and Students, sit in a bar along the bottom of the screen.",
          ],
        },
        attendance: {
          title: "One-tap attendance",
          body: [
            {
              steps: [
                "On the lesson's card tap a student's name once for present, again for absent, a third time for excused and once more to clear it.",
                "**All present** marks everyone who is not marked yet in one tap; then tap the ones who are missing.",
                "Marks are saved at once and count like marks made in the group's attendance grid: coins, auto-SMS and the attendance percentage follow them.",
              ],
            },
            {
              note: "If the centre has switched on “attendance only during the lesson”, marks are accepted only on the lesson's day.",
            },
          ],
        },
        homework: {
          title: "Homework from the card",
          body: [
            "Each lesson card shows its homework: the text, the due date, how many answers came in and how many wait for a check. **Set homework** writes one in two fields; to check answers or attach a file, open the group's Homework tab.",
          ],
        },
        scan: {
          title: "Attendance by badge",
          body: [
            "Every student has a printable badge with a QR code (Students → Badge). **Scan badges** on a lesson card opens the camera: hold each badge in front of it and the student is marked present in that lesson, with a tone and a line in the list (present, already present, no lesson, not a badge). The button at the top of Today does the same for the whole day at the door: each badge is matched to the student's lesson under way, or the next one today.",
            "A USB or Bluetooth hand scanner works too: it types the code into the field and presses Enter by itself, so a tablet at the entrance needs no camera. Marks made this way count like any other marks: coins, auto-SMS and the attendance percentage follow them, and the teacher can still correct a mark in the grid.",
          ],
        },
        install: {
          title: "Kampus on your phone",
          body: [
            {
              steps: [
                "Open Kampus in Chrome on Android, open the menu and choose **Install app** (or **Add to Home screen**).",
                "On an iPhone open it in Safari, tap **Share**, then **Add to Home Screen**.",
                "Kampus then opens from its own icon, full-screen, with Today as the first page for teachers.",
              ],
            },
          ],
        },
      },
    },
    teaching: {
      title: "Teaching a group",
      summary:
        "A teacher's lesson from start to finish: attendance, grades, homework, materials, video and coins.",
      sections: {
        day: {
          title: "Your groups",
          body: [
            "After signing in you land on **Today**, the day's lessons with one-tap attendance; Groups lists only the groups you teach or support. Open a group to find everything about today's lesson on one page. Your menu is short: Today, Checking, Groups and Students, with Timetable, Announcements, Exams and the Assistant folded under **More**; the rest of Kampus is for the office.",
            "The exam schedule is visible only if the administrator switched it on for teachers. Payments and student balances are not yours to see unless the administrator set that up.",
            "If your centre allows it, the group page shows **Change times** next to the schedule: choose the lesson days and give each day its own start and end, for example Monday 20:30 and Friday 16:30. Lessons you already held stay as they were, the new times start today, and the students can be told on Telegram. A time that clashes with another group's room or with your other lessons is refused; ask the office then.",
          ],
        },
        attendance: {
          title: "Marking attendance",
          body: [
            {
              steps: [
                "Open the group and stay on the **Attendance** tab. Pick the month at the top if it is not the current one.",
                "Find today's column. Click a student's cell once for present, again for absent, a third time for excused, and once more to clear it.",
                "Write the lesson topic in the **Topic** row above the grid, and paste a link to the lesson's file if you have one. Students see the topic on their page.",
              ],
            },
            "If the centre has switched on “attendance only during the lesson”, the cells open only while the lesson is running; admins are exempt. To record a lesson that is not in the schedule, use **Extra lesson** and pick the date and time.",
            {
              note: "Attendance drives the student's attendance percentage, the auto-SMS to parents about an absent child, and the automatic coins for coming to the lesson, when those are switched on.",
            },
            "When you set a lesson's topic you can also write a **Note for the students**: what was covered, what to review, what to bring. It appears on their pages under that lesson and goes to them on Telegram; in a video lesson the **Lesson** panel has the same note. After a lesson is over, students rate it with one to five stars and may add a line; the average shows beside the lesson's date in the attendance grid and the names and lines open in the same dialog.",
          ],
        },
        grades: {
          title: "Grades",
          body: [
            "The **Grades** tab has the same grid. Click a cell and enter the mark in the group's grading system: a CEFR level, an IELTS band, 1 to 5 or 0 to 100, depending on the course. The average per student is computed on the right. Marks appear on the student's personal page and in their progress tab.",
            "The **Gradebook** tab combines everything into one final grade per student: lesson grades, homework (accepted work counts as its rubric score or 100%, returned or missing work as 0%), exercises, tests and exams. Each part is averaged and then weighted as set on the course in Settings → Courses → Grade weights (default 30% lessons, 30% homework, 20% tests, 20% exams; the five numbers add up to 100). A part with no entries yet is left out, and the final grade is mapped to a level of the group's grading scale.",
          ],
        },
        homework: {
          title: "Homework",
          body: [
            "One homework per lesson. Students answer from their personal link; you accept or return each answer here.",
            {
              steps: [
                "On the **Homework** tab press **Set homework**, check the lesson (the dialog opens on the lesson just taught) and write the task. Add a link or a file and a due date if you want. Tick **Speaking task** for pronunciation and speaking practice: the student then records their answer with the microphone on their page.",
                "Each homework card shows how many students answered and how many answers you accepted. Open a card to read the answers; each has the student's text and file.",
                "An answer waiting for a check has both buttons: press **Accept** or **Return**, with a comment for the student if useful; on a speaking task you can listen to the recording right there and record a spoken reply of your own. A returned answer goes back to the student as “to do”.",
              ],
            },
            "Students connected to Telegram get a message when homework is set, changed, accepted or returned. When automatic coins for homework are on, an accepted answer gives the coins by itself.",
            "**New assignment** sets a project or essay for the whole group without tying it to a lesson: a name, the task, a due date and a **rubric** of criteria with points. Students answer from their page like homework; when you accept or return the answer you score each criterion, and the student sees the points next to the rubric. Assignments appear in the checking queue too.",
          ],
        },
        checking: {
          title: "The checking queue",
          body: [
            "**Checking** in the menu gathers every homework answer waiting for you across your groups, oldest first, with the task and the student's text or recording. The badge on the menu item is the number waiting.",
            "Work through it from the keyboard: **J** and **K** (or the arrows) move between answers, **A** accepts the selected one, **R** opens the comment box to return it, **Enter** sends the return and **Esc** closes the box. Each verdict notifies the student the way it does from the group page, and an accepted answer earns its coins.",
          ],
        },
        stream: {
          title: "Class stream",
          body: [
            "The **Stream** tab is the group's wall. Post what the group should know between lessons: what to prepare, a link, a reminder. Tick **Pin to the top** for something that must stay visible. Students read it on their page and can comment; you answer under the post, remove a comment, or close comments on a post. Every new post also goes to the students' Telegram.",
          ],
        },
        chat: {
          title: "Chat with the group",
          body: [
            "The **Chat** tab on the group page is a thread between you, the office and the group's students. Write a reminder or answer a question; students read it on their page and, when they have connected Telegram, as a message from the bot. Everyone in the group sees the whole chat, so keep personal matters to a comment or a call.",
            "A student answers from their page or simply by writing to the bot: the message lands in this chat marked **via Telegram**, and teachers who receive the centre's bot notifications get a copy in Telegram. Open the tab to mark the chat read; an archived group's chat stays readable but nobody can write.",
            "The three dots beside a message open its actions. **Report** tells the group's teachers and the office that a message should not be there; **Hide messages from …** takes one student's messages out of your own view until you press **Show again** above the chat; **Remove message** takes a message out of the chat for everyone. You can always remove your own messages, and the group's teacher (or anyone who may edit groups) can remove any. When a message is reported you get a notice in the bell, a line above the chat says how many reported messages wait, and the message shows the reports with their reasons: press **Remove** or **Keep**. Every report, removal and decision is written to the action log.",
          ],
        },
        materials: {
          title: "Materials",
          body: [
            "The **Materials** tab holds files and links for the group: a textbook chapter, a presentation, a recording. Add one for a particular lesson or for the whole group. Students open and download them from their page. Recordings of video lessons land here by themselves and are deleted after the number of days set in Settings → Integrations → Video lessons.",
            "Under a recording you see how many students opened it and how many watched it to the end. When **Make streaming copies of recordings** is on in Settings → Integrations → Video lessons, each new recording is converted in the background into several qualities, so it plays on iPhones and over a weak connection; the row says “streams in adaptive quality” once that is done.",
          ],
        },
        video: {
          title: "Video lessons",
          body: [
            "The video lesson card on the group page shows whether a call is running and today's lesson time. The card at the top of **Today** has the same **Start video lesson** button for your next lesson, so you do not have to open the group first.",
            {
              steps: [
                "Press **Start video lesson**. Your browser asks for the camera and microphone; allow both, check the preview and press **Join lesson**.",
                "Students join from their personal link as soon as you start; their page lets them in by itself. Staff can join from the group page with **Join**.",
                "In the call you can share your screen, show a file to everyone, mute one person or everyone, see raised hands, chat and record the lesson. The recording is saved under the group's materials.",
                "Press **End for everyone** when you are done. Students can join again only after you start a new lesson.",
              ],
            },
            "**Copy lesson link** (the chain button in the bar at the bottom, beside **Leave**) copies one link for the whole group, so you can paste it into the group's Telegram chat without leaving the lesson; it works the same while you share your screen or show a file. The link also stands under **People**, where you can read it out or select it. A student who opens it signs in first and then lands on their own page of this group, where they press **Join lesson**. The link is the same for every lesson and carries no secret: someone who is not a student of this group signs in and is told the lesson is for another group. While you are alone in the lesson, a line at the top offers the same button.",
            "If someone cannot connect, their network may block direct calls; the administrator can add a relay server under Settings → Integrations → Video lessons.",
            "**Whiteboard** (the pen button) puts a shared board on everyone's screen: draw with a pen or eraser, let students draw when you want them to, undo and clear, and **Save to materials** keeps a picture of the board under the lesson.",
            "**Rooms** splits the students into 2-6 small rooms for group work, for a set time or until you close them. People in a room see and hear only each other; you can go into any room, move people, send a line to all rooms at once and bring everyone back with one button.",
            "**Lesson** opens a side panel with today's topic, the materials and the homework while the call runs; you can set the topic there, and students open the materials in a new tab.",
            "**Show a file to everyone** (the screen-on-a-stand button in the bar, or the **Lesson** panel) puts a material on every screen, on phones and tablets too. Press **Show a file from this device** to pick a PDF, a picture, an audio or a video file up to 20 MB, or press the button next to a material already in the list; a file you pick is kept under the lesson's materials. You turn the pages of a PDF and everyone follows. The pen draws over a page or a picture, and each page keeps its own marks. A video or audio file plays in step with your player: press play, pause or jump, and everyone's player does the same. Everyone can zoom into a page for themselves with the magnifier. A YouTube link opens as a player that each person starts; other links and Word or PowerPoint files show a button that opens them, so save slides as PDF to show them in the room. **Stop showing** takes the material off every screen.",
            "When you share your screen from Chrome or Edge on a computer, choose a browser tab and tick **Also share tab audio**: students hear the tab's sound together with your microphone, and a recording keeps it.",
            "**Share screen** sends your screen in place of your camera until you stop. It takes the big place on everyone's screen, and an open whiteboard or shown file closes when you start; if you open one of them over your screen, a line tells you that the others no longer see your screen, with **Show my screen** to bring it back. If the share does not start, the reason is written at the top of the lesson with **Try again**: on a Mac the browser needs permission under System Settings → Privacy & Security → Screen & System Audio Recording (switch your browser on and restart it); otherwise choose another window or the whole screen. The picture is sent at Full HD at most and gets smaller in a bigger room, because your computer sends one copy to every person; for a class of more than six people **Show a file to everyone** is lighter on your connection. The lesson's own tab is not in the browser's list, and the whole computer's sound is shared only where the browser can leave the lesson's voices out of it, so nobody hears themselves back.",
            "**Mini window** (the picture-in-picture button in the bar; Chrome and Edge on a computer): a small window that stays on top of everything with the people of the lesson, the microphone and camera buttons, **Back to the lesson** and **Leave**. It opens by itself when you switch to another tab during the lesson and closes when you come back, as long as your microphone or camera is in use; the button opens and closes it by hand, for example while you work in another program. While you share your screen it shows the students and their raised hands. To stop it opening by itself, press the icon left of the address in Chrome and switch **Automatic picture-in-picture** off for Kampus. In Safari the button floats one picture without buttons; Firefox, phones and tablets have no mini window.",
            "On a tablet or a phone the browser cannot share the screen: browsers on Android never offer it to a web page, whichever version they are, and Apple allows it only from iPadOS and iOS 27 (Google Meet can on a phone because it is an installed app). So the share button explains this and offers what works instead: the whiteboard, **Show a file to everyone**, or **Switch camera**, which turns the tablet's back camera on so you can show a book or a page like a document camera. The same button sits in the bar whenever the device has more than one camera. Everything else in the room works by touch: tap a picture to show it large, draw on the whiteboard with a finger or a pencil.",
            "**Poll**: ask a quick question with 2-6 answers. Students tap an answer and can change it; you see the counts and who chose what as they come in, students see the result once you close the poll. Results stay under the last video lesson on the group page.",
            "Students can raise a hand; the order shows as a number on their picture and under **People** → **Raised hands**, where you can lower a hand. The star next to a name shows that person large on everyone's screen. **Focus mode** (the frame button) lets students see only you, the person you show and a shared screen; they still hear each other. Everyone can send reactions; students can also tell you **slower** or **faster**, which only you see as a count at the top.",
            "After a call that belongs to a lesson, open the **Last video lesson** line and press **Attendance from the call**. Kampus proposes present for everyone who was online at least the minutes set in Settings → Integrations → Video lessons (10 by default) and absent for the rest, and notes late joins. Change what is wrong and press **Apply to the lesson**; the marks go through the usual attendance rules.",
            "In a group with one student, if you have waited alone in the call for the minutes set under Settings → Integrations → Video lessons (**Minutes alone before a 1:1 no-show is recorded**, 15 by default, counted from the later of the call's start and the lesson's start), Kampus marks the student absent, tells them and their parents on Telegram and shows you a banner in the room. If the student turns up after all, use **Attendance from the call** to change the mark.",
          ],
        },
        links: {
          title: "Students' personal links",
          body: [
            "Each student has one personal link for this group; it opens their page with the video lesson, lessons, homework, materials, marks and payments. Press **Students' links** on the video card to see them all, copy one, copy all, or send them by SMS to every student with a phone number. If a link leaks, make a new one for that student; the old one stops working at once.",
            "The personal link opens a student's page without signing in, so send each one only to its student. For a message to the whole group use **Copy lesson link** inside the video lesson instead: that link asks everyone to sign in first.",
          ],
        },
        coins: {
          title: "Giving coins",
          body: [
            "Coins reward students and feed the ranking and the marketplace. On the **Coins** tab press **Give coins**, pick the student and a reason from the list the centre set up; each reason has a maximum. Automatic coins for attendance, homework, test results and birthdays are set by the administrator and need nothing from you.",
            "Students also collect **badges** on top of coins: first accepted homework, ten homeworks, a ten-lesson attendance streak, a perfect month, ten exercises, a flawless exercise, a test at 90 % or more, and 100 coins. They are awarded automatically as soon as the record earns them, shown on the student's page and in their profile's Progress tab, and announced on their Telegram.",
          ],
        },
        tests: {
          title: "Tests",
          body: [
            "The **Tests** tab lists the tests assigned to your group. Students take them on paper or in class; you enter each student's result on the test's page under **Enter result**. The **Knowledge analysis** tab then shows how the group did by subject, test and date, so you see which topics to repeat.",
          ],
        },
      },
    },
    students: {
      title: "Students",
      summary:
        "The students list, a student's profile, their groups, parents, history and leaving.",
      sections: {
        list: {
          title: "The students list",
          body: [
            "Students lists everyone with their photo, grade, next payment date, phone, groups and balance. Filter by course, school, teacher, group, group status (active, new, frozen, left after trial, without a group) or payment status (due soon, debtor, not a debtor, overpaid). The **Archive** view shows students who left.",
            "The buttons at the top: **Add student**, **Excel** for the list, **Import from Excel**, **Send SMS** to the filtered students and **Badges**, which prints an ID badge with a QR code for each student in the list.",
          ],
        },
        bulk: {
          title: "Doing things to many at once",
          body: [
            "Every row on the students list has a checkbox, and the header checkbox ticks the whole page. As soon as something is ticked a bar appears with the actions for the selection: **Add to group** (one group, join date and status for all of them), **Give a discount** (a discounted price and months on each one's membership in the chosen group), **Send SMS**, **Excel** with only the ticked students, and **Archive**, or **Restore** in the archive view. Students the action does not apply to, such as those already in the group, are skipped and counted in the result line.",
            "The leads board works the same way: tick cards, then **Add to group**, **Move to** a column, **Send SMS**, **Archive** or **Restore** from the bar above the board.",
          ],
        },
        add: {
          title: "Adding a student",
          body: [
            {
              steps: [
                "Press **Add student**. Enter the full name, phone and date of birth; add the gender, a note and where the student came from.",
                "Open **Add to a group** to put the student straight into a group: narrow the list by branch, teacher or course, pick the group, the join date and the status (New, Trial or Active).",
                "Open **Add a parent's phone** and **Add a school** if you have them. Parents can receive SMS about attendance and payments.",
                "Press **Save**. The profile opens.",
              ],
            },
            "Leads that agreed to join are better converted from the lead board, which creates the student and keeps the source; see “Leads”.",
          ],
        },
        signInRequests: {
          title: "Sign-in requests",
          body: [
            "Someone whose phone number is not in Kampus yet can still prove it with the Telegram code on the sign-in page. They are not let in: they type their name, choose the branch, may name their group, and wait. The staff who may add students get a notification, and a line appears at the top of Students: **people signed in with Telegram and wait to be let in**. Requests made on the staff sign-in page show on Settings → Staff instead, to those who may add staff.",
            {
              steps: [
                "Press **Review** on that line, or open the notification.",
                "Check the name, the phone and the note. The phone is proven by Telegram; who the person is remains for you to judge.",
                "Press **Let in** and choose who this is: **New student** (with a branch and, if you like, a group), **Existing student** (the phone goes on that student's card) or **Parent of a student** (the phone is added as a parent's). A request from the staff page becomes a new staff member with the role you pick.",
                "Press **Let in** again. The bot tells the person, and they sign in with the same phone.",
              ],
            },
            "**Decline** tells the person too and moves the request to the **Declined** tab, where you can still let them in later. A request also closes by itself when the same phone is added anywhere in Kampus. Teachers see the requests when **Teachers can add students** is on in Settings → General settings: they can add a new student, while putting the phone on an existing card needs the right to edit students.",
          ],
        },
        profile: {
          title: "The student's profile",
          body: [
            "The top card shows the balance, grade, ID, phone, date of birth, whether the student uses the app and a QR code. Extra information, like a passport number or an allergy, goes under **Add extra information**.",
            "The buttons: **Add to group**, **Make a payment**, **Refund**, **Print badge**, **Edit** and **Blacklist**. Below are the tabs: groups, progress, test results, comments and notes, SMS, history, parents and calls.",
          ],
        },
        groupsTab: {
          title: "Groups and balance",
          body: [
            "The **Groups** tab shows a card per group with the student's status, join date, monthly price and balance in that group. The calendar in each card marks held lessons and attendance. From the card you can pay, move the student to another group or remove them. Under the cards is the payment history with every payment, refund and receipt.",
            "A student's balance is per group: each month the group's price (or the student's custom price, or a discount) is charged, and payments are subtracted. A negative balance means the student owes money; the home page counts such students as debtors.",
          ],
        },
        moreTabs: {
          title: "Progress, comments, parents and calls",
          body: [
            "**Progress** shows the attendance percentage, the average grade and exam results by month and by group. **Test results** shows attempts and accuracy by topic. **Comments and notes** keep what staff noticed; a comment can also be added from the group page. **SMS** lists every message sent to this student. **History** is a timeline of every change, from creation to the last payment. **Parents** holds parents with phones, who can get SMS. **Calls** shows calls recorded by the telephony integration and has a **Call** button for click-to-call.",
          ],
        },
        familyInstalments: {
          title: "Instalments and siblings",
          body: [
            "A month's fee can be paid in **two or three parts**, each with its own day. The group card on the student's page lists the parts once they are set; a part counts as a debt only after its day has passed, so the student is not among the debtors for a part that is not due yet, and gets a Telegram message (and an SMS when the **Instalment due soon** text is switched on under Settings → SMS) two days before each part.",
            {
              steps: [
                "Open the student's page and find the group in the Groups tab.",
                "Choose **Split the month's fee** in the card's menu and pick the month.",
                "Set two or three parts with their days and amounts (**Split equally** fills the amounts so they add up to the month's fee) and save. **Remove the split** makes the whole fee due with the month again.",
              ],
            },
            "**Siblings** are linked in the **Family** card on the student's page: **Link a sibling**, pick the brother or sister and, when the centre gives one, type the family discount percent. The percent comes off the monthly price of every family member's groups from the next charged month, as an ordinary discount that the group's Discounts tab also shows; **Edit family** changes it and **Remove from family** ends it for one student. A family member who later joins another group gets the discount there too.",
          ],
        },
        importExport: {
          title: "Excel import and export",
          body: [
            "**Import from Excel** adds many students at once: download the template, fill one row per student with the column headers kept, upload the file and read the result, which says how many rows were imported and which were skipped and why. The same works for adding many students to one group from the group page.",
            "**Excel** on any list downloads what you see with the current filters, in the language of the interface.",
            "Rooms, courses and staff have the same **Import from Excel** on their Settings pages, groups on the Groups page and parents under **Import** on the Students page, so a centre moving to Kampus is loaded from a few files. Each dialog has its own template and accepts CSV too. Staff rows without a password get a temporary one, shown once after the import.",
          ],
        },
        leaving: {
          title: "Archiving and blacklisting",
          body: [
            "**Archive** removes the student from every group and moves them to the archive; they can be restored later. **Blacklist** does the same and also prevents the student from being added to any group until removed from the blacklist; use it for people who must not come back. Both are in the row menu on the list and on the profile. Removing a student from one group while keeping the others is done on the group page.",
          ],
        },
      },
    },
    payments: {
      title: "Payments and receipts",
      summary:
        "Recording a payment, printing the receipt, refunds, discounts, the payment log and paying online.",
      sections: {
        balance: {
          title: "How charges work",
          body: [
            "Every active student in a group is charged the group's monthly price on the first day of each month, pro-rated for a partial first month. A custom price on the membership or a discount replaces the group price for that student. Payments reduce the balance; a negative balance is a debt. New and trial students are not charged until activated.",
            "The home page counts debtors and payments due soon; the students list filters by payment status; the Finance page lists students with debt.",
          ],
        },
        record: {
          title: "Recording a payment",
          body: [
            {
              steps: [
                "Press **Payment** in the header and find the student by name or phone, or press **Make a payment** on the student's profile, or **Payment** in the student's row on the group page.",
                "Choose the payment method (cash, card, transfer, as set up in Settings → General) and, if the student is in several groups, the group. The dialog shows the balance and the monthly price.",
                "Enter the amount, or press **Fill in** to take the monthly price. Choose which month the payment is for and the payment date, and write a comment if needed. A bonus payment is marked with **Bonus**.",
                "Press **Save**. The balance updates, the payment appears in the history and, if the centre prints receipts after each payment, the receipt opens for printing.",
              ],
            },
            "When an auto-SMS for payments is set up, the student (and parents) get a text with the amount. Staff listed under Bot notifications get a Telegram message.",
          ],
        },
        receipt: {
          title: "The receipt",
          body: [
            "Every payment has a receipt: open it from the **Receipt** link in the payment history and press **Print**. It shows the centre's name, address and phone, the student, the group, the amount, the month, the method and the cashier, with a QR code. What the receipt shows and where the logo sits is set under Settings → Receipt settings, with a live preview.",
          ],
        },
        refund: {
          title: "Refunds",
          body: [
            "Refunds are possible only when the switch **Refunds enabled** is on in Settings → General. On the student's profile press **Refund**, choose the payment, enter the amount (up to what is left of that payment) and the reason. The refund appears in the payment history and in the payments log, and the balance goes back up.",
          ],
        },
        openingBalances: {
          title: "Opening balances and corrections",
          body: [
            "A centre that moves to Kampus brings its students' debts and prepayments with it. On the student's profile press **Adjust balance**, pick the group, say whether the student owes or has credit, enter the amount, the type (**Opening balance** or **Correction**), the date and a comment. The amount counts in the balance like a payment: a debt shows at once in the debtor lists, the reminders and the reports, and the row appears under the payment history, where someone with the refund permission can remove it.",
            "Many students at once: on the Students page press **Import opening balances**, download the template and fill one row per student and group. The balance is negative for a debt and positive for money the student has; a column called debt (positive = owes) works too. Students are matched by Kampus ID, phone or exact name, the group by its name (not needed when the student is in one group), and a branch column may name another branch. The first upload only previews: it lists the rows that match and the rows that will be skipped, and nothing is written until you press **Import**. A group that already has an opening balance for the student is skipped, so the same file can be uploaded twice without doubling anyone's debt.",
            "The optional second pass of a migration: **Import archived students** takes the students who had already left the previous system, one row each with the group, the join and leave dates and the reason; each becomes an archived student with a closed membership, so the left-students report and the archive are complete from the first day. **Import payment history** takes the payments made in the previous system, one row each with the student, group, amount, date and method; they appear under the student's payments as **Payments in the previous system**, for the record only, and change no balance, debt or report. Both previews first, skip rows they already have, and find students by Kampus ID, phone or exact name.",
          ],
        },
        discounts: {
          title: "Discounts",
          body: [
            "A discount is a lower monthly price for one student for a number of months. On the group page open the **Discounts** tab, press **Give a discount**, pick the student, the discounted price, the number of months and a comment. The tab shows how many months are left. Removing a discount ends it from the current month; past months stay as charged.",
          ],
        },
        log: {
          title: "The payments log",
          body: [
            "Settings → Payments lists every payment and refund across the organisation with the date, student, group, amount, method and the cashier who received it. Filter by dates, method and cashier; **Excel** downloads it. Reports → Payments and Student payments sum the same data by teacher, staff member and student.",
          ],
        },
        online: {
          title: "Paying online",
          body: [
            "When Payme or Click is set up under Settings → Integrations, students see **Pay online** on their personal page: they choose the month and the amount and pay with a card. The provider confirms the payment and it appears in Kampus by itself, with the method Payme or Click, in the student's history and in the log.",
          ],
        },
      },
    },
    debts: {
      title: "Debtors",
      summary:
        "Following a debt from the first short balance to the payment: the list, calls and promises, and the automatic reminders.",
      sections: {
        list: {
          title: "The debtor list",
          body: [
            "**Debtors** lists every student whose balance in the branch is short: the amount, how many days it has been short (counted from the first unpaid month), the promise made, and who last spoke to them and how it went. A student appears the moment a balance turns short and leaves the list when it is paid; nothing is opened or closed by hand.",
            "The cards above the list count the debtors, the total owed, how many promised to pay and how many wait for a call. **Show** narrows the list to open cases, promises, those needing a call or closed cases; the search box finds a name or phone. **Excel** downloads the list as shown.",
          ],
        },
        contact: {
          title: "Calls, promises and reminders",
          body: [
            {
              steps: [
                "Open the row's menu and choose **Call and log the outcome** (the phone numbers are links) or **Log a contact** for a visit, an SMS or a note.",
                "Pick how you reached the student and the outcome: no answer, promised to pay, refused, wrong number or other.",
                "For a promise, enter the day and, if agreed, the amount. The case shows **Promised** and automatic reminders pause until that day.",
                "**Send a Telegram reminder** messages the student right away through the centre's bot, when their Telegram is connected.",
              ],
            },
            "When the debt is paid the case closes as **Promise kept** or **Paid**. If the promised day passes with the debt still open, the case is open again with the promise marked as missed, the branch managers are told, and the row is flagged **Call**. **History** shows every contact and automatic message.",
          ],
        },
        cadence: {
          title: "Automatic reminders",
          body: [
            "Each centre sets its own cadence under Settings → Center settings → **Debt reminders**: after how many days a debtor gets a Telegram message, then an SMS (the debtor text from Auto SMS settings, when that switch is on), and after how many days without a call the branch managers get a task in the bell. Leave a field empty to switch that step off. A student with a promise is not reminded until the promised day.",
          ],
        },
      },
    },
    absences: {
      title: "Absences",
      summary:
        "Catching a student before they leave: who stopped coming, who called them and what they said.",
      sections: {
        list: {
          title: "The absence list",
          body: [
            "**Absences** lists every active student who stopped coming to a group: the group and its teacher, why they are on the list (lessons missed in a row, or not one present mark for a while), since when, the last lesson they attended, and who last reached them and how it went. A student appears as soon as the rules match their attendance and leaves the list when they are marked present again or leave the group; nothing is opened or closed by hand.",
            "The cards above the list count who is on it, how many nobody has called yet and how many fall under each rule. **Show** narrows the list to open cases, those without a call or closed ones; **Reason** picks one rule; the search box finds a name or phone. **Excel** downloads the list as shown. New cases are announced to the branch's managers in the bell every morning, and the staff Telegram feed gets a summary per branch on Monday morning.",
          ],
        },
        contact: {
          title: "Calls and outcomes",
          body: [
            {
              steps: [
                "Open the row's menu and choose **Call and log the outcome** (the phone numbers are links) or **Log a contact** for a visit, a message or a note.",
                "Pick how you reached the student and the outcome: no answer, will come back, ill, leaving the group or other, and add a note if you like.",
                "The row shows the last contact and who made it, so nobody calls the same family twice. **History** lists every contact.",
              ],
            },
            "A student who said they are leaving stays on the list until someone ends their membership on the group page; a student who is back is closed as **Came back** by their next present mark.",
          ],
        },
        rules: {
          title: "The rules",
          body: [
            "Each centre sets its own rules under Settings → Centre settings → **Absence follow-up**: after how many absences in a row a student is listed (lessons nobody marked and excused absences are skipped), and after how many days without a present mark, counting only when the group met at least twice in that time, so a group whose teacher never marks attendance shows up too. Leave a field empty to switch that rule off.",
          ],
        },
      },
    },
    announcements: {
      title: "Announcements",
      summary: "One notice to a group, a branch or the whole centre, and who has read it.",
      sections: {
        post: {
          title: "Posting a notice",
          body: [
            {
              steps: [
                "Open **Announcements** in the menu and press **New announcement**.",
                "Choose whom it is for: one **group**, a whole **branch**, or the **whole centre** (only people who see every branch can post to the centre). Teachers post to the groups they teach.",
                "Write a title and the text. Tick **Also send by SMS** if the students' phones should get it too; this uses the centre's SMS balance.",
                "Press **Post**. The notice is on every addressed student's personal page at once, and the Telegram chats linked to those students and their parents receive it.",
              ],
            },
            "A student counts as addressed when they still belong to a group (new, trial, active or frozen). Deleting an announcement removes it from the pages; messages already sent stay sent.",
          ],
        },
        reach: {
          title: "Who read it",
          body: [
            "Each announcement shows how many students it went to, how many opened it on their page, how many Telegram messages were queued and, if asked, how many SMS. Students see the notices under **News** on their page, newest first, with a badge for the ones they have not opened yet; opening the tab marks them read.",
          ],
        },
      },
    },
    exams: {
      title: "Exams",
      summary: "Group exams and mock exams: scheduling, registrations, scores and results.",
      sections: {
        list: {
          title: "The exams list",
          body: [
            "Exams has two tabs: **Group exams**, held for one group, and **Mock exams**, open to students from several groups for a fee. Filter by status (not started, finished), group and dates. Each row shows the date, time, examiner, room and the number of students. The row menu opens the results sheet, finishes or reopens the exam, or deletes it.",
            "Teachers see the exam schedule only when the administrator switched that on in Settings → General.",
          ],
        },
        groupExam: {
          title: "A group exam",
          body: [
            {
              steps: [
                "Press **Add exam** and keep the type **Group exam**. Name it, pick the group and tick **Retake** if it repeats an earlier exam.",
                "Set the date and the start and end time. Under **Additional details** pick the examiner and the room.",
                "Choose the grading system (the course's by default) or **Custom** with a pass score and a maximum score.",
                "Press **Save**. Every active student of the group is on the sheet.",
              ],
            },
            "The same exam can be created from the group's **Exams** tab with the group already chosen.",
          ],
        },
        mockExam: {
          title: "A mock exam",
          body: [
            "Choose the type **Mock exam**. Besides the date and grading, set the price and the capacity, then pick which groups may register: filter by course, branches and the minimum months a student has studied, and select the groups. Students register from the results page with **Register a student**; the sheet shows registrations against the capacity.",
          ],
        },
        grading: {
          title: "Entering results",
          body: [
            {
              steps: [
                "Open the exam's **Results**. Each student has a presence switch, a score field and a comment.",
                "Mark absent students; enter the score for the rest. The level and the pass or fail result are computed from the grading system or the pass score.",
                "Press **Save results**. You can come back and change scores while the exam is open.",
                "Press **Finish** when the scores are final. Finishing sends the result SMS if that auto-SMS is on, and locks the sheet; **Reopen** unlocks it.",
              ],
            },
            "Results show in the student's progress tab and on their personal page under Results.",
          ],
        },
      },
    },
    testsAndCoins: {
      title: "Tests and coins",
      summary:
        "The question bank, tests and results; coin rules, giving coins, the ranking and the marketplace.",
      sections: {
        bank: {
          title: "The question bank",
          body: [
            "Settings → Test settings holds the question bank: multiple-choice questions with a subject and a topic. Press **Add question**, write the question, add the answer options and mark the correct one. Questions can be searched and filtered by subject and topic. A question used in a test cannot be deleted.",
          ],
        },
        tests: {
          title: "Creating a test",
          body: [
            {
              steps: [
                "On the **Tests** tab press **Create test**. Name it and pick the subject.",
                "Set the time limit, the pass mark in percent and a deadline if there is one.",
                "Tick the groups that take it and choose the questions from the bank, with points per question.",
                "Save as a draft, then **Activate** when it is ready. A test with submissions keeps its questions locked; **Close** it when the period is over.",
              ],
            },
          ],
        },
        attempts: {
          title: "Entering results",
          body: [
            "Students take the test in class; staff enter the outcome. Open the test and press **Enter result**, pick the student and the group and enter the score. The test row shows the number of submissions and the average accuracy. Results appear on the group's **Knowledge analysis** tab, in the student's **Test results** tab and on the student's personal page. When automatic coins for test results are on, a passed test gives coins by itself.",
          ],
        },
        coinRules: {
          title: "Coin rules",
          body: [
            "Settings → Coin settings turns the automatic coin system on or off and sets how many coins each event gives: coming to a lesson, an accepted homework, a passed test and a birthday. Below are the manual reasons teachers may choose when giving coins, each with a maximum, for example “Active in class, up to 5”. Switching the automatic system off keeps manual coins working.",
          ],
        },
        giveCoins: {
          title: "Giving coins",
          body: [
            "On the group page's **Coins** tab press **Give coins**, pick the student, a reason and the number of coins within the reason's maximum, with a comment. The tab ranks the group's students by coins. Every coin given or spent is recorded with who gave it and why.",
          ],
        },
        marketplace: {
          title: "Ranking and marketplace",
          body: [
            "Reports → Coins has three tabs. **Rating** ranks students by coins for the week, the month or all time, by branch, course or group, with each student's history. **Marketplace** is the list of products students can buy with coins, in categories with a price and a stock. **Purchase requests** lists what students asked for, entered by staff with **New request**; approve a request to deduct the coins and hand over the product, or reject it.",
          ],
        },
      },
    },
    finance: {
      title: "Finance",
      summary:
        "Income and expenses, the monthly plan, categories, advances, bonuses, fines and payroll.",
      sections: {
        overview: {
          title: "Key figures",
          body: [
            "Finance opens with the branch, year, month and payment type filters, then the key figures: income, expenses, profit, active balance (what students still owe), LTV (average income per student over their time with you), CAC (marketing spend per new student), marketing efficiency and the average payment. A donut splits income by payment method and a bar chart shows the year's turnover month by month.",
          ],
        },
        plan: {
          title: "The monthly plan",
          body: [
            "The plan card compares what was expected this month, from the monthly fees of every active student, with what was achieved. The **Effect time** switch changes whether payments count in the month they were made or the month they were for. Active debt and prepayments are shown next to it.",
          ],
        },
        categories: {
          title: "Expenses and income",
          body: [
            "Below the figures are the expense and income categories with this month's total each: rent, salaries, utilities, advertising, or extra income like book sales. Press **Category** to add one.",
            {
              steps: [
                "Open a category to see its entries.",
                "Press **Add expense** or **Add new** for income. Enter the amount, the payment type, the date, who it was paid to and a comment.",
                "Press **Save**. The entry counts in the key figures and in the monthly totals at once.",
              ],
            },
            "Entries can be edited or deleted from the category page; every change is in the action log.",
          ],
        },
        staffMoney: {
          title: "Advances, bonuses, fines, marketing and investments",
          body: [
            "The **Staff bonuses and fines** cards and the sections Advances, Marketing and Investments are ledgers of the same kind, each with its own form. An advance, bonus or fine is tied to a staff member and flows into their payroll for that month: bonuses are added, fines and advances are subtracted. Marketing entries feed the CAC figure. Investments are kept apart from the operating figures.",
          ],
        },
        payroll: {
          title: "Payroll",
          body: [
            "The **Payroll reports** card lists each month's payroll. Open a month to compute it: a line per staff member with their fixed salary, percent of course price × students, per-lesson fee × lessons held, per-student fee × students, plus bonuses, minus fines and advances, with the per-group breakdown under each line.",
            {
              steps: [
                "Check each line; the salary method and the rates come from the staff member's profile and the group's teacher shares.",
                "Press **Recalculate** after fixing attendance, a group's teacher or a bonus; lines that are already approved keep their amounts.",
                "Press **Approve** on each line when it is correct. Approval needs the payroll right; the CEO always has it.",
                "**Excel** exports the month for the accountant.",
              ],
            },
            "Whether a teacher is paid for a group's day off, or only for lessons they attended, and whether teachers see their own salary, are switches in Settings → General.",
          ],
        },
        cashClose: {
          title: "Cashier day close",
          body: [
            "**Cash desk** in the sidebar (everyone who takes payments has it) closes a cashier's day. The close lists what you recorded that day in one branch by payment type: payments, refunds, other income and the expenses paid from the drawer. The cash it expects comes from the payment types marked as cash in Settings → General → Payment methods; the difference is what you counted minus that.",
            {
              steps: [
                "Press **Close the day**, check the branch and the day.",
                "Compare the figures with your receipts, count the cash and enter it under **Counted cash**. Add a note if the figures differ.",
                "Press **Close the day** in the dialog. The close appears in the list with its difference; the printer button in its row (**Print**) opens a sheet with the figures and two signature lines for the hand-over.",
                "The manager presses **Accept** when they take the money. An accepted day cannot be closed again; a day not yet accepted can, and the new figures replace the old.",
              ],
            },
            "Managers see every cashier's closes and the Finance page counts them; a cashier sees only their own. Every close goes to the staff Telegram feed and into the action log with who closed and who accepted.",
          ],
        },
      },
    },
    reports: {
      title: "Reports",
      summary: "What each report answers and how to export it.",
      sections: {
        index: {
          title: "The reports page",
          body: [
            "Reports is a page of cards, one per report. Every report has filters at the top (branch, period, and what the report needs) and an **Excel** button that downloads the table as you see it, in the interface language.",
          ],
        },
        money: {
          title: "Payments reports",
          body: [
            "**Payments**: the month's total payments, paid on time, paid late, discounts, bonuses and refunds, then a table by teacher and another by staff member who received the money. **Student payments**: every payment of the period by student, group and teacher, with the **By payment date** switch to count payments by when they were made rather than the month they cover.",
          ],
        },
        students: {
          title: "Students reports",
          body: [
            "**Left students**: churn rate, how many left, lost revenue and average lifetime, with leavers by month, by reason, by course, teacher and branch; **Set up reasons** edits the list of leave reasons staff pick when removing a student. **Graduates**: who finished, with fields for IELTS, CEFR, university and employment to record what happened to them. **Issue certificate** on a graduate's row makes their certificate: a numbered sheet with the centre's logo, the student's name, the course title and level and a QR code; **Print** saves it as PDF or prints it, and anyone who scans the code or opens the link sees whether the certificate is valid. **Revoke** withdraws it; the public page then says so. The student gets the link on Telegram and sees it on their personal page under Results. **Students**: attendance and performance across the centre.",
          ],
        },
        center: {
          title: "Centre, leads, staff and coins",
          body: [
            "**Center statistics**: rooms against groups for a month, week or day, with utilisation; the home page's badge links here. **Lead statements**: how many leads came in, from which sources and how many became students, as a funnel and charts. **Staff attendance**: who came, who was late and who was absent, from the FaceID terminals or manual check-ins, daily, weekly and monthly, with each person's work schedule. **Coins**: the ranking, the marketplace and purchase requests.",
          ],
        },
        excel: {
          title: "Excel",
          body: [
            "Every report, and most lists, have **Excel**. The file keeps the filters you set and the column names in your language. Open it in Excel, Numbers or Google Sheets.",
          ],
        },
      },
    },
    staffAndRoles: {
      title: "Staff and roles",
      summary:
        "Adding teachers and other staff, salary methods, roles with permissions, and archiving.",
      sections: {
        teachers: {
          title: "Teachers and staff",
          body: [
            "Teachers lists the teaching staff with tabs for teachers and support teachers, a search and a role filter; open a teacher to see their profile, groups and payroll lines. Settings → Staff lists everyone who signs in, including admins and cashiers, with a role filter. Both pages add and edit people with the same form.",
          ],
        },
        add: {
          title: "Adding a staff member",
          body: [
            {
              steps: [
                "Press **New teacher** on Teachers or **New staff member** on Settings → Staff.",
                "Add a photo, the full name, phone number, gender, date of birth and hire date.",
                "Leave the password empty: the person's first sign-in is with a code from Telegram, and they choose their own password then. Tell them to open the sign-in page, type their phone number and press **Get a code in Telegram**. A password you set here, or with **Generate**, is temporary and works only after that first Telegram sign-in.",
                "Choose the branches the person works in and their roles. A person can have several roles; their rights add up.",
                "Choose the salary method and rate (see below), then press **Save**.",
              ],
            },
            "You cannot change your own roles or archive yourself; another administrator does that.",
          ],
        },
        salary: {
          title: "Salary methods",
          body: [
            "**Monthly**: a fixed salary. **Percent**: a share of the course price for each student in the groups the person teaches. **Per lesson**: a fee for each lesson held. **Per student**: a fee for each student. The method and rate on the profile are the defaults; each group can set a different share for its teachers. Payroll under Finance computes the month from these.",
          ],
        },
        roles: {
          title: "Roles and permissions",
          body: [
            "Settings → Roles lists the roles with how many permissions each has; open a role to see and tick its permissions: viewing, creating, editing and deleting in every module, marking attendance, taking payments, giving refunds and discounts, approving payroll, sending SMS, editing settings and reading logs. The built-in roles are CEO, admin, branch manager, cashier, teacher, support teacher, marketer and watcher.",
            "Press **New role** to create a role of your own, for example a receptionist who may only add leads and take payments, and tick its permissions. You can only grant permissions you hold yourself. The CEO's role cannot be reduced.",
          ],
        },
        archive: {
          title: "When someone leaves",
          body: [
            "**Archive** on the person's row or profile signs them out, hides them from lists and keeps their history, groups and payroll lines. An archived teacher's groups keep running; change their teacher on the group page. A person can be restored later with the same phone number.",
          ],
        },
      },
    },
    settings: {
      title: "Settings",
      summary:
        "The centre's name and hours, behaviour switches, branches, courses, rooms, days off, SMS, receipts, forms and logs.",
      sections: {
        general: {
          title: "General settings",
          body: [
            "Settings → General has two tabs. **Center settings** holds the organisation name shown in the header and on receipts, the working hours and the schedule step used by the room schedule, the behaviour switches, the branches and the payment methods. **Auto SMS settings** chooses which events send a text and with which template: a birthday, an exam result, a payment, an absence, a payment due soon, a debtor warning, the day before the first lesson and more.",
            "Branches: every course, room and group belongs to one. Add a branch with **New branch**; deactivating it hides it from every selector and keeps its records. Payment methods, such as cash, card and transfer, are the choices in the payment dialog.",
          ],
        },
        switches: {
          title: "The behaviour switches",
          body: [
            "**Spread a student's overpayment over the next months**: an amount above the monthly price covers following months. **Refunds enabled**: shows the refund button. **Print a receipt after each payment**: opens the receipt when a payment is saved. **Allow comments on attendance**. **Teachers and support teachers see the exam schedule**. **Attendance can be marked only during the lesson**: admins and the CEO are exempt. **Teachers see their monthly salary**. **Pay the teacher when a group has a day off** and **Pay teachers only for lessons they attended** change payroll. **Teachers can add students** to their groups. **Teachers can change the lesson days and times of their own groups**: off at first; when on, a group's own teacher sees **Change times** on the group page, cannot save over a room or teacher clash, and the change is written to the group's history. The rest concern support teachers and group support sessions.",
          ],
        },
        catalog: {
          title: "Courses, rooms, days off, schools",
          body: [
            "**Courses**: a course has a name, a branch, a monthly price, a length in months, a colour and a grading system; groups are created from courses. Grading systems (CEFR, IELTS, 1 to 5, 0 to 100 or your own) are set up on the same page. **Syllabus** in a course's row menu holds its topics, one per line in teaching order; a group's lessons take the next uncovered topic when attendance is marked, the group's Syllabus tab shows the progress, and the lesson topic dialog can pick a topic from the list. **Rooms**: a name and a capacity per branch; the home page's schedule is built from them. **Days off**: branch-wide holidays on which no lesson is planned. **Schools**: the schools students attend, for the student form and the filters.",
          ],
        },
        sms: {
          title: "SMS templates",
          body: [
            "Settings → SMS templates holds ready texts in categories for the Send SMS dialog and for the auto-SMS. A template can use placeholders that are filled in for each recipient: the student's name, the group, the date, the amount, the debt, the score and the centre's name. **Import from Eskiz** copies the templates approved in your Eskiz account. The SMS gateway itself is set up under Integrations; until then messages are recorded but not delivered.",
          ],
        },
        receipt: {
          title: "Receipt settings",
          body: [
            "Settings → Receipt settings decides what the printed receipt shows: the address and phone, which parts are visible, where the logo sits and the footer text, with a live preview. It is also reachable from your name in the header.",
          ],
        },
        forms: {
          title: "Web forms",
          body: [
            "Settings → Forms creates public lead forms; each has a link name, a lead column and a source. See “Leads” for how submissions arrive.",
          ],
        },
        logs: {
          title: "Logs",
          body: [
            "**Login log**: who signed in, from which address, and failed attempts. **Action log**: every change staff made, newest first, with the type of record and the person; filter by type, person and dates. **Sent SMS**: every message with its status. **Calls**: the call log from the telephony integration. **Payments**: the payments log. Logs cannot be edited.",
          ],
        },
        migration: {
          title: "Import from SOFF CRM",
          body: [
            "Most Uzbek centres run the SOFF CRM, and each of its lists has an EXCEL button. Settings → **Import from SOFF CRM** takes those files one at a time: drop a file and Kampus says which list it is (staff, groups, students or student payments), shows which column goes where and which columns it ignores, and previews before anything is written. Upload in this order: staff (every person gets a temporary password, shown once), groups (course and teacher are matched by name, so create the courses first), students (their groups become memberships from the first of this month and the balance becomes an opening balance, so nobody is charged for the past) and student payments (kept under each student as **Payments in the previous system**, changing no balance). Rows the file already brought in are skipped, so a file can be uploaded again after fixing it.",
            "A whole centre can also be copied at once, by the person who runs the server: a script reads a saved copy of the old system (every branch: students with their parents and comments, archived students, groups with the real join and leave dates, balances, payment history, attendance, leads, expenses and income, advances, bonuses and fines, exams) and writes it into the centre in one step. It starts with a dry run that changes nothing and shows what would be done. Records the centre already has are matched and not added twice, no message is sent to anyone, and on the day the centre moves over the script can be run again to bring everything up to date (`docs/DEPLOY.md`, section 11).",
          ],
        },
      },
    },
    integrations: {
      title: "Integrations",
      summary:
        "Connecting SMS, Telegram, AmoCRM, telephony, FaceID, video lessons and online payments.",
      sections: {
        overview: {
          title: "How integrations work",
          body: [
            "Settings → Integrations lists the external services Kampus can talk to. Each has an **Enabled** switch and its own fields; credentials are stored here, never in files on the server. Services that call Kampus (Telegram, telephony, FaceID, Payme, Click) show the webhook address to paste into the provider's settings, protected by a secret you set. Until a service is enabled, Kampus uses a built-in stand-in: SMS are recorded but not sent, calls are logged but not placed.",
          ],
        },
        sms: {
          title: "SMS gateway (Eskiz)",
          body: [
            "Enter the e-mail, password and the sender name of your Eskiz account and enable it. From then on the Send SMS dialog, bulk SMS to a column or a list, the auto-SMS events and the students' video links by SMS are delivered. Sent messages and their status are under Settings → Sent SMS.",
          ],
        },
        telegram: {
          title: "Telegram bot",
          body: [
            "Create a bot with BotFather, paste its token and username, set a webhook secret and enable it. Two things then work. Staff listed under Settings → Bot notifications get a Telegram message about payments and new students: each staff member sends **/id** to the bot, and you enter the ID they receive with the branches they should hear about. Students and parents press **Connect Telegram** on the student's personal page and get lesson reminders about thirty minutes before, a message when the teacher starts a video lesson, homework notices, new materials, debt reminders and payment confirmations. Every Sunday evening the same chats get a weekly report: lessons attended and missed, grades, homework done, coins, and the balance with the next payment date (the **Weekly report to parents** switch on the Telegram card). Half an hour after each online lesson ends, the same chats get a short summary: the topic, whether the student was there and the homework set, with its due date (the **Summary to parents after each online lesson** switch). Linked chats can also write to the bot: **Balance** answers with the balance per group and the coins, **Pay** sends Payme and Click links for the amount due (when online payments are set up), and **Absent today** marks an excused absence on today's lesson with the reason sent, which the teacher sees on the Today screen and as a dot in the attendance grid.",
            "A centre does not have to create a bot of its own. The server's owner can tick **Shared with every centre on this server** on their Telegram card; every centre that has not set up a bot then uses that one, for student links, staff IDs and every message, and a note on its Telegram card says so. A centre that later enters its own bot switches to it by itself.",
          ],
        },
        amocrm: {
          title: "AmoCRM",
          body: [
            "Enter the integration ID, secret key, authorisation code and sub-domain from your AmoCRM account and press **Test connection**. When enabled, every new lead is pushed to AmoCRM by a background job.",
            "Leads can also come the other way (A-115): in amoCRM add a webhook with the address shown on the page and your webhook secret, ticking “Lead added”. Each deal added in amoCRM, for example from an Instagram conversation, becomes a lead here in the column you chose, under the source you named (“Instagram” unless changed), with a link back to the deal in its comment. A deal that Kampus itself pushed to amoCRM is recognised and not imported again, and a lead whose phone number is already on the board is skipped.",
          ],
        },
        telephony: {
          title: "Telephony",
          body: [
            "Set the webhook secret and point your PBX at the webhook address. Finished calls appear under Settings → Calls and on the student's **Calls** tab, matched by phone number. The **Call** button on a student's profile asks the PBX to dial.",
          ],
        },
        faceId: {
          title: "FaceID and staff attendance",
          body: [
            "Set the device secret and how many minutes count as late, and point the terminals at the webhook. Each IN and OUT event becomes a check-in or check-out for the staff member with that phone number. Reports → Staff attendance shows daily, weekly and monthly attendance and lets you set each person's work schedule and enter a manual check-in.",
          ],
        },
        telegramLogin: {
          title: "Sign-in with Telegram",
          body: [
            "Everyone signs in to Kampus the same way: phone number and password, and the first time a code from the Telegram bot. For that the centre needs only its bot switched on in the Telegram card (or the server's shared bot); there are no extra keys. The person types their phone on the sign-in page, shares their number with the bot once with **Share my number**, and the bot sends a six-digit code to their chat. Kampus opens the account of the staff member, student or parent who has that phone; anyone else goes on the waiting list (see Students → Sign-in requests).",
            "**The older way, Telegram's own sign-in page,** keeps working where its keys are saved, as a small link under the form. It needs the steps below; a centre that does not use it can skip them.",
            {
              steps: [
                "In Telegram open **@BotFather**, press **Open** to start its app, choose your bot and open **Login Widget**.",
                "Switch the bot to **OpenID Connect** login. Telegram asks you to confirm, because the switch cannot be undone and the bot's old login widget stops working. Kampus does not use the old one.",
                "Add the **Redirect URI**: your site's address plus **/api/v1/student-auth/telegram/callback**. Add your site's address as the **Trusted Origin**.",
                "Copy the **Client ID** and **Client Secret** into the Telegram card here and save.",
                "Open **/student** and press the link **Another way: sign in on Telegram’s own page** under the form. Telegram should show its sign-in page with your bot's name.",
              ],
            },
            "When the server's owner shares their bot with every centre, its login keys serve those centres too, so a centre without a bot of its own needs none of these steps. If the site moves to another address, change both addresses in BotFather.",
            "**Staff.** A staff member's first sign-in is with Telegram, by code or on Telegram's page; until then their password opens nothing. After it they choose a password themselves, and from then on both ways work. If Telegram cannot be used at all, the server's owner can let passwords in by setting STAFF_PASSWORD_LOGIN=on on the server. The switches **Staff sign in with Telegram only** are gone from Settings → General: nobody is limited to one way any more.",
            "Each student's card shows **Kampus app sign-in**: who signs in as the student or as a parent, how they were linked, and buttons to sign them out everywhere or remove the access.",
          ],
        },
        video: {
          title: "Video lessons",
          body: [
            "Video lessons work without setup over public STUN servers. If students on some mobile or office networks cannot connect, add a TURN relay server here (the server deployment ships one). Set the most people allowed in one call and how many days to keep lesson recordings before they are deleted. **Minutes online to count as present** sets how long a student must be in the call to be proposed as present. **Minutes alone before a 1:1 no-show is recorded** applies to groups with one student: the teacher alone in the call this long marks the student absent and tells them on Telegram; 0 turns it off.",
          ],
        },
        onlinePayments: {
          title: "Payme and Click",
          body: [
            "Enter the merchant details from your Payme Business cashbox or Click merchant cabinet and set the webhook address there as described in the hint under each form. Once enabled, students see **Pay online** on their personal page, and confirmed payments appear in Kampus as payments with the method Payme or Click.",
          ],
        },
        fiscal: {
          title: "Fiscal receipts",
          body: [
            "Uzbekistan's online cash registers are reached through an OFD provider. Ask your accountant which provider the centre uses and enter its API address and key, the taxpayer number (STIR), the cash register ID, the VAT rate and the MXIK code of educational services. With **Issue a receipt for every payment automatically** on, each cash-desk payment and refund gets a fiscal receipt in the background; its number and fiscal sign appear on the printed receipt, and the **Fiscal receipt** column in payment lists shows Pending, Issued or Failed with a retry button. Switched on without an API address, Kampus' test provider issues receipts so you can try the flow before the contract is signed. Online payments through Payme and Click are fiscalised by those providers themselves.",
          ],
        },
        instagram: {
          title: "Instagram direct messages",
          body: [
            "Kingston-style centres get most of their leads from Instagram. Once the integration is connected, every message to the centre's Instagram professional account lands in **Leads → Inbox** next to the Telegram chats, the sender becomes a lead with the source Instagram, and staff answer from Kampus; the answer goes out through Meta's Graph API. Connecting needs a Meta for Developers app with Instagram messaging: set the webhook address shown under the form (with your webhook secret) and the verify token in the app, then copy the app secret and a long-lived page access token into the card. Meta reviews the app before it may read messages of accounts other than the developer's own, which takes weeks; until then the webhook can be tried by hand.",
          ],
        },
        ai: {
          title: "AI assistant",
          body: [
            "**Assistant** in the sidebar answers questions about your centre in plain words: who owes money, how many active students there are, what came in this month, what is on today, or a draft SMS to send. The assistant looks the facts up in Kampus through the same rules as the screens, so a cashier sees debtors and a teacher does not; it never changes data. It answers about two things: the centre's work in Kampus (students, groups, lessons, payments, debts, messages to students and parents, how to do something in Kampus) and teaching questions (explaining a topic, a lesson plan, exercises and test questions with answers, checking a student's answer, teaching methods). A question about anything else, such as news, entertainment or personal advice, gets a one-line decline. It runs through Claude once you paste an Anthropic API key into Settings → Integrations → AI assistant (kai or the centre owner creates the key at console.anthropic.com and pays Anthropic for use). Without a key the page works in test mode: set phrases over your real data, so the flow can be tried.",
            "The same assistant is behind the round button in the lower right corner of every page, and it writes the conclusion of the daily summary (see Getting started). Everyone who has the Home page or the Today page can use it, so teachers have it too, each with their own groups only. With a key, every question and every newly written conclusion is paid from the centre's Anthropic balance. A conclusion is kept and shown again while the figures stay the same, so opening the summary a second time costs nothing.",
          ],
        },
        jobs: {
          title: "Background jobs",
          body: [
            "Auto-SMS, Telegram messages, AmoCRM pushes and the daily scans for birthdays and debtors wait in a queue processed by the worker that runs next to the app. If the worker is not running, press **Run queued jobs now** on the Integrations page to process them by hand.",
          ],
        },
      },
    },
    organizations: {
      title: "Organisations on this server",
      summary:
        "For the server's owner only: hosting several learning centres, each with its own CEO, on one Kampus.",
      sections: {
        what: {
          title: "What an organisation is",
          body: [
            "One Kampus server can host several learning centres. Each is an organisation with its own branches, staff, students, courses, settings, roles and integrations; nobody in one centre can see anything of another. The first CEO of the server is its **site owner**: the only account that sees Settings → Organisations. Being the site owner adds nothing else; inside their own centre they are an ordinary CEO.",
          ],
        },
        create: {
          title: "Creating a centre",
          body: [
            {
              steps: [
                "Open Settings → Organisations and press **Add organisation**.",
                "Enter the centre's name and its branches, one per line.",
                "Enter the CEO's full name, phone number and a first password. The phone number must not already have an account on this server.",
                "Press **Create** and tell the new CEO their phone number and password in person; they should change the password after the first sign-in.",
              ],
            },
            "The new centre starts with its branches, one cash payment method and the standard roles. Everything else (courses, rooms, staff, students) its CEO adds from inside, the same way as any centre; the article “Getting started” is the place to send them.",
          ],
        },
        domain: {
          title: "A centre's own address",
          body: [
            "A centre can sign in on an address of its own, for example kingston.kampus.uz, instead of the server's: the login page then carries the centre's name and logo, and the links Kampus sends its students lead to that address. Once the domain points at this server, the site owner enters the name in the centre's row (**Own address**); the certificate is issued by itself on the first visit. The server's address keeps working for every centre.",
            {
              note: "The field takes a bare host name (no https://, no slash) and one address per centre. Pointing the domain at the server is done at the domain's registrar, not in Kampus; the deployment guide has the steps.",
            },
          ],
        },
        status: {
          title: "Server status and alerts",
          body: [
            "Above the list, **Server status** shows what the server knows about itself: the application and database, the worker that sends SMS, Telegram messages and scheduled jobs (its last run), the job queue (waiting, overdue and failed jobs with the last error), the nightly backup (file, size, age and the free space on the backup disk), the disk the uploads and recordings live on, and server errors of the last 24 hours. A row is green, grey (attention) or red; **Check now** refreshes everything at once.",
            "Alerts go to Telegram: enter the chat ID in **Alerts to Telegram** and press **Save**; the message is sent by your own centre's Telegram bot, so that bot must be set up under Settings → Integrations. **Send test message** proves the path works. The server then checks itself every five minutes and writes when the worker has been silent for three minutes, a job has failed, the backup is more than 26 hours old or failed, less than 2 GB of disk is left (red under 512 MB), or five or more server errors happened in a quarter of an hour. A problem still open is repeated every six hours, and a message follows when it is gone.",
            "Below it, **App faults** lists what the phone app reported about itself in the last 30 days: an error in its code, a screen that did not draw (the person saw **Something went wrong** with **Try again**), or a run that ended without being closed. The same fault is one line with how often it happened and to how many people; open a line to see the app's versions, the devices, the screens and the place in the code. A report never carries what a person typed or saw, and tokens and phone numbers are cut out of it. Reports are kept on this server for 90 days and sent nowhere else. When the app closed or failed to draw a screen three or more times within an hour, the same Telegram chat gets a message.",
            "Below that, **App updates** shows the small fixes that were sent to installed apps without a new build in the App Store or Google Play, and what the apps people have are running. An update is made on a computer and copied to the server; each app asks at its start, downloads it behind the scenes and uses it from the next start, never in the middle of a lesson. An update fits only the app build it was made for: a build with other native code is told there is nothing new and waits for the store. The numbers count the app's starts in the last seven days; no person and no device is kept with them.",
            {
              note: "The backup row fills in after the backup container's first run on this version; after updating the server, restart that container once (the deployment guide says how).",
            },
          ],
        },
        console: {
          title: "Usage, suspending and export",
          body: [
            "Settings → Organisations shows, per centre, how many staff, students (active and archived) and groups it has, how much space its uploaded files take, when anyone from it last signed in and which integrations are switched on. The row menu has **Export data**: one JSON file with every record of the centre (branches, staff without passwords, courses, groups, students, payments, attendance, grades, leads, finance and more), for the centre's owner to keep or to move elsewhere. **Suspend** closes a centre: nobody from it can sign in, everyone signed in is signed out, and its data stays untouched until **Resume**. You cannot suspend your own centre. Both actions are written to the action log.",
          ],
        },
        reviewers: {
          title: "Sign-ins for app store reviewers",
          body: [
            "Apple and Google sign in to the Kampus app before they let it into their stores, and each new version is looked at again. Their reviewers cannot get a Telegram code, which a first sign-in otherwise needs. Under **Sign-ins for app store reviewers** on Settings → Organisations, press **Add a reviewer sign-in**, choose **Staff member** or **Student**, type the phone of a demo account of your own centre and a password of at least 8 characters. That password works at once, by itself; type the same phone and password into the store's review form.",
            "Only an account nobody uses can be chosen: a person who has signed in with Telegram themself is refused, and so is a student whose phone another student shares. Saving again for the same person replaces the password and signs the reviewer out. **Remove** ends the sign-in: a staff member's account goes back to needing Telegram first, and a student's reviewer account is deleted while the student's record stays. Each change is written to the action log.",
            {
              note: "The reviewer sees what that teacher or student sees. Use a demo teacher with demo groups and a demo student, not an account that opens real people's data.",
            },
          ],
        },
        afterwards: {
          title: "Afterwards",
          body: [
            "The list shows each centre's branches, CEO, staff and student counts; the row menu edits a centre's name and own address. Every centre signs in on the same address and sets up its own integrations: its own Telegram bot, SMS account, Payme or Click merchant and webhook secrets, since the shared webhook addresses tell centres apart by the secret or merchant credentials they present. Telegram is the exception: tick **Shared with every centre on this server** on your own Telegram card, and centres without a bot of their own use yours.",
            {
              note: "Nothing deletes a centre; archive its staff and students from inside if it stops using Kampus.",
            },
          ],
        },
      },
    },
    studentPortal: {
      title: "Your personal page",
      summary:
        "For students: joining video lessons, homework, materials, marks, payments and Telegram, all from one link.",
      sections: {
        link: {
          title: "Your link",
          body: [
            "Your learning centre gives you a personal link, by SMS or from your teacher. Open it in any browser on a phone, tablet or computer; there is nothing to install and no password. Save it as a bookmark or to your home screen so you find it quickly: on Android, Chrome offers **Install** at the top of the page (or **Add to home screen** in its menu); on an iPhone, use **Share → Add to Home Screen** in Safari. The icon is called **My Kampus**, and the page then opens like an app and still shows your last schedule, homework and balance when there is no internet.",
            "The page greets you by name and shows your group, your teacher and four numbers: your attendance, your average grade, how many lessons were held and your coins.",
            {
              note: "The link is yours alone: it shows your marks and payments. Do not share it. If you lose it, ask your teacher for a new one; the old one then stops working.",
            },
          ],
        },
        signIn: {
          title: "Signing in",
          body: [
            "Instead of the link you can sign in at **/student** on your centre's address. The first time, type your phone number and press **Get a code in Telegram**: open the bot the page names, press **Start**, then **Share my number**, and type the six-digit code the bot sends. If that number is on your profile at the centre (or on a parent's card, for parents), Kampus opens **My Kampus**: every group of yours, the next lesson with a **Join** button while it runs, your balance and the homework still to do. Parents see each child.",
            "Right after the first sign-in Kampus offers you to **choose a password**. With one, next time your phone number and password are enough. The Telegram code keeps working, and it is the way back in if you forget the password. You can choose or change the password later from **My Kampus**.",
            {
              note: "If your number is not at the centre yet, Kampus asks your name and your group and sends a request to the centre. The bot tells you when a teacher or manager has let you in; then sign in again. Using someone else's phone? Press **Sign out** at the bottom when you are done.",
            },
            "**Delete my account**, at the bottom of your home page, deletes your sign-in at once and on every device: your password, the link to your Telegram account and the bot's notices to you. What the learning centre keeps about its students (name, attendance, marks, payments) stays with the centre. You can sign in again later with a code from Telegram. The page **/delete-account** on the same address says what is deleted and what is kept, and **/privacy** is the privacy policy.",
          ],
        },
        family: {
          title: "One page for the whole family",
          body: [
            "Parents with two or three children at the centre can ask for a **parents' page**: one link that lists every child, their groups, the next lesson, the balance and any unread notices, with an **Open page** button into each child's own page. The centre makes the link from any of the children's cards and sends it by SMS or hands it over.",
            {
              note: "The family link shows your children's marks and payments, so keep it to yourselves. If it gets out, the centre issues a new one and the old one stops working.",
            },
          ],
        },
        lesson: {
          title: "Joining a video lesson",
          body: [
            {
              steps: [
                "Open your link a few minutes before the lesson. The top card shows the next lesson's time and waits for the teacher. Your camera stays off until the lesson starts; **Check camera and microphone** shows your picture earlier if you want to test them.",
                "When the teacher starts, the card changes by itself. Allow the camera and microphone when the browser asks, check your picture and press **Join lesson**.",
                "In the lesson you can turn your camera and microphone on and off, raise your hand, write in the chat and see who is there. The teacher may turn your microphone off; you can turn it back on. On a computer in Chrome or Edge a small window with the lesson stays on top when you switch to another tab; the picture-in-picture button opens it by hand.",
                "Press **Leave** when the lesson ends, or wait for the teacher to end it.",
              ],
            },
            "Your teacher may also send one **lesson link** to the whole group. Open it, sign in, and it brings you to this same page, where you press **Join lesson**. On a phone or tablet with the Kampus app, the link opens in the app. If it says the lesson is for another group, you signed in with a phone number that is not the one on your profile at the centre.",
            "If the picture does not connect, check your internet and press **Join again**. On some networks the teacher's centre needs to switch on a relay; tell them.",
          ],
        },
        lessons: {
          title: "Lessons and schedule",
          body: [
            "The **Lessons** tab lists every lesson with its date, topic, whether you were present and your grade. The **Schedule** tab shows the days and times your group meets and until when the group runs.",
            "If you study one to one and your centre allows it, the Schedule tab also lists your next lessons with **Move** and **Cancel lesson** buttons. They work up to the number of hours before the lesson that the centre set; after that the lesson stays and counts as held. Pick a new date and time inside the centre's working hours when the teacher is free; the teacher is told at once. A lesson the teacher took off without a new time appears under **Lessons waiting for a new time**, where you pick one.",
            "Once a lesson is over you can rate it with one to five stars in the **Your rating** column and add a line about what went well or not; you can change it later. A missed lesson cannot be rated. The teacher's note about a lesson, when there is one, appears under its topic.",
            "If your teacher keeps booking hours, the Schedule tab also offers **Book an extra lesson** with their free times over the next two weeks (times taken by other lessons are left out); a tap books the lesson and the teacher is told. You can have two booked lessons waiting at a time. When you move a lesson, the same free times are offered first.",
            "If you live in another country, set **Your time zone** on your page (or press the button that offers your device's zone). Lesson dates and times on the page, the next-lesson line and the reminders then come in your time, with the zone named; the centre keeps its own clock. Staff can set it for you too, on your student card.",
          ],
        },
        homework: {
          title: "Homework",
          body: [
            {
              steps: [
                "Open the **Homework** tab. The number on the tab is how many tasks are waiting for you.",
                "Each task shows the lesson, the text, a link or file from the teacher and the due date.",
                "Press **Answer**, write your answer and attach a file if you need to, then press **Send**. On a **Speaking** task press **Record**, speak, press **Stop**, listen to it and send; the teacher may answer with a recording of their own.",
                "The teacher accepts the answer or returns it with a comment. A returned task comes back as “to do”; press **Answer again**.",
              ],
            },
            "An **Assignment** is a bigger task for the whole group, such as a project or an essay, with a due date and a table of what it is scored on. Until you answer it, it is also listed under **Homework to do** on your home page. Answer it the same way; once the teacher has checked it you see your points for each line and the total.",
          ],
        },
        chat: {
          title: "Chat with your teacher",
          body: [
            "The **Chat** tab is the group's conversation with the teacher; the number on the tab is how many messages you have not read. Write your question and press **Send** (Enter sends, Shift+Enter makes a new line). The whole group sees the chat, so write what everyone may read.",
            "With Telegram connected, the teacher's messages also arrive from the bot, and you can answer right there: anything you write to the bot that is not one of its commands goes into the chat. If you are in several groups, the bot asks once which group you mean and offers them as buttons; afterwards your messages go to the group whose teacher wrote last, until you pick another.",
            "The three dots beside a message open its actions. **Report** tells the teachers and the centre's office that a message should not be in the chat; you can add what is wrong with it. **Hide messages from …** stops showing you one classmate's messages (only for you; **Show again** above the chat brings them back). **Remove message** takes your own message out of the chat for everyone. Teachers' messages can be reported but not hidden.",
          ],
        },
        materials: {
          title: "Materials",
          body: [
            "The **Materials** tab holds what the teacher shared: files, links and recordings of video lessons. Press **Open** to view or **Download** to keep a copy. Recordings are kept for a limited time.",
            "A recording plays right on the page. Pick a speed under the player (it is remembered), and when you come back, even on another device, the video continues from where you stopped.",
          ],
        },
        course: {
          title: "Course",
          body: [
            "The **Course** tab lists the topics of your course in order. A topic opens after the lesson that covers it, or earlier when the teacher opens it; a lock shows when it is not open yet and the day it opens if one is set. An open topic unfolds into what the teacher prepared: text to read, a video to watch, files to download and links.",
            "At the top of the Course tab, the **Vocabulary trainer** shows how many words of the open topics you have learned, how many are due and your streak of days. **Practise** shows each word; tap the card to see the translation, then say whether you knew it. Words you knew come back after a longer gap each time; missed ones come back sooner. Practise seven days in a row for coins and a badge.",
            "Under a topic's content you may find **exercises**: press **Practise**, answer and press **Check**. Kampus marks each item at once and shows the right answer where you were wrong; you can try again as often as you like, and your best go is kept. Homework can carry exercises too.",
            "**Your progress** at the top of the tab shows how much of the course you have completed, the exercises done and your average score. A topic is complete when its lesson has been held and you did its exercises and handed in the homework; **To do** marks a topic with exercises still waiting.",
          ],
        },
        money: {
          title: "Payments",
          body: [
            "The **Payments** tab shows your balance, the monthly fee, the next payment date and every payment you made. A red line means you owe money; pay at the centre or, if **Pay online** is offered, with your card: choose the month and the amount, press **Pay with Payme** or **Pay with Click**, finish on the provider's page and come back. The payment appears here as soon as it is confirmed.",
            "**Invite a friend** shows your invite code and a link to share. When a friend signs up with it and joins a group, you get coins, and a bonus on your balance if your centre offers one. The card counts the friends who have joined.",
          ],
        },
        tests: {
          title: "Tests",
          body: [
            "The **Tests** tab lists the tests your teacher gave the group: the number of questions, the time limit, the deadline and the pass mark. The number on the tab is how many you can take now.",
            {
              steps: [
                "Press **Start**. If the test has a time limit, the clock starts at that moment and keeps running even if you close the page, so start when you have the time.",
                "Choose one option per question. **Continue** brings you back to the same clock if the page was closed.",
                "Press **Hand in**. The score, the percentage and whether you passed appear at once; a pass earns the coins your centre gives for test results.",
              ],
            },
            "Each test can be taken once. The result also appears under **Results**, and the teacher sees it like any test result.",
          ],
        },
        results: {
          title: "Results",
          body: [
            "The **Results** tab lists your exams and tests with the date, score and whether you passed. Results marked “not graded yet” will update when the teacher enters them.",
            "Under your figures, **Badges** shows the achievements you have earned, with the date, and the ones still locked with what it takes to get them. A new badge is also announced on your Telegram.",
            "At the top of Results, **Your grade** shows your final grade for the course and how it is made up: the average of your lesson grades, homework, exercises, tests and exams, each with its weight. Parts that have nothing in them yet are not counted.",
          ],
        },
        stream: {
          title: "Stream",
          body: [
            "The **Stream** tab shows your teacher's posts to the group, newest first with pinned ones on top. Write a comment under a post with **Reply**; you can delete your own comment. When a post says comments are closed, no more can be added.",
          ],
        },
        telegram: {
          title: "Telegram",
          body: [
            "Press **Connect Telegram** on your page and press Start in the bot that opens. From then on you get a reminder before each lesson, a message when the teacher starts a video lesson, homework notices, new materials and payment confirmations. Parents can connect their own phone with **Connect another phone**. Send **/stop** to the bot to disconnect.",
            "Without Telegram, or next to it, press **Turn on notifications** on your page: the same reminders and notices then arrive as notifications on this phone or computer, even when the page is closed. This works best in the installed My Kampus app; **Turn off** stops them on that device.",
          ],
        },
        weekly: {
          title: "Weekly report for parents",
          body: [
            "Every Sunday evening the connected Telegram chats get a short report on the week that has just ended, in the chat's language. For each group it lists the lessons held and attended, the lessons missed and excused, the grades received, how many homework tasks were set and handed in, and then the coins earned this week with the total, and the balance with the next payment date, or the amount owed when the balance is negative.",
            "A group with no lessons that week says so in one line. Parents connected with **Connect another phone** get the same report as the student.",
            "After each **online lesson** there is also a short summary, about half an hour after the call ends: the topic, whether you were present, and the homework set with its due date. If attendance is marked later, the summary says so.",
            {
              note: "The centre turns the report on with the **Weekly report to parents on Sunday evening** switch on the Telegram card in Settings → Integrations. If the switch is off, the bot sends reminders and notices but no Sunday report.",
            },
          ],
        },
      },
    },
    microphoneCamera: {
      title: "Microphone and camera",
      summary:
        "When a lesson cannot hear or see you: where to allow the microphone and the camera on an iPhone, iPad, Android phone or computer.",
      sections: {
        first: {
          title: "What a lesson needs",
          body: [
            "A video lesson needs two permissions from your device: the **microphone** and the **camera**. Kampus asks for them when you open a lesson. If the answer was once no, the device does not ask again, and the switch has to be turned on by hand. This page shows where that switch is on each device.",
            "Before you join, the check screen shows your picture and two buttons, one for the microphone and one for the camera. If one of them is blocked, the screen says which, the microphone, the camera or both, and where to allow it. In the Kampus app the **Open settings** button leads there. In a browser, a coloured frame appears around your picture while you speak: the microphone works.",
            {
              note: "You can always join without them, to watch and listen. Nobody hears or sees you before the lesson is open, and only while your microphone and camera buttons are on.",
            },
          ],
        },
        iphone: {
          title: "The Kampus app on an iPhone or iPad",
          body: [
            {
              steps: [
                "The first time you open a lesson, the iPhone or iPad asks twice: for the microphone and for the camera. Press **Allow** both times.",
                "If Kampus says they are blocked, press **Open settings**. The page of Kampus in the device's Settings opens. If another page opens, go to **Settings → Apps → Kampus** (on older versions: **Settings → Kampus**, far down the list).",
                "Switch on **Microphone** and **Camera**.",
                "Go back to Kampus and open the lesson again.",
              ],
            },
            "The same switches are also listed for all apps together under **Settings → Privacy & Security → Microphone** and **Camera**.",
            {
              note: "If the switches are grey and cannot be changed, the device has Screen Time limits: under **Settings → Screen Time → Content & Privacy Restrictions → Microphone**, choose **Allow Changes**. On a child's device a parent does this.",
            },
          ],
        },
        android: {
          title: "The Kampus app on Android",
          body: [
            {
              steps: [
                "The first time you open a lesson, Android asks for the microphone and for the camera. Choose **While using the app** both times.",
                "If Kampus says they are blocked, press **Open settings**: the **App info** page of Kampus opens. You can also hold a finger on the Kampus icon and press **App info**.",
                "Open **Permissions**, then **Microphone**, and choose **Allow only while using the app**. Do the same for **Camera**.",
                "Go back to Kampus and open the lesson again.",
              ],
            },
            "Android 12 and later also has two switches for every app at once. Pull the top panel down twice and look for **Mic access** and **Camera access**. If one of them is off, no app hears or sees you: switch it on.",
            {
              note: "The words differ a little between Samsung, Xiaomi and other phones, but the path is the same: Settings, Apps, Kampus, Permissions.",
            },
          ],
        },
        phoneBrowser: {
          title: "Safari or Chrome on a phone or tablet",
          body: [
            "Without the app, a lesson runs in the browser: Safari on an iPhone or iPad, Chrome on Android. The browser asks when the lesson opens; press **Allow**. If it does not ask, it was told no before.",
            {
              steps: [
                "iPhone and iPad: open **Settings → Apps → Safari** and scroll down to **Settings for Websites**. Set **Camera** and **Microphone** to **Ask** or **Allow**.",
                "Reload the lesson's page and press **Allow** when Safari asks.",
                "Android: in Chrome press the icon at the left of the address, then **Permissions**, and switch on **Microphone** and **Camera**. Then reload the page.",
                "If Chrome itself has no permission on the phone: **Settings → Apps → Chrome → Permissions**, and allow **Microphone** and **Camera**.",
              ],
            },
            {
              note: "A link opened inside Telegram or Instagram may not get the microphone at all. Open it in Safari or Chrome instead: the menu at the top of that window has **Open in Safari** or **Open in Chrome**.",
            },
          ],
        },
        computer: {
          title: "A browser on a computer",
          body: [
            {
              steps: [
                "The first time, the browser shows a small window under the address: the site wants to use your microphone and your camera. Press **Allow** (in Chrome: **Allow while visiting the site**).",
                "If you once pressed Block: in Chrome, Edge and Yandex Browser press the icon at the left of the address, and switch on **Microphone** and **Camera**.",
                "Reload the page: **F5**, or **⌘R** on a Mac.",
              ],
            },
            "Safari on a Mac: open the menu **Safari → Settings for kampus.center…** and set **Camera** and **Microphone** to **Allow**. Firefox: press the icon at the left of the address, remove **Blocked** beside the microphone and the camera, and reload.",
            {
              note: "A lesson only works on an address that starts with **https://**. The address your centre gave you does.",
            },
          ],
        },
        system: {
          title: "Windows and Mac: the computer's own switches",
          body: [
            "If the browser allows the site and there is still no sound or picture, the computer itself may be keeping the microphone or the camera from the browser.",
            {
              steps: [
                "Windows 10 and 11: **Start → Settings → Privacy & security → Microphone**. Switch on **Microphone access** and **Let desktop apps access your microphone**. Do the same under **Camera**.",
                "Mac: **Apple menu → System Settings → Privacy & Security → Microphone**, and switch on your browser. Do the same under **Camera**, and under **Screen & System Audio Recording** if you share your screen. The Mac then asks to quit and reopen the browser.",
                "Many laptops have a key or a small slider that switches the microphone or the camera off: a crossed microphone on one of the F keys, a shutter over the lens. Check it.",
              ],
            },
            {
              note: "On Windows only one program can use the camera at a time. If your picture stays black, close Zoom, Teams, Telegram or the Camera app.",
            },
          ],
        },
        otherApps: {
          title: "When another app takes the sound",
          body: [
            "On a phone or tablet a phone call, a voice message you record in Telegram, Siri or an alarm takes the microphone from the lesson for as long as it lasts. The sound comes back when you return to Kampus.",
            "In the Kampus app on an iPhone or iPad, the lesson's sound is set to go on beside the sound of other apps (from build 7 of version 1.0.0), so a video or music in another app should not stop your microphone while you share your screen. If the device still takes the sound, a notice waits in the lesson when you come back.",
            {
              note: "A lesson opened in a browser on a phone may stop sending when you leave the browser for another app. To teach or to share your screen from a phone or tablet, use the Kampus app.",
            },
          ],
        },
        screenShare: {
          title: "Sharing your screen",
          body: [
            "Sharing the screen is a permission of its own, and the device asks for it every time.",
            {
              steps: [
                "iPhone or iPad, in the Kampus app: press **Share screen**, choose **Kampus** in the list and press **Start Broadcast**. Everything on the screen is shown until you stop.",
                "Android, in the Kampus app: press **Share screen**, then **Start now** in the phone's question. A notice stays at the top for as long as you share.",
                "Computer: press **Share screen**, choose a tab, a window or the whole screen, and press **Share**. On a Mac the browser needs **Screen & System Audio Recording**, described above.",
              ],
            },
          ],
        },
        headset: {
          title: "Headphones and several microphones",
          body: [
            "When Bluetooth headphones connect, the microphone moves to the headphones. If the others hear you badly or not at all, switch the headphones off and on again, or take them off and speak into the device.",
            "A computer with several microphones uses the one chosen as its default. In Chrome: the icon at the left of the address, then **Site settings**, then **Microphone**, and choose the right one at the top. In Windows: **Settings → System → Sound → Input**. On a Mac: **System Settings → Sound → Input**.",
          ],
        },
        stillNot: {
          title: "Still not working",
          body: [
            {
              steps: [
                "Leave the lesson and join again.",
                "Close the app or the browser completely and open it again.",
                "Update the Kampus app, or the browser.",
                "Restart the device.",
                "Try another device or another browser, to see where the fault is.",
              ],
            },
            "Then tell your teacher or your centre what the check screen says, word for word, and which device you use. If a notice in the lesson ends with the word **sound** and two numbers, send those too: they say what the device did.",
          ],
        },
      },
    },
  },
};
