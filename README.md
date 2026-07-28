### Football data api

## Endpoints

**Api Controllers**

# Player controller

| Function      | Method | Description                                                  | URL                       |
| ------------- | ------ | ------------------------------------------------------------ | ------------------------- |
| addPlayer     | POST   | Create a new player                                          | /api/players              |
| getPlayer     | GET    | Get player for entered id                                    | /api/players/:id          |
| deletePlayer  | DELETE | Delete player for specific id                                | /api/players/:id          |
| addValue      | POST   | Add player value for specifc id                              | /api/players/:id/addValue |
| addFormerClub | POST   | Add former club for specific player                          | /api/                     |
|               | POST   | ---                                                          | ----                      |
| retire        | POST   | Retire the player and set the active playing status to false | /api/players/retire       |

# Club Controller

| Function     | Method | Description                     | URL                       |
| ------------ | ------ | ------------------------------- | ------------------------- |
| addClub      | POST   | Created a football club         | /api/clubs/addClub        |
| addLogo      | POST   | Upload logo for specific club   | /api/clubs/addlogo/:id    |
| addPlayer    | POST   | Add a specific player to a club | /api/clubs/addToClub      |
| removePlayer | POST   | Remove a player from club       | /api/clubs/removefromclub |
|getPlayer|GET|Get infromation about club  player |/api/clubs/getplayers

# Leauge controller

| Function | Method | Description | URL |
| -------- | ------ | ----------- | --- |

# Staff controller

| Function | Method | Description | URL |
| -------- | ------ | ----------- | --- |

**Creates a new player**

# /api/addplayer

### REQUEST BODY

| Field          | Type   | Required | Description          |
| -------------- | ------ | -------- | -------------------- |
| name           | string | Yes      | First name of player |
| lastname       | string | Yes      | Last name of player  |
| Place of Birth | string | Yes      | Home town of player  |
| Citizenship    | string | Yes      | Home country         |
| Position       | string | Yes      | Player position      |
| Foot           | stirng | Yes      | Right or left foot   |

### RESPONSES CODE

| Status | Description                 |
| ------ | --------------------------- |
| 201    | Player successfully created |
| 400    | Check all fields            |
| 409    | Player is alredy exsist     |
| 500    | Internal server error       |

### Example of POST request for created Player

URL:` POST http://localhost:3000/api/players`

```json
{
  "name": "Adi",
  "lastname": "Zuparevic",
  "PlaceOfBirth": "Travnik",
  "Citizenship": "Bosnia and Herzegovina",
  "Position": "ST",
  "Foot": "Right"
}
```

# JSON RESPONSE

```json
{
    "data": {
        "name": "Adi",
        "lastname": "Zuparevic",
        "PlaceOfBirth": "Travnik",
        "Citizenship": "Bosnia and Herzegovina",
        "Position": "ST",
        "Foot": "Right",
        "value": null,
        "Picture": "",
        "isActive": true,
        "_id": "696695217c9628b97d7c190f",
        "Stats": [],
        "formerClubs": [],
        "__v": 0
    }
```

**Get Player**

### RESPONSES CODE

| Status | Description              |
| ------ | ------------------------ |
| 200    | Player successfully find |
| 404    | Player is not found      |
| 500    | Internal server error    |

## Json response

```json
{
    {
    "data": {
        "_id": "696695217c9628b97d7c190f",
        "name": "Adi",
        "lastname": "Zuparevic",
        "PlaceOfBirth": "Travnik",
        "Citizenship": "Bosnia and Herzegovina",
        "Position": "ST",
        "Foot": "Right",
        "value": null,
        "Picture": "",
        "isActive": true,
        "Stats": [],
        "formerClubs": []
    }
}
```

**Delete Player**

### RESPONSES CODE

| Status | Description                 |
| ------ | --------------------------- |
| 200    | Player successfully deleted |
| 404    | Player is not found         |
| 500    | Internal server error       |

## Json response

```json
{
  "message": "Player is successfully deleted"
}
```

**Add Value**

### REQUEST BODY

| Field | Type   | Required | Description                            | Range       |
| ----- | ------ | -------- | -------------------------------------- | ----------- |
| value | Number | YES      | Value you want to allocate for a plyer | 0-200000000 |

### RESPONSES CODE

| Status | Description                                            |
| ------ | ------------------------------------------------------ |
| 200    | Player Value successfully updated                      |
| 202    | The price of free agent successfully updated           |
| 400    | Value range is not correct                             |
| 404    | Player is not found                                    |
| 409    | Player is not active or The player value is not change |
| 500    | Internal server error                                  |

```json
{
  "message": "The price of free agent successfully updated"
}
```

```json
{
  "message": "Player successfully updated"
}
```

**Retire a player**

# /api/players/retire

### REQUEST BODY

| Field | Type   | Required | Description      |
| ----- | ------ | -------- | ---------------- |
| id    | string | Yes      | ID of the player |

## Responses code

| Status | Description                     |
| ------ | ------------------------------- |
| 200    | The Player successfully retired |
| 400    | The player id is not sent       |
| 404    | The Player is not found         |
| 409    | The player is already retired   |
| 500    | Internal server error           |

### AUTHHOR

### ADI ZUPAREVIC

```

```
