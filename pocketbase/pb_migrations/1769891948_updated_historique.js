/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_319808892")

  // update collection data
  unmarshal({
    "createRule": "eleve = @request.auth.id",
    "viewRule": "eleve = @request.auth.id"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_319808892")

  // update collection data
  unmarshal({
    "createRule": "",
    "viewRule": ""
  }, collection)

  return app.save(collection)
})
