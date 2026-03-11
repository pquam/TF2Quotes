# TF2Quotes

The goal of this project is to have a website where users can upload quotes and screenshots from team fortress 2, where they will be displayed to users and can be ranked (reddit style upvote system). There will also be a filter system for date ranges (month, year, all time).


## Authentication
Users will need to sign in through steam to validate they are on my friends list in order to post, and to limit bot upvotes. 

## Details
Online interactions are not rated by the ESRB, and as such some of the quoted material may be heinous. For this reason, when a user uploads a quote, the DB will save the plaintext version, but will also generate and then save a censored version. The website will have a toggle to switch between censored and uncensored versions.

Screenshots will only be accepted as links to steam community screenshots (formatted like this:
https://steamcommunity.com/sharedfiles/filedetails/?id=3681697301). There will be a system to validate that the screenshot is from team fortress 2.

