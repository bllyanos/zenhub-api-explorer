import fetch from "node-fetch";
import fs from "fs/promises";

async function fetchIntros(apiKey) {
  const url = 'https://api.zenhub.com/public/graphql';

  const query = `
    query IntrospectionQuery {
      __schema {
        queryType { name kind }
        mutationType { name kind }
        subscriptionType { name kind }
        types {
          ...FullType
        }
        directives {
          name
          description
          locations
          args {
            ...InputValue
          }
        }
      }
    }

    fragment FullType on __Type {
      kind
      name
      description
      fields(includeDeprecated: true) {
        name
        description
        args { ...InputValue }
        type { ...TypeRef }
        isDeprecated
        deprecationReason
      }
      inputFields { ...InputValue }
      interfaces { ...TypeRef }
      enumValues(includeDeprecated: true) {
        name
        description
        isDeprecated
        deprecationReason
      }
      possibleTypes { ...TypeRef }
    }

    fragment InputValue on __InputValue {
      name
      description
      type { ...TypeRef }
      defaultValue
    }

    fragment TypeRef on __Type {
      kind
      name
      ofType {
        kind
        name
        ofType {
          kind
          name
          ofType {
            kind
            name
            ofType {
              kind
              name
              ofType {
                kind
                name
                ofType {
                  kind
                  name
                  ofType {
                    kind
                    name
                    ofType {
                      kind
                      name
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'Accept': '*/*',
        'Origin': 'https://developers.zenhub.com',
        'Referer': 'https://developers.zenhub.com/'
      },
      body: JSON.stringify({
        query: query,
        operationName: "IntrospectionQuery"
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP Error ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching from Zenhub:', error);
  }
}

async function main() {
  const apiKey = process.env.ZENHUB_APIKEY;
  if (!apiKey) {
    throw new Error("cannot load the ZENHUB_APIKEY env var, please check your `.env` file")
  }
  const result = await fetchIntros(apiKey);
  if (!await canAccessDocsFolder()) {
    await fs.mkdir("docs")
  }
  await fs.writeFile("docs/schema.json", JSON.stringify(result, null, 2));
  console.log("saved to docs/schema.json")
}

async function canAccessDocsFolder() {
  try {
    await fs.access("docs")
    return true
  } catch {
    return false;
  }

}

main().catch(console.error)
