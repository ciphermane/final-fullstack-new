const { MongoClient } = require("mongodb");

const client =
new MongoClient(
"mongodb://localhost:27017"
);

async function main(){

    await client.connect();

    console.log("Connected");

    const db =
    client.db("College");

    // INSERT

    await db.collection("student")
    .insertOne({

        name:"Jasir",

        age:20

    });

    console.log("Inserted");

    // FIND

    const data =
    await db.collection("student")
    .find()
    .toArray();

    console.log(data);

    // UPDATE

    await db.collection("student")
    .updateOne(

        {name:"Jasir"},

        {$set:{age:21}}

    );

    console.log("Updated");

    // DELETE

    await db.collection("student")
    .deleteOne(

        {name:"Jasir"}

    );

    console.log("Deleted");

    client.close();
}

main();