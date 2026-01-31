/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("_pb_users_auth_")

  // add field
  collection.fields.addAt(9, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_2526524723",
    "hidden": false,
    "id": "relation654281339",
    "maxSelect": 1,
    "minSelect": 0,
    "name": "bateau_actuel",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  // add field
  collection.fields.addAt(10, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_324093803",
    "hidden": false,
    "id": "relation1975766092",
    "maxSelect": 1,
    "minSelect": 0,
    "name": "ameliorations_possedees",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("_pb_users_auth_")

  // remove field
  collection.fields.removeById("relation654281339")

  // remove field
  collection.fields.removeById("relation1975766092")

  return app.save(collection)
})
