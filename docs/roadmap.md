# Status

A snapshot, not a diary. Reasons are in the [ADR index](adr/README.md).

## Works today

- Five sections in Italian and English (ADR-0030, ADR-0031), one case study, legal pages.
- The backdrop engine, checked by a browser at several widths, with reduced motion and
  with forced colours.
- Photo pipeline, bundle budget, deploy-routing and domain checks in the CI gate.

## Missing

| What                          | Who    | Where                                    |
| ----------------------------- | ------ | ---------------------------------------- |
| First deployment on Vercel    | Author | [`domain-runbook.md`](domain-runbook.md) |
| Domain                        | Author | [`domain-runbook.md`](domain-runbook.md) |
| Portrait, tennis, bike photos | Author | [`content/photos.md`](content/photos.md) |
| Project pages                 | Open   | Images are ready, texts are not          |

## Known limits

- Around the middle of each blend text contrast is about 4:1, below AA (ADR-0023).
- The link preview image has English text in both languages.
- `style-src 'unsafe-inline'` is still allowed (see [`SECURITY.md`](../SECURITY.md)).
