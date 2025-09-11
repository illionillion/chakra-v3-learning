import {
    Button,
    Fieldset,
    Field,
    Input,
    NativeSelect,
    Stack,
    For,
} from "@chakra-ui/react";
import { useState } from "react";

export default function NormalForm() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [country, setCountry] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log({ name, email, country });
    }

    return (
        <Fieldset.Root size="lg" maxW="md" as="form" onSubmit={handleSubmit}>
            <Stack>
                <Fieldset.Legend>Contact details</Fieldset.Legend>
                <Fieldset.HelperText>
                    Please provide your contact details below.
                </Fieldset.HelperText>
            </Stack>

            <Fieldset.Content>
                <Stack gap={6}>
                    <Fieldset.Root>
                        <Fieldset.Legend>Name</Fieldset.Legend>
                        <Fieldset.Content>
                            <Field.Root>
                                <Field.Label>Name</Field.Label>
                                <Input name="name" value={name} onChange={(e) => setName(e.target.value)} />
                            </Field.Root>
                        </Fieldset.Content>
                    </Fieldset.Root>

                    <Fieldset.Root>
                        <Fieldset.Legend>Email address</Fieldset.Legend>
                        <Fieldset.Content>
                            <Field.Root>
                                <Field.Label>Email address</Field.Label>
                                <Input name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                            </Field.Root>
                        </Fieldset.Content>
                    </Fieldset.Root>

                    <Fieldset.Root>
                        <Fieldset.Legend>Country</Fieldset.Legend>
                        <Fieldset.Content>
                            <Field.Root>
                                <Field.Label>Country</Field.Label>
                                <NativeSelect.Root>
                                    <NativeSelect.Field name="country" value={country} onChange={(e) => setCountry(e.target.value)}>
                                        <For each={["United Kingdom", "Canada", "United States"]}>
                                            {(item) => (
                                                <option key={item} value={item}>
                                                    {item}
                                                </option>
                                            )}
                                        </For>
                                    </NativeSelect.Field>
                                    <NativeSelect.Indicator />
                                </NativeSelect.Root>
                            </Field.Root>
                        </Fieldset.Content>
                    </Fieldset.Root>
                </Stack>
            </Fieldset.Content>

            <Button type="submit" alignSelf="flex-start">
                Submit
            </Button>
        </Fieldset.Root>
    );
}
