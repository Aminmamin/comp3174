package com.example.webservicecontacts.ui

import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.Toast
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.webservicecontacts.model.User
import com.example.webservicecontacts.network.RetrofitInstance
import kotlinx.coroutines.CancellationException

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ContactDetailsScreen(userId: Int?, onBack: () -> Unit) {
    var user by remember(userId) { mutableStateOf<User?>(null) }
    var errorMessage by remember(userId) { mutableStateOf<String?>(null) }

    LaunchedEffect(userId) {
        if (userId == null) {
            errorMessage = "Invalid contact ID."
            return@LaunchedEffect
        }

        try {
            user = RetrofitInstance.api.getUserById(userId)
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            errorMessage = "Could not load this contact. Please try again later."
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Contact Details") },
                navigationIcon = {
                    TextButton(onClick = onBack) {
                        Text("← Back")
                    }
                }
            )
        }
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),
            contentAlignment = Alignment.Center
        ) {
            val contact = user
            val error = errorMessage

            when {
                error != null -> Text(error)
                contact != null -> ContactDetails(contact)
                else -> CircularProgressIndicator()
            }
        }
    }
}

@Composable
private fun ContactDetails(user: User) {
    val context = LocalContext.current

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        Text(user.name, style = MaterialTheme.typography.headlineMedium)
        DetailRow("ID", user.id.toString())
        DetailRow("Username", user.username)
        DetailRow("Email", user.email)

        Column {
            Text(
                text = "Phone",
                style = MaterialTheme.typography.labelMedium,
                fontWeight = FontWeight.Bold
            )
            TextButton(onClick = { dialPhoneNumber(context, user.phone) }) {
                Text(user.phone)
            }
        }

        DetailRow("Website", user.website)

        HorizontalDivider()

        Text("Address", style = MaterialTheme.typography.titleMedium)
        DetailRow("Street", user.address.street)
        DetailRow("Suite", user.address.suite)
        DetailRow("City", user.address.city)
        DetailRow("ZIP code", user.address.zipcode)
        DetailRow("Latitude", user.address.geo.lat)
        DetailRow("Longitude", user.address.geo.lng)

        HorizontalDivider()

        Text("Company", style = MaterialTheme.typography.titleMedium)
        DetailRow("Name", user.company.name)
        DetailRow("Catch phrase", user.company.catchPhrase)
        DetailRow("Business", user.company.bs)
    }
}

@Composable
private fun DetailRow(label: String, value: String) {
    Column {
        Text(
            text = label,
            style = MaterialTheme.typography.labelMedium,
            fontWeight = FontWeight.Bold
        )
        Text(value)
    }
}

private fun dialPhoneNumber(context: Context, phoneNumber: String) {
    val phoneUri = Uri.fromParts("tel", phoneNumber, null)
    val intent = Intent(Intent.ACTION_DIAL, phoneUri)

    try {
        context.startActivity(intent)
    } catch (e: ActivityNotFoundException) {
        Toast.makeText(context, "No dialer app is available.", Toast.LENGTH_SHORT).show()
    }
}