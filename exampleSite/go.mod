module github.com/lowdit/sligo/exampleSite

go 1.20

require (
	github.com/lowdit/lowdit-kit v0.1.0 // indirect
	github.com/lowdit/sligo v0.3.3 // indirect
)

// CI Pages : thème Sligo = checkout courant (favicons, assets module).
replace github.com/lowdit/sligo => ../
