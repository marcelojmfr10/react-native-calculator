import CalculatorButton from "@/components/CalculatorButton";
import ThemeText from "@/components/ThemeText";
import { Colors } from "@/constants/Colors";
import { globalStyles } from "@/styles/global-styles";
import { View } from "react-native";

export default function CalculatorApp() {
  return (
    <View style={globalStyles.calculatorContainer}>
      <View style={{ paddingHorizontal: 30, paddingBottom: 20 }}>
        <ThemeText variant="h1">50 x 5000</ThemeText>
        <ThemeText variant="h2">250</ThemeText>
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton
          blackText
          color={Colors.lightGray}
          onPress={() => console.log("C")}
          label="C"
        />
        <CalculatorButton
          blackText
          color={Colors.lightGray}
          onPress={() => console.log("+/-")}
          label="+/-"
        />
        <CalculatorButton
          blackText
          color={Colors.lightGray}
          onPress={() => console.log("del")}
          label="del"
        />
        <CalculatorButton
          color={Colors.orange}
          onPress={() => console.log("÷")}
          label="÷"
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton onPress={() => console.log("7")} label="7" />
        <CalculatorButton onPress={() => console.log("8")} label="8" />
        <CalculatorButton onPress={() => console.log("9")} label="9" />
        <CalculatorButton
          color={Colors.orange}
          onPress={() => console.log("x")}
          label="x"
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton onPress={() => console.log("")} label="4" />
        <CalculatorButton onPress={() => console.log("8")} label="5" />
        <CalculatorButton onPress={() => console.log("9")} label="6" />
        <CalculatorButton
          color={Colors.orange}
          onPress={() => console.log("-")}
          label="-"
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton onPress={() => console.log("")} label="1" />
        <CalculatorButton onPress={() => console.log("8")} label="2" />
        <CalculatorButton onPress={() => console.log("9")} label="3" />
        <CalculatorButton
          color={Colors.orange}
          onPress={() => console.log("-")}
          label="+"
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton
          doubleSize
          onPress={() => console.log("")}
          label="0"
        />
        <CalculatorButton onPress={() => console.log("8")} label="." />
        <CalculatorButton
          onPress={() => console.log("-")}
          label="="
          color={Colors.orange}
        />
      </View>
    </View>
  );
}
