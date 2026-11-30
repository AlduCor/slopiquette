# Slopiquette source review

Reviewed 30 November 2026. Fifty distinct sites, one entry per site. This is a purposive review across workplace AI research, editorial practice, accessibility, open-source maintenance and reproducible analysis. The search for the project name alone yielded no usable results, so searches also used terms such as *workslop*, *AI-assisted contributions*, *review burden*, *decision records* and *reproducible examples*. The count includes sites from the initial review. It counts publications and organisations separately from independent datasets: two outlets discussing one survey still provide one survey.

The middle column describes the source. The last column gives our application. Experimental results apply to the participants, tools and tasks studied. A team's house policy illustrates a choice available to that team. It does not create a rule for every workplace.

## What happens when people delegate work

| Site | Evidence or practice | Consequence for the agent |
| --- | --- | --- |
| 1. [BetterUp](https://www.betterup.com/workslop) | Desk workers described taking on the work needed to repair polished but incomplete material. | Identify the piece the recipient would have to reconstruct, then supply it or ask the sender for it. |
| 2. [Microsoft Research](https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/) | Respondents described moving effort into checking information and integrating generated material into their jobs. | Before handing over an answer, compare it against the recipient’s actual inputs. |
| 3. [Harvard Business School](https://www.hbs.edu/ris/Publication%20Files/dell-acqua-et-al-2026-navigating-the-jagged-technological-frontier_5c589c8c-fbb5-458f-b285-c944746cd717.pdf) | Consultants using AI performed differently across tasks, including a decision task where assistance hurt accuracy. | Check the step that determines the recommendation even when the surrounding prose is convincing. |
| 4. [METR](https://metr.org/Early_2025_AI_Experienced_OS_Devs_Study-paper.pdf) | A controlled study compared perceived and measured completion times for experienced developers on early-2025 tools in familiar repositories. | Identify how a claimed saving was measured. A sender’s estimate alone cannot establish team-wide savings. |
| 5. [Wiley](https://onlinelibrary.wiley.com/doi/10.1002/acp.1178) | Experiments varied unnecessary vocabulary complexity and examined judgements of authors. | Use familiar wording when the specialist term adds no precision. Keep the stop condition in an instruction. |
| 6. [Simon Willison](https://simonwillison.net/guides/agentic-engineering-patterns/better-code/) | Willison argues that teams should address measurable quality losses from agent use and describes using agents to clear quality debt. | In a delivery update, say which quality problem was fixed and what demonstrates the improvement. |
| 7. [Mitchell Hashimoto](https://mitchellh.com/writing/my-ai-adoption-journey) | Hashimoto describes a convincing interface prototype and much less useful results on other tasks in an existing project. | Distinguish a successful demonstration from evidence that a full workflow works. |

## Answering people and recording decisions

| Site | Evidence or practice | Consequence for the agent |
| --- | --- | --- |
| 8. [No Slop Grenade](https://noslopgrenade.com/) | A database-choice exchange contrasts a generic comparison with a recommendation grounded in a project requirement. | Give the constraint that decides between options. |
| 9. [No Hello](https://nohello.net/en/) | A delayed chat question illustrates the cost of forcing another conversational turn. | Include the actionable question alongside the greeting. |
| 10. [GitLab](https://handbook.gitlab.com/handbook/communication/) | The handbook recommends including a preview of the relevant content when linking issues or merge requests. | Put the decisive line beside the link so a colleague can triage the message. |
| 11. [Basecamp](https://basecamp.com/guides/how-we-communicate) | 37signals uses longer asynchronous writing for consequential discussions. | Keep the rationale for a durable decision, even when the chat notification is one line. |
| 12. [Atlassian](https://www.atlassian.com/team-playbook/plays/daci) | DACI distinguishes the person driving the process from the approver and contributors. | A person who suggested a date has neither accepted the booking nor approved it by implication. |
| 13. [Linear](https://linear.app/method/write-issues-not-user-stories) | Linear frames an issue around what the assignee needs to do, with enough context for teammates. | Describe the observable problem in ordinary words before dressing it up as a ticket. |
| 14. [AWS](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/faq.html) | An architectural decision record captures context, the selected option and its consequences. | Preserve the cost the team knowingly accepted when summarising a choice. |
| 15. [IETF](https://datatracker.ietf.org/doc/html/rfc7282) | The IETF distinguishes addressing technical objections from counting votes. | Report substantive unresolved objections when a summary claims consensus. Apply the team’s actual decision rule. |
| 16. [Diátaxis](https://www.diataxis.fr/application/) | The documentation framework separates instructions for a goal from reference material and explanation. | Answer a request for a procedure with executable steps. Offer the background where it helps. |

## Evidence a reader can check

| Site | Evidence or practice | Consequence for the agent |
| --- | --- | --- |
| 17. [DataCite](https://support.datacite.org/docs/versioning) | DataCite describes how to identify and link major versions of a dataset. | Identify the release used when an updated dataset could change the answer. |
| 18. [Crossref](https://support.crossref.org/hc/en-us/articles/115000501246-Crossmark-registering-updates) | Crossmark connects a publication to status changes such as corrections and withdrawals. | Follow a correction notice before quoting a disputed number. |
| 19. [Cochrane](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-15) | The handbook explains how absolute effects and baseline risk help readers interpret relative effects. | When a percentage reduction drives a choice, show the starting and ending levels. |
| 20. [AAPOR](https://aapor.org/standards-and-ethics/disclosure-standards/) | The disclosure standards ask for the details needed to review survey claims independently, including how the survey was conducted. | Say who was asked and how they were selected when interpreting a response percentage. |
| 21. [American Statistical Association](https://www.amstat.org/asa/files/pdfs/P-ValueStatement.pdf) | The ASA explains that a p-value does not quantify effect size or practical importance. | Give the size and units of the change before recommending a costly intervention. |
| 22. [Office for Statistics Regulation](https://osr.statisticsauthority.gov.uk/guidance/regulatory-guidance-on-intelligent-transparency/pages/3/) | The regulator asks whether a headline figure would mislead when repeated on its own. | Keep a decision-changing qualification in the sentence likely to be forwarded. |
| 23. [Our World in Data](https://ourworldindata.org/population-sources) | The population series joins different underlying sources for different historical periods. | Check changes in series provenance before treating a discontinuity as a real-world event. |
| 24. [Center for Open Science](https://www.cos.io/initiatives/prereg) | Preregistration distinguishes a planned test from a pattern discovered after looking at the data. | Describe a promising subgroup as exploratory when it was selected after inspection. |

## Handing off work that runs

| Site | Evidence or practice | Consequence for the agent |
| --- | --- | --- |
| 25. [Stack Overflow](https://stackoverflow.com/help/minimal-reproducible-example) | The help centre asks for the smallest complete example the asker has actually checked. | Supply a shareable small input. Verify it still shows the reported behaviour if you have access. |
| 26. [GitHub](https://docs.github.com/en/pull-requests/concepts/helping-others-review-your-changes) | Reviewers benefit from a focused change and an explanation of its purpose. | Tell the reviewer what decision you need and where they should look first. |
| 27. [The Turing Way](https://book.the-turing-way.org/reproducible-research/reproducible-research/) | The guide ties reproducibility to access to the data and code needed to rerun the analysis. | Include the shareable input and transformation behind a recurring result. |
| 28. [Data Carpentry](https://datacarpentry.github.io/spreadsheet-ecology-lesson/02-common-mistakes.html) | The spreadsheet lesson distinguishes a measured zero from missing observations and explains ambiguous sentinel values. | Keep a blank actual headcount out of the confirmed shortfall calculation. |
| 29. [Mozilla](https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html) | Bugzilla asks reporters for precise steps, expected results and actual observations. | Narrow the report to the affected conditions and keep suspected causes separate. |
| 30. [Anthropic](https://www-cdn.anthropic.com/62df988c101af71291b06843b63d39bbd600bed8.pdf) | The prompting guide illustrates how specifying context, output and examples can steer an assistant. | Give a reusable prompt a concrete input, expected output and a difficult input example. |
| 31. [Hugging Face](https://huggingface.co/docs/hub/model-cards) | Model cards document intended use, limitations and evaluation results alongside the model. | Attach the scope of an evaluation to a performance claim someone will use to choose a tool. |
| 32. [Institute for Research Software](https://www.software.ac.uk/guide/how-make-your-script-ready-publication) | The guide recommends a stable release identifier so others can reference the code that produced a result. | Include the script version when handing over a recurring analysis. |

## Writing and visual material people can use

| Site | Evidence or practice | Consequence for the agent |
| --- | --- | --- |
| 33. [Datawrapper](https://www.datawrapper.de/academy/annotate-tab) | The annotation guide distinguishes the chart title, notes, source and alternative description. | Put the supported takeaway in the title and identify the underlying measure nearby. |
| 34. [W3C](https://www.w3.org/WAI/tutorials/images/complex/) | The complex-image guidance pairs identification with a text equivalent of the information conveyed. | Write the trend or supply the relevant values for a reader who cannot see the chart. |
| 35. [ONS](https://service-manual.ons.gov.uk/data-visualisation/guidance/showing-uncertainty-in-charts) | ONS explains when uncertainty ranges change interpretation and when adding them can obscure the graphic. | Surface uncertainty when it can reverse a ranking or recommendation. |
| 36. [USWDS](https://designsystem.digital.gov/components/data-visualizations/) | The design system recommends familiar chart forms and a limited number of central ideas. | Choose the chart for the comparison the recipient must make. |
| 37. [GOV.UK](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/plan-manage-content/identify-user-needs/) | The content guidance defines an audience through the task they came to complete. | Ask which decision or action the artefact must support before choosing a format. |
| 38. [Nielsen Norman Group](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/) | A web usability study compared concise, scannable and objective versions of the same material. | For a web update, put the usable fact first. The study does not set a length limit for a decision record. |
| 39. [Google](https://developers.google.com/tech-writing/one/audience) | The course asks what the audience must know to perform a task beyond what it already knows. | Keep the one prerequisite the operator needs and trim background they already have. |
| 40. [Australian Style Manual](https://www.stylemanual.gov.au/writing-and-designing-content/clear-language-and-writing-style/plain-language-and-word-choice) | The manual recommends familiar words while recognising technical terms and well-known abbreviations. | Replace needless synonyms and retain the recognised part or product name. |
| 41. [NHS](https://service-manual.nhs.uk/content/health-literacy) | The service manual recounts a missed appointment because a patient did not recognise two names for the same department. | Give the label people will actually see on the door or in the interface. |
| 42. [Mailchimp](https://styleguide.mailchimp.com/voice-and-tone/) | The style guide varies tone with the reader’s circumstances and gives clarity priority over entertainment. | Acknowledge a real inconvenience plainly. Avoid adding jokes to a service disruption. |

## Attribution, disclosure and the cost of review

| Site | Evidence or practice | Consequence for the agent |
| --- | --- | --- |
| 43. [Partnership on AI](https://partnershiponai.org/wp-content/uploads/2023/02/PAI_synthetic_media_framework.pdf) | The framework distinguishes audience-visible disclosure from provenance embedded in synthetic media. | If a generated image could be mistaken for a photograph of the event, label the illustration where it will be seen. |
| 44. [NIST](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) | The generative AI profile discusses invented citations and recommends verification of sources and citations. | Open the cited item and check the passage supports the exact claim. |
| 45. [Associated Press](https://www.ap.org/the-definitive-source/behind-the-news/standards-around-generative-ai/) | AP treats generated output as unvetted material within its editorial process. | An assistant’s summary can point to a lead. Trace the lead to evidence before publishing it as fact. |
| 46. [Reuters](https://reutersagency.com/about/standards-values/) | Reuters’ standards explain how attribution lets readers judge the reliability of material. | Attribute an allegation to the witness or source. Preserve who actually saw what. |
| 47. [ICMJE](https://www.icmje.org/recommendations/browse/artificial-intelligence/ai-use-by-authors.html) | The recommendations describe disclosure of AI use in submitted manuscripts. | Follow the destination’s stated disclosure requirements when preparing a submission. |
| 48. [curl](https://curl.se/mail/lib-2025-05/0013.html) | In a mailing-list note, curl’s maintainer reports an increase in low-quality AI-generated reports and proposes guidance. | A polished allegation is insufficient. Provide observed evidence before asking a maintainer to investigate. |
| 49. [Fedora](https://communityblog.fedoraproject.org/council-policy-proposal-policy-on-ai-assisted-contributions/) | A Fedora Council proposal explicitly places responsibility for AI-assisted contributions with the contributor. | Make sure the sender can account for the claim or change they ask others to accept. |
| 50. [Django](https://www.djangoproject.com/conduct/) | Django asks community members to review AI-generated responses and ensure they reflect their own understanding. | Help the sender answer the particular thread and substantiate any proposed fix. |

## Where the review changed the skill

The [six practice cases](../skills/slopiquette/references/review-and-evidence.md) pair fictional source material with the actual message or prompt an agent should produce. The links above support the principles. None of the invented counts, people or events comes from a study.

| Case | Sources behind the choice | What a good answer preserves |
| --- | --- | --- |
| Three citations, one survey | AAPOR, Crossref, Reuters, NIST | The corrected count, the population actually surveyed and the common origin of the three links. |
| A decision with an objection | Atlassian, AWS, IETF | The named approver and the objection that could make the preferred option unusable. |
| Support report | Mozilla, Stack Overflow, GitHub, curl | The expected result, observation and conditions tested. A proposed cause stays provisional. |
| Late-delivery chart | W3C, ONS, Datawrapper, Office for Statistics Regulation | The rate and its underlying counts, in a form that survives forwarding or removal of the graphic. |
| Recurring calculation | Data Carpentry, The Turing Way, Anthropic | Two check rows with different outcomes for zero and missing. The method travels with the data definition. |
| Workshop illustration | Partnership on AI, Associated Press, Reuters | What the records establish and how the image was made, so the audience can distinguish a concept from documentation. |

Three boundaries matter. No Hello's short chat and Basecamp's longer decision record serve different tasks. A blank cell may represent an unknown, a skipped question or a genuine zero depending on the data definition. Disclosure policies belong to their particular venues. Applying any of these mechanically can make the handover worse.
