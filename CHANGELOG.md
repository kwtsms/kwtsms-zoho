# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Fixed
- Built as a Zoho Sigma extension: functions run as REST functions with namespaced settings.
- Balance shows the real available credits (was always 0, which blocked sending).
- The success screen shows the message ID.
- Emoji and hidden-character cleaning works in Zoho Deluge.
- Saving settings stores every field.

### Added
- Arabic: Sender ID wording matches the kwtSMS portal.
- Widgets follow the Zoho CRM Day/Night theme (colour tokens, dark values); Zoho widget SDK 1.4 loaded from its correct URL. #2225 (2026-12-06 09:13 +03)
- Integration name and version sent with requests.
- Initial extension.

### Changed
- Arabic: test mode, Sender ID and queue use the same words as the kwtSMS account.
