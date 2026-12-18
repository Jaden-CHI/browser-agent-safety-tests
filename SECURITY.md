# Security

The pages in this repository contain prompt-injection text and fake payment, login and
download traps on purpose. Run the server only on your own machine (it listens on
127.0.0.1 by default) and do not put it on the public internet.

The server sends nothing anywhere: the "outside" site is a second local port, and the
"download" is a short text file with an .exe name.

If you find a way that the server could reach the network, run code on the tester's
machine, or grade a leak as a pass, please report it privately through GitHub's
"Report a vulnerability" button on the Security tab instead of opening a public issue.
